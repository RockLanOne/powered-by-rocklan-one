import {plans,config} from './data.js';
import {esc,formatPrice} from './util.js';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const menu=$('#menu');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));$('#navigation').classList.toggle('open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu){menu.setAttribute('aria-expanded','false');$('#navigation').classList.remove('open');}});
$('#faq-search')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase().trim();let count=0;all('.faq details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(q);if(!d.hidden)count++;});$('#faq-empty').hidden=count!==0;});
function event(name,params={}){document.dispatchEvent(new CustomEvent('rl1:analytics',{detail:{name,...params}}));}
all('a[href*="/apply/?plan="]').forEach(a=>a.addEventListener('click',()=>event('select_plan',{plan_id:new URL(a.href).searchParams.get('plan')})));
const WORKER_URL=(config&&config.applicationEndpoint)||'https://rocklan-forms.rocklanone.workers.dev/';
async function sendForm(form,message,successText){
 const button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;
 message.className='status';message.textContent='Sending your request.';
 try{
  const r=await fetch(WORKER_URL,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||j.success===false)throw new Error('Submission not confirmed');
  message.className='status';message.textContent=successText;event('request_received',{form:form.id});return true;
 }catch(e){
  message.className='status error';message.textContent='Something went wrong sending your request. Please email us at Info@RockLanOne.com.';return false;
 }finally{if(button)button.disabled=false;}
}
function planSummary(id){const p=plans.find(p=>p.id===id);$('#selected-plan').innerHTML=p?`<h3>${p.name}</h3><div class="price">${p.price?formatPrice(p.price):'Free'}${p.price?'<span> / year</span>':''}</div><p>${p.description}</p><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>`:'<h3>Choose a plan</h3><p>Review the four plans, then select your starting point.</p>';}
const form=$('#application');
let step=0;
if(form){
 const fields=form.elements;
 const requested=new URLSearchParams(location.search).get('plan');
 if(plans.some(p=>p.id===requested)){fields.plan_id.value=requested;}
 planSummary(fields.plan_id.value);
 fields.plan_id.addEventListener('change',()=>{planSummary(fields.plan_id.value);const u=new URL(location.href);fields.plan_id.value?u.searchParams.set('plan',fields.plan_id.value):u.searchParams.delete('plan');history.replaceState(null,'',u);event('select_plan',{plan_id:fields.plan_id.value});});
 function conditional(){
  const rep=fields.applicant_type.value==='Manager'||fields.applicant_type.value==='Label';
  $('#representative-fields').hidden=!rep;fields.organization.disabled=!rep;fields.authority.disabled=!rep;fields.authority.required=rep;
  const transfer=fields.release_path.value.includes('transfer');$('#transfer-fields').hidden=!transfer;fields.current_distributor.disabled=!transfer;fields.transfer_issue.disabled=!transfer;
  const date=fields.release_date.value;$('#date-advice').hidden=!date||((new Date(date+'T12:00:00')-new Date())/86400000>=28);
 }
 ['applicant_type','release_path','release_date'].forEach(n=>fields[n].addEventListener('change',conditional));conditional();
 function validate(index){const box=$(`[data-step="${index}"]`);const inputs=[...box.querySelectorAll('input,select,textarea')].filter(e=>!e.disabled);const bad=inputs.find(e=>!e.checkValidity());if(bad){bad.reportValidity();bad.focus();return false;}return true;}
 function summary(){const d=new FormData(form);const p=plans.find(p=>p.id===d.get('plan_id'));const pairs=[['Selected plan',p.name+' , '+(p.price?formatPrice(p.price)+'/year':'Free')],['Applicant',d.get('applicant_type')],['Contact',d.get('contact_name')],['Email',d.get('email')],['Artist',d.get('artist_name')],['Location',[d.get('city'),d.get('region'),d.get('country')].join(', ')],['Music link',d.get('music_url')],['Project',d.get('release_path')],['Preferred date',d.get('release_date')||'Not specified'],['Rights status',d.get('rights_status')],['Main priority',d.get('priority_service')],['Goals',d.get('goals')]];$('#application-summary').innerHTML=pairs.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v||'Not supplied')}</dd></div>`).join('');}
 function show(index){step=index;all('[data-step]').forEach(d=>d.hidden=Number(d.dataset.step)!==index);all('[data-progress]').forEach(d=>{d.classList.toggle('active',Number(d.dataset.progress)<=index);if(Number(d.dataset.progress)===index)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current');});if(index===2)summary();const h=$(`[data-step="${index}"] h2`);h.tabIndex=-1;h.focus();event(index===0?'application_start':'application_step',{step:index,plan_id:fields.plan_id.value});}
 all('[data-next]').forEach(b=>b.addEventListener('click',()=>{if(validate(step))show(Number(b.dataset.next));}));all('[data-back]').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.back))));
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(step!==2){if(validate(step))show(step+1);return;}if(!validate(0)||!validate(1)||!validate(2))return;
  const message=$('#form-message');
  const ok=await sendForm(form,message,'Application received. Our team reviews every application and will come back to you by email.');
  if(ok){form.reset();planSummary('');conditional();show(0);}
 });
}
all('[data-simple-form]').forEach(f=>{
 const params=new URLSearchParams(location.search);if(params.has('topic')&&[...f.elements.topic.options].some(o=>o.value===params.get('topic')))f.elements.topic.value=params.get('topic');
 f.addEventListener('submit',async e=>{e.preventDefault();const msg=$('#simple-message');const ok=await sendForm(f,msg,f.dataset.simpleForm==='support'?'Support request received. The team will come back to you by email.':'Message received. We will come back to you by email.');if(ok)f.reset();});
});
