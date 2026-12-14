/* Datos de ejemplo del rubro: los usan el sitio y el panel. */
{
const I=(d,w)=>'<svg width="'+(w||22)+'" height="'+(w||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const CUT='<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>';
const RAZOR='<path d="M4 20 14 10M14 10l3-3 3 3-3 3zM9 6l9 9"/>';
const people=[["Martín Rodríguez","099 555 123"],["Diego Silva","098 555 417"],["Santiago Pereira","094 555 260"],["Nicolás Castro","091 555 884"],["Joaquín Méndez","095 555 302"],["Andrés López","092 555 771"],["Facundo Martínez","099 555 640"],["Bruno Sosa","098 555 219"],["Agustín Díaz","094 555 935"],["Matías Ferreira","091 555 508"],["Gonzalo Acosta","095 555 117"],["Federico Núñez","092 555 346"],["Lucas Olivera","099 555 782"],["Rodrigo Rivero","098 555 064"],["Emiliano Cabrera","094 555 451"],["Sebastián Viera","091 555 690"],["Tomás González","095 555 823"],["Ignacio Suárez","092 555 175"]];
const FN=["Pablo","Juan","Emiliano","Bruno","Ignacio","Rodrigo","Alejandro","Sebastián","Maximiliano","Leandro","Franco","Mateo","Valentín","Thiago","Germán","Fabián"],LN=["Silva","González","Rodríguez","Fernández","Pérez","Martínez","Sosa","Suárez","Ramírez","Hernández","Olivera","Morales"];
for(let i=0;people.length<56;i++)people.push([FN[i%FN.length]+" "+LN[(i*5+3)%LN.length],"09"+(1+i%9)+" 555 "+String(100+(i*137)%900)]);
const N0=people.length;
const CORTE=["Fade bajo, máquina 1 a los costados, tijera arriba","Degradé medio, raya marcada del lado izquierdo","Clásico con tijera, nuca en recto","Fade alto, 0 a los costados, texturizado arriba","Máquina 2 pareja, perfilado de patillas"];
const PREF=["Barba con contorno marcado, sin bajar del maxilar","No le gusta el gel: termina con cera mate","Toma café cortado","Prefiere los sábados de mañana","Piel sensible: aceite después del afeitado"];
window.CFG={rub:"barberia",key:"demo.barberia.v1",name:"Barbería Del Puerto",sena:.3,
 txt:{pick:"Elegí el servicio.",notaL:"¿Algo que tenga que saber tu barbero? (opcional)",notaPh:"Ej.: quiero el mismo fade de la otra vez, un poco más corto",svcL:1,who:"Un cliente",now:"Atendiendo"},
 addr:"Sarandí 512, Ciudad Vieja, Montevideo",addrHint:"A media cuadra de la plaza Matriz. Hay estacionamiento tarifado en la cuadra.",
 markSvg:I(RAZOR,22),
 hours:[["Lunes a viernes","9:00 a 19:00"],["Sábados","9:00 a 13:00"],["Domingos","Cerrado"]],
 pros:[{n:"Facundo Pintos",short:"Facu",e:"Fades, degradés y diseños",d:"Lunes a sábados · mañana y tarde",c:"#c9963f"},
       {n:"Rodrigo Albín",short:"Rodri",e:"Cortes clásicos y afeitado con navaja",d:"Lunes a sábados · mañana y tarde",c:"#4d7a74"},
       {n:"Bruno Techera",short:"Bruno",e:"Barba, color y platinados",d:"Lunes a viernes · mañana y tarde",c:"#a2553a",load:.85}],
 svc:[{n:"Corte",min:30,p:600,ic:"cut",d:"Corte a máquina o tijera, lavado y peinado. Te asesoramos según tu tipo de pelo.",pros:[0,1,2]},
      {n:"Corte y barba",min:45,p:850,ic:"combo",d:"Corte completo y arreglo de barba con navaja, toalla caliente y aceite.",pros:[0,1,2]},
      {n:"Barba",min:30,p:450,ic:"razor",d:"Perfilado y rebaje con máquina y navaja, toalla caliente y aceite para barba.",pros:[1,2]},
      {n:"Afeitado clásico",min:40,p:550,ic:"towel",d:"Afeitado completo con navaja, espuma caliente y toalla. Para dejar la cara al ras.",pros:[1]},
      {n:"Corte de niño",min:30,p:450,ic:"kid",d:"Para chicos de hasta 12 años, con paciencia y sin apuro.",pros:[0,1]},
      {n:"Platinado o color",min:120,p:2200,desde:1,ic:"drop",d:"Decoloración, matiz y color de fantasía. El precio depende del largo.",pros:[2]},
      {n:"Cejas y perfilado",min:15,p:250,ic:"brow",d:"Prolijado de cejas con navaja o pinza.",pros:[0,1,2]}],
 icons:{cut:I(CUT),combo:I(CUT+'<path d="M15 21c2-1 5-1 6-4"/>'),razor:I(RAZOR),towel:I('<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M4 10h16M4 14h16"/>'),kid:I('<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>'),drop:I('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),brow:I('<path d="M3 11c4-4 12-5 18-1"/><path d="M6 16c2.5 1.6 6 1.6 8.5 0"/>'),any:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),def:I(CUT)},
 people,cardSvc:0,urgSvc:0,urgLabel:"Necesito un corte para hoy",botSvcs:[0,1,2,3,4],
 urgTxt:"Si te surgió algo y necesitás el corte hoy, te buscamos el primer lugar libre con cualquiera de los barberos. Si ya no queda nada, te anotamos en la lista de espera y te escribimos apenas se libere un horario.",
 faq:[["¿Atienden por orden de llegada?","Damos prioridad a los turnos reservados. Si venís sin turno te atendemos en el primer hueco libre, pero con reserva no esperás."],["¿Por qué piden seña?","Para que el horario quede reservado para vos. Es el 30 % del servicio, se descuenta del total y, si avisás con 24 horas, te la devolvemos o cambiás el día."],["¿Puedo elegir siempre al mismo barbero?","Sí. Elegís con quién al reservar, y en tu ficha queda cómo te gusta el corte."],["¿Me avisan cuando me toca volver a cortar?","Sí. A las 3 o 4 semanas te llega un mensaje con el link para reservar."],["¿Puedo reservar para mi hijo y para mí?","Sí, hacé una reserva para cada uno. Si son en el mismo horario, los atendemos en simultáneo."]],
 dueSent:"Aviso enviado",
 dueList(S){const rows=[];people.slice(0,N0).forEach((p,i)=>{const w=2+(i*3)%4;if(w>=4&&rows.length<5)rows.push({id:"r"+i,a:p[0],b:"Último corte hace "+w+" semanas · "+p[1],sent:(S.sent||[]).includes("r"+i)})});
  return {title:"Clientes para volver a cortar",rows,note:"El sistema detecta a quién ya le toca volver a cortarse y le manda el aviso con el link para reservar."}},
 ficha(b,i,h){if(i>=N0)return '<h3>Cliente nuevo</h3><p class="mut" style="margin:0">Reservó online. En la primera visita queda guardada su ficha: cómo le gusta el corte, la barba y sus preferencias.</p>';
  const w=2+(i*3)%4,vis=6+(i*3)%20,since=2019+(i%6);
  const hist=[[w*7,i%2?"Corte y barba":"Corte"],[w*7+24,"Corte"],[w*7+50,i%3?"Corte y barba":"Barba"]];
  return '<div class="kv"><div><small>Cliente desde</small><b>'+since+'</b></div><div><small>Visitas</small><b>'+vis+'</b></div><div><small>Último corte</small><b>hace '+w+' semanas</b></div><div><small>Gasto promedio</small><b>$ '+(600+(i*90)%500).toLocaleString("es-UY")+'</b></div></div>'+
   '<div class="kv" style="grid-template-columns:1fr"><div><small>Su corte</small><b>'+CORTE[i%CORTE.length]+'</b></div></div>'+
   '<p class="note">'+PREF[i%PREF.length]+'</p>'+
   '<h3>Historial</h3><ul class="hist">'+hist.map(x=>'<li><span>'+h.fdate(h.dateAdd(-x[0]))+'</span><b>'+x[1]+'</b></li>').join("")+'</ul>'}};
/* ficha de muestra en el sitio */
if(document.getElementById("ficha-next")){const d=new Date();d.setDate(d.getDate()+6);document.getElementById("ficha-next").textContent="Próximo corte sugerido: "+d.getDate()+" "+["ene","feb","mar","abr","may","jun","jul","ago","set","oct","nov","dic"][d.getMonth()]+". Te avisamos unos días antes.";}
}
