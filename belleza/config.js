/* Datos de ejemplo del rubro: los usan el sitio y el panel. */
{
const I=(d,w)=>'<svg width="'+(w||22)+'" height="'+(w||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const CUT='<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>';
const people=[["Lucía Fernández","099 555 123"],["Martina Pereira","098 555 417"],["Sofía Rodríguez","094 555 260"],["Diego Silva","091 555 884"],["Valentina Gómez","095 555 302"],["Andrés López","092 555 771"],["Camila Martínez","099 555 640"],["Florencia Sosa","098 555 219"],["Agustina Díaz","094 555 935"],["Nicolás Castro","091 555 508"],["Carolina Núñez","095 555 117"],["Joaquín Méndez","092 555 346"],["Micaela Olivera","099 555 782"],["Santiago Rivero","098 555 064"],["Rosario Cabrera","094 555 451"],["Gonzalo Acosta","091 555 690"],["Paula Viera","095 555 823"],["Matías Ferreira","092 555 175"]];
const FN=["Carolina","Pablo","Laura","Juan","Mariana","Emiliano","Natalia","Bruno","Lorena","Ignacio","Verónica","Rodrigo","Cecilia","Alejandro","Daniela","Sebastián"],LN=["Silva","González","Rodríguez","Fernández","Pérez","Martínez","Sosa","Suárez","Ramírez","Hernández","Olivera","Morales"];
for(let i=0;people.length<56;i++)people.push([FN[i%FN.length]+" "+LN[(i*5+3)%LN.length],"09"+(1+i%9)+" 555 "+String(100+(i*137)%900)]);
const N0=people.length;
const COLOR=["7.1 + 6 % · 35 min","8.3 + 6 % · matiz 9.12","6.0 + 9 % · cubre canas","9.1 + 9 % · reflejos","5.4 + 6 % · cobrizo"];
const PREF=["Café sin azúcar","Prefiere los sábados de mañana","Cuero cabelludo sensible: champú neutro","Corte en seco","Le gusta que le avisen con 2 días"];
window.CFG={rub:"belleza",key:"demo.belleza.v1",name:"Estudio Alma",sena:.3,
 txt:{pick:"Elegí el servicio.",notaL:"¿Algo que tengamos que saber? (opcional)",notaPh:"Ej.: quiero cortar las puntas y hacer un color más claro",svcL:1,who:"Una clienta",now:"Atendiendo"},
 addr:"Av. Brasil 2840, Pocitos, Montevideo",addrHint:"Planta baja, a media cuadra de la rambla. Hay estacionamiento en la cuadra.",
 markSvg:I(CUT,22),
 hours:[["Lunes a viernes","9:00 a 19:00"],["Sábados","9:00 a 13:00"],["Domingos","Cerrado"]],
 pros:[{n:"Valentina Ríos",short:"Vale",e:"Color, mechas y balayage",d:"Lunes a sábados · mañana y tarde",c:"#9b3b62"},
       {n:"Nicolás Benítez",short:"Nico",e:"Cortes y barbería",d:"Lunes a sábados · mañana y tarde",c:"#2f5d62"},
       {n:"Sofía Duarte",short:"Sofi",e:"Uñas, cejas y estética facial",d:"Lunes a viernes · mañana y tarde",c:"#c07a2c",load:.85}],
 svc:[{n:"Corte de pelo",min:30,p:900,ic:"cut",d:"Lavado, corte y secado. Te asesoramos según tu tipo de pelo.",pros:[0,1]},
      {n:"Color o retoque de raíz",min:90,p:2200,desde:1,ic:"drop",d:"Color completo o retoque de raíz. Guardamos tu fórmula para la próxima vez.",pros:[0]},
      {n:"Mechas o balayage",min:120,p:4500,desde:1,ic:"spark",d:"Iluminación a mano alzada, con matiz y tratamiento incluido.",pros:[0]},
      {n:"Barba y perfilado",min:30,p:600,ic:"razor",d:"Perfilado con navaja, toalla caliente y aceite para barba.",pros:[1]},
      {n:"Peinado para evento",min:60,p:1500,ic:"star",d:"Recogidos, ondas o brushing para casamientos, fiestas o fotos.",pros:[0,1]},
      {n:"Manicura semipermanente",min:60,p:1100,ic:"hand",d:"Esmaltado semipermanente que dura hasta 3 semanas, con cuidado de cutículas.",pros:[2]},
      {n:"Limpieza facial",min:60,p:1800,ic:"leaf",d:"Limpieza profunda, extracción, mascarilla e hidratación según tu piel.",pros:[2]},
      {n:"Cejas y depilación",min:30,p:700,desde:1,ic:"brow",d:"Diseño de cejas, perfilado o depilación con cera por zona.",pros:[2]}],
 icons:{cut:I(CUT),drop:I('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),spark:I('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'),razor:I('<path d="M4 20 14 10M14 10l3-3 3 3-3 3zM9 6l9 9"/>'),star:I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),hand:I('<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A5.5 5.5 0 0 1 5 17.3L3.6 14a1.5 1.5 0 0 1 2.6-1.4L8 15"/>'),leaf:I('<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19l7-7"/>'),brow:I('<path d="M3 11c4-4 12-5 18-1"/><path d="M6 16c2.5 1.6 6 1.6 8.5 0"/>'),any:I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),def:I(CUT)},
 people,cardSvc:0,urgSvc:4,urgLabel:"Necesito un turno para hoy",botSvcs:[0,1,3,5,6],
 urgTxt:"Si tenés un evento o te surgió algo a último momento, te buscamos el primer lugar libre. Si ya no queda nada para hoy, te anotamos en la lista de espera y te escribimos apenas se libere un horario.",
 faq:[["¿Por qué piden seña?","Para que el horario quede reservado para vos. Es el 30 % del servicio, se descuenta del total y, si avisás con 24 horas, te la devolvemos o cambiás el día."],["¿Cuánto sale el color?","Depende del largo y de lo que quieras hacer. El precio que ves es desde; en la primera visita te lo confirmamos antes de empezar."],["¿Guardan mi fórmula de color?","Sí. Queda en tu ficha, así la próxima vez te hacemos exactamente el mismo tono."],["¿Me avisan cuando me toca el retoque?","Sí, a las 5 o 6 semanas te llega un mensaje con el link para reservar."],["¿Puedo reservar para dos personas?","Sí, hacé una reserva para cada una. Si son en el mismo horario, las atendemos en simultáneo."]],
 dueSent:"Aviso de retoque enviado",
 dueList(S){const rows=[];people.slice(0,N0).forEach((p,i)=>{const w=4+(i*3)%5;if(w>=6&&rows.length<5)rows.push({id:"r"+i,a:p[0],b:"Último color hace "+w+" semanas · "+p[1],sent:(S.sent||[]).includes("r"+i)})});
  return {title:"Clientas para el retoque",rows,note:"El sistema detecta a quién ya le toca el retoque de color y le manda el aviso con el link para reservar."}},
 ficha(b,i,h){if(i>=N0)return '<h3>Clienta nueva</h3><p class="mut" style="margin:0">Reservó online. En la primera visita queda guardada su ficha: fórmula, preferencias y servicios.</p>';
  const w=4+(i*3)%5,vis=4+(i*3)%14,since=2020+(i%5);
  const hist=[[w*7,i%2?"Color o retoque de raíz":"Corte de pelo"],[w*7+35,"Corte de pelo"],[w*7+80,i%3?"Manicura semipermanente":"Mechas o balayage"]];
  return '<div class="kv"><div><small>Clienta desde</small><b>'+since+'</b></div><div><small>Visitas</small><b>'+vis+'</b></div><div><small>Última visita</small><b>hace '+w+' semanas</b></div><div><small>Gasto promedio</small><b>$ '+(1200+(i*170)%1800).toLocaleString("es-UY")+'</b></div></div>'+
   (i%2?'<div class="kv" style="grid-template-columns:1fr"><div><small>Fórmula de color</small><b>'+COLOR[i%COLOR.length]+'</b></div></div>':"")+
   '<p class="note">'+PREF[i%PREF.length]+'</p>'+
   '<h3>Historial</h3><ul class="hist">'+hist.map(x=>'<li><span>'+h.fdate(h.dateAdd(-x[0]))+'</span><b>'+x[1]+'</b></li>').join("")+'</ul>'}};
/* ficha de color de muestra en el sitio */
if(document.getElementById("ficha-next")){const d=new Date();d.setDate(d.getDate()+9);document.getElementById("ficha-next").textContent="Próximo retoque sugerido: "+d.getDate()+" "+["ene","feb","mar","abr","may","jun","jul","ago","set","oct","nov","dic"][d.getMonth()]+". Te avisamos unos días antes.";}
}
