const $=i=>document.getElementById(i);
const P=[
{n:'Restaurante',foto:'plato',sec:'Nuestra carta',nombre:'Sabor de Casa',titulo:'Comida recién hecha todos los días',items:'Menú del día, Platos a la carta, Delivery',color:1},
{n:'Tienda de ropa',foto:'vestido',sec:'Lo nuevo',nombre:'Tu Estilo',titulo:'Ropa que va contigo',items:'Vestidos, Casacas, Polos',color:2},
{n:'Consultorio',foto:'dent1',sec:'Nuestros servicios',nombre:'Sonrisa Sana',titulo:'Cuidamos tu salud con calma',items:'Consulta, Limpieza dental, Ortodoncia',color:3},
{n:'Construcción',foto:'hero-obra',sec:'Lo que hacemos',nombre:'Obra Firme',titulo:'Construimos tu proyecto',items:'Planos, Licencias, Obras civiles',color:0}];
const COLORES=[['Azul','#1d4ed8'],['Rojo','#c2410c'],['Rosado','#be185d'],['Verde','#0f766e'],['Negro','#111827']];
const campos=[...document.querySelectorAll('form input')];
let tpl=0,color=P[0].color,paso=0;

const boton=(padre,fn)=>{const b=document.createElement('button');b.type='button';b.onclick=fn;padre.appendChild(b);return b};
P.forEach((p,i)=>{const b=boton($('plantillas'),()=>{tpl=i;color=p.color;pintar()});const im=document.createElement('img');im.src='img/'+p.foto+(p.foto.startsWith('hero')?'.jpg':'.webp');im.alt='';const s=document.createElement('span');s.textContent=p.n;b.append(im,s)});
COLORES.forEach(([n,c],i)=>{const b=boton($('colores'),()=>{color=i;pintar()});b.style.background=c;b.setAttribute('aria-label',n)});

// lo que el cliente no llenó se muestra con el ejemplo de la plantilla
function datos(){const p=P[tpl],v=Object.fromEntries(campos.map(c=>[c.name,c.value.trim()]));
return{escrito:v,ver:{nombre:v.nombre||p.nombre,titulo:v.titulo||p.titulo,fono:v.fono||'999 999 999',lugar:v.lugar||'Tu distrito, Lima',horario:v.horario||'Lun a sáb, 9 a 7',items:v.items||p.items}}}
function pintar(){const p=P[tpl],{ver,escrito}=datos();
campos.forEach(c=>c.placeholder='Ej.: '+({nombre:p.nombre,titulo:p.titulo,fono:'999 999 999',lugar:'Surco, Lima',horario:'Lun a sáb, 9 a 7',items:p.items})[c.name]);
[...$('plantillas').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===tpl));
[...$('colores').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===color));
$('mini').style.setProperty('--c',COLORES[color][1]);
for(const k of ['nombre','titulo','fono','lugar','horario'])$('v-'+k).textContent=ver[k];
$('v-seccion').textContent=p.sec;$('v-foto').src=$('plantillas').children[tpl].querySelector('img').src;
$('v-items').replaceChildren(...ver.items.split(',').map(x=>x.trim()).filter(Boolean).map(x=>{const d=document.createElement('div');d.textContent=x;return d}));
const d=(t,k)=>t+': '+(escrito[k]||'(por definir)');
$('enviar').href='https://wa.me/51902748807?text='+encodeURIComponent(['Hola ALTCORP, armé mi web y quiero que la desarrollen.','Plantilla: '+p.n,'Color: '+COLORES[color][0],d('Negocio','nombre'),d('Título','titulo'),d('Celular','fono'),d('Dirección','lugar'),d('Horario','horario'),d('Ofrezco','items')].join('\n'))}
function ir(n){paso=n;document.querySelectorAll('.paso').forEach(s=>s.hidden=+s.dataset.p!==n);
[...$('pasos').children].forEach((l,i)=>l.className=i===n?'on':i<n?'hecho':'');
$('atras').hidden=n===0;$('seguir').hidden=n===2}
$('atras').onclick=()=>ir(paso-1);
$('seguir').onclick=()=>{const c=campos[0];if(paso===1&&!c.value.trim()){c.setCustomValidity('Escribe el nombre de tu negocio');c.reportValidity();return}ir(paso+1);$('pasos').scrollIntoView({block:'start'})};
campos.forEach(c=>c.oninput=()=>{c.setCustomValidity('');pintar()});
pintar();ir(0);
