import {formatPrice} from './util.js';
import {plans,faq} from './data.js';
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label,secondary=false)=>`<a class="btn${secondary?' secondary':''}" href="${url}">${label}</a>`;
const title=(k,h,p)=>`<section class="page-top"><div class="wrap"><span class="kicker">${k}</span><h1>${h}</h1><p>${p}</p></div></section>`;
const section=(body,cls='')=>`<section class="section ${cls}"><div class="wrap">${body}</div></section>`;
const notice=`<div class="note"><strong>Terms in writing, before you sign.</strong> Full commercial terms for your plan are shared on acceptance, before anything is signed.</div>`;
export function planCards(){return `<div class="plans">${plans.map(p=>`<article class="plan ${p.id==='momentum'?'featured':''}"><h3>${p.name}</h3><p class="tag">${p.tag}</p><div class="price">${formatPrice(p.price)}<span> / year</span></div><small>Annual plan</small><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>${link('/apply/?plan='+p.id,'Apply for '+p.name,p.id!=='momentum')}</article>`).join('')}</div>`;}
export function comparison(){const rows=[['Annual subscription',...plans.map(p=>formatPrice(p.price))],['Primary artists per account','1','1','1','1'],['Artist portal access','Included on enrollment','Included on enrollment','Included on enrollment','Included on enrollment'],['Core distribution and reporting','Included*','Included*','Included*','Included*'],['Release readiness reviews per year','First-release technical review','1','2','4'],['RL1 Radio allowance per year','Not included','1 track, 7 days','2 tracks, 14 days each','4 tracks, 14 days each'],['Strategy sessions per year','Not included','Not included','2, 30 minutes each','4, 30 minutes each'],['Rollout checklists and results reviews','Not included','Not included','2 each per year','4 each per year'],['Available live opportunity consideration','Not included','Included','Included','Included'],['Support','Account and distribution email','Email','Email and scheduled sessions','Email, sessions, named coordinator'],['Paid ad spend, PR, creator fees','Separate scope','Separate scope','Separate scope','Separate scope'],['Royalty share and deductions','In your plan terms','In your plan terms','In your plan terms','In your plan terms'],['Release and catalog limits','Set in your plan terms','Set in your plan terms','Set in your plan terms','Set in your plan terms']];return `<div class="table-wrap"><table><caption>Annual benefits. Higher tier quantities replace lower tier quantities. Allowances are per subscription year and are not cumulative.</caption><thead><tr><th scope="col">Benefit</th>${plans.map(p=>`<th scope="col">${p.name}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div><p class="offering">*Core distribution and reporting are included in every plan. Release and catalog scope are set in your plan terms, shared on acceptance.</p>`;}
const cta=()=>`<section class="cta"><div class="wrap"><h2>Put a plan behind<br>your next release.</h2>${link('/plans/','Find your plan')}</div></section>`;
const ecosystem=()=>section(`<div class="section-header"><div><span class="kicker">The RockLan One connection</span><h2>Your release.<br>A connected ecosystem.</h2></div><p>Distribution within RockLan One Marketing Agency, connected to platforms that support independent music and culture.</p></div><div class="grid3"><article class="feature"><div class="label">RL1 RADIO</div><h3>Take the record beyond the apps.</h3><p>Defined rotation campaigns on paid plans, with broadcast-ready music and a confirmed schedule.</p><a class="text-link" href="https://www.rl1radio.com/" target="_blank" rel="noopener">Explore RL1 Radio</a></article><article class="feature"><div class="label">PRIORITY PLAYLIST</div><h3>Connect your music to the stage.</h3><p>Consideration for available SoundStage opportunities in selected cities. Selection and event terms apply.</p><a class="text-link" href="https://www.priorityplaylist.com/" target="_blank" rel="noopener">Explore Priority Playlist</a></article><article class="feature"><div class="label">ROCKLAN ONE MAGAZINE</div><h3>Give the music a bigger story.</h3><p>Explore separately scoped interviews, editorial opportunities, and advertising. A distribution plan does not guarantee a feature.</p><a class="text-link" href="https://www.rocklanone.com/" target="_blank" rel="noopener">Explore RockLan One</a></article></div>`,'ecosystem');
const faqMarkup=(items)=>items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const home=()=>`<section class="hero"><div class="wrap hero-grid"><div><span class="kicker">Independent music distribution</span><h1>Your music.<br>Your vision.<br><span>Your next move.</span></h1><p class="lead">Release your music with RockLan One Distribution. Distribution, release support, RL1 Radio rotation, and live opportunities, with a plan that fits your next stage.</p><div class="actions">${link('/plans/','Compare the four plans')}${link('/how-it-works/','See how it works',true)}</div><small>$99/year, $500/year, $1,500/year, or $3,000/year.<br>Applications reviewed. No payment to apply.</small></div><div class="visual" aria-label="Concept record sleeve reading Be Heard Everywhere"><div class="record"></div><div class="sleeve"><div class="brand">ROCKLAN ONE<span>DISTRIBUTION</span></div><div class="sleeve-title">Be heard.<br><span>Everywhere.</span></div><div class="sleeve-footer"><span>INDEPENDENT<br>BY DESIGN.</span><span>MUSIC.<br>WITH A PLAN.</span></div></div><div class="visual-caption">A platform within RockLan One Marketing Agency.</div></div></div></section><div class="strip"><div class="wrap"><span><strong>Distribution</strong> for independent artists</span><span><strong>Radio</strong> on defined paid plans</span><span><strong>Live</strong> opportunities as available</span><span><strong>Support</strong> with a clear scope</span></div></div>${section(`<div class="section-header"><div><span class="kicker">More around the release</span><h2>Get the music out.<br>Build what comes next.</h2></div><p>Built with independent Hip-Hop and R&amp;B artists in mind. Choose the level of planning and support your project needs.</p></div><div class="grid3"><article class="feature"><div class="label">DISTRIBUTE</div><h3>A foundation for your catalog.</h3><p>Prepare your release, organize its information, and reach digital music services through the distribution platform.</p></article><article class="feature"><div class="label">DEVELOP</div><h3>A clearer release strategy.</h3><p>Paid plans add defined readiness reviews, radio campaigns, and scheduled planning support. Know what you receive before you enroll.</p></article><article class="feature"><div class="label">CONNECT</div><h3>Opportunities around your music.</h3><p>Connect with the RockLan One ecosystem, including RL1 Radio and available Priority Playlist SoundStage opportunities.</p></article></div>`)}${section(`<div class="section-header"><div><span class="kicker">Four plans. One next step.</span><h2>Choose your starting point.</h2></div><p>Start with distribution or add a defined layer of support around your release. Compare the scope before you apply.</p></div>${planCards()}${notice}<a class="text-link" href="/plans/">See the complete plan comparison</a>`)}${section(`<div class="bands"><div><span class="kicker">Service with a clear scope</span><h2 class="big">Know what is included.<br>Know what comes next.</h2></div><div class="rows"><article><h3>Platform access and human support serve different needs.</h3><p>Your distribution account handles release delivery and reporting. RockLan One provides the reviews, sessions, and radio benefits assigned to your plan.</p></article><article><h3>Opportunity is not a guaranteed outcome.</h3><p>Live stages and editorial selections depend on availability and fit. No plan promises streams, charts, revenue, or a performance booking.</p></article><article><h3>Big campaigns deserve their own scope.</h3><p>Advertising, creator collaborations, PR, video production, and magazine advertising are quoted separately through RockLan One Marketing Agency.</p></article></div></div>`)}${ecosystem()}${section(`<div class="section-header"><div><span class="kicker">A clear path to release</span><h2>From plan to platform.</h2></div>${link('/how-it-works/','Explore the process',true)}</div><div class="steps"><article class="step"><h3>Choose and apply</h3><p>Select your plan and share your artist profile, music, and next release goal.</p></article><article class="step"><h3>Review the terms</h3><p>Our team reviews the fit. Accepted artists receive a written service scope and commercial terms.</p></article><article class="step"><h3>Prepare and release</h3><p>Complete onboarding and prepare cleared audio, artwork, credits, and the release timeline.</p></article><article class="step"><h3>Activate and review</h3><p>Use included plan benefits, track delivery, and review confirmed reporting as it becomes available.</p></article></div>`)}${section(`<div class="section-header"><div><span class="kicker">Before you apply</span><h2>The details matter.</h2></div></div><div class="faq">${faqMarkup([faq[1],faq[5],faq[7],faq[11]])}</div><a class="text-link" href="/faq/">Read all frequently asked questions</a>`)}${cta()}`;
const plansPage=()=>title('Plans and annual pricing','Four plans.<br>A clearer release path.','Choose your level of support. Each application keeps your selected plan attached from the first step through review.')+section(`${planCards()}${notice}${comparison()}`)+section(`<div class="bands"><div><span class="kicker">Before enrollment</span><h2>See the whole offer.</h2><p class="lead" style="margin-top:23px">The annual price is one part of the decision. Your written offer must explain the money terms, account limits, and service boundaries.</p></div><div class="notice-list"><div><strong>Commercial terms</strong><p>Artist royalty share, deductions, payout timing, annual renewal, cancellation, refund policy, and catalog treatment.</p></div><div><strong>Included services</strong><p>Annual allowances, eligible tracks, radio scheduling and spin frequency, session length, preparation requirements, and benefit expiry.</p></div><div><strong>Separate services</strong><p>Multi-artist catalogs, advertising spend, creator fees, PR campaigns, magazine advertising, video production, and event-specific costs.</p></div></div></div>`)+cta();
const services=()=>title('Distribution and artist services','The infrastructure.<br>The support.<br>The next opportunity.','A distribution account and a marketing campaign do different jobs. Here is how RockLan One Distribution connects the work.')+section(`<div class="bands"><div><span class="kicker">Distribution foundation</span><h2>Your music,<br>prepared for release.</h2></div><div class="rows"><article><h3>Delivery and release information</h3><p>Organize artist profiles, release titles, credits, identifiers, artwork, and cleared audio for digital delivery. Final stores and available features depend on the configured distribution account.</p></article><article><h3>Reporting and accounting</h3><p>Use available platform tools to review activity and royalty statements. Analytics are not a payment balance. Confirmed funds, deductions, and payout conditions follow your written agreement.</p></article><article><h3>Catalog transfers</h3><p>Request a migration review before removing releases from your current distributor. Matching identifiers and assets support continuity, while stores control matching and history.</p></article></div></div>`)+section(`<div class="section-header"><div><span class="kicker">RockLan One services</span><h2>Defined support.<br>Measurable delivery.</h2></div><p>Paid plan benefits focus on work the team can schedule and record.</p></div><div class="grid3"><article class="feature"><h3>Release readiness reviews</h3><p>Review the submitted metadata, artwork readiness, links, and timing. Identify corrections before delivery. Annual review quantities vary by plan.</p></article><article class="feature"><h3>RL1 Radio campaigns</h3><p>One track for seven days on Foundation. Two tracks for fourteen days each on Momentum. Four tracks for fourteen days each on Signature. Spin frequency is confirmed with the station when your campaign is booked.</p></article><article class="feature"><h3>Planning and results reviews</h3><p>Momentum and Signature add scheduled strategy sessions, rollout checklists, and results reviews for supported releases.</p></article></div>${notice}`)+section(`<div class="bands"><div><span class="kicker">Available by separate scope</span><h2>Build a campaign<br>around the record.</h2><p style="margin-top:23px">RockLan One Marketing Agency can develop a broader campaign around your goals, assets, timeline, and budget.</p>${link('/contact/?topic=campaign','Discuss a campaign')}</div><div class="rows"><article><h3>Marketing and audience development</h3><p>Social amplification strategy, content direction, creator collaboration planning, and campaign coordination. Media spend and third-party costs are quoted separately.</p></article><article><h3>Media and storytelling</h3><p>Publicity, press materials, interview coordination, editorial opportunities, and magazine advertising receive an agreed scope. Editorial selection is not guaranteed.</p></article><article><h3>Additional platform services</h3><p>Publishing administration, Content ID, cover licensing, chart registration, and promotional tools must be checked for availability, eligibility, and separate terms before activation.</p></article></div></div>`)+ecosystem()+cta();
const how=()=>title('How it works','A release process<br>you can follow.','Choose a plan, confirm the terms, then prepare your music and activate the support included in your agreement.')+section(`<div class="prose"><h2>Choose your plan and apply</h2><p>Apply as an artist, manager, or label. Tell us which artist the application covers, share one strong music link, and identify whether your project is a new release or a catalog transfer. There is no application fee.</p><h2>Receive a project review</h2><p>The team reviews readiness and fit. If more information is needed, you receive a request. An application is not an acceptance or a release booking.</p><h2>Confirm your agreement and enrollment</h2><p>Before signing or paying, receive the selected plan, price, royalty share, deductions, release allowance, benefit scope, service term, renewal behavior, cancellation, and catalog exit details. Set up payout and identity information only through the approved secure provider. Once accepted and enrolled, you'll receive access to your artist portal to manage releases and view reporting.</p><h2>Prepare the release</h2><p>Use the distribution portal for final audio, artwork, credits, artist identifiers, explicit-content information, rights evidence, and release details. Plan for at least four weeks with a complete and cleared submission. Corrections can require a revised date.</p><h2>Coordinate any catalog transfer</h2><p>Retain existing ISRCs for the same recordings, matching metadata, original release dates, and source assets where applicable. Confirm the migration sequence before taking down current versions.</p><h2>Activate included plan benefits</h2><p>Request a supported release review or strategy session where included. Supply broadcast-ready audio for radio. Confirm campaign start and end dates, track eligibility, and the approved schedule. Review available live opportunity invitations against their event terms.</p><h2>Check delivery and reporting</h2><p>Verify live store links and correct artist profiles. Review activity as platforms report it. Store earnings arrive after listening activity, and confirmed payout availability follows your agreement. Supported results reviews cover available data without promising a commercial outcome.</p><div class="actions">${link('/apply/','Start your application')}${link('/support/','Existing artist support',true)}</div></div>`)+cta();
const about=()=>title('About RockLan One Distribution','Independent music.<br>Connected support.','The music distribution and artist services platform within RockLan One Marketing Agency, based in Atlanta.')+section(`<div class="bands"><div><span class="kicker">Our role</span><h2>Give the release<br>a stronger foundation.</h2></div><div class="rows"><article><h3>Built around independent artists</h3><p>RockLan One Distribution connects distribution with the agency's experience in music marketing, artist development, media, radio programming, and live events, with an initial focus on Hip-Hop and R&amp;B.</p></article><article><h3>A joint venture with Too Lost</h3><p>RockLan One Distribution is a joint venture between RockLan One and Too Lost, pairing Too Lost's distribution infrastructure with RockLan One's plan-specific artist support.</p></article><article><h3>Support that can be understood</h3><p>Artists should know the difference between platform tools, scheduled human support, and an opportunity that depends on selection. Our plans make those boundaries visible before an application.</p></article></div></div>`)+ecosystem()+cta();
const input=(name,label,type='text',required=true,extra='')=>`<div class="field"><label for="${name}">${label}${required?' <span aria-hidden="true">*</span>':''}</label><input id="${name}" name="${name}" type="${type}" ${required?'required':''} ${extra}></div>`;
const select=(name,label,options,required=true)=>`<div class="field"><label for="${name}">${label}${required?' <span aria-hidden="true">*</span>':''}</label><select id="${name}" name="${name}" ${required?'required':''}><option value="">Choose an option</option>${options.map(x=>Array.isArray(x)?`<option value="${x[0]}">${x[1]}</option>`:`<option>${x}</option>`).join('')}</select></div>`;
const text=(name,label,required=true)=>`<div class="field"><label for="${name}">${label}${required?' <span aria-hidden="true">*</span>':''}</label><textarea id="${name}" name="${name}" ${required?'required':''} maxlength="2500"></textarea></div>`;
const contactFields=()=>input('contact_name','Contact name','text',true,'autocomplete="name" maxlength="120"')+input('email','Email address','email',true,'autocomplete="email" maxlength="254"')+input('phone','Phone number','tel',false,'autocomplete="tel" maxlength="40"')+input('artist_name','Artist or project name','text',true,'maxlength="160"');
const apply=()=>title('Distribution application','Your next move<br>starts here.','Choose your plan and share your project. No payment is collected when you apply. Fields marked with an asterisk are required.')+section(`<div class="form-layout"><div><div class="progress" aria-label="Application steps"><span class="active" data-progress="0">Plan and artist</span><span data-progress="1">Release and goals</span><span data-progress="2">Review</span></div><form id="application" class="form-panel" action="https://rocklan-forms.rocklanone.workers.dev/" method="POST"><input type="hidden" name="_subject" value="RockLan One Distribution: Distribution Application"><div class="hidden" aria-hidden="true"><label>Leave blank<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div><div data-step="0"><h2>Choose a plan. Introduce the artist.</h2><p>You can change the plan before you finish. One primary artist per account. Multi-artist requests receive a separate review.</p>${select('plan_id','Selected annual plan',plans.map(p=>[p.id,p.name+' , '+formatPrice(p.price)+'/year']))}${select('applicant_type','I am applying as',['Artist','Manager','Label'])}<div class="form-grid">${contactFields()}</div><div id="representative-fields" hidden>${input('organization','Management or label name','text',false,'maxlength="160"')}<label class="check"><input type="checkbox" name="authority" id="authority"><span>I am authorized to discuss this artist's distribution and services.</span></label></div><div class="form-grid">${input('city','City','text',true,'autocomplete="address-level2" maxlength="100"')}${input('region','State or region','text',true,'autocomplete="address-level1" maxlength="100"')}${input('country','Country','text',true,'autocomplete="country-name" maxlength="100"')}${select('genre','Primary genre',['Hip-Hop','R&B','Hip-Hop and R&B','Pop','Rock','Other'])}</div>${input('profile_url','Artist profile or website','url',false,'placeholder="https://" maxlength="2048"')}${select('age_status','Age and authority',['I am 18 or older','An authorized adult will handle enrollment'])}<div class="form-actions"><span></span><button class="btn" type="button" data-next="1">Continue to release details</button></div></div><div data-step="1" hidden><h2>Tell us about the next release.</h2><p>Share links at this stage. Final audio, artwork, rights documents, and payout details belong in secure onboarding after acceptance.</p>${input('music_url','Music link','url',true,'placeholder="https://" maxlength="2048"')}<small>Use a playable streaming or private listening link. Check that reviewers can open it.</small><div class="form-grid">${select('release_path','Project type',['New release','Catalog transfer','New release and catalog transfer','Planning my first release'])}${select('release_type','Next release format',['Single','EP','Album','Catalog only','Not decided'])}${input('release_date','Preferred release date','date',false)}${input('catalog_count','Number of existing releases','number',false,'min="0" max="100000" step="1"')}</div><p id="date-advice" class="note" hidden>That date is less than four weeks away. Your application can still be reviewed, but the preferred date may need to change.</p><div id="transfer-fields" hidden>${input('current_distributor','Current distributor','text',true,'maxlength="120"')}${select('transfer_issue','Any active distributor or rights issue?',['No known issue','Yes, I need to discuss it','Not sure'])}</div>${select('rights_status','Do you control the rights needed to release the music?',['Yes, all rights are cleared','Some licenses or permissions are pending','I need help understanding the requirements'])}${text('goals','What would make this plan useful for your next release?')}${select('priority_service','Main priority',['Distribution','Release planning','RL1 Radio','Available live opportunities','Catalog transfer','Broader marketing campaign'])}${select('referral_source','How did you hear about us?',['RockLan One','RL1 Radio','Priority Playlist','Instagram','Search','Studio or manager referral','Other'],false)}<div class="form-actions"><button class="btn secondary" type="button" data-back="0">Back</button><button class="btn" type="button" data-next="2">Review application</button></div></div><div data-step="2" hidden><h2>Review your selected plan and details.</h2><p>Confirm the annual price and the information you would send. Applying does not enroll you or create a payment obligation.</p><dl id="application-summary" class="summary-list"></dl><label class="check"><input type="checkbox" name="application_consent" required><span>I confirm the information is accurate and authorize a response about this application. I have read the <a href="/privacy/" target="_blank">privacy notice</a>. This is not a distribution agreement.</span></label><label class="check"><input type="checkbox" name="marketing_opt_in"><span>Send me optional RockLan One news and opportunities. I can unsubscribe. This is not required to apply.</span></label><div class="cf-turnstile" data-sitekey="0x4AAAAAAGmgC8GQ9H78-NOM" style="margin:16px 0"></div><div class="note">Submitting sends your application to the RockLan One Distribution team for review. No payment is collected when you apply.</div><div class="form-actions"><button class="btn secondary" type="button" data-back="1">Edit details</button><button class="btn" type="submit">Submit application</button></div></div><div id="form-message" role="status" aria-live="polite"></div></form></div><aside class="sidebar" aria-label="Selected plan summary"><span class="kicker">Your selected plan</span><div id="selected-plan"><h3>Choose a plan</h3><p>Plan details appear here.</p></div><small>No application fee. No payment collected here. Acceptance and enrollment are separate steps.</small></aside></div>`);
const simpleForm=(kind)=>{let support=kind==='support';return title(support?'Artist support':'Contact the team',support?'Keep your release<br>moving forward.':'Let us build<br>the right conversation.',support?'Existing artist or applicant? Tell us what needs attention. Never send passwords, bank details, tax IDs, or identity documents through this form.':'Questions about a plan, a catalog, or a larger campaign? Select the topic so the request reaches the right workflow.')+section(`<div class="form-layout"><form id="${kind}-form" data-simple-form="${kind}" class="form-panel" action="https://rocklan-forms.rocklanone.workers.dev/" method="POST"><input type="hidden" name="_subject" value="RockLan One Distribution: ${kind==='support'?'Support Request':'Contact Message'}"><div class="hidden" aria-hidden="true"><label>Leave blank<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div><h2>${support?'Request artist support':'Send an inquiry'}</h2><p>Fields marked with an asterisk are required.</p><div class="form-grid">${input('contact_name','Contact name','text',true,'autocomplete="name" maxlength="120"')}${input('email','Email address','email',true,'autocomplete="email" maxlength="254"')}${input('artist_name','Artist or organization','text',true,'maxlength="160"')}${select('plan_id',support?'Current or requested plan':'Plan of interest',[...plans.map(p=>[p.id,p.name+' , '+formatPrice(p.price)+'/year']),['unsure','Not sure']])}</div>${support?select('topic','Support topic',['Application status','Release delivery','Wrong artist profile','Catalog transfer','Radio campaign','Strategy session','Royalty statement','Payout issue','Account access','Cancellation or renewal','Rights dispute','Other']):select('topic','Inquiry topic',[['plans','Plan question'],['label','Multi-artist label or catalog'],['campaign','Marketing campaign'],['partnership','Business partnership'],['other','Other']])}${support?input('release_url','Release link or identifier','text',false,'maxlength="2048"'):''}${text('message',support?'What happened, and what outcome do you need?':'Tell us about your project or question')}<label class="check"><input type="checkbox" name="application_consent" required><span>I authorize a response to this request and have read the <a href="/privacy/">privacy notice</a>.</span></label><div class="cf-turnstile" data-sitekey="0x4AAAAAAGmgC8GQ9H78-NOM" style="margin:16px 0"></div><div class="form-actions"><button class="btn" type="submit">Send ${support?'support request':'inquiry'}</button></div><div role="status" aria-live="polite" id="simple-message"></div></form><aside class="sidebar"><h3>Reach RockLan One</h3><p style="margin-top:18px"><a class="text-link" href="mailto:Info@RockLanOne.com">Info@RockLanOne.com</a></p><p>Atlanta, Georgia</p><p>${support?'Include the artist, release title, and existing request reference where available.':'For distribution review, the application captures your selected plan and release details.'}</p>${link(support?'/how-it-works/':'/apply/',support?'How enrollment and portal access work':'Apply for distribution',true)}</aside></div>`);};
const privacy=()=>title('Privacy Policy','How we handle<br>your information.','Last updated December 2026.')+section(`<div class="prose"><h2>What we collect</h2><p>When you use a form on this site, we collect the information you submit, such as your name, email address, phone number, city and state, social profiles, music links, and details about your catalog and releases. This site also uses Google Analytics, which collects standard usage information such as pages visited, device and browser type, and approximate location.</p><h2>How we use it</h2><p>We use form submissions only to review applications, respond to messages, and provide our services. We use analytics information to understand how the site is used and to improve it.</p><h2>What we do not do</h2><p>We do not sell your personal information. We do not share it with third parties except service providers that operate this site and our forms, and only as needed to run them.</p><h2>Your choices</h2><p>You can ask us at any time what information we hold about you, and ask us to correct or delete it, by emailing <a href="mailto:Info@RockLanOne.com">Info@RockLanOne.com</a>.</p><h2>Contact</h2><p>Questions about this policy go to <a href="mailto:Info@RockLanOne.com">Info@RockLanOne.com</a>.</p></div>`);
const terms=()=>title('Terms of Use','Understand the offer<br>before enrollment.','Last updated December 2026.')+section(`<div class="prose"><h2>About this site</h2><p>This website describes the music distribution and artist services offered by RockLan One Distribution, a joint venture between RockLan One and Too Lost. The information here is general and may change as services and plans are updated.</p><h2>Applications</h2><p>Submitting an application does not guarantee acceptance, and it does not create an agreement between you and RockLan One Distribution. Services are provided only under a separate written agreement, which sets out the plan, the commercial terms, and the responsibilities of each side. Full commercial terms for your plan are shared on acceptance, before anything is signed.</p><h2>Your music</h2><p>You keep ownership of your music. Nothing on this site transfers any rights in your recordings or compositions to us.</p><h2>Accuracy</h2><p>We work to keep this site accurate and current, but platform features, store counts, and timelines can change, and specific commitments are made only in a signed agreement.</p><h2>Contact</h2><p>Questions about these terms go to <a href="mailto:Info@RockLanOne.com">Info@RockLanOne.com</a>.</p></div>`);
export const pages={
 '/':{title:'Independent Music Distribution and Artist Support',description:'RockLan One Distribution connects music distribution with release support, RL1 Radio, and available live opportunities. Explore four annual plans.',render:home},
 '/plans/':{title:'Plans, $99, $500, $1,500 and $3,000 Per Year',description:'Compare four RockLan One Distribution distribution plans, with defined release reviews, radio campaigns, and artist support.',render:plansPage},
 '/services/':{title:'Music Distribution, Radio and Release Support',description:'Explore distribution, release readiness reviews, RL1 Radio campaigns, strategy sessions, and separately scoped marketing services.',render:services},
 '/how-it-works/':{title:'How Music Distribution and Onboarding Work',description:'Follow the process from selecting a plan and applying to onboarding, release preparation, delivery, and royalty reporting.',render:how},
 '/about/':{title:'About RockLan One Distribution',description:'Music distribution and artist services within RockLan One Marketing Agency in Atlanta, built around independent artists.',render:about},
 '/apply/':{title:'Apply for Music Distribution',description:'Choose your annual plan and share your artist profile, music, and next release goal. No payment to apply.',render:apply},
 '/contact/':{title:'Contact and Campaign Inquiries',description:'Ask about a distribution plan, multi-artist catalog, marketing campaign, or business partnership.',render:()=>simpleForm('contact')},
 '/support/':{title:'Artist and Application Support',description:'Request help with distribution applications, releases, radio campaigns, royalty reporting, or account access.',render:()=>simpleForm('support')},
 '/faq/':{title:'Music Distribution Frequently Asked Questions',description:'Answers about ownership, annual plans, royalties, transfers, radio campaigns, and performance opportunities.',render:()=>title('Frequently asked questions','Know the details.<br>Make your next move.','Ownership, plans, reporting, radio, transfers, and opportunities. Search the questions below.')+section(`<div class="faq"><label class="sr-only" for="faq-search">Search frequently asked questions</label><input class="search" id="faq-search" type="search" placeholder="Search questions, such as radio or royalties">${faqMarkup(faq)}<p id="faq-empty" hidden>No matching questions. Try a shorter search or contact the team.</p></div>`)+cta()}, '/privacy/':{title:'Privacy Policy',description:'How RockLan One Distribution collects and uses information submitted through this website.',render:privacy},
 '/terms/':{title:'Terms of Use',description:'The terms that govern use of the RockLan One Distribution website.',render:terms}
};
export function header(route){return `<a class="skip" href="#main">Skip to content</a><header class="header"><div class="wrap nav"><a class="brand" href="/" aria-label="RockLan One Distribution home">ROCKLAN ONE<span>DISTRIBUTION</span></a><button class="menu" id="menu" aria-expanded="false" aria-controls="navigation">Menu</button><nav class="navlinks" id="navigation" aria-label="Main navigation">${[['/plans/','Plans'],['/services/','Services'],['/how-it-works/','How it works'],['/about/','About'],['/faq/','FAQ']].map(([u,t])=>`<a href="${u}" ${u===route?'aria-current="page"':''} ${t==='About'?'class="optional"':''}>${t}</a>`).join('')}${link('/apply/','Apply now')}</nav></div></header>`;}
export function footer(){return `<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="/">ROCKLAN ONE<span>DISTRIBUTION</span></a><p>Music distribution and artist services within RockLan One Marketing Agency.<br>Atlanta, Georgia.</p><a class="text-link" href="mailto:Info@RockLanOne.com">Info@RockLanOne.com</a></div><div class="footer-links"><strong>Find your next step</strong><a href="/plans/">Compare plans</a><a href="/services/">Explore services</a><a href="/how-it-works/">How it works</a><a href="/apply/">Apply for distribution</a></div><div class="footer-links"><strong>Connect and get support</strong><a href="/contact/">Contact the team</a><a href="/support/">Artist support</a><a href="/faq/">Frequently asked questions</a><a href="https://www.instagram.com/rocklanone/" target="_blank" rel="noopener">Instagram</a></div></div><div class="footer-ecosystem">Part of the RockLan One ecosystem: <a href="https://www.rocklanone.com/">RockLanOne.com</a> &nbsp; <a href="https://www.rl1radio.com/">RL1 Radio</a> &nbsp; <a href="https://www.priorityplaylist.com/">Priority Playlist SoundStage</a> &nbsp; <a href="https://www.toolost.com/">Too Lost</a></div><div class="footer-bottom"><span>© 2026 RockLan One. Powered By RockLan One.</span><span><a href="/privacy/">Privacy Policy</a> &nbsp; <a href="/terms/">Terms</a></span></div></div></footer>`;}

/* RL1 Radio persistent player, staged December 19, 2026. The same player block that runs on rl1radio.com (see the analysis in ~/workspace/proactivity/rl1-bottom-player-analysis-dec19.md), with its cover and show artwork paths made absolute because these pages live in subdirectories. The page shell must print rl1Player() followed by <script src="/nav-persist.js"></script> immediately before the app.js module tag, exactly as staged in the static pages. */
export function rl1Player(){return `<!-- RL1 persistent player -->
<style>
  body{padding-bottom:106px}
  body:has(#rl1-mini.rl1-hidden){padding-bottom:0}
  #rl1-mini{position:fixed;left:0;right:0;bottom:0;z-index:999;background:rgba(8,8,10,.97);border-top:2px solid #d21f3c;font-family:inherit}
  .rl1p-bar{display:flex;align-items:center;gap:12px;padding:10px 16px;max-width:1440px;margin:0 auto}
  #rl1-mini-play{width:48px;height:48px;border-radius:50%;border:none;background:#d21f3c;color:#fff;font-size:17px;line-height:1;cursor:pointer;flex:none;display:flex;align-items:center;justify-content:center}
  #rl1-mini-play:hover{background:#b51630}
  #rl1-mini-cover{width:52px;height:52px;border-radius:6px;object-fit:cover;background:#1a1a1e;flex:none}
  #rl1-mini-meta{min-width:0;flex:1}
  #rl1-mini-track{margin:0;font-size:1rem;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #rl1-mini-track .artist{color:#c9bcb4;font-weight:400}
  .rl1p-showline{margin:3px 0 0;display:flex;align-items:center;gap:8px;font-size:.8rem;color:#c9bcb4;white-space:nowrap;overflow:hidden}
  .rl1p-dot{width:6px;height:6px;border-radius:50%;background:#d21f3c;animation:rl1pulse 1.2s ease-in-out infinite;flex:none}
  @keyframes rl1pulse{0%,100%{opacity:1}50%{opacity:.25}}
  .rl1p-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px;flex:none}
  .rl1p-eq i{width:3px;height:100%;background:#e3c98a;transform-origin:bottom;transform:scaleY(.3)}
  #rl1-mini.rl1-playing .rl1p-eq i{animation:rl1eq 1s ease-in-out infinite}
  #rl1-mini.rl1-playing .rl1p-eq i:nth-child(2){animation-delay:.25s}
  #rl1-mini.rl1-playing .rl1p-eq i:nth-child(3){animation-delay:.5s}
  #rl1-mini.rl1-playing .rl1p-eq i:nth-child(4){animation-delay:.12s}
  @keyframes rl1eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
  .rl1p-onair{color:#e3c98a;font-size:.66rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;flex:none}
  #rl1-mini-show{color:#f5f0ea;font-weight:600;overflow:hidden;text-overflow:ellipsis}
  .rl1p-btn{flex:none;display:inline-flex;align-items:center;gap:7px;background:transparent;border:1px solid rgba(255,255,255,.35);color:#f5f0ea;border-radius:999px;padding:8px 13px;font-size:.8rem;font-weight:700;cursor:pointer;font-family:inherit}
  .rl1p-btn:hover{background:#fff;color:#000;border-color:#fff}
  .rl1p-btn svg{width:15px;height:15px;flex:none}
  .rl1p-pop{position:absolute;right:16px;bottom:calc(100% + 10px);width:min(380px,calc(100vw - 32px));max-height:min(60vh,480px);overflow-y:auto;background:#171216;border:1px solid rgba(255,255,255,.16);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:8px;display:none;z-index:1000;text-align:left}
  .rl1p-pop.open{display:block}
  .rl1p-pop h3{margin:10px 12px 8px;font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:#c9bcb4}
  .rl1p-item{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 10px;border:1px solid transparent;border-radius:9px;background:transparent;color:#f5f0ea;cursor:pointer;font-family:inherit}
  .rl1p-item:hover{background:rgba(255,255,255,.07)}
  .rl1p-item.on{border-color:#d21f3c;background:rgba(255,255,255,.05)}
  .rl1p-item img{width:44px;height:44px;border-radius:6px;object-fit:cover;flex:none}
  .rl1p-item .nm{margin:0;font-size:.92rem;font-weight:700}
  .rl1p-item .tm{margin:2px 0 0;font-size:.74rem;color:#c9bcb4;line-height:1.45}
  .rl1p-item .st{margin-left:auto;font-size:.64rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#e3c98a;white-space:nowrap}
  .rl1p-volpop{width:min(250px,calc(100vw - 32px));padding:14px 16px}
  .rl1p-vol-row{display:flex;align-items:center;gap:12px}
  .rl1p-vol-mute{flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:transparent;color:#f5f0ea;cursor:pointer}
  .rl1p-vol-mute:hover{background:#fff;color:#000;border-color:#fff}
  .rl1p-vol-mute svg{width:17px;height:17px}
  #rl1-vol-slider{flex:1;min-width:0;margin:0;accent-color:#d21f3c;cursor:pointer}
  .rl1p-vol-x{display:none}
  #rl1-mini.rl1-muted .rl1p-vol-x{display:block}
  #rl1-mini.rl1-muted .rl1p-vol-waves{display:none}
  #rl1-mini-tab{display:none;position:absolute;right:16px;bottom:12px;background:#d21f3c;color:#fff;border:none;border-radius:999px;padding:9px 16px;font-size:.8rem;font-weight:800;letter-spacing:.08em;cursor:pointer;font-family:inherit;box-shadow:0 6px 20px rgba(0,0,0,.5)}
  #rl1-mini.rl1-hidden{background:transparent;border-top:none}
  #rl1-mini.rl1-hidden .rl1p-bar,#rl1-mini.rl1-hidden .rl1p-pop{display:none}
  #rl1-mini.rl1-hidden #rl1-mini-tab{display:inline-flex;align-items:center;gap:7px}
  @media (max-width:640px){
    .rl1p-btn .lbl{display:none}
    .rl1p-btn{padding:8px 10px}
    .rl1p-onair{display:none}
    #rl1-mini-cover{width:44px;height:44px}
    #rl1-mini-track{font-size:.9rem}
    .rl1p-bar{gap:9px;padding:9px 12px}
  }
</style>
<div id="rl1-mini" role="region" aria-label="RockLan One Radio player">
  <div class="rl1p-bar">
    <button id="rl1-mini-play" aria-label="Play RockLan One Radio live stream">&#9654;</button>
    <img id="rl1-mini-cover" src="/rocklan-one-radio-og-image.jpg" alt="Cover art for the song now playing on RockLan One Radio" width="1200" height="559" loading="lazy" decoding="async">
    <div id="rl1-mini-meta">
      <p id="rl1-mini-track">Press play to listen live</p>
      <p class="rl1p-showline"><span class="rl1p-dot" aria-hidden="true"></span><span class="rl1p-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="rl1p-onair">On Air Now</span><span id="rl1-mini-show"></span></p>
    </div>
    <button class="rl1p-btn" id="rl1-mini-sched" type="button" aria-expanded="false" aria-label="Today's Shows schedule"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="3.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="3.5" cy="18" r="1" fill="currentColor" stroke="none"/></svg><span class="lbl">Today's Shows</span></button>
    <button class="rl1p-btn" id="rl1-mini-volbtn" type="button" aria-expanded="false" aria-label="Volume"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path class="rl1p-vol-waves" d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path class="rl1p-vol-waves" d="M15.54 8.46a5 5 0 0 1 0 7.07"/><line class="rl1p-vol-x" x1="23" y1="9" x2="17" y2="15"/><line class="rl1p-vol-x" x1="17" y1="9" x2="23" y2="15"/></svg><span class="lbl">Volume</span></button>
    <button class="rl1p-btn" id="rl1-mini-hide" type="button" aria-label="Hide player"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg><span class="lbl">Hide</span></button>
  </div>
  <div class="rl1p-pop" id="rl1-pop-sched" role="dialog" aria-label="Today's Shows">
    <h3>Today's Shows</h3>
    <div id="rl1-sched-list"></div>
  </div>
  <div class="rl1p-pop rl1p-volpop" id="rl1-pop-vol" role="dialog" aria-label="Volume">
    <div class="rl1p-vol-row">
      <button class="rl1p-vol-mute" id="rl1-vol-mute" type="button" aria-label="Mute"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path class="rl1p-vol-waves" d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path class="rl1p-vol-waves" d="M15.54 8.46a5 5 0 0 1 0 7.07"/><line class="rl1p-vol-x" x1="23" y1="9" x2="17" y2="15"/><line class="rl1p-vol-x" x1="17" y1="9" x2="23" y2="15"/></svg></button>
      <input type="range" id="rl1-vol-slider" min="0" max="100" step="1" value="100" aria-label="Volume level">
    </div>
  </div>
  <button id="rl1-mini-tab" type="button" aria-label="Show RockLan One Radio player">&#9654; RL1 Radio</button>
  <audio id="rl1-mini-audio" preload="none"></audio>
</div>
<script>
(function(){
  var streamUrl = "https://s2.radio.co/sb1dbca814/listen";
  var audio = document.getElementById('rl1-mini-audio');
  var wrap = document.getElementById('rl1-mini');
  var btn = document.getElementById('rl1-mini-play');
  var trackEl = document.getElementById('rl1-mini-track');
  var coverEl = document.getElementById('rl1-mini-cover');
  var showEl = document.getElementById('rl1-mini-show');
  function setUi(){
    var isPlaying = !audio.paused && !audio.ended;
    btn.innerHTML = isPlaying ? '&#10073;&#10073;' : '&#9654;';
    btn.setAttribute('aria-label', isPlaying ? 'Stop RockLan One Radio live stream' : 'Play RockLan One Radio live stream');
    wrap.classList.toggle('rl1-playing', isPlaying);
  }
  function playStream(){
    if (!audio.getAttribute('src')) { audio.src = streamUrl; }
    audio.load();
    var p = audio.play();
    if (p && p.catch) { p.catch(function(){ trackEl.textContent = 'The stream could not start. Try again in a moment.'; setUi(); }); }
  }
  function startLive(){
    wrap.classList.remove('rl1-hidden');
    if (audio.paused || audio.ended) { playStream(); }
    setUi();
  }
  window.rl1PlayLive = startLive;
  btn.addEventListener('click', function(){
    if (audio.paused || audio.ended) {
      playStream();
    } else {
      audio.pause();
      setTimeout(function(){
        if (audio.paused) { audio.removeAttribute('src'); audio.load(); }
        setUi();
      }, 250);
    }
    setUi();
  });
  ['playing','pause','ended','error'].forEach(function(ev){ audio.addEventListener(ev, setUi); });
  setUi();
  var NP_URL = "https://public.radio.co/stations/sb1dbca814/status";
  function poll(){
    fetch(NP_URL, {cache: "no-store"})
      .then(function(r){ return r.json(); })
      .then(function(data){
        var ct = data && data.current_track;
        if (!ct || !ct.title) return;
        var full = ct.title, title = full, artist = ct.artist || "";
        if (!artist && full.indexOf(" - ") > 0) { var parts = full.split(" - "); artist = parts.shift(); title = parts.join(" - "); }
        trackEl.innerHTML = "";
        var t = document.createElement('span'); t.textContent = title;
        trackEl.appendChild(t);
        if (artist) { var a = document.createElement('span'); a.className = 'artist'; a.textContent = ' · ' + artist; trackEl.appendChild(a); }
        var art = ct.artwork_url || ct.artwork_url_large;
        if (art) coverEl.setAttribute('src', art);
      })
      .catch(function(){});
  }
  poll();
  setInterval(poll, 20000);

  /* Show grid, Eastern Time. Blocks are 24 hour start and end hours.
     One grid runs all seven days, so the "wd" and "we" flagged blocks
     carry the same hours. */
  var SHOWS = [
    { name: "Priority Playlist", art: "/img/rocklan-one-radio-show-priority-playlist.jpg",
      timesWd: "Daily 8-10 AM and 8-10 PM", timesWe: "Daily 8-10 AM and 8-10 PM",
      blocks: [ {d:"wd",s:8,e:10}, {d:"wd",s:20,e:22}, {d:"we",s:8,e:10}, {d:"we",s:20,e:22} ] },
    { name: "Hip-Hop Indie Nation", art: "/img/rocklan-one-radio-show-hiphop-indie-nation.jpg",
      timesWd: "Daily 10 AM-12 PM", timesWe: "Daily 10 AM-12 PM",
      blocks: [ {d:"wd",s:10,e:12}, {d:"we",s:10,e:12} ] },
    { name: "Worst Behavior Show", art: "/img/rocklan-one-radio-show-worst-behavior.jpg",
      timesWd: "Daily 6-8 AM and 6-8 PM", timesWe: "Daily 6-8 AM and 6-8 PM",
      blocks: [ {d:"wd",s:6,e:8}, {d:"wd",s:18,e:20}, {d:"we",s:6,e:8}, {d:"we",s:18,e:20} ] },
    { name: "Beats And Lyrics Radio", art: "/img/rocklan-one-radio-show-beats-lyrics.jpg",
      timesWd: "Daily 12-2 PM", timesWe: "Daily 12-2 PM",
      blocks: [ {d:"wd",s:12,e:14}, {d:"we",s:12,e:14} ] },
    { name: "The RnB Experience", art: "/img/rocklan-one-radio-show-rnb-experience.jpg",
      timesWd: "Daily 12-2 AM and 2-4 PM", timesWe: "Daily 12-2 AM and 2-4 PM",
      blocks: [ {d:"wd",s:0,e:2}, {d:"wd",s:14,e:16}, {d:"we",s:0,e:2}, {d:"we",s:14,e:16} ] },
    { name: "Bad Medicine Show", art: "/img/rocklan-one-radio-show-bad-medicine.jpg",
      timesWd: "Daily 4-6 AM and 4-6 PM", timesWe: "Daily 4-6 AM and 4-6 PM",
      blocks: [ {d:"wd",s:4,e:6}, {d:"wd",s:16,e:18}, {d:"we",s:4,e:6}, {d:"we",s:16,e:18} ] },
    { name: "Upside Down Show", art: "/img/rocklan-one-radio-show-upside-down.jpg",
      timesWd: "Daily 2-4 AM", timesWe: "Daily 2-4 AM",
      blocks: [ {d:"wd",s:2,e:4}, {d:"we",s:2,e:4} ] },
    { name: "New Rhyme Cinema", art: "/img/rocklan-one-radio-show-new-rhyme-cinema.jpg",
      timesWd: "Daily 10 PM-12 AM", timesWe: "Daily 10 PM-12 AM",
      blocks: [ {d:"wd",s:22,e:24}, {d:"we",s:22,e:24} ] }
  ];
  function etParts(date){
    var fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" });
    var parts = fmt.formatToParts(date);
    var out = {};
    for (var i = 0; i < parts.length; i++) out[parts[i].type] = parts[i].value;
    var dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var hour = parseInt(out.hour, 10) % 24;
    return { day: dayMap[out.weekday], minutes: hour * 60 + parseInt(out.minute, 10) };
  }
  function showIndexAt(date){
    var p = etParts(date);
    var weekend = (p.day === 0 || p.day === 6);
    for (var i = 0; i < SHOWS.length; i++) {
      var blocks = SHOWS[i].blocks;
      for (var j = 0; j < blocks.length; j++) {
        var b = blocks[j];
        if ((b.d === "we") !== weekend) continue;
        if (p.minutes >= b.s * 60 && p.minutes < b.e * 60) return i;
      }
    }
    return -1;
  }

  /* Build the Today's Shows popover list. */
  var schedList = document.getElementById('rl1-sched-list');
  SHOWS.forEach(function(st){
    var item = document.createElement('button');
    item.className = 'rl1p-item';
    item.type = 'button';
    var img = document.createElement('img');
    img.src = st.art;
    img.alt = "";
    img.loading = "lazy";
    var text = document.createElement('span');
    var nm = document.createElement('p'); nm.className = 'nm'; nm.textContent = st.name;
    var tm = document.createElement('p'); tm.className = 'tm'; tm.textContent = st.timesWd;
    text.appendChild(nm);
    text.appendChild(tm);
    var state = document.createElement('span'); state.className = 'st';
    item.appendChild(img);
    item.appendChild(text);
    item.appendChild(state);
    item.addEventListener('click', function(){ closePops(); startLive(); });
    schedList.appendChild(item);
  });

  function refreshShow(){
    var idx = showIndexAt(new Date());
    var name = idx >= 0 ? SHOWS[idx].name : "";
    if (showEl) showEl.textContent = name;
    var items = schedList.children;
    for (var i = 0; i < items.length; i++) {
      var on = i === idx;
      items[i].classList.toggle('on', on);
      var st = items[i].querySelector('.st');
      if (st) st.textContent = on ? 'On Air Now' : '';
    }
    var cards = document.querySelectorAll('[data-rl1-show]');
    for (var j = 0; j < cards.length; j++) {
      cards[j].classList.toggle('rl1s-on', cards[j].getAttribute('data-rl1-show') === name);
    }
  }
  refreshShow();
  setInterval(refreshShow, 30000);
  window.rl1RefreshShow = refreshShow;

  /* Popovers, volume, and hide controls. */
  var schedBtn = document.getElementById('rl1-mini-sched');
  var volBtn = document.getElementById('rl1-mini-volbtn');
  var hideBtn = document.getElementById('rl1-mini-hide');
  var tabBtn = document.getElementById('rl1-mini-tab');
  var schedPop = document.getElementById('rl1-pop-sched');
  var volPop = document.getElementById('rl1-pop-vol');
  function closePops(){
    schedPop.classList.remove('open');
    volPop.classList.remove('open');
    schedBtn.setAttribute('aria-expanded', 'false');
    volBtn.setAttribute('aria-expanded', 'false');
  }
  function togglePop(pop, btnEl){
    var willOpen = !pop.classList.contains('open');
    closePops();
    if (willOpen) { pop.classList.add('open'); btnEl.setAttribute('aria-expanded', 'true'); }
  }
  schedBtn.addEventListener('click', function(e){ e.stopPropagation(); togglePop(schedPop, schedBtn); });
  volBtn.addEventListener('click', function(e){ e.stopPropagation(); togglePop(volPop, volBtn); });
  hideBtn.addEventListener('click', function(){ closePops(); wrap.classList.add('rl1-hidden'); });
  tabBtn.addEventListener('click', function(){ wrap.classList.remove('rl1-hidden'); });
  document.addEventListener('click', function(e){
    var listen = e.target && e.target.closest ? e.target.closest('.rl1-show-listen') : null;
    if (listen) { startLive(); return; }
    if (!wrap.contains(e.target)) closePops();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closePops(); });

  /* Volume control. The speaker toggle and the slider drive the audio
     element the bar owns, and the whole control lives inside #rl1-mini,
     so the level and its wiring survive seamless page swaps exactly
     like the rest of the player. */
  var volSlider = document.getElementById('rl1-vol-slider');
  var volMuteBtn = document.getElementById('rl1-vol-mute');
  var lastVol = audio.volume > 0 ? audio.volume : 1;
  function updateVolUi(){
    var muted = audio.muted || audio.volume === 0;
    wrap.classList.toggle('rl1-muted', muted);
    volMuteBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
    if (document.activeElement !== volSlider) { volSlider.value = muted ? 0 : Math.round(audio.volume * 100); }
  }
  volSlider.addEventListener('input', function(){
    var v = parseInt(volSlider.value, 10) / 100;
    if (v > 0) { lastVol = v; audio.muted = false; }
    audio.volume = v;
    if (v === 0) { audio.muted = true; }
    updateVolUi();
  });
  volMuteBtn.addEventListener('click', function(){
    if (audio.muted || audio.volume === 0) {
      audio.muted = false;
      if (audio.volume === 0) { audio.volume = lastVol; }
    } else {
      lastVol = audio.volume;
      audio.muted = true;
    }
    updateVolUi();
  });
  audio.addEventListener('volumechange', updateVolUi);
  updateVolUi();
})();
</script>`;}
