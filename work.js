/* Direct messages: visitors write here, and only Moitrayee can read them, on her desk.
   The key below is not a password. The rules in Firebase let visitors add a message and nothing else. */
(()=>{
const DB='projects/my-desk-d475f/databases/(default)/documents',KEY='AIzaSyD9BVp-46LqihGnyfyYOnQo3-kwdYX10M8',TO='maitrayeegupta08@gmail.com',IG='https://ig.me/m/millennial_at_research';
/* t = name of the service, x = extra questions, q = the big question */
const K={
talk:{t:'Invite me for a talk',x:['Event and date','Online, or which city?'],q:'What should the talk be about, and who will listen?'},
mentor:{t:'1:1 mentoring',x:['Where are you now? For example, final year BTech'],q:'What would you like help with?'},
research:{t:'How to start research',x:['Your field or topic'],q:'What have you tried, and where are you stuck?'},
paper:{t:'How to write a paper',x:['Working title or topic','Where and when will you submit?'],q:'What do you have so far, and what is hard?'},
collab:{t:'Research together',x:['A link to your work'],q:'What is your idea?'},
hello:{t:'Just say hello',x:[],q:'Your message'}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),short=q=>q.split('?')[0].split('. ')[0];
document.head.insertAdjacentHTML('beforeend',`<style>
.wf{color:#fff;text-align:left;font-size:17px;line-height:1.5}.wf h3{font-size:28px;line-height:1.1;margin:0 0 16px;letter-spacing:-.03em;font-weight:800}.wf label{display:block;font-weight:600;margin:0 0 14px}.wf small{font-weight:400;color:#c9cdd6;font-size:15px}
.wf :is(input,textarea,select){display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:10px 13px;min-height:48px;border:1.5px solid #fff;border-radius:4px;background:#fff;color:#17191e;font:400 17px/1.45 "Schibsted Grotesk",system-ui,sans-serif}.wf textarea{min-height:104px;resize:vertical}.wf :focus-visible{outline:3px solid #ff8f7e;outline-offset:2px}
.wf .hp{position:absolute;left:-9999px}.wf .wr{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}.wf .wb{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border:1.5px solid #fff;border-radius:99px;background:none;color:#fff;font:600 17px "Schibsted Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer}.wf .wb.on{background:#d8432f;border-color:#d8432f}.wf .wb.on:hover{background:#c23a28}.wf .wb:disabled{opacity:.6}
.wf .ws{margin:12px 0 0;color:#ecd3b4;font-weight:600}.wf .ws:empty{display:none}.wf .ws a{color:#fff}.wf .wp{margin:14px 0 0;font-size:15px;color:#c9cdd6}
#wpill{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:6;display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:0 24px 0 20px;border:2px solid #fffaf2;border-radius:99px;background:#d8432f;color:#fff;font:700 18px "Schibsted Grotesk",system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px #17191e55;transition:transform .2s,opacity .2s}#wpill:hover{transform:translateY(-2px)}#wpill:focus-visible{outline:3px solid #17191e;outline-offset:3px}#wpill svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}#wpill.off{opacity:0;pointer-events:none;visibility:hidden}
#wdlg{width:min(560px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);box-sizing:border-box;margin:auto;padding:clamp(20px,4vw,34px);border:0;border-radius:8px;background:#1d2939;color:#fff;overflow:auto;overscroll-behavior:contain;pointer-events:auto}#wdlg::backdrop{background:#0c0f15b8}#wdlg .cl{position:absolute;right:10px;top:10px;width:46px;height:46px;border:0;border-radius:50%;background:none;color:#fff;font:400 30px/1 system-ui;cursor:pointer}#wdlg .cl:hover{background:#fff2}
@media(max-width:640px){#wpill{min-height:52px;padding:0 20px 0 16px;font-size:17px;right:12px;bottom:12px}}
@media(prefers-reduced-motion:reduce){#wpill{transition:none}}
</style>`);
const send=async v=>{const s=t=>({stringValue:t}),id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
 const r=await fetch(`https://firestore.googleapis.com/v1/${DB}:commit?key=${KEY}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:[{update:{name:`${DB}/inbox/${id}`,fields:{name:s(v.name),contact:s(v.contact),kind:s(v.kind),msg:s(v.msg)}},updateTransforms:[{fieldPath:'at',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]})});
 if(!r.ok)throw Error(r.status)};
/* builds the form inside `f`. pick() gives the service; with no pick, the form shows its own list */
const mount=(f,pick)=>{
 f.classList.add('wf');
 f.innerHTML=`<h3>${pick?'':'Work with me'}</h3>${pick?'':`<label>What is it about?<select name="kind">${Object.entries(K).map(([k,v])=>`<option value="${k}">${v.t}</option>`).join('')}</select></label>`}<label>Your name<input name="name" autocomplete="name" required maxlength="100"></label><label>Your email or Instagram <small>so I can reply</small><input name="contact" autocomplete="email" autocapitalize="none" required minlength="4" maxlength="150"></label><div class="wx"></div><label><span class="wq"></span><textarea name="msg" required maxlength="3000"></textarea></label><label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label><div class="wr"><button class="wb on" type="submit">Send message</button><a class="wb" href="${IG}" target="_blank" rel="noopener">Instagram DM</a></div><p class="ws" role="status"></p><p class="wp">Only I can read your message. I use your details only to reply to you.${pick?'':' <a href="collab.html?v=3" style="color:#fff">More about how I can help</a>'}</p>`;
 const q=s=>f.querySelector(s),kind=()=>pick?pick():q('select').value,val=n=>(f.elements[n]?.value||'').trim();
 const draw=()=>{const k=K[kind()];if(pick)q('h3').textContent=k.t;q('.wq').textContent=k.q;q('.wx').innerHTML=k.x.map((t,i)=>`<label>${esc(t)} <small>(optional)</small><input name="x${i}" maxlength="200"></label>`).join('')};
 if(!pick)q('select').onchange=draw;draw();
 f.onsubmit=async e=>{e.preventDefault();const k=K[kind()],b=q('.on'),s=q('.ws'),name=val('name'),contact=val('contact'),msg=[...k.x.flatMap((t,i)=>val('x'+i)?[`${short(t)}: ${val('x'+i)}`]:[]),val('msg')].join('\n');
  if(!name||!val('msg')||contact.length<4){s.textContent='Please fill in your name, how to reach you, and your message.';return}
  if(!f.elements.website.value){b.disabled=true;b.textContent='Sending…';s.textContent='';
   try{await send({name,contact,kind:k.t,msg})}catch(x){console.warn('Message not sent',x);b.disabled=false;b.textContent='Send message';
    s.innerHTML=`That did not send. Your words are still here. Try again, or <a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${encodeURIComponent(k.t+': '+name)}&body=${encodeURIComponent(msg+'\n\n'+name+'\n'+contact)}">send it by Gmail</a>.`;return}}
  f.innerHTML=`<h3 tabindex="-1">Message sent. Thank you, ${esc(name)}!</h3><p class="ws">I’ll reply to ${esc(contact)}.</p><div class="wr" style="margin-top:20px"><button class="wb" type="button">Send another</button></div>`;q('h3').focus();q('button').onclick=()=>mount(f,pick)};
 return{draw,set:k=>{const s=q('select');if(s&&K[k]){s.value=k;draw()}}}};
window.workForm=mount;window.workKinds=K;
if(document.querySelector('#pick'))return; /* the Work with me page has its own form */
document.body.insertAdjacentHTML('beforeend',`<button id="wpill" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>Message me</button><dialog id="wdlg" aria-label="Send a message"><button class="cl" type="button" aria-label="Close">×</button><form></form></dialog>`);
const d=document.querySelector('#wdlg'),form=d.querySelector('form'),pill=document.querySelector('#wpill');let m=mount(form);
const open=k=>{if(!form.elements.msg)m=mount(form);m.set(k||'hello');{const h=form.querySelector('h3');h.textContent=!k||k==='hello'?'Send me a message':'Work with me'}d.showModal();d.scrollTop=0};
pill.onclick=()=>open();d.querySelector('.cl').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
document.querySelectorAll('[data-work]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open(a.dataset.work)}));
const seen=new Set(),io=new IntersectionObserver(L=>{for(const e of L)e.isIntersecting?seen.add(e.target):seen.delete(e.target);pill.classList.toggle('off',seen.size>0)}),ft=document.querySelector('footer'),hp=document.querySelector('#help');if(ft)io.observe(ft);const s5=document.querySelector('#s5 .card');if(s5)io.observe(s5);if(hp&&matchMedia('(max-width:640px)').matches)io.observe(hp); /* hidden where it would cover the services or the footer */
})();
