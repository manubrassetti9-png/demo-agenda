/* Datos de ejemplo del rubro: los usan el sitio y el panel. */
{
const I=(d,w)=>'<svg width="'+(w||22)+'" height="'+(w||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const TOOTH='<path d="M7 3C4.5 3 3 5 3 7.5c0 2 .8 3.5 1.5 5 .6 1.4.8 3 1.1 4.8.3 1.9.8 3.7 2 3.7 1.3 0 1.5-2 1.9-3.7.3-1.3.7-2.3 2.5-2.3s2.2 1 2.5 2.3c.4 1.7.6 3.7 1.9 3.7 1.2 0 1.7-1.8 2-3.7.3-1.8.5-3.4 1.1-4.8.7-1.5 1.5-3 1.5-5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>';
const people=[["Lucía Fernández","099 555 123"],["Martín Pereira","098 555 417"],["Sofía Rodríguez","094 555 260"],["Diego Silva","091 555 884"],["Valentina Gómez","095 555 302"],["Andrés López","092 555 771"],["Camila Martínez","099 555 640"],["Federico Sosa","098 555 219"],["Agustina Díaz","094 555 935"],["Nicolás Castro","091 555 508"],["Florencia Núñez","095 555 117"],["Joaquín Méndez","092 555 346"],["Micaela Olivera","099 555 782"],["Santiago Rivero","098 555 064"],["Rosario Cabrera","094 555 451"],["Gonzalo Acosta","091 555 690"],["Paula Viera","095 555 823"],["Matías Ferreira","092 555 175"]];
const FN=["Carolina","Pablo","Laura","Juan","Mariana","Emiliano","Natalia","Bruno","Lorena","Ignacio","Verónica","Rodrigo","Cecilia","Alejandro","Daniela","Sebastián"],LN=["Silva","González","Rodríguez","Fernández","Pérez","Martínez","Sosa","Suárez","Ramírez","Hernández","Olivera","Morales"];
for(let i=0;people.length<56;i++)people.push([FN[i%FN.length]+" "+LN[(i*5+3)%LN.length],"09"+(1+i%9)+" 555 "+String(100+(i*137)%900)]);
const N0=people.length;
const TREAT=["Consulta y diagnóstico","Limpieza y destartraje","Arreglo de caries","Control","Radiografía panorámica","Extracción simple"];
window.CFG={rub:"dent",key:"demo.dental.v2",name:"Clínica Dental Sur",sena:.3,
 addr:"Bulevar Artigas 1150, Montevideo",addrHint:"Planta baja, con rampa. Estacionamiento en la cuadra.",
 markSvg:I(TOOTH,22),
 hours:[["Lunes a viernes","9:00 a 19:00"],["Sábados","9:00 a 13:00"],["Domingos y feriados","Cerrado"]],
 pros:[{n:"Dra. Carolina Méndez",short:"Dra. Méndez",e:"Odontología general y estética",d:"Lunes a sábados · mañana y tarde",c:"#1447e6"},
       {n:"Dr. Pablo Suárez",short:"Dr. Suárez",e:"Ortodoncia e implantes",d:"Lunes a viernes · mañana y tarde",c:"#0f8f7f"},
       {n:"Dra. Inés Bentancor",short:"Dra. Bentancor",e:"Odontopediatría (niños hasta 14 años)",d:"Lunes a viernes · tarde",c:"#c93a74",load:.7}],
 svc:[{n:"Consulta y diagnóstico",min:30,p:1800,ic:"tooth",d:"Revisión completa, radiografía si hace falta y presupuesto por escrito.",pros:[0,1]},
      {n:"Limpieza y destartraje",min:45,p:2400,ic:"spark",d:"Sacamos el sarro y la placa, pulido y control de encías. Recomendado cada 6 meses.",pros:[0,1]},
      {n:"Arreglo de caries",min:45,p:3200,ic:"shield",d:"Restauración con resina del mismo color del diente, en una sola sesión.",pros:[0,1]},
      {n:"Blanqueamiento",min:60,p:9500,desde:1,ic:"spark",d:"En consultorio, con control a los 15 días. Primero vemos si es para vos.",pros:[0]},
      {n:"Control de ortodoncia",min:30,p:1600,ic:"brace",d:"Ajuste de brackets o alineadores, para pacientes en tratamiento.",pros:[1]},
      {n:"Urgencia por dolor",min:30,p:2000,hide:1,ic:"bolt",d:"Si te duele, te vemos en el día y aliviamos el dolor en la consulta.",pros:[0,1]},
      {n:"Consulta para niños",min:30,p:1700,ic:"kid",d:"Primera visita sin miedo, flúor, selladores y control de la boca que crece.",pros:[2]}],
 icons:{tooth:I(TOOTH),spark:I('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'),shield:I('<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),brace:I('<path d="M3 9c3 2 15 2 18 0M3 15c3-2 15-2 18 0"/><rect x="6" y="9.5" width="3" height="5" rx="1"/><rect x="15" y="9.5" width="3" height="5" rx="1"/>'),bolt:I('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),kid:I('<circle cx="12" cy="8" r="4"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7M10.5 8h.01M13.5 8h.01"/>'),any:I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),def:I(TOOTH)},
 people,cardSvc:0,urgSvc:5,urgLabel:"Tengo dolor",botSvcs:[0,1,2,5,6],
 urgTxt:"Si tenés dolor fuerte, hinchazón o se te rompió un diente, te vemos en el día. Mientras tanto podés tomar el analgésico que uses habitualmente y evitar lo muy frío o muy caliente. Si hay fiebre o la cara se hincha mucho, consultá en emergencia.",
 faq:[["¿Atienden por mutualista o seguro?","No trabajamos con mutualistas. Te damos boleta para que, si tu seguro lo cubre, puedas pedir el reintegro."],["¿Por qué piden seña?","Para que el horario quede reservado para vos. Es el "+30+" % de la consulta, se descuenta del total y, si avisás con 24 horas, te la devolvemos o cambiás el día."],["¿Puedo cambiar o cancelar el turno?","Sí, desde el mismo WhatsApp del recordatorio. Tocás «Cambiar el día» y te ofrecemos los horarios libres."],["¿Atienden niños?","Sí, la Dra. Bentancor atiende niños hasta 14 años, de lunes a viernes por la tarde."],["¿Hacen presupuesto antes?","Siempre. En la consulta de diagnóstico te damos el plan y el presupuesto por escrito, sin compromiso."]],
 dueSent:"Recordatorio de control enviado",
 dueList(S,h){const rows=[];people.slice(0,N0).forEach((p,i)=>{const m=4+(i*5)%7;if(m>=6&&rows.length<5)rows.push({id:"c"+i,a:p[0],b:"Última limpieza hace "+m+" meses · "+p[1],sent:(S.sent||[]).includes("c"+i)})});
  return {title:"Controles de 6 meses pendientes",rows,note:"El sistema detecta quién no volvió al control y le manda un mensaje con el link para reservar."}},
 ficha(b,i,h){if(i>=N0)return '<h3>Paciente nuevo</h3><p class="mut" style="margin:0">Reservó online. Los datos de la primera consulta quedan cargados acá.</p>';
  const m=4+(i*5)%7,vis=3+(i*3)%9,since=2019+(i%5);
  const hist=[[m*30,TREAT[1]],[m*30+40,TREAT[i%3===0?2:3]],[m*30+200,TREAT[0]]];
  return '<div class="kv"><div><small>Paciente desde</small><b>'+since+'</b></div><div><small>Visitas</small><b>'+vis+'</b></div><div><small>Última visita</small><b>hace '+m+' meses</b></div><div><small>Saldo</small><b>$ 0</b></div></div>'+
   (i%5===2?'<div class="alert">Alergia a la penicilina</div>':"")+(i%4===1?'<p class="note">Plan en curso: ortodoncia con alineadores, control mensual (sesión '+(3+i%9)+' de 18).</p>':"")+
   '<h3>Historial</h3><ul class="hist">'+hist.map(x=>'<li><span>'+h.fdate(h.dateAdd(-x[0]))+'</span><b>'+x[1]+'</b></li>').join("")+'</ul>'}};
}
