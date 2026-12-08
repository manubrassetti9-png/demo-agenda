/* Motor de las demos: sitio con turnos libres, reserva con seña, asistente de WhatsApp y panel del consultorio.
   Cada página define window.CFG con los datos del rubro. Todo es de ejemplo y queda guardado solo en este navegador. */
{
const C=window.CFG,VET=C.rub==="vet";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$ "+Math.round(n).toLocaleString("es-UY");
const pad=n=>String(n).padStart(2,"0");
const hm=m=>Math.floor(m/60)+":"+pad(m%60);
const dkey=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const DOW=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],DW=["dom","lun","mar","mié","jue","vie","sáb"];
const MO=["ene","feb","mar","abr","may","jun","jul","ago","set","oct","nov","dic"];
const today=new Date();today.setHours(0,0,0,0);
const TK=dkey(today),TOM=dkey(new Date(today.getFullYear(),today.getMonth(),today.getDate()+1));
const DAYS=[];for(let d=new Date(today);DAYS.length<9;d.setDate(d.getDate()+1))if(d.getDay())DAYS.push(new Date(d));
const DK=DAYS.map(dkey);
const dOf=k=>DAYS[DK.indexOf(k)];
const fmtS=k=>{const d=dOf(k);return DW[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()]};
const fmtL=k=>{const d=dOf(k);return DOW[d.getDay()]+" "+d.getDate()+" de "+["enero","febrero","marzo","abril","mayo","junio","julio","agosto","setiembre","octubre","noviembre","diciembre"][d.getMonth()]};
const rel=k=>k===TK?"hoy":k===TOM?"mañana":fmtS(k);
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};
const dateAdd=n=>{const d=new Date(today);d.setDate(d.getDate()+n);return d};
const fdate=d=>d.getDate()+" "+MO[d.getMonth()]+" "+d.getFullYear();
const first=s=>String(s).trim().split(/\s+/)[0];
const ini=n=>n.replace(/^(Dra?|Lic)\.\s*/,"").split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const SV=C.svc,PR=C.pros,dur=b=>SV[b.svc].min;
const sena=si=>Math.round(SV[si].p*C.sena/10)*10;
const canDo=(si,p)=>!SV[si].pros||SV[si].pros.includes(p);
const prosFor=si=>PR.map((x,i)=>i).filter(p=>canDo(si,p));
const proN=p=>PR[p].n;
const conN=p=>"con "+(/^Dra\./.test(PR[p].n)?"la ":/^Dr\./.test(PR[p].n)?"el ":"")+PR[p].n;
function slots(k){const d=dOf(k),out=[],end=d.getDay()===6?13*60:19*60;for(let m=9*60;m<end;m+=30){if(d.getDay()!==6&&m>=13*60&&m<14*60)continue;out.push(m)}return out}
function inHours(k,m,len){const d=dOf(k),end=d.getDay()===6?13*60:19*60;if(m+len>end)return false;if(d.getDay()!==6&&m<14*60&&m+len>13*60)return false;return true}

/* estado */
const P=b=>C.people[b.who]||[b.cli,b.tel,b.pet,b.esp];
const KEY=C.key;
let S=null;try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
if(!S||S.day!==TK)S=seed();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function fits(k,p,m,len,skip){if(!inHours(k,m,len))return false;return !S.book.some(b=>b!==skip&&b.day===k&&b.pro===p&&b.st!=="can"&&m<b.min+dur(b)&&b.min<m+len)}
function open(k,m){return !(k===TK&&m<nowMin()+30)}
function seed(){
 let s=17;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 S={day:TK,book:[],log:[],n:0};
 const dens=[.5,.44,.38,.32,.27,.23,.2,.18,.16];let pi=0;
 DK.forEach((k,di)=>PR.forEach((pr,p)=>{const can=SV.map((x,i)=>i).filter(i=>canDo(i,p));
  slots(k).forEach(m=>{if(rnd()>=dens[di]*(pr.load||1))return;const si=can[Math.floor(rnd()*can.length)];if(!fits(k,p,m,SV[si].min))return;
   const who=C.people[pi++%C.people.length],r=rnd();let st;
   if(k===TK&&m+30<=nowMin())st=r<.93?"ok":"aus";else if(k===TK)st=r<.7?"conf":r<.9?"sena":"pend";else if(k===TOM)st=r<.4?"conf":r<.82?"sena":"pend";else st=r<.7?"sena":"pend";
   const src=rnd();S.book.push({id:"s"+S.n++,day:k,min:m,pro:p,svc:si,who:C.people.indexOf(who),st,src:src<.5?"web":src<.78?"wa":"tel"})})}));
 const nm=nowMin(),t=x=>hm(Math.max(8*60,Math.min(nm,19*60)-x));
 const tom=S.book.filter(b=>b.day===TOM);
 const pick=f=>tom.find(f)||S.book.find(b=>b.day!==TK&&f(b));
 const a=pick(b=>b.st==="conf"),c=pick(b=>b.st==="sena"&&b.src==="wa"),d=S.book.find(b=>b.st==="sena"&&b.src==="web");
 S.log=[];
 if(d)S.log.push({t:t(160),k:"pay",a:"Seña recibida · "+first(P(d)[0]),b:money(sena(d.svc))+" por "+SV[d.svc].n+", "+rel(d.day)+" "+hm(d.min)});
 if(c)S.log.push({t:t(115),k:"bot",a:"El asistente agendó a "+first(P(c)[0]),b:"Escribió por WhatsApp a las "+t(116)+" y reservó solo"});
 S.log.push({t:t(70),k:"move",a:"Turno liberado y vuelto a ofrecer",b:"Un paciente pidió cambiar el día desde el recordatorio"});
 if(a)S.log.push({t:t(40),k:"rem",a:"Recordatorio 24 h · "+first(P(a)[0])+" confirmó",b:SV[a.svc].n+", "+rel(a.day)+" "+hm(a.min)});
 return S}
function addLog(k,a,b){S.log.push({t:hm(Math.min(nowMin(),23*60+59)),k,a,b});save()}
function freeFor(si,p,k){const len=SV[si].min,out=[];for(const m of slots(k)){if(!open(k,m))continue;const ps=p===-1?prosFor(si):[p];const q=ps.find(x=>fits(k,x,m,len));if(q!=null)out.push({k,m,p:q})}return out}
function nextFree(si,n,p=-1){const out=[];for(const k of DK){for(const x of freeFor(si,p,k)){out.push(x);if(out.length>=n)return out}}return out}

/* nombre y color desde el link: ?negocio=Nombre&color=1447e6 */
let NAME=C.name,MOCK="";
try{const q=new URLSearchParams(location.search),n=(q.get("negocio")||"").trim().slice(0,60);if(n){NAME=n;MOCK=n}
 const col=(q.get("color")||"").replace(/[^0-9a-f]/gi,"");if(col.length===6)document.documentElement.style.setProperty("--brand","#"+col)}catch(e){}
const MARK=C.markSvg||ini(NAME);

/* barra de demo, hoja de reserva, asistente, aviso y panel */
document.body.insertAdjacentHTML("afterbegin",'<div class="demobar"><div class="wrap"><span class="pill">Demo</span><span class="txt">'+(MOCK?"Maqueta armada para mostrarle a <b>"+esc(MOCK)+"</b>. No es su sitio oficial: turnos, nombres y precios son de ejemplo.":"Así se vería tu sitio con turnos online. Nombres, turnos y precios son de ejemplo.")+'</span><div class="vseg" role="group" aria-label="Vista"><button data-view="site" aria-pressed="true">Lo que ve el cliente</button><button data-view="panel" aria-pressed="false">Panel '+(VET?"de la veterinaria":"del consultorio")+'</button></div><button class="dlink" id="reset">Reiniciar demo</button></div></div>');
document.body.insertAdjacentHTML("beforeend",
 '<div class="sheet" id="sheet" hidden><div class="sheet-card" role="dialog" aria-modal="true" aria-labelledby="sh-name"><div class="sh-top"><span class="mark">'+MARK+'</span><div><b id="sh-name"></b><small>Reserva online</small></div><button class="x" data-close aria-label="Cerrar">×</button></div><div class="sh-body" id="sbody"></div></div></div>'+
 '<button class="wafab" id="wafab" aria-label="Escribinos por WhatsApp"><span class="dot"></span>'+WAICO(22)+'<span class="lb">Escribinos</span></button>'+
 '<section class="bot" id="bot" hidden aria-label="Chat de WhatsApp"><div class="wahead"><span class="mark">'+MARK+'</span><div><b class="bname"></b><small>Asistente automático · responde al instante</small></div><button class="x" id="botx" aria-label="Cerrar chat">×</button></div><div class="bmsgs" id="bmsgs"></div><div class="bqr" id="bqr"></div><form class="bform" id="bform"><input id="bin" placeholder="Escribí un mensaje" autocomplete="off" disabled><button aria-label="Enviar"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5V14l9-2-9-2V3.5L22 12z"/></svg></button></form></section>'+
 '<div class="toast" id="toast" role="status" hidden><span id="toastt"></span><button id="toastb">Ver en el panel</button></div>'+
 '<main id="panel"></main><dialog class="ficha" id="ficha"></dialog>');
function WAICO(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2l-.4-.2z"/></svg>'}

/* sitio */
function paintSite(){
 document.title=NAME;document.querySelectorAll(".bname").forEach(e=>e.textContent=NAME);document.querySelectorAll(".bmark").forEach(e=>e.innerHTML=MARK);
 $("sh-name").textContent=NAME;
 $("svc-list").innerHTML=SV.map((s,i)=>s.hide?"":'<article class="svc"><span class="ic">'+(C.icons[s.ic]||C.icons.def)+'</span><h3>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p><div class="row"><span class="pr">'+(s.desde?"<small>desde</small>":"<small>"+s.min+" min</small>")+money(s.p)+'</span><button class="btn sm" data-book="'+i+'">Reservar</button></div></article>').join("");
 $("team").innerHTML=PR.map(p=>'<article class="pro"><span class="av" style="background:'+p.c+'">'+ini(p.n)+'</span><h3>'+esc(p.n)+'</h3><p>'+esc(p.e)+'</p><p class="days">'+esc(p.d)+'</p></article>').join("");
 $("hours").innerHTML=C.hours.map(h=>"<li><span>"+h[0]+"</span><span>"+h[1]+"</span></li>").join("");
 $("faq").innerHTML=C.faq.map(f=>"<details><summary>"+esc(f[0])+"</summary><p>"+esc(f[1])+"</p></details>").join("");
 const u=nextFree(C.urgSvc,1)[0];$("urg-next").textContent=u?(rel(u.k)==="hoy"?"Hoy":rel(u.k)==="mañana"?"Mañana":rel(u.k))+" a las "+hm(u.m)+" hay lugar.":"";
 slotCard()}
let SC=null;
function slotCard(){
 const si=C.cardSvc,ks=DK.filter(k=>freeFor(si,-1,k).length).slice(0,3);if(!SC||!ks.includes(SC))SC=ks[0];
 const fr=SC?freeFor(si,-1,SC):[];
 $("slotcard").innerHTML='<h2>Turnos libres</h2><p class="sub">'+esc(SV[si].n)+' · elegí un horario y reservá en un minuto</p><div class="dtabs">'+ks.map(k=>'<button class="dtab" data-sc="'+k+'" aria-pressed="'+(k===SC)+'"><b>'+rel(k)+'</b><small>'+freeFor(si,-1,k).length+' libres</small></button>').join("")+'</div><div class="chips">'+fr.slice(0,12).map(x=>'<button class="chip-t" data-quick="'+x.k+'|'+x.m+'">'+hm(x.m)+'</button>').join("")+'</div><div class="foot"><span>Seña del '+Math.round(C.sena*100)+' %, se descuenta del total</span><button class="linkbtn" data-book="-1">Otro servicio →</button></div>'}

/* reserva */
let F=null;
function openBook(o){F=Object.assign({step:0,si:null,p:null,k:null,m:null,ap:null,cli:"",tel:"",pet:"",esp:"",fst:"",nota:"",err:""},o||{});
 if(F.si!=null){const ps=prosFor(F.si);F.step=ps.length>1?1:2;if(ps.length===1)F.p=ps[0]}
 if(F.k&&!DK.includes(F.k))F.k=null;if(!F.k)F.k=(nextFree(F.si??C.cardSvc,1)[0]||{k:DK[0]}).k;
 $("sheet").hidden=false;document.body.style.overflow="hidden";renderBook()}
function closeBook(){$("sheet").hidden=true;document.body.style.overflow=""}
const STEPS=["Servicio","Profesional","Día y hora","Tus datos","Seña"];
function hdr(){return '<div class="steps">'+STEPS.map((x,i)=>'<i class="'+(i<=F.step?"on":"")+'"></i>').join("")+'</div><div class="stepn">Paso '+(F.step+1)+' de 5 · '+STEPS[F.step]+'</div>'}
function renderBook(){
 const el=$("sbody");let h="";const s=F.si!=null?SV[F.si]:null;
 if(F.step===0){h=hdr()+"<h3>¿Qué necesitás?</h3><p class='sub'>"+(VET?"Elegí el servicio para tu mascota.":"Elegí el tipo de consulta.")+"</p>"+SV.map((x,i)=>'<button class="opt" data-svc="'+i+'"><span class="ic">'+(C.icons[x.ic]||C.icons.def)+'</span><span><b>'+esc(x.n)+'</b><span class="m">'+x.min+' min'+(x.desde?" · precio desde":"")+'</span></span><span class="pr">'+money(x.p)+'</span></button>').join("")}
 else if(F.step===1){h=hdr()+"<h3>¿Con quién?</h3><p class='sub'>"+esc(s.n)+"</p>"+prosFor(F.si).map(p=>'<button class="opt" data-pro="'+p+'"><span class="ic r" style="background:'+PR[p].c+'">'+ini(PR[p].n)+'</span><span><b>'+esc(PR[p].n)+'</b><span class="m">'+esc(PR[p].e)+'</span></span></button>').join("")+'<button class="opt" data-pro="-1"><span class="ic">'+C.icons.any+'</span><span><b>Me da igual</b><span class="m">El primer turno libre</span></span></button><button class="back" data-back>← Volver</button>'}
 else if(F.step===2){const fr=freeFor(F.si,F.p,F.k),ok=new Map(fr.map(x=>[x.m,x.p]));if(F.m!=null&&!ok.has(F.m))F.m=null;if(F.m!=null)F.ap=ok.get(F.m);
  const all=slots(F.k),am=all.filter(m=>m<13*60),pm=all.filter(m=>m>=13*60);
  const g=a=>'<div class="grid3">'+a.map(m=>'<button class="slot" data-min="'+m+'" '+(ok.has(m)?"":"disabled")+' aria-pressed="'+(F.m===m)+'">'+hm(m)+'</button>').join("")+'</div>';
  h=hdr()+"<h3>Elegí día y hora</h3><p class='sub'>"+esc(s.n)+" · "+(F.p===-1?"con quien tenga lugar":esc(proN(F.p)))+"</p><div class='dstrip'>"+DK.map(k=>{const n=freeFor(F.si,F.p,k).length,d=dOf(k);return '<button class="dbtn" data-day="'+k+'" aria-pressed="'+(k===F.k)+'" '+(n?"":"disabled")+'><small>'+(k===TK?"hoy":DW[d.getDay()])+'</small><b>'+d.getDate()+'</b><em>'+(n?n+" lib.":"lleno")+'</em></button>'}).join("")+"</div>"+
   (am.length?'<p class="part">Mañana</p>'+g(am):"")+(pm.length?'<p class="part">Tarde</p>'+g(pm):"")+
   "<button class='go' data-next "+(F.m==null?"disabled":"")+">"+(F.m==null?"Elegí un horario":"Seguir con "+rel(F.k)+" a las "+hm(F.m))+"</button><button class='back' data-back>← Volver</button>"}
 else if(F.step===3){h=hdr()+"<h3>Tus datos</h3><p class='sub'>Te mandamos la confirmación y el recordatorio por WhatsApp.</p>"+
  '<label class="l" for="i-cli">Nombre y apellido</label><input class="in" id="i-cli" autocomplete="name" value="'+esc(F.cli)+'">'+
  '<label class="l" for="i-tel">Celular con WhatsApp</label><input class="in" id="i-tel" inputmode="tel" autocomplete="tel" placeholder="099 123 456" value="'+esc(F.tel)+'">'+
  (VET?'<label class="l" for="i-pet">Nombre de tu mascota</label><input class="in" id="i-pet" value="'+esc(F.pet)+'"><label class="l">Es un…</label><div class="pills" data-g="esp">'+["Perro","Gato","Otro"].map(x=>'<button type="button" data-pill="'+x+'" aria-pressed="'+(F.esp===x)+'">'+x+'</button>').join("")+'</div>'
   :'<label class="l">¿Es tu primera consulta con nosotros?</label><div class="pills" data-g="fst">'+["Sí, es la primera","No, ya vine"].map(x=>'<button type="button" data-pill="'+x+'" aria-pressed="'+(F.fst===x)+'">'+x+'</button>').join("")+'</div>')+
  '<label class="l" for="i-nota">'+(VET?"¿Algo que tengamos que saber? (opcional)":"Contanos el motivo (opcional)")+'</label><textarea class="in" id="i-nota" placeholder="'+(VET?"Ej.: está decaído desde ayer, le toca la antirrábica":"Ej.: me duele una muela de abajo")+'">'+esc(F.nota)+'</textarea>'+
  '<div class="err" id="err">'+esc(F.err)+"</div><button class='go' data-data>Continuar</button><button class='back' data-back>← Volver</button>"}
 else if(F.step===4){const sn=sena(F.si);
  h=hdr()+"<h3>Confirmá con una seña</h3><p class='sub'>La seña asegura tu lugar y se descuenta del total. Si avisás con 24 h, te la devolvemos o pasás el turno.</p><div class='sum'>"+
  "<div><span>"+(VET?"Servicio":"Consulta")+"</span><span>"+esc(s.n)+"</span></div><div><span>Cuándo</span><span>"+fmtL(F.k)+" · "+hm(F.m)+"</span></div><div><span>"+(VET?"Atiende":"Profesional")+"</span><span>"+esc(proN(F.ap))+"</span></div>"+(VET?"<div><span>Mascota</span><span>"+esc(F.pet)+" ("+esc(F.esp.toLowerCase())+")</span></div>":"")+
  "<div><span>Total"+(s.desde?" (desde)":"")+"</span><span>"+money(s.p)+"</span></div><div class='tot'><span>Seña ahora</span><span>"+money(sn)+"</span></div></div>"+
  "<button class='go' data-pay>Pagar seña de "+money(sn)+"</button><button class='go sec' data-nopay>Reservar sin seña (queda a confirmar)</button><p class='note'>En la demo el pago es simulado. En el sistema real se paga con un link de pago (tarjeta, débito o transferencia) y el turno se confirma solo.</p><button class='back' data-back>← Volver</button>"}
 else{const b=F.made;
  h='<div class="okc"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div><h3>¡Listo, '+esc(first(F.cli))+'!</h3><p class="sub">'+esc(s.n)+' · '+fmtL(F.k)+' a las '+hm(F.m)+' '+esc(conN(F.ap))+'.</p>'+
  '<div class="minichat"><div class="who">Así te llega por WhatsApp</div><div class="bub">'+esc(confirmTxt(b))+'<time>ahora</time></div><div class="bub">Te escribimos 24 h antes para confirmar. Si no podés venir, tocá «Cambiar el día» y te ofrecemos otros horarios.<time>ahora</time></div><div class="qrs"><span>Confirmo ✓</span><span>Cambiar el día</span></div></div>'+
  "<button class='go' data-seepanel>Ver cómo le llega "+(VET?"a la veterinaria":"al consultorio")+"</button><button class='go sec' data-close>Volver al sitio</button>"}
 el.innerHTML=h;el.scrollTop=0}
function confirmTxt(b){const p=P(b);return "Hola "+first(p[0])+", tu turno quedó "+(b.st==="pend"?"reservado":"confirmado")+(VET&&p[2]?" para "+p[2]:"")+":\n"+SV[b.svc].n+"\n"+fmtL(b.day)+" · "+hm(b.min)+"\n"+proN(b.pro)+"\n"+(b.st==="pend"?"Podés dejar la seña con este link cuando quieras.":"Recibimos tu seña de "+money(sena(b.svc))+".")+"\n📍 "+C.addr}

function addBooking(o){const b=Object.assign({id:"n"+S.n++,st:"sena"},o);
 if(b.who==null){C.people.push([b.cli,b.tel,b.pet||"",b.esp||"",null]);b.who=C.people.length-1;S.extra=S.extra||[];S.extra.push(C.people[b.who])}
 S.book.push(b);
 addLog(b.src==="wa"?"bot":"web",(b.src==="wa"?"El asistente agendó a ":"Reserva online · ")+first(P(b)[0])+(VET&&P(b)[2]?" ("+P(b)[2]+")":""),SV[b.svc].n+", "+rel(b.day)+" "+hm(b.min)+(b.st==="sena"?" · seña "+money(sena(b.svc))+" cobrada":" · sin seña"));
 NEW=b.id;PD=b.day;save();renderPanel();paintSite();return b}
let NEW=null;
function toast(t){$("toastt").textContent=t;$("toast").hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>$("toast").hidden=true,7000)}

/* asistente de WhatsApp */
const BOT={msgs:[],mode:null,d:{}};
const hhmm=()=>{const n=new Date();return n.getHours()+":"+pad(n.getMinutes())};
function bAdd(me,t,extra){BOT.msgs.push({me,t,x:extra||"",at:hhmm()});bPaint()}
function bPaint(typing){$("bmsgs").innerHTML=BOT.msgs.map(m=>'<div class="bub'+(m.me?" me":"")+'">'+esc(m.t)+(m.x?'<span class="pay">'+esc(m.x)+'</span>':"")+'<time>'+m.at+(m.me?" ✓✓":"")+'</time></div>').join("")+(typing?'<div class="typing"><i></i><i></i><i></i></div>':"");const e=$("bmsgs");e.scrollTop=e.scrollHeight}
function bQR(list){$("bqr").innerHTML=list.map(q=>'<button data-q="'+esc(q[0])+'">'+esc(q[1])+'</button>').join("")}
function say(t,qr,extra){bQR([]);bPaint(true);const ms=matchMedia("(prefers-reduced-motion: reduce)").matches?0:650;setTimeout(()=>{bAdd(false,t,extra);bQR(qr||[]);$("bin").disabled=!BOT.mode;if(BOT.mode)$("bin").focus()},ms)}
const MENU=[["book","Reservar turno"],["price","Precios"],["hours","Horarios y dirección"],["urg",C.urgLabel],["human","Hablar con una persona"]];
function bot(q){
 const [a,...r]=q.split("|");BOT.mode=null;
 if(a==="start")say("¡Hola! Soy el asistente de "+NAME+". Te respondo al instante, a cualquier hora. ¿En qué te ayudo?",MENU);
 else if(a==="menu")say("¿Te ayudo con algo más?",MENU);
 else if(a==="price")say("Estos son los precios de referencia:\n"+SV.map(s=>"• "+s.n+": "+(s.desde?"desde ":"")+money(s.p)).join("\n")+"\n\nPara reservar se deja una seña del "+Math.round(C.sena*100)+" %, que se descuenta del total.",[["book","Reservar turno"],["menu","Otra consulta"]]);
 else if(a==="hours")say("Atendemos:\n"+C.hours.map(h=>"• "+h[0]+": "+h[1]).join("\n")+"\n\n📍 "+C.addr+"\n"+C.addrHint,[["book","Reservar turno"],["menu","Otra consulta"]]);
 else if(a==="urg"){const u=nextFree(C.urgSvc,1)[0];say(C.urgTxt+(u?"\n\nEl primer lugar para "+SV[C.urgSvc].n.toLowerCase()+" es "+rel(u.k)+" a las "+hm(u.m)+" "+conN(u.p)+".":""),u?[["slot|"+C.urgSvc+"|"+u.k+"|"+u.m+"|"+u.p,"Reservar "+rel(u.k)+" "+hm(u.m)],["menu","Otra consulta"]]:MENU)}
 else if(a==="human"){addLog("human","Pidió hablar con una persona","Le escribió al asistente por WhatsApp · queda para recepción");renderPanel();say("Listo, ya le avisé a recepción y te escriben en el horario de atención. Si querés, mientras tanto te dejo el turno reservado acá mismo.",[["book","Reservar turno"],["menu","Otra consulta"]])}
 else if(a==="book")say("Dale. ¿Para qué es el turno?",C.botSvcs.map(i=>["svc|"+i,SV[i].n]));
 else if(a==="svc"){const si=+r[0],fr=nextFree(si,3);BOT.d={si};say(fr.length?"Estos son los próximos turnos libres para "+SV[si].n.toLowerCase()+":":"No quedan lugares esta semana para ese servicio.",fr.map(x=>["slot|"+si+"|"+x.k+"|"+x.m+"|"+x.p,rel(x.k)+" "+hm(x.m)]).concat([["more|"+si,"Ver más horarios"]]))}
 else if(a==="more"){closeBot();openBook({si:+r[0]})}
 else if(a==="slot"){BOT.d={si:+r[0],k:r[1],m:+r[2],p:+r[3]};BOT.mode="name";say("Perfecto: "+SV[BOT.d.si].n+", "+fmtL(BOT.d.k)+" a las "+hm(BOT.d.m)+" "+conN(BOT.d.p)+".\n¿A nombre de quién lo reservo?")}
 else if(a==="pay"||a==="nopay"){const d=BOT.d;if(!fits(d.k,d.p,d.m,SV[d.si].min)||!open(d.k,d.m)){say("Uy, ese horario se acaba de ocupar. Te muestro otros:",[["svc|"+d.si,"Ver horarios libres"]]);return}
  const b=addBooking({day:d.k,min:d.m,pro:d.p,svc:d.si,cli:d.cli,tel:"099 555 818",pet:d.pet,esp:d.pet?"Mascota":"",st:a==="pay"?"sena":"pend",src:"wa"});
  say(a==="pay"?"¡Recibimos tu seña! ✅ Tu turno quedó confirmado. "+(d.k===TK?"Te esperamos hoy a las "+hm(d.m)+".":"Te escribo 24 h antes para recordártelo."):"Perfecto, te lo dejo reservado. Te escribo el día antes para confirmarlo.",[["menu","Gracias"]]);
  toast("Nuevo turno en la agenda: "+first(d.cli)+", "+rel(b.day)+" "+hm(b.min))}
}
function botText(t){if(!t)return;bAdd(true,t);const m=BOT.mode;BOT.mode=null;$("bin").value="";$("bin").disabled=true;
 if(m==="name"){BOT.d.cli=t.slice(0,40);if(VET){BOT.mode="pet";say("Gracias, "+first(t)+". ¿Y cómo se llama tu mascota?")}else conf()}
 else if(m==="pet"){BOT.d.pet=t.slice(0,30);conf()}
 else say("Te leo. Para ayudarte más rápido, elegí una opción:",MENU)}
function conf(){const d=BOT.d;say("Te reservo "+SV[d.si].n.toLowerCase()+(d.pet?" para "+d.pet:"")+" el "+fmtL(d.k)+" a las "+hm(d.m)+". Para confirmarlo se deja una seña de "+money(sena(d.si))+", que se descuenta del total.",[["pay","Pagar seña"],["nopay","Lo pago allá"]],"🔗 Link de pago · "+money(sena(d.si)))}
function openBot(){$("bot").hidden=false;if(!BOT.msgs.length)bot("start");else bPaint()}
function closeBot(){$("bot").hidden=true}

/* panel */
let PD=DK[0],PF=-1;
const STL={conf:"Confirmó",sena:"Seña paga",pend:"Sin seña",aus:"No vino",ok:"Atendido"};
const SRC={web:"Web",wa:"WhatsApp",tel:"Teléfono"};
const FICO={pay:"$",bot:"A",rem:"✓",move:"↻",web:"W",human:"?",vac:"V",send:"→"};
function renderPanel(){
 const B=S.book.filter(b=>b.st!=="can"),td=B.filter(b=>b.day===DK[0]);
 const conf=td.filter(b=>b.st==="conf"||b.st==="ok").length;
 const wk=B.filter(b=>b.st!=="pend"&&b.st!=="aus").reduce((a,b)=>a+sena(b.svc),0);
 let cap=0,used=0;DK.slice(0,6).forEach(k=>PR.forEach((x,p)=>{cap+=slots(k).length;used+=B.filter(b=>b.day===k&&b.pro===p).reduce((a,b)=>a+dur(b)/30,0)}));
 const list=B.filter(b=>b.day===PD&&(PF===-1||b.pro===PF)).sort((a,b)=>a.min-b.min||a.pro-b.pro);
 const nm=nowMin();let curId=null;if(PD===TK){const c=list.find(b=>b.min<=nm&&nm<b.min+dur(b));curId=c&&c.id}
 const due=C.dueList(S,{today,dateAdd,fdate,P});
 const per=DK.slice(0,6).map(k=>[k,B.filter(b=>b.day===k).reduce((a,b)=>a+SV[b.svc].p,0)]),mx=Math.max(...per.map(x=>x[1]),1);
 $("panel").innerHTML='<div class="wrap"><div class="ph"><div><h1>'+(nm<12*60?"Buen día":nm<20*60?"Buenas tardes":"Buenas noches")+', '+esc(NAME)+'</h1><p>'+fmtL(DK[0])[0].toUpperCase()+fmtL(DK[0]).slice(1)+' · todo lo que entra por la web y por WhatsApp cae acá solo.</p></div><button class="btn sm" data-book="-1">+ Agendar turno</button></div>'+
 '<div class="kpis">'+[[td.length,"turnos "+(DK[0]===TK?"hoy":rel(DK[0]))],[conf+" de "+td.length,"confirmados o ya atendidos"],[money(wk),"en señas cobradas por adelantado"],[Math.round(used/cap*100)+" %","agenda ocupada, próx. 6 días"]].map(k=>'<div class="kpi"><b>'+k[0]+'</b><span>'+k[1]+'</span></div>').join("")+'</div>'+
 '<div class="pcols"><section class="box"><div class="bh"><h2>Agenda · '+(PD===TK?"hoy, ":"")+fmtS(PD)+'</h2><div class="fpro" role="group" aria-label="Profesional"><button data-pf="-1" aria-pressed="'+(PF===-1)+'">Todos</button>'+PR.map((p,i)=>'<button data-pf="'+i+'" aria-pressed="'+(PF===i)+'"><i style="background:'+p.c+'"></i>'+esc(p.short)+'</button>').join("")+'</div></div>'+
 '<div class="dstrip">'+DK.map(k=>{const d=dOf(k),n=B.filter(b=>b.day===k&&(PF===-1||b.pro===PF)).length;return '<button class="dbtn" data-pd="'+k+'" aria-pressed="'+(k===PD)+'"><small>'+(k===TK?"hoy":DW[d.getDay()])+'</small><b>'+d.getDate()+'</b><em>'+n+' turnos</em></button>'}).join("")+'</div>'+
 '<ul class="ag">'+(list.length?list.map(b=>{const p=P(b);return '<li data-f="'+b.id+'" class="'+(b.id===NEW?"new ":"")+(b.id===curId?"now":"")+'"><span class="t">'+hm(b.min)+'<small>'+dur(b)+' min</small></span><span class="who"><b>'+esc(VET&&p[2]?p[2]+" · "+p[0]:p[0])+'</b><span><i class="pd" style="background:'+PR[b.pro].c+'"></i>'+esc(SV[b.svc].n)+' · '+esc(PR[b.pro].short)+' <em class="src" style="font-style:normal">'+SRC[b.src]+'</em></span></span><span class="act"><span class="st '+b.st+'">'+(b.id===curId?"En consulta":STL[b.st])+'</span>'+
  (b.st==="pend"?'<button class="mini pri" data-a="link|'+b.id+'">Mandar link de seña</button>':b.st==="sena"?'<button class="mini" data-a="rem|'+b.id+'">Mandar recordatorio</button>':b.st==="conf"&&b.day===TK?'<button class="mini" data-a="done|'+b.id+'">Atendido</button>':"")+'</span></li>'}).join(""):'<li style="cursor:default"><span></span><span class="empty">Sin turnos este día.</span></li>')+'</ul></section>'+
 '<div><section class="box"><h2>Lo que hizo el sistema hoy</h2><ul class="feed">'+S.log.slice().reverse().slice(0,6).map(l=>'<li><span class="fi">'+(FICO[l.k]||"•")+'</span><b>'+esc(l.a)+'</b><time>'+l.t+'</time><small>'+esc(l.b)+'</small></li>').join("")+'</ul></section>'+
 '<section class="box"><h2>'+esc(due.title)+'</h2><ul class="due">'+due.rows.map(x=>'<li><span><b>'+esc(x.a)+'</b><small>'+esc(x.b)+'</small></span>'+(x.sent?'<span class="st conf">Enviado</span>':'<button class="mini" data-a="due|'+esc(x.id)+'">Avisar por WhatsApp</button>')+'</li>').join("")+'</ul><p class="note">'+esc(due.note)+'</p></section>'+
 '<section class="box"><h2>Facturación agendada</h2><div class="bars">'+per.map(x=>'<span>'+rel(x[0])+'</span><span class="tr"><i style="width:'+(x[1]/mx*100).toFixed(1)+'%"></i></span><b>'+money(x[1])+'</b>').join("")+'</div><p class="note">Suma de los precios de los turnos reservados, por día.</p></section></div></div></div>'}
function ficha(id){const b=S.book.find(x=>x.id===id);if(!b)return;const p=P(b),i=b.who;
 const next=S.book.filter(x=>x.who===i&&!["can","ok","aus"].includes(x.st)&&(x.day>TK||x.day===TK&&x.min+30>nowMin())).sort((x,y)=>x.day.localeCompare(y.day)||x.min-y.min);
 $("ficha").innerHTML='<div class="fh"><span class="av" style="background:'+PR[b.pro].c+';width:56px;height:56px;font-size:19px">'+ini(VET&&p[2]?p[2]:p[0])+'</span><div><h2>'+esc(VET&&p[2]?p[2]:p[0])+'</h2><p>'+esc(VET?(p[0]+" · "+p[1]):p[1])+'</p></div><button class="x" data-fclose aria-label="Cerrar">×</button></div><div class="fb">'+C.ficha(b,i,{today,dateAdd,fdate,esc,money,SV,P})+
 '<h3>Próximos turnos</h3><ul class="hist">'+(next.length?"":'<li><span>—</span><b>No tiene otro turno reservado</b></li>')+next.map(x=>'<li><span>'+rel(x.day)+' '+hm(x.min)+'</span><b>'+esc(SV[x.svc].n)+' · '+esc(PR[x.pro].short)+' · '+STL[x.st]+'</b></li>').join("")+'</ul>'+
 '<div class="frow"><button class="btn sm wa" data-a="msg|'+b.id+'">'+WAICO(18)+' Escribirle</button><button class="btn sm line" data-a="move|'+b.id+'">Pasar al próximo libre</button></div></div>';
 const d=$("ficha");d.showModal?d.showModal():d.setAttribute("open","")}
function act(a,id){
 if(a==="due"){const x=C.dueList(S,{today,dateAdd,fdate,P}).rows.find(r=>r.id===id);if(!x)return;S.sent=S.sent||[];S.sent.push(id);addLog("vac",C.dueSent+" · "+x.a,"Mensaje con link para reservar");renderPanel();return}
 const b=S.book.find(x=>x.id===id);if(!b)return;const n=first(P(b)[0]);
 if(a==="link"){addLog("send","Link de seña enviado a "+n,money(sena(b.svc))+" · "+SV[b.svc].n);b.st="sena";addLog("pay","Seña recibida · "+n,"Pagó con el link a los pocos minutos")}
 else if(a==="rem"){b.st="conf";addLog("rem","Recordatorio enviado · "+n+" confirmó",SV[b.svc].n+", "+rel(b.day)+" "+hm(b.min))}
 else if(a==="done")b.st="ok";
 else if(a==="msg"){addLog("send","Mensaje enviado a "+n,"Desde la ficha, por WhatsApp")}
 else if(a==="move"){const nx=nextFree(b.svc,6,b.pro).find(x=>x.k!==b.day||x.m!==b.min);if(nx){const o=rel(b.day)+" "+hm(b.min);b.day=nx.k;b.min=nx.m;addLog("move","Turno de "+n+" movido",o+" → "+rel(nx.k)+" "+hm(nx.m)+" · se le avisó por WhatsApp");PD=nx.k;NEW=b.id}$("ficha").close()}
 save();renderPanel();paintSite()}

/* vista */
function setView(v){document.body.dataset.view=v;document.querySelectorAll(".vseg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===v));if(location.hash!==(v==="panel"?"#panel":"")){history.replaceState(null,"",location.pathname+location.search+(v==="panel"?"#panel":""))}scrollTo(0,0)}
document.addEventListener("click",e=>{
 const t=e.target.closest("button,[data-f],a[href='#reservar']");if(!t)return;const d=t.dataset;
 if(t.matches("a[href='#reservar']")){e.preventDefault();openBook();return}
 if(d.view){setView(d.view);return}
 if(t.id==="reset"){try{localStorage.removeItem(KEY)}catch(x){}location.reload();return}
 if(t.id==="wafab"||d.wa!=null){openBot();return}
 if(t.id==="botx"){closeBot();return}
 if(t.id==="toastb"){$("toast").hidden=true;closeBot();closeBook();setView("panel");return}
 if(d.q!=null){bAdd(true,t.textContent);bot(d.q);return}
 if(d.sc){SC=d.sc;slotCard();return}
 if(d.quick){const [k,m]=d.quick.split("|");openBook({si:C.cardSvc,k,m:+m});return}
 if(d.book!=null){openBook(+d.book>=0?{si:+d.book}:{});return}
 if("close" in d){closeBook();return}
 if(d.fclose!=null){$("ficha").close();return}
 if(d.pf!=null){PF=+d.pf;renderPanel();return}
 if(d.pd){PD=d.pd;NEW=null;renderPanel();return}
 if(d.a){e.stopPropagation();const [a,id]=d.a.split("|");act(a,id);return}
 if(d.f){ficha(d.f);return}
 if(!F||$("sheet").hidden)return;
 if(d.svc!=null){F.si=+d.svc;const ps=prosFor(F.si);if(ps.length===1){F.p=ps[0];F.step=2}else F.step=1}
 else if(d.pro!=null){F.p=+d.pro;F.step=2}
 else if(d.day){F.k=d.day;F.m=null}
 else if(d.min){F.m=+d.min;const fr=freeFor(F.si,F.p,F.k).find(x=>x.m===F.m);F.ap=fr?fr.p:F.p}
 else if("next" in d)F.step=3;
 else if("back" in d){F.step=Math.max(0,F.step-1);if(F.step===1&&prosFor(F.si).length===1)F.step=0;F.err=""}
 else if(d.pill){F[t.parentElement.dataset.g]=d.pill;keep();}
 else if("data" in d){keep();const dig=F.tel.replace(/\D/g,"");
  F.err=F.cli.length<3?"Escribí tu nombre y apellido.":!/^09\d{7}$/.test(dig)?"Revisá el celular: 9 dígitos, empieza con 09.":VET&&!F.pet?"¿Cómo se llama tu mascota?":VET&&!F.esp?"Contanos si es perro, gato u otro.":"";
  if(!F.err)F.step=4}
 else if("pay" in d||"nopay" in d){if(!fits(F.k,F.ap,F.m,SV[F.si].min)){F.step=2;F.m=null;renderBook();return}
  F.made=addBooking({day:F.k,min:F.m,pro:F.ap,svc:F.si,cli:F.cli,tel:F.tel,pet:F.pet,esp:F.esp,st:"pay" in d?"sena":"pend",src:"web"});F.step=5}
 else if("seepanel" in d){closeBook();setView("panel");return}
 else return;
 renderBook()});
function keep(){const v=id=>$(id)?$(id).value.trim():"";F.cli=v("i-cli")||F.cli;F.tel=v("i-tel")||F.tel;F.nota=v("i-nota");if(VET)F.pet=v("i-pet")||F.pet}
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")closeBook()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("sheet").hidden)closeBook();else if(!$("bot").hidden)closeBot()}});
$("bform").addEventListener("submit",e=>{e.preventDefault();botText($("bin").value.trim())});
$("ficha").addEventListener("click",e=>{if(e.target.id==="ficha")$("ficha").close()});
if(S.extra)S.extra.forEach(x=>C.people.push(x));
paintSite();renderPanel();setView(location.hash==="#panel"?"panel":"site");
setInterval(()=>{if(document.body.dataset.view==="panel"&&!$("ficha").open)renderPanel()},60000);
}
