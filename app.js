import {plans,config} from './data.js';
import {esc,formatPrice} from './util.js';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
/* Swap-safe wiring (December 19, 2026): nav-persist.js swaps the page body
   during seamless navigation without re-running this module, and document
   itself is never replaced. Every handler is therefore delegated to
   document and every element is looked up at event time, so the single
   module load keeps working after any number of body swaps. One-time
   per-form setup is guarded by WeakSets and re-checked by a
   MutationObserver, so a form that arrives in a swapped page is still
   initialized exactly once. */
function event(name,params={}){document.dispatchEvent(new CustomEvent('rl1:analytics',{detail:{name,...params}}));}
// Mobile menu toggle (delegated; the button is replaced on every swap).
document.addEventListener('click',e=>{
 const menu=e.target.closest?e.target.closest('#menu'):null;
 if(!menu)return;
 const open=menu.getAttribute('aria-expanded')!=='true';
 menu.setAttribute('aria-expanded',String(open));
 $('#navigation')?.classList.toggle('open',open);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const menu=$('#menu');
 if(menu){menu.setAttribute('aria-expanded','false');$('#navigation')?.classList.remove('open');}
});
// FAQ search filter (delegated; input events bubble).
document.addEventListener('input',e=>{
 if(e.target.id!=='faq-search')return;
 const q=e.target.value.toLowerCase().trim();let count=0;
 all('.faq details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(q);if(!d.hidden)count++;});
 $('#faq-empty').hidden=count!==0;
});
// Plan link analytics (delegated).
document.addEventListener('click',e=>{
 const a=e.target.closest?e.target.closest('a[href*="/apply/?plan="]'):null;
 if(a)event('select_plan',{plan_id:new URL(a.href).searchParams.get('plan')});
});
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
function planSummary(id){const p=plans.find(p=>p.id===id);$('#selected-plan').innerHTML=p?`<h3>${p.name}</h3><div class="price">${formatPrice(p.price)}<span> / year</span></div><p>${p.description}</p><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>`:'<h3>Choose a plan</h3><p>Review the four plans, then select your starting point.</p>';}
// Application form (apply page). Step state is kept per form element so a
// swapped-in form starts clean and the live form keeps its place.
const appSeen=new WeakSet(), appState=new WeakMap();
const appStep=form=>appState.get(form)?.step||0;
function conditional(form){
 const fields=form.elements;
 const rep=fields.applicant_type.value==='Manager'||fields.applicant_type.value==='Label';
 $('#representative-fields').hidden=!rep;fields.organization.disabled=!rep;fields.authority.disabled=!rep;fields.authority.required=rep;
 const transfer=fields.release_path.value.includes('transfer');$('#transfer-fields').hidden=!transfer;fields.current_distributor.disabled=!transfer;fields.transfer_issue.disabled=!transfer;
 const date=fields.release_date.value;$('#date-advice').hidden=!date||((new Date(date+'T12:00:00')-new Date())/86400000>=28);
}
function validate(form,index){const box=$(`[data-step="${index}"]`);const inputs=[...box.querySelectorAll('input,select,textarea')].filter(e=>!e.disabled);const bad=inputs.find(e=>!e.checkValidity());if(bad){bad.reportValidity();bad.focus();return false;}return true;}
function summary(form){const d=new FormData(form);const p=plans.find(p=>p.id===d.get('plan_id'));const pairs=[['Selected plan',p.name+' , '+formatPrice(p.price)+'/year'],['Applicant',d.get('applicant_type')],['Contact',d.get('contact_name')],['Email',d.get('email')],['Artist',d.get('artist_name')],['Location',[d.get('city'),d.get('region'),d.get('country')].join(', ')],['Music link',d.get('music_url')],['Project',d.get('release_path')],['Preferred date',d.get('release_date')||'Not specified'],['Rights status',d.get('rights_status')],['Main priority',d.get('priority_service')],['Goals',d.get('goals')]];$('#application-summary').innerHTML=pairs.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v||'Not supplied')}</dd></div>`).join('');}
function show(form,index){appState.set(form,{step:index});all('[data-step]').forEach(d=>d.hidden=Number(d.dataset.step)!==index);all('[data-progress]').forEach(d=>{d.classList.toggle('active',Number(d.dataset.progress)<=index);if(Number(d.dataset.progress)===index)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current');});if(index===2)summary(form);const h=$(`[data-step="${index}"] h2`);h.tabIndex=-1;h.focus();event(index===0?'application_start':'application_step',{step:index,plan_id:form.elements.plan_id.value});}
function initApplication(form){
 if(appSeen.has(form))return;appSeen.add(form);
 const fields=form.elements;
 const requested=new URLSearchParams(location.search).get('plan');
 if(plans.some(p=>p.id===requested)){fields.plan_id.value=requested;}
 planSummary(fields.plan_id.value);
 conditional(form);
}
document.addEventListener('change',e=>{
 const form=e.target.closest?e.target.closest('#application'):null;
 if(!form)return;
 const fields=form.elements;
 if(e.target===fields.plan_id){planSummary(fields.plan_id.value);const u=new URL(location.href);fields.plan_id.value?u.searchParams.set('plan',fields.plan_id.value):u.searchParams.delete('plan');history.replaceState(null,'',u);event('select_plan',{plan_id:fields.plan_id.value});}
 else if(['applicant_type','release_path','release_date'].includes(e.target.name))conditional(form);
});
document.addEventListener('click',e=>{
 if(!e.target.closest)return;
 const form=e.target.closest('#application');
 if(!form)return;
 const next=e.target.closest('[data-next]');
 if(next&&form.contains(next)){if(validate(form,appStep(form)))show(form,Number(next.dataset.next));return;}
 const back=e.target.closest('[data-back]');
 if(back&&form.contains(back))show(form,Number(back.dataset.back));
});
// Simple forms (contact and support pages).
const simpleSeen=new WeakSet();
function initSimpleForm(f){
 if(simpleSeen.has(f))return;simpleSeen.add(f);
 const params=new URLSearchParams(location.search);
 if(params.has('topic')&&f.elements.topic&&[...f.elements.topic.options].some(o=>o.value===params.get('topic')))f.elements.topic.value=params.get('topic');
}
// Form submits (delegated; submit events bubble to document).
document.addEventListener('submit',async e=>{
 const form=e.target;
 if(form.id==='application'){
  e.preventDefault();
  const step=appStep(form);
  if(step!==2){if(validate(form,step))show(form,step+1);return;}
  if(!validate(form,0)||!validate(form,1)||!validate(form,2))return;
  const message=$('#form-message');
  const ok=await sendForm(form,message,'Application received. Our team reviews every application and will come back to you by email.');
  if(ok){form.reset();planSummary('');conditional(form);show(form,0);}
 }else if(form.matches&&form.matches('[data-simple-form]')){
  e.preventDefault();
  const msg=$('#simple-message');
  const ok=await sendForm(form,msg,form.dataset.simpleForm==='support'?'Support request received. The team will come back to you by email.':'Message received. We will come back to you by email.');
  if(ok)form.reset();
 }
});
// Initialize forms present at load, and any that a body swap brings in.
function initForms(){
 const form=$('#application');if(form)initApplication(form);
 all('[data-simple-form]').forEach(initSimpleForm);
}
initForms();
new MutationObserver(initForms).observe(document.documentElement,{childList:true,subtree:true});
