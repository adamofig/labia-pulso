'use strict';
const stage=document.querySelector('#stage'), step=document.querySelector('#step');
const first={
  question:'Tu competencia cobra un 20 % menos. ¿Por qué debería elegirte?',
  options:[
    ['Te igualo el precio si firmamos hoy.', 'Has cedido antes de comparar', 'Todavía desconoces qué incluye la otra oferta. Averígualo antes de negociar el precio.'],
    ['¿Qué incluye su propuesta para la puesta en marcha?', 'Abriste la comparación', 'Al preguntar por el alcance, Roberto puede explicar qué tendría que hacer su equipo.'],
    ['Tenemos el mejor servicio del mercado.', 'Falta una diferencia concreta', 'Una promesa general es difícil de comprobar. Pregunta qué necesita Roberto para empezar.']
  ]
};
const followups=[
  {
    question:'¿Así de fácil? Entonces, ¿puedes bajarlo otro 10 %?',
    options:[
      ['Sí, si me confirmas el pedido ahora mismo.', 'Otra concesión', 'Ya cediste dos veces sin conocer su alternativa. Aclara el alcance antes de fijar el precio.'],
      ['No. Esta oferta vence en una hora.', 'La urgencia deja la duda abierta', 'Roberto todavía necesita saber qué justifica tu precio. Compara las dos propuestas.'],
      ['Antes de ajustar más, ¿quién instalará el sistema con la otra oferta?', 'Recuperaste la conversación', 'Preguntaste por una tarea que puede costarle horas al equipo de Roberto. Ahora puedes comparar el coste total.']
    ],best:2
  },
  {
    question:'La otra empresa solo nos da el software. Mi equipo tendría que instalarlo en dos semanas.',
    options:[
      ['Nosotros lo instalamos. ¿Calculamos juntos cuántas horas se ahorraría tu equipo?', 'Convertiste una diferencia en valor', 'Relacionaste la instalación con el plazo del comprador y propusiste una comparación concreta.'],
      ['Podría hacerte un descuento del 10 %.', 'Se te escapó una pista', 'Roberto acaba de mencionar un plazo. Antes de bajar el precio, averigua cuánto le costaría instalarlo solo.'],
      ['Nuestro software tiene muchas más funciones.', 'Responde a la preocupación de Roberto', 'Su problema es el tiempo de instalación. Explica cómo lo ayudarías a llegar a la fecha.']
    ],best:0
  },
  {
    question:'Todos dicen eso. ¿Qué harían por mí la primera semana?',
    options:[
      ['Tenemos clientes muy satisfechos en todo el país.', 'Faltó hablar de la primera semana', 'Roberto pidió un ejemplo concreto. Dile qué parte del trabajo asumirá tu equipo.'],
      ['Instalamos el sistema y formamos a tu equipo. ¿Revisamos juntos el calendario?', 'Le diste un plan claro', 'Explicaste qué recibe durante la primera semana y le propusiste una acción sencilla.'],
      ['Puedo enviarte el catálogo de servicios.', 'Un paso poco concreto', 'Antes de enviar un documento, explica qué harías la primera semana y ofrece revisar fechas.']
    ],best:1
  }
];
const el=(tag,cls,txt)=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
function advance(label,fn) {
  const btn=el('button','next',label);
  btn.append(el('span','','→'));
  btn.onclick=fn;
  step.append(btn);
}
function update(title,nodes,focus=true){
  stage.textContent=title;
  document.querySelectorAll('#progress i').forEach((node,i)=>node.classList.toggle('on',i===0||!title.includes('1 de 2')));
  step.replaceChildren(...nodes);
  if(focus){
    step.focus({preventScroll:true});
    const box=document.querySelector('#practice').getBoundingClientRect();
    if(box.top<0||box.bottom>innerHeight)document.querySelector('#practice').scrollIntoView({block:'nearest'});
  }
}
function play(one=-1,focus=true) {
  const begin=one===-1, round=begin?first:followups[one];
  const who=el('div','who','Roberto · Compras');
  who.prepend(el('span','','RG'));
  const buttons=round.options.map(([text],i)=>{
    const btn=el('button','option',text);
    btn.prepend(el('span','','ABC'[i]));
    btn.onclick=()=>begin?coach(i):finish(one,i);
    return btn;
  });
  update(begin?'Ronda 1 de 2':'Ronda 2 de 2',[who,el('h2','',round.question),el('p','question','¿Qué le responderías?'),...buttons],focus);
}
function coach(i){
  const [text,title,tip]=first.options[i];
  update('Ronda 1 de 2',[el('p','result','Tu primera respuesta'),el('h2','',title),el('p','example','«'+text+'»'),el('p','coach','')]);
  step.lastChild.style.margin='19px 0 0';step.lastChild.textContent=tip;
  advance('Ver qué dice Roberto',()=>play(i));
}
function finish(i,j){
  const round=followups[i],score=Number(i===1)+Number(j===round.best);
  const [,title,tip]=round.options[j];
  const sample=score===2?'«¿Qué tendría que pasar en esas dos semanas para que consideres que fue una buena decisión?»':'«¿Qué incluye la instalación y cuántas horas tendría que dedicarle tu equipo?»';
  update('Práctica completa',[el('p','result',score+' de 2 respuestas recomendadas'),el('h2','',title),el('p','coach',tip),el('p','question',score===2?'Para seguir la conversación, prueba decir en voz alta':'En tu próximo intento, prueba decir en voz alta'),el('p','example',sample)]);
  advance('Probar otra respuesta',()=>play());
}
document.querySelector('#restart').onclick=()=>play();
const wave=document.querySelector('#onda');
for(let i=0;i<35;i++){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M0 74 C 87 '+(63+i*2)+' 91 '+(180-i*4)+' 180 74 S 278 '+(32+i*5)+' 337 74 S 445 '+(144-i*4)+' 540 74');
  path.setAttribute('fill','none');path.setAttribute('stroke',i>29?'#71EEFF':'#3567FF');
  path.setAttribute('opacity',String(.35+.6*i/34));wave.append(path);
}
play(-1,false);
