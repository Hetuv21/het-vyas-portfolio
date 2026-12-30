"use strict";
const chapters=["home","projects","software","skills","journey","contact"],names=["Home","Projects","Software","Skills","Journey","Contact"],$=id=>document.getElementById(id);
const art={
otp:`<svg viewBox="0 0 680 380" role="img" aria-label="Illustration: a message travels through a time-limited code to the recipient"><defs><pattern id="dots" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="var(--tone-334b40,#334b40)"/></pattern></defs><rect width="680" height="380" fill="url(#dots)"/><path d="M130 193h116m188 0h116" stroke="var(--tone-4f6d58,#4f6d58)" stroke-width="2" fill="none"/><path class="data-trace" d="M130 193h116m188 0h116" pathLength="100" stroke="var(--tone-add4b8,#add4b8)" stroke-width="3" fill="none"/><g><rect x="30" y="121" width="169" height="145" rx="8" fill="var(--tone-1d2622,#1d2622)" stroke="var(--tone-537d60,#537d60)"/><text x="50" y="151" fill="var(--tone-d9e7dd,#d9e7dd)" font-size="13" font-family="monospace">MESSAGE</text><path d="M50 180h110m-110 20h85m-85 20h102" stroke="var(--tone-91be9e,#91be9e)" stroke-width="7" stroke-linecap="square"/></g><g><rect x="243" y="153" width="194" height="80" rx="8" fill="var(--tone-22322b,#22322b)" stroke="var(--tone-60916e,#60916e)"/><text x="340" y="178" text-anchor="middle" fill="var(--tone-c2dfca,#c2dfca)" font-size="11" font-family="monospace">TEMPORARY CODE</text><text x="340" y="210" text-anchor="middle" fill="var(--tone-deeae1,#deeae1)" font-size="23" font-family="monospace" letter-spacing="3">48291370</text></g><g><rect x="481" y="121" width="169" height="145" rx="8" fill="var(--tone-1d2622,#1d2622)" stroke="var(--tone-537d60,#537d60)"/><text x="501" y="151" fill="var(--tone-d9e7dd,#d9e7dd)" font-size="13" font-family="monospace">RECEIVE</text><path d="M503 190l13 13 25-31" stroke="var(--tone-a7d1b4,#a7d1b4)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M503 234h115" stroke="var(--tone-60a575,#60a575)" stroke-width="6"/></g><circle class="trace-packet" cx="0" cy="0" r="5" fill="var(--tone-c8ddce,#c8ddce)"/><text x="30" y="329" fill="var(--tone-adc3b4,#adc3b4)" font-size="13" font-family="monospace">SEND</text><text x="340" y="329" fill="var(--tone-adc3b4,#adc3b4)" font-size="13" text-anchor="middle" font-family="monospace">ACCESS CODE</text><text x="650" y="329" fill="var(--tone-adc3b4,#adc3b4)" font-size="13" text-anchor="end" font-family="monospace">RECEIVE</text></svg>`,
roles:`<svg viewBox="0 0 680 380" role="img" aria-label="Illustrative earlier prototype architecture: admin, teacher and student roles use a Spring Boot API connected to a MySQL database"><defs><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="var(--tone-334b40,#334b40)"/></pattern></defs><rect width="680" height="380" fill="url(#grid)"/><g stroke="var(--tone-5b7c65,#5b7c65)" stroke-width="2" fill="none"><path d="M161 100h57l48 90M161 190h105M161 280h57l48-90M414 190h102"/></g><g stroke="var(--tone-afd5ba,#afd5ba)" stroke-width="3" fill="none" pathLength="100"><path class="data-trace" d="M161 100h57l48 90" pathLength="100"/><path class="data-trace" d="M161 190h105" pathLength="100"/><path class="data-trace" d="M161 280h57l48-90" pathLength="100"/><path class="data-trace" d="M414 190h102" pathLength="100"/></g><g fill="var(--tone-1f2a25,#1f2a25)" stroke="var(--tone-537d60,#537d60)"><rect x="35" y="71" width="126" height="58" rx="6"/><rect x="35" y="161" width="126" height="58" rx="6"/><rect x="35" y="251" width="126" height="58" rx="6"/><rect x="266" y="143" width="148" height="94" rx="6"/><path d="M516 153c0-13 29-23 64-23s64 10 64 23v72c0 13-29 23-64 23s-64-10-64-23z"/><ellipse cx="580" cy="153" rx="64" ry="23"/><path d="M516 190c0 13 29 23 64 23s64-10 64-23"/></g><g fill="var(--tone-dbe8df,#dbe8df)" font-size="16" font-family="monospace" text-anchor="middle"><text x="98" y="106">ADMIN</text><text x="98" y="196">TEACHER</text><text x="98" y="286">STUDENT</text><text x="340" y="185">SPRING BOOT</text><text x="340" y="211" font-size="13" fill="var(--tone-9dcaaa,#9dcaaa)">REST / JWT</text><text x="580" y="196">MySQL</text></g><text x="35" y="347" fill="var(--tone-adc3b4,#adc3b4)" font-size="12" font-family="monospace">ROLES</text><text x="340" y="347" fill="var(--tone-adc3b4,#adc3b4)" font-size="12" text-anchor="middle" font-family="monospace">APPLICATION</text><text x="644" y="347" fill="var(--tone-adc3b4,#adc3b4)" font-size="12" text-anchor="end" font-family="monospace">DATABASE</text></svg>`,
temple:`<div class="temple-visual"><span>PUBLIC WEBSITE</span><strong lang="gu">શ્રી ગૌરી માતાજી</strong><div><span>Digital registration</span><span>Administration dashboard</span><span>Wishes automation</span></div></div>`,
wish:`<div class="wish-visual"><div class="wish-paper"><small>GUJARATI GREETING</small><b lang="gu">શુભ મંગલ સેવા</b><span lang="gu">મંગલ કામના</span><small>Template illustration</small></div><div class="wish-steps"><span>Occasion</span><span>Prepare</span><span>Admin review</span></div></div>`,
pos:`<div class="diagram"><div class="role-nodes"><span>Table order</span><span>Parcel order</span></div><div class="diagram-arrow">↓</div><div class="diagram-center">Offline<br><b>billing</b></div><div class="diagram-arrow">↓</div><div class="diagram-bottom">Receipt · Local backup</div></div>`,
docs:`<div class="docs-visual"><div><span>Practical A.docx</span><span>Practical B.docx</span><span>Practical C.docx</span></div><b>↓<small>Apply changes once</small></b><div><span>Practical A.pdf</span><span>Practical B.pdf</span><span>Practical C.pdf</span></div></div>`,
files:`<div class="diagram"><div class="role-nodes"><span>Files</span><span>Documents</span><span>Devices</span></div><div class="diagram-arrow">↓</div><div class="diagram-center">Local<br><b>workflows</b></div><div class="diagram-bottom">Private tools · no internal data displayed</div></div>`
};
let activeProject=0,dialog=$("detail-dialog"),idxDialog=$("index-dialog"),contactDialog=$("contact-dialog"),creativeDialog=$("creative-dialog"),lastFocus=null;
function openDialog(d){if(d.open)return;lastFocus=document.activeElement;d.showModal();d.querySelector("button").focus()}
function closeDialogs(){for(const d of [dialog,idxDialog,contactDialog,creativeDialog])if(d.open)d.close()}
for(const d of [dialog,idxDialog,contactDialog,creativeDialog]){d.querySelector(".dialog-close").onclick=()=>d.close();d.addEventListener("close",()=>{if(lastFocus&&document.contains(lastFocus))lastFocus.focus()});d.addEventListener("click",e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}
function detail(title,kind,html){$("detail-title").textContent=title;$("detail-kind").textContent=kind;$("detail-content").innerHTML=html;openDialog(dialog)}
function work(){let p=projects[activeProject];$("projects").dataset.project=p.slug;$("work-title").textContent=p.name;$("work-category").textContent=p.kind.toUpperCase();$("work-summary").textContent=p.lead;$("work-art").innerHTML=art[p.art];$("work-live").hidden=!p.web;if(p.web)$("work-live").href=p.web;$("mobile-pos-shot").parentElement.classList.toggle("has-shot",p.slug==="pos");$("mobile-pos-shot").hidden=p.slug!=="pos";const animated=p.art==="otp"||p.art==="roles";$("work-art").classList.toggle("flow-art",animated);syncMotion();$("work-count").textContent="Project "+String(activeProject+1).padStart(2,"0")+" / "+String(projects.length).padStart(2,"0");$("work-prev").disabled=activeProject===0;$("work-next").disabled=activeProject===projects.length-1;$("work-caption").textContent="Illustrative project workflow · "+p.kind}
function route(){let [page,slug,view]=location.hash.slice(1).split("/");if(!chapters.includes(page))page="home";let i=chapters.indexOf(page);closeDialogs();document.querySelectorAll(".scene").forEach(x=>x.hidden=x.id!==page);document.querySelectorAll("[data-page]").forEach(x=>{let current=x.dataset.page===page;x.classList.toggle("active",current);current?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current")});if(page==="projects"){let selected=projects.findIndex(p=>p.slug===(slug==="seva"?"temple":slug));activeProject=selected>=0?selected:0;work()}
let no=String(i+1).padStart(2,"0");$("page-index").textContent=no+" / 06";$("brand-chapter").textContent=i===0?"Portfolio":no+" · "+names[i].toUpperCase();$("nav-label").textContent=no+" / "+names[i].toUpperCase();$("desktop-label").textContent=no+" / "+names[i].toUpperCase();const prevIndex=(i+chapters.length-1)%chapters.length,nextIndex=(i+1)%chapters.length;$("previous").href="#"+chapters[prevIndex];$("next").href="#"+chapters[nextIndex];$("previous").removeAttribute("aria-disabled");$("next").removeAttribute("aria-disabled");$("previous").setAttribute("aria-label","Previous chapter: "+names[prevIndex]);$("next").setAttribute("aria-label","Next chapter: "+names[nextIndex]);document.title="Het Vyas · "+names[i];$("content").scrollTop=0;window.scrollTo(0,0);let scene=$(page);scene.classList.remove("arrive");requestAnimationFrame(()=>scene.classList.add("arrive"));if(page==="projects"&&view==="details")requestAnimationFrame(()=>$( "work-detail").click())}
function changeProject(i){if(i>=0&&i<projects.length)location.hash="projects/"+projects[i].slug}
$("work-prev").onclick=()=>changeProject(activeProject-1);$("work-next").onclick=()=>changeProject(activeProject+1);
function openIndex(isProjects){$("index-title").textContent=isProjects?"All projects":"Chapter index";$("index-items").innerHTML=isProjects?projects.map((p,i)=>`<a href="#projects/${p.slug}"><span>${String(i+1).padStart(2,"0")}</span><strong>${p.name}</strong><small>${p.kind}</small></a>`).join("")+'<button class="personal-index-link" id="personal-index" type="button"><span>Personal projects</span><small>Family Vault · File Review · Quick Links</small></button>':chapters.map((c,i)=>`<a href="#${c}"><span>${String(i+1).padStart(2,"0")}</span><strong>${names[i]}</strong></a>`).join("");$("index-items").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>idxDialog.close()));if(isProjects&&$("personal-index"))$("personal-index").onclick=()=>{idxDialog.close();detail("Personal Projects","SECONDARY PROJECTS",`<h3>Family Vault</h3><p>A local document organizer built to keep family records grouped by person, with access controls and local storage.</p><h3>File Review</h3><p>A utility for reviewing recently arrived files, organizing them and managing a review queue.</p><h3>Quick Links</h3><p>A compact shortcut launcher for frequently used links and tools.</p><p>These are personal utilities. No private files, records, or user information are displayed.</p>`)};openDialog(idxDialog)}
$("open-index").onclick=$("mobile-index").onclick=()=>openIndex(false);$("work-index").onclick=()=>openIndex(true);
$("about-me").onclick=()=>detail("About me","PERSONAL NOTE",`<p>I am a developer who builds practical systems around everyday problems: sharing text in college, digitizing Trust workflows, automating documents and billing offline.</p><p>I enjoy backend development, web applications and automation. I am strengthening Python and data science foundations and exploring AI engineering.</p><a class="inside-link" href="#journey">Read my journey</a>`);
$("work-detail").onclick=()=>{let p=projects[activeProject];detail(p.name,p.kind,`<h3>The problem</h3><p>${p.problem}</p><h3>What I built</h3><p>${p.solution}</p><h3>Technology</h3><p>${p.tech}</p>${p.web?`<a href="${p.web}" class="inside-link" target="_blank" rel="noopener noreferrer">Open live website ↗</a>`:""}${p.source?`<a href="${p.source}" class="inside-link" target="_blank" rel="noopener noreferrer">Source repository ↗</a>`:""}${p.internal?`<a href="${p.internal}" class="inside-link">View software demo</a>`:""}`)};
$("software-detail").onclick=()=>{detail("Café POS","OFFLINE SOFTWARE",`<p>Table and parcel orders, cash and UPI records, thermal receipts, roles and local backup. Rental access uses a signed time-limited offline license. Lifetime and time-limited editions are implemented; release packaging and distribution are pending.</p><details><summary>Technical implementation</summary><p>Electron, React and local SQLite. Installation ID, signed activation and renewal process. Data remains on the café computer.</p></details><div class="sample-bill"><p>DEMO CAFÉ · FICTIONAL ORDER</p><div><span>Sample A</span><button data-qty="-1" aria-label="Decrease sample quantity">−</button><b id="qty">1</b><button data-qty="1" aria-label="Increase sample quantity">+</button><b id="sub">₹120</b></div><div><span>Sample B</span><b>₹80</b></div><strong>TOTAL <span id="bill-total" aria-live="polite">₹200</span></strong><small>No real order or payment.</small></div>`);let qty=1;dialog.querySelectorAll("[data-qty]").forEach(b=>b.onclick=()=>{qty=Math.max(0,Math.min(9,qty+Number(b.dataset.qty)));$("qty").textContent=qty;$("sub").textContent="₹"+qty*120;$("bill-total").textContent="₹"+(qty*120+80)})};
$("skills-detail").onclick=()=>detail("My workbench","SKILLS",`<h3>Backend</h3><p>Java, Spring Boot, REST APIs, JWT, MySQL. Used in academic systems for managing application logic and structured data.</p><h3>Web &amp; automation</h3><p>HTML, CSS, JavaScript, Google Apps Script and Sheets. Used in TextPort and trust workflows to make practical interfaces.</p><h3>Currently learning</h3><p>Python, data analysis, machine learning foundations and applied AI. This is ongoing study, not a finished specialization.</p><a href="#projects/sas" class="inside-link">View Attendance System</a><a href="#projects/textport" class="inside-link">View TextPort</a>`);
$("journey-detail").onclick=()=>detail("The journey","PERSONAL HISTORY",`<h3>Foundation</h3><p>I completed a Diploma in Information Technology (2022–2025) at the Institute of Technology, Ganpat University. I began learning programming and backend development through practical academic work.</p><h3>B.Tech Information Technology · 2025–Present</h3><p>I am pursuing B.Tech in Information Technology at the Institute of Technology, Ganpat University. Sharing text in college labs led to TextPort; Trust administration, repeated document formatting and café billing became opportunities to build practical systems.</p><h3>What comes next</h3><p>I am strengthening Python, data science and AI fundamentals while improving the reliability of software I already build.</p>`);
$("copy-email").onclick=async()=>{try{await navigator.clipboard.writeText("hetvyas148@gmail.com");$("copy-status").textContent="Email copied."}catch{$("copy-status").textContent="Copy hetvyas148@gmail.com"}};
for(const a of [$("previous"),$("next")])a.onclick=e=>{if(a.getAttribute("aria-disabled")==="true")e.preventDefault()};
document.querySelector(".skip").onclick=e=>{e.preventDefault();$("content").focus()};
document.addEventListener("keydown",e=>{if(dialog.open||idxDialog.open||contactDialog.open||creativeDialog.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||["INPUT","TEXTAREA","SELECT","BUTTON"].includes(e.target.tagName))return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){let i=Math.max(0,chapters.indexOf(location.hash.slice(1).split("/")[0]));e.preventDefault();location.hash=chapters[(i+(e.key==="ArrowRight"?1:-1)+chapters.length)%chapters.length]}});
dialog.addEventListener("close",()=>{if(location.hash.endsWith("/details"))history.replaceState(null,"",location.hash.replace(/\/details$/,""))});
let flowVisible=true,flowPaused=false;
const motionArt=$("work-art"), motionPreference=matchMedia("(prefers-reduced-motion: reduce)");
function syncMotion(){const available=motionArt.classList.contains("flow-art")&&!motionPreference.matches;const active=available&&!$("projects").hidden&&flowVisible&&!document.hidden&&!flowPaused;motionArt.classList.toggle("flow-playing",active);
if(available){motionArt.tabIndex=0;motionArt.setAttribute("role","button");motionArt.setAttribute("aria-pressed",String(flowPaused));motionArt.setAttribute("aria-label","Illustrative animated project workflow. "+(flowPaused?"Play":"Pause")+" animation");motionArt.title=flowPaused?"Tap or press Space to play animation":"Tap or press Space to pause animation"}else{motionArt.removeAttribute("tabindex");motionArt.removeAttribute("role");motionArt.removeAttribute("aria-pressed");motionArt.removeAttribute("aria-label");motionArt.removeAttribute("title")}}
function toggleFlow(){if(!motionArt.classList.contains("flow-art")||motionPreference.matches)return;flowPaused=!flowPaused;syncMotion()}
motionArt.onclick=toggleFlow;motionArt.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();toggleFlow()}});
if("IntersectionObserver" in window){new IntersectionObserver(entries=>{flowVisible=entries[0].isIntersecting;syncMotion()},{threshold:.35}).observe(motionArt)}
document.addEventListener("visibilitychange",syncMotion);matchMedia("(max-width:700px)").addEventListener?.("change",syncMotion);
motionPreference.addEventListener?.("change",syncMotion);
$("mobile-skills-detail").onclick=()=>$("skills-detail").click();
route();addEventListener("hashchange",()=>{route();syncMotion()});(function initOpening(){
  const intro=document.querySelector(".opening");
  if(!document.documentElement.classList.contains("first-visit"))return;
  let finished=false,timer;
  function finish(){if(finished)return;finished=true;clearTimeout(timer);document.documentElement.classList.remove("first-visit")}
  intro.addEventListener("animationend",e=>{if(e.target===intro&&e.animationName==="hv-native-intro")finish()});
  timer=setTimeout(finish,3450);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)finish()});
  motionPreference.addEventListener?.("change",e=>{if(e.matches)finish()});
})();

const wizard=$("contact-wizard"), fields=wizard.elements;
let wizardStartedAt=Date.now(),deliveryAttemptId="";
$("open-contact").onclick=()=>{wizardStartedAt=Date.now();deliveryAttemptId="";$("send-contact").disabled=false;openDialog(contactDialog)};
let wizardStep=0;
function getDeliveryEndpoint(){
  try{const url=new URL(String(window.STUDIO_CONTACT_ENDPOINT||""));
    return url.protocol==="https:"&&url.hostname==="script.google.com"&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)&&!url.search&&!url.hash?url.href:"";
  }catch{return ""}
}
function prepareDelivery(){
  const configured=!!getDeliveryEndpoint();
  $("send-contact").hidden=!configured;
  $("draft-email").classList.toggle("wizard-primary",!configured);
  $("delivery-explanation").textContent=configured?"Send opens Google's secure delivery result in a new tab. That page confirms whether the server accepted the message; you can also open an email draft.":"Nothing is sent here. Review and send in your email app.";
}
$("send-contact").onclick=()=>{
  const endpoint=getDeliveryEndpoint();if(!endpoint||wizardStep!==3)return;
  const note=fields.note.value.trim(),sender=fields.sender.value.trim(),reply=fields.reply.value.trim();
  if(!note||note.length>1200||sender.length>70||reply.length>150||!fields.reply.validity.valid){$("wizard-error").textContent="Please review the message and email address.";return}
  if(!window.crypto||typeof window.crypto.randomUUID!=="function"){$("wizard-error").textContent="Secure delivery is unavailable. You can open an email draft instead.";return}
  const form=document.createElement("form");form.method="POST";form.action=endpoint;form.target="_blank";form.setAttribute("rel","noopener noreferrer");form.hidden=true;
  const values={intent:fields.intent.value,sender,reply,note,website:fields.website.value,startedAt:String(wizardStartedAt),requestId:deliveryAttemptId||(deliveryAttemptId=crypto.randomUUID())};
  for(const [name,value] of Object.entries(values)){const input=document.createElement("input");input.type="hidden";input.name=name;input.value=value;form.append(input)}
  $("send-contact").disabled=true;document.body.append(form);form.submit();setTimeout(()=>form.remove(),1000);
  $("wizard-error").textContent="Delivery page opened. Check its result before sending again; no delivery has been confirmed here.";
};
prepareDelivery();
function draftText(){
  const intent=fields.intent.value, name=fields.sender.value.trim(), reply=fields.reply.value.trim();
  return {subject:intent+" — Portfolio",body:"Hi Het,\n\n"+fields.note.value.trim()+"\n\n"+(name?name+"\n":"")+(reply?"Reply email: "+reply:"")};
}
function showWizard(step){
  wizardStep=step;
  wizard.querySelectorAll(".wizard-step").forEach((el,i)=>el.hidden=i!==step);
  wizard.querySelectorAll(".wizard-track i").forEach((el,i)=>el.classList.toggle("done",i<=step));
  $("wizard-progress").textContent=String(step+1).padStart(2,"0")+" / 04";
  $("wizard-prev").disabled=step===0;
  $("wizard-next").hidden=step===3;
  $("wizard-error").textContent="";
  if(step===3){
    const msg=draftText();
    $("wizard-review").textContent=msg.subject+"\n\n"+msg.body;
    $("draft-email").href="mailto:hetvyas148@gmail.com?subject="+encodeURIComponent(msg.subject)+"&body="+encodeURIComponent(msg.body);
    prepareDelivery();
  }
}
wizard.addEventListener("submit",e=>e.preventDefault());
$("wizard-next").onclick=()=>{
  if(wizardStep===1&&!fields.reply.validity.valid){$("wizard-error").textContent="Enter a valid email or leave it blank.";fields.reply.focus();return}
  if(wizardStep===2&&!fields.note.value.trim()){$("wizard-error").textContent="Add a short note before reviewing.";fields.note.focus();return}
  showWizard(Math.min(3,wizardStep+1));focusWizardStep();
};
function focusWizardStep(){const heading=wizard.querySelector(".wizard-step:not([hidden]) h3");heading.tabIndex=-1;heading.focus()}
$("wizard-prev").onclick=()=>{showWizard(Math.max(0,wizardStep-1));focusWizardStep()};
$("copy-message").onclick=async()=>{const msg=draftText();try{await navigator.clipboard.writeText(msg.subject+"\n\n"+msg.body);$("wizard-error").textContent="Message copied. Nothing sent."}catch{$("wizard-error").textContent="Select the review text to copy it."}};
showWizard(0);

const creativeScroll=creativeDialog.querySelector(".creative-scroll"),creativeShell=creativeDialog.querySelector(".creative-sheet-shell"),creativeSheet=creativeDialog.querySelector(".creative-sheet");
let creativeScale=1,creativeFit=1,creativeIsFit=true,creativeReady=false;
const creativeMax=3;
function applyCreativeScale(scale, clientX, clientY){
  if(!creativeDialog.open||creativeDialog.dataset.reading==="true")return;
  const view=creativeScroll.getBoundingClientRect(),before=creativeShell.getBoundingClientRect();
  const fullWidth=creativeSheet.offsetWidth,fullHeight=Math.max(creativeSheet.offsetHeight,creativeSheet.scrollHeight);
  const oldScale=creativeScale||1,anchorX=clientX??view.left+view.width/2,anchorY=clientY??view.top+view.height/2;
  const nx=(anchorX-before.left)/oldScale,ny=(anchorY-before.top)/oldScale;
  creativeScale=Math.max(creativeFit,Math.min(creativeMax,scale));creativeIsFit=Math.abs(creativeScale-creativeFit)<0.001;
  creativeSheet.style.transform="scale("+creativeScale+")";creativeShell.style.width=fullWidth*creativeScale+"px";creativeShell.style.height=fullHeight*creativeScale+"px";
  creativeDialog.dataset.zoomed=String(!creativeIsFit);$("creative-scale").textContent=Math.round(creativeScale*100)+"%";
  $("creative-fit").setAttribute("aria-pressed",String(creativeIsFit));$("creative-minus").disabled=creativeIsFit;$("creative-plus").disabled=creativeScale>=creativeMax-0.001;
  if(creativeIsFit){creativeScroll.scrollTop=0;creativeScroll.scrollLeft=0}
  else {const after=creativeShell.getBoundingClientRect();creativeScroll.scrollLeft+=after.left+nx*creativeScale-anchorX;creativeScroll.scrollTop+=after.top+ny*creativeScale-anchorY}
}
function fitCreative(reset=false){
  if(!creativeDialog.open||creativeDialog.dataset.reading==="true")return;
  const fullWidth=creativeSheet.offsetWidth,fullHeight=Math.max(creativeSheet.offsetHeight,creativeSheet.scrollHeight),oldFit=creativeFit;
  const padding=16,viewport=creativeScroll.getBoundingClientRect();creativeFit=Math.min(1,Math.max(0.05,(viewport.width-padding)/fullWidth),Math.max(0.05,(viewport.height-padding)/fullHeight));
  if(reset||!creativeReady||creativeIsFit)applyCreativeScale(creativeFit);
  else if(Math.abs(creativeFit-oldFit)>0.001)applyCreativeScale(creativeScale*creativeFit/oldFit);
  creativeReady=true;
}
function setCreativeReading(read){
  creativeDialog.dataset.reading=String(read);$("creative-read").setAttribute("aria-pressed",String(read));
  creativeScroll.setAttribute("aria-label",read?"Creative résumé, scroll to read.":"Creative résumé page. Use zoom controls or double tap to enlarge, then drag to pan.");
  if(read){creativePointers.clear();creativeLastTap=null;creativeDialog.dataset.zoomed="false";$("creative-fit").setAttribute("aria-pressed","false");$("creative-plus").disabled=true;$("creative-minus").disabled=true;$("creative-scale").textContent="Read";creativeScroll.scrollTop=0;creativeScroll.scrollLeft=0;}
  else{creativeReady=false;creativeIsFit=true;creativeScale=1;requestAnimationFrame(()=>fitCreative(true));}
}
$("creative-read").onclick=()=>setCreativeReading(creativeDialog.dataset.reading!=="true");
$("creative-fit").onclick=()=>{if(creativeDialog.dataset.reading==="true")setCreativeReading(false);else applyCreativeScale(creativeFit)};
$("creative-minus").onclick=()=>applyCreativeScale(creativeScale/1.35);
$("creative-plus").onclick=()=>applyCreativeScale(creativeScale*1.35);
$("open-creative").onclick=()=>{creativeReady=false;creativeIsFit=true;creativeScale=1;creativeDialog.dataset.reading="false";$("creative-read").setAttribute("aria-pressed","false");creativeScroll.setAttribute("aria-label","Creative résumé page. Use zoom controls or double tap to enlarge, then drag to pan.");openDialog(creativeDialog);requestAnimationFrame(()=>fitCreative(true));if(document.fonts)document.fonts.ready.then(()=>fitCreative(false))};
if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(()=>fitCreative(false));observer.observe(creativeScroll)}
window.addEventListener("resize",()=>fitCreative(false));
function creativeToggle(x,y){applyCreativeScale(creativeIsFit?Math.min(creativeMax,Math.max(1,creativeFit*2.2)):creativeFit,x,y)}
creativeScroll.addEventListener("dblclick",e=>{if(creativeDialog.dataset.reading==="true"||e.target.closest("a,button"))return;e.preventDefault();creativeToggle(e.clientX,e.clientY)});
creativeScroll.addEventListener("wheel",e=>{if(creativeDialog.dataset.reading==="true"||!e.ctrlKey)return;e.preventDefault();applyCreativeScale(creativeScale*Math.exp(-e.deltaY*0.007),e.clientX,e.clientY)},{passive:false});
creativeScroll.addEventListener("keydown",e=>{if(creativeDialog.dataset.reading==="true")return;if(e.key==="+"||e.key==="="){e.preventDefault();applyCreativeScale(creativeScale*1.35)}else if(e.key==="-"){e.preventDefault();applyCreativeScale(creativeScale/1.35)}else if(e.key==="0"){e.preventDefault();applyCreativeScale(creativeFit)}});
const creativePointers=new Map();let creativeMoved=false,creativeLastTap=null;
function creativeDistance(){const a=[...creativePointers.values()];return a.length===2?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0}
creativeScroll.addEventListener("pointerdown",e=>{
  if(creativeDialog.dataset.reading==="true"||e.target.closest("a,button")||(e.pointerType==="mouse"&&e.button!==0))return;
  if(!creativePointers.size)creativeMoved=false;
  creativePointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,type:e.pointerType});
  if(creativePointers.size>1)creativeMoved=true;
  try{creativeScroll.setPointerCapture(e.pointerId)}catch{}
});
creativeScroll.addEventListener("pointermove",e=>{
  const old=creativePointers.get(e.pointerId);if(!old)return;
  const prev=creativeDistance();creativePointers.set(e.pointerId,{...old,x:e.clientX,y:e.clientY});
  if(Math.hypot(e.clientX-old.startX,e.clientY-old.startY)>7)creativeMoved=true;
  if(creativePointers.size===2){const a=[...creativePointers.values()],distance=creativeDistance();if(prev>4)applyCreativeScale(creativeScale*distance/prev,(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2);e.preventDefault()}
  else if(!creativeIsFit&&creativePointers.size===1){creativeScroll.scrollLeft-=e.clientX-old.x;creativeScroll.scrollTop-=e.clientY-old.y;if(creativeMoved)e.preventDefault()}
});
function finishCreativePointer(e,canceled=false){
  const old=creativePointers.get(e.pointerId);if(!old)return;
  creativePointers.delete(e.pointerId);
  try{if(creativeScroll.hasPointerCapture(e.pointerId))creativeScroll.releasePointerCapture(e.pointerId)}catch{}
  if(!canceled&&!creativePointers.size&&!creativeMoved&&old.type==="touch"){const now=Date.now();if(creativeLastTap&&now-creativeLastTap.t<330&&Math.hypot(e.clientX-creativeLastTap.x,e.clientY-creativeLastTap.y)<28){creativeToggle(e.clientX,e.clientY);creativeLastTap=null}else creativeLastTap={t:now,x:e.clientX,y:e.clientY}}
  if(creativeMoved)creativeLastTap=null;
}
creativeScroll.addEventListener("pointerup",e=>finishCreativePointer(e));creativeScroll.addEventListener("pointercancel",e=>finishCreativePointer(e,true));
creativeDialog.addEventListener("close",()=>{creativePointers.clear();creativeLastTap=null});

// The touch sequence is independent of browser history and of chapter buttons.
(function initChapterSwipe(){
  const surface=$("content"),mobile=matchMedia("(max-width: 700px)");
  const sequence=["home",...projects.map(p=>"projects/"+p.slug),"software","skills","journey","contact"];
  const interactive="a,button,input,textarea,select,option,label,summary,details,[role=button]:not(.flow-art),[role=link],[contenteditable=true],[data-no-swipe],.work-nav,.resume-preview,dialog";
  let start=null;
  const anyModal=()=>[dialog,idxDialog,contactDialog,creativeDialog].some(d=>d.open);
  const hasSelection=()=>{const s=window.getSelection();return !!s&&!s.isCollapsed};
  const clear=()=>{start=null};
  function position(){
    let page=location.hash.slice(1).replace(/\/details$/,"");
    if(page==="projects")page="projects/textport";
    if(page==="projects/seva")page="projects/temple";
    const i=sequence.indexOf(page);return i<0?0:i;
  }
  surface.addEventListener("touchstart",e=>{
    clear();
    if(!mobile.matches||e.touches.length!==1||anyModal()||hasSelection()||!(e.target instanceof Element)||e.target.closest(interactive))return;
    const t=e.touches[0];
    start={x:t.clientX,y:t.clientY,id:t.identifier,time:performance.now(),chapter:location.hash,horizontal:false};
  },{passive:true});
  surface.addEventListener("touchmove",e=>{
    if(!start)return;
    if(e.touches.length!==1||anyModal()||!mobile.matches||hasSelection()){clear();return}
    const t=e.touches[0],dx=Math.abs(t.clientX-start.x),dy=Math.abs(t.clientY-start.y);
    if(t.identifier!==start.id){clear();return}
    if(!start.horizontal&&dy>12&&dy>dx*.9){clear();return}
    if(dx>=12&&dx>dy*1.5)start.horizontal=true;
    if(start.horizontal&&e.cancelable)e.preventDefault();
  },{passive:false});
  surface.addEventListener("touchcancel",clear,{passive:true});
  surface.addEventListener("touchend",e=>{
    const s=start;clear();
    if(!s||!s.horizontal||!mobile.matches||e.touches.length||anyModal()||hasSelection()||location.hash!==s.chapter)return;
    const t=[...e.changedTouches].find(t=>t.identifier===s.id);if(!t)return;
    const dx=t.clientX-s.x,dy=t.clientY-s.y,elapsed=performance.now()-s.time;
    if(Math.abs(dx)<54||Math.abs(dx)<Math.abs(dy)*1.5||Math.abs(dy)>80||elapsed>1200)return;
    if(e.cancelable)e.preventDefault();
    const next=(position()+(dx<0?1:-1)+sequence.length)%sequence.length;
    location.hash=sequence[next];
  },{passive:false});
})();
