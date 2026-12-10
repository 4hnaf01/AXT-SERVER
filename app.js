/* ============================ APP CODE ============================ */
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^(https?:\/\/|images\/|\.\/|\/)/.test(u)?u:"#";
function toast(t,bad){const e=$("#toast");e.textContent=t;e.className="show"+(bad?" bad":"");clearTimeout(toast.t);toast.t=setTimeout(()=>e.className="",2600)}
const ICONS={
 discord:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.74 19.74 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.1 13.1 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.079.009c.12.099.246.198.373.292a.077.077 0 01-.006.127 12.3 12.3 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
 youtube:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="currentColor"/><path d="M10 9.2l5 2.8-5 2.8z" fill="#fff"/></svg>',
 instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>'};
const OPEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>',COPYI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 017.5 4H15"/></svg>';
const linkCard=(c,title,handle)=>`<div class="lk" style="--ac:${esc(c.color)}"><div class="lk-ico">${ico(c.icon)}</div><div class="lk-txt"><h3>${esc(title)}</h3><div class="handle">${esc(handle)}</div></div><div class="lk-acts"><a class="rb" href="${safeUrl(c.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(title)}">${OPEN}</a><button class="rb" data-copy="${esc(c.url)}" aria-label="Copy ${esc(title)} link">${COPYI}</button></div><p>${esc(c.desc||"")}</p></div>`;
const ico=i=>ICONS[i]||esc(i);
const badge=([t,c])=>`<span class="badge b-${esc(c||"blue")}">${esc(t)}</span>`;
async function copy(txt,label){try{await navigator.clipboard.writeText(txt)}catch(e){const a=document.createElement("textarea");a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(_){toast("Copy failed – IP: "+txt,1);a.remove();return}a.remove()}toast("✔ "+(label||"IP")+" copied: "+txt)}

function render(){
 (CONFIG.servers||[]).forEach(s=>{
  if((s.port===undefined||s.port===null||s.port==="") && s.Port!==undefined) s.port=s.Port;
  if(!s.accent && s.aCcent) s.accent=s.aCcent;
 });
 document.title=CONFIG.name+" – Minecraft Server";
 $("#brand").textContent=CONFIG.shortName||CONFIG.name;$("#fBrand").textContent=$("#h1").textContent=CONFIG.name;
 $("#desc").textContent=CONFIG.tagline;$("#fDesc").textContent=CONFIG.footerDesc;
 $("#links").innerHTML=CONFIG.nav.map(([n,h])=>`<a class="nl" href="${esc(h)}">${esc(n)}</a>`).join("")+`<button class="btn" id="signBtn">Sign Up</button>`;
 $("#fLinks").innerHTML=CONFIG.nav.map(([n,h])=>`<a href="${esc(h)}">${esc(n)}</a>`).join("");
 $("#fSocial").innerHTML=CONFIG.community.map(c=>`<a href="${safeUrl(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>`).join("")+CONFIG.creators.map(c=>`<a href="${safeUrl(c.url)}" target="_blank" rel="noopener">${esc(c.platform)}</a>`).join("");
 $("#copyr").textContent="© 2026 "+CONFIG.name+". All Rights Reserved.";
 $("#serverList").innerHTML=CONFIG.servers.map((s,i)=>{
  return `<article class="srv reveal" style="--sa:${esc(s.accent||"var(--cyan)")}">${s.logo?`<img src="${safeUrl(s.logo)}" alt="${esc(s.name)} logo" loading="lazy">`:`<div class="logoph px" style="display:grid;place-items:center;font-size:24px">${esc((s.name||"S").charAt(0))}</div>`}
   <div class="mid"><h3>${esc(s.name)}</h3><div class="badges">${(s.categories||[]).map(badge).join("")}</div></div>
   <div class="st"><b><span class="dot ${s.online?"":"off"}"></span>${s.online?"Online":"Offline"}</b><button class="btn" data-join="${i}">${esc(s.button||"JOIN")}</button></div></article>`;
 }).join("");
 $("#commList").innerHTML=CONFIG.community.map(c=>linkCard(c,c.name,c.handle||c.button)).join("");
 $("#creatorList").innerHTML=CONFIG.creators.map(c=>linkCard(c,c.platform,c.name)).join("");
 $("#rmBody").innerHTML=CONFIG.readme.map(([h,b])=>`<h4>${esc(h)}</h4>`+(Array.isArray(b)?`<ul>${b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p>${esc(b)}</p>`)).join("");
}
function banner(){
 const b=$("#banner");const img=CONFIG.bannerImage;b.setAttribute("role","img");b.setAttribute("aria-label",CONFIG.name+" banner");
 if(img){b.style.backgroundImage=`url("${img.replace(/"/g,"%22")}")`;b.innerHTML=""}
 else b.innerHTML=`<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a5c"/><stop offset=".7" stop-color="#ff8a3d"/></linearGradient></defs><rect width="800" height="300" fill="url(#sk)"/><rect x="600" y="50" width="44" height="44" fill="#ffe08a"/><path d="M0 200h60v-30h60v-40h80v30h60v-60h80v40h70v-20h90v50h60v-30h80v40h60v-50h100v120H0z" fill="#3b4a6b"/><path d="M0 250h100v-25h80v15h120v-30h100v20h140v-25h120v25h140v80H0z" fill="#2f7d32"/><rect y="262" width="800" height="40" fill="#5b3a1e"/><g fill="#6b4423"><rect x="120" y="205" width="14" height="45"/><rect x="450" y="200" width="14" height="50"/></g><g fill="#1f6b2a"><rect x="98" y="170" width="58" height="40"/><rect x="428" y="165" width="58" height="40"/></g><g fill="#caa86a"><rect x="300" y="215" width="70" height="35"/></g><rect x="296" y="205" width="78" height="12" fill="#8a3b2b"/></svg>`;
}

/* events */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href*="YOUR-INVITE"],[data-copy*="YOUR-INVITE"]');if(a){e.preventDefault();e.stopImmediatePropagation();toast("Discord invite is coming soon.",1)}},true);
document.addEventListener("error",e=>{const i=e.target;if(i.tagName==="IMG"&&i.closest(".srv,.jm-logo")){const d=document.createElement("div");d.className="logoph";d.textContent=(i.alt||$("#jmName").textContent||"A")[0];i.replaceWith(d)}},true);
document.addEventListener("click",e=>{
 const t=e.target instanceof Element?e.target:null;if(!t)return;
 if(t.closest("#burger"))menu(!$("#links").classList.contains("open"));
 else if(t.closest(".links a,#signBtn")||!t.closest("#links"))menu(false);
 const jb=t.closest("[data-join]");if(jb)openJoin(Number(jb.dataset.join));
 const cb=t.closest("[data-cp]");if(cb)copyVal(cb);
 const cp=t.closest("[data-copy]");if(cp)copy(cp.dataset.copy,"Link");
 if(t.closest("#signBtn"))openAuth();
 if(t.closest("#readme")){$("#rmM").classList.add("open");document.body.classList.add("modal-open")}
 if(t.closest("[data-close]")||(t.classList.contains("modal")&&downOn===t)){pendingJoinIndex=null;closeModals()}
});
function closeModals(){document.querySelectorAll(".modal").forEach(m=>m.classList.remove("open"));document.body.classList.remove("modal-open")}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){menu(false);pendingJoinIndex=null;closeModals()}});
let downOn=null;document.addEventListener("pointerdown",e=>downOn=e.target);
function menu(o){$("#links").classList.toggle("open",o);$("#burger").setAttribute("aria-expanded",o)}

/* ---------- Auth (Firebase) ---------- */
let mode="signup",fb=null,authReady=false,authFailed=false;
const FBV="13.4.0";
function loadScript(u){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function initAuth(){
 const c=CONFIG.firebase;if(!c.apiKey||!c.projectId){authFailed=true;return}
 try{
  await loadScript(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app-compat.js`);
  await loadScript(`https://www.gstatic.com/firebasejs/${FBV}/firebase-auth-compat.js`);
  firebase.initializeApp(c);fb=firebase.auth();authReady=true;
  fb.onAuthStateChanged(u=>{
   const b=$("#signBtn");
   b.textContent=u?(u.displayName||"Account"):"Sign Up";
   if(u)$("#who").textContent=u.displayName||u.email;
   $("#authIn").style.display=u?"none":"block";
   $("#authOut").style.display=u?"block":"none";
  });
 }catch(e){authFailed=true;toast("Could not load sign-in. Check your connection and reload.",1)}
}
function setMode(m){mode=m;const su=m==="signup",rs=m==="reset";
 $("#authTitle").textContent=su?"Create Account":rs?"Reset password":"Log In";
 $("#authBtn").textContent=su?"Create Account":rs?"Send reset link":"Log In";
 $("#fUser").style.display=$("#fPass2").style.display=su?"block":"none";
 $("#fPass").style.display=rs?"none":"block";$("#forgot").style.display=rs?"none":"";
 $("#fPass").autocomplete=su?"new-password":"current-password";
 $("#authSw").innerHTML=su?`Already have an account? <button type="button" class="tl" id="sw">Log in</button>`:rs?`<button type="button" class="tl" id="sw">Back to log in</button>`:`New here? <button type="button" class="tl" id="sw">Sign up</button>`;
 $("#sw").onclick=()=>setMode(su||rs?"login":"signup");msg("");}
$("#forgot").onclick=()=>setMode("reset");
async function sendReset(email,show){
 try{await fb.sendPasswordResetEmail(email)}
 catch(e){if(e.code!=="auth/user-not-found")return show(e.code==="auth/too-many-requests"?"Too many attempts. Try again later.":"Could not send the email. Check your connection and try again.")}
 show("If an account exists for that email, a reset link is on its way. Check spam too.",true);
}
$("#resetMe").onclick=async()=>{const b=$("#resetMe");if(!fb||!fb.currentUser)return;b.disabled=true;
 await sendReset(fb.currentUser.email,(t,ok)=>{const m=$("#outMsg");m.textContent=t;m.className="msg "+(ok?"ok":"err")});b.disabled=false};
function msg(t,ok){const m=$("#authMsg");m.textContent=t;m.className="msg "+(t?(ok?"ok":"err"):"")}
function openAuth(){$("#authM").classList.add("open");document.body.classList.add("modal-open");$("#outMsg").textContent="";setMode(mode==="reset"?"login":mode);
 if(!authReady)msg(authFailed?"Sign-in is unavailable. Check your connection and reload.":"Sign-in is loading. Try again in a moment.")}
$("#authF").onsubmit=async e=>{
 e.preventDefault();if(!authReady)return msg(authFailed?"Sign-in is unavailable. Reload the page.":"Sign-in is loading. Try again in a moment.");
 if($("#authBtn").disabled)return;
 const u=$("#fUser").value.trim(),m=$("#fEmail").value.trim(),p=$("#fPass").value,p2=$("#fPass2").value,su=mode==="signup";
 if(su&&!/^[A-Za-z0-9_]{3,16}$/.test(u))return msg("Username: 3–16 letters, numbers or underscore.");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))return msg("Enter a valid email address.");
 if(mode==="reset"){const b=$("#authBtn");b.disabled=true;await sendReset(m,msg);b.disabled=false;return}
 if(!p)return msg("Enter your password.");
 if(su&&p.length<8)return msg("Password must be at least 8 characters.");
 if(su&&!(/[A-Za-z]/.test(p)&&/\d/.test(p)))return msg("Password needs letters and numbers.");
 if(su&&p!==p2)return msg("Passwords do not match.");
 const b=$("#authBtn"),old=b.textContent;b.disabled=true;b.innerHTML='<span class="spin"></span>Please wait';
 try{
  if(su){
   const c=await fb.createUserWithEmailAndPassword(m,p);
   await c.user.updateProfile({displayName:u});
   $("#who").textContent=u;
   $("#signBtn").textContent=u;
   toast("Account created!");
  }else{
   await fb.signInWithEmailAndPassword(m,p);
   toast("Logged in!");
  }
  $("#authF").reset();msg("");
  closeModals();
  if(pendingJoinIndex!==null){
   const next=pendingJoinIndex;
   pendingJoinIndex=null;
   openJoin(next);
  }
 }catch(err){const map={"auth/email-already-in-use":"That email is already registered.","auth/invalid-credential":"Incorrect email or password.","auth/wrong-password":"Incorrect email or password.","auth/user-not-found":"Incorrect email or password.","auth/weak-password":"Password is too weak.","auth/too-many-requests":"Too many attempts. Try again later.","auth/network-request-failed":"Network error. Check your connection.","auth/unauthorized-domain":"This domain is not authorized in Firebase."};msg(map[err.code]||"Something went wrong. Please try again.")}
 b.disabled=false;b.textContent=old;
};
$("#logoutBtn").onclick=async()=>{
  try{await fb.signOut();toast("Logged out");closeModals()}
  catch(e){toast("Could not log out. Please try again.",1)}
 };

/* scroll reveal */
function reveal(){
 const items=document.querySelectorAll(".reveal");
 if(!("IntersectionObserver" in window)){items.forEach(e=>e.classList.add("in"));return}
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);setTimeout(()=>x.target.classList.remove("reveal","in"),1000)}}),{threshold:.08,rootMargin:"0px 0px -30px 0px"});
 items.forEach((e,i)=>{e.style.setProperty("--reveal-delay",`${Math.min(i%4,3)*70}ms`);io.observe(e)});
}
render();banner();reveal();initAuth();

/* ---------- Join popup ---------- */
let curSrv=null;
let pendingJoinIndex=null;
function openJoin(i){
 const s=CONFIG.servers[i];if(!s)return;
 if(!authReady){
  pendingJoinIndex=i;
  openAuth();
  return;
 }
 if(!fb.currentUser){
  pendingJoinIndex=i;
  mode="signup";
  openAuth();
  msg("Please create an account or log in before joining a server.");
  return;
 }
 curSrv=s;
 const ed=(s.edition||"Java");
 $("#jmName").textContent=s.name;$("#jmEd").textContent=ed.toUpperCase()+" EDITION";
 $("#jmSt").innerHTML=`<span class="dot ${s.online?"":"off"}"></span>${s.online?"Online":"Offline"}`;$("#jmSt").className="jm-st "+(s.online?"on":"offc");
 $("#jmIp").textContent=s.ip;
 const hasPort=s.port!==undefined&&s.port!==null&&String(s.port).trim()!=="";
 $("#jmPortRow").style.display=hasPort?"":"none";if(hasPort)$("#jmPort").textContent=s.port;
 $("#jmLogo").innerHTML=s.logo?`<img src="${safeUrl(s.logo)}" alt="">`:esc(s.name[0]);
 $("#jmHint").textContent=/bedrock/i.test(ed)?"In Minecraft Bedrock: Play → Servers → Add Server, then enter the IP and port.":"In Minecraft Java: Multiplayer → Add Server, then paste the IP"+(hasPort?" (add the port if it is not 25565).":".");
 document.querySelectorAll(".cpy").forEach(b=>{b.classList.remove("done");b.querySelector("span").textContent="COPY"});
 $("#joinM").classList.add("open");document.body.classList.add("modal-open");
}
async function rawCopy(txt){
 try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(txt);return true}}catch(e){}
 const a=document.createElement("textarea");a.value=txt;a.setAttribute("readonly","");a.style.position="fixed";a.style.top="0";a.style.left="-9999px";document.body.appendChild(a);a.focus();a.select();
 let ok=false;try{ok=document.execCommand("copy")}catch(_){}
 a.remove();return ok;
}
async function copyVal(btn){
 if(!curSrv)return;
 const isPort=btn.dataset.cp==="port",raw=isPort?curSrv.port:curSrv.ip;
 if(raw===undefined||raw===null||String(raw).trim()===""){toast("This server has no port configured.",1);return}
 const v=String(raw);
 if(await rawCopy(v)){btn.classList.add("done");btn.querySelector("span").textContent="COPIED";toast("✔ Copied Successfully!");clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.classList.remove("done");btn.querySelector("span").textContent="COPY"},1800)}
 else toast("Copy failed – please copy manually: "+v,1);
}

/* active nav link highlight */
const spySecs=[...document.querySelectorAll('header#home,section[id]')];
function spy(){const y=scrollY+120;let cur='#home';spySecs.forEach(s=>{if(s.offsetTop<=y)cur='#'+s.id});document.querySelectorAll('.links a.nl').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===cur))}
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;spy();$('nav').classList.toggle('scrolled',scrollY>20)})},{passive:true});spy();

/* About section + footer version */
document.querySelectorAll("[data-about]").forEach(e=>{const k=e.dataset.about;e.textContent=(k==="name"?CONFIG.name:CONFIG.about[k])||"—"});
$("#fLinks").insertAdjacentHTML("beforeend",'<a href="#about" id="aboutLink">About</a>');
$("#aboutLink").addEventListener("click",e=>{e.preventDefault();$("#aboutM").classList.add("open");document.body.classList.add("modal-open")});
$("#ver").textContent=CONFIG.name+" • "+CONFIG.about.version;

/* PWA: Chrome shows its own install prompt */
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(e=>console.warn("Service worker failed",e)));
addEventListener("appinstalled",()=>toast("✔ AXT SERVER installed!"));
