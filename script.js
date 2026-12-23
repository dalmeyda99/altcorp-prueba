const $$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'});
$$('.r').forEach(e=>io.observe(e));
const head=document.querySelector('header'),tilt=document.getElementById('tilt');
const onScroll=()=>{head.classList.toggle('s',scrollY>10);tilt&&tilt.style.setProperty('--t',Math.max(0,14-scrollY/22)+'deg')};
addEventListener('scroll',onScroll,{passive:true});onScroll();
$$('[role=tab]').forEach(b=>b.onclick=()=>{const s=b.closest('section');s.querySelectorAll('[role=tab]').forEach(x=>x.setAttribute('aria-selected',x===b));s.querySelectorAll('.panel').forEach((p,i)=>p.classList.toggle('on',i==b.dataset.i))});
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.demo').forEach(d=>{d.classList.toggle('off',b.dataset.f!=='todo'&&d.dataset.c!==b.dataset.f);d.classList.add('v')})});

$$('[data-caso]').forEach(b=>b.onclick=()=>{$$('[data-caso]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.case').forEach((c,i)=>c.classList.toggle('on',i==b.dataset.caso))});

const rail=document.querySelector('.rail');
let x0=null,s0=0,movido=false;
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=rail.scrollLeft;movido=false});
addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>5){movido=true;rail.classList.add('drag');rail.scrollLeft=s0-d}});
addEventListener('pointerup',()=>{x0=null;rail.classList.remove('drag')});
rail.addEventListener('click',e=>{if(movido){e.preventDefault();movido=false}},true);
$$('[data-ir]').forEach(b=>b.onclick=()=>rail.scrollBy({left:b.dataset.ir*(rail.querySelector('.job').offsetWidth+24),behavior:'smooth'}));

/* visores de redes: se cargan al acercarse */
{const v=document.getElementById('visor');if(v)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();
const marco=(red,titulo,src,w)=>{const p=v.querySelector('[data-red='+red+']'),f=document.createElement('iframe');f.title=titulo;f.src=src(Math.round(Math.min(500,p.clientWidth)));if(w){f.width=Math.round(Math.min(500,p.clientWidth));f.height=600}p.appendChild(f)};
const s=document.createElement('script');s.src='https://www.tiktok.com/embed.js';s.async=true;document.body.appendChild(s);
marco('ig','Publicaciones en Instagram',()=>'https://www.instagram.com/altcorpperu/embed/');
marco('fb','Publicaciones en Facebook',w=>'https://www.facebook.com/plugins/page.php?'+new URLSearchParams({href:'https://www.facebook.com/profile.php?id=61597734116283',tabs:'timeline',width:w,height:600,small_header:'false',adapt_container_width:'true',hide_cover:'false'}),true)},{rootMargin:'600px'}).observe(v)}

// carrusel de la portada
document.querySelectorAll('.hero2 .fotos>div').forEach((d,lado)=>{const f=d.querySelectorAll('.pista img'),p=d.querySelectorAll('.puntos button');if(!f.length)return;let n=0,t,x;
const ir=i=>{n=(i+f.length)%f.length;f.forEach((e,k)=>e.classList.toggle('on',k===n));p.forEach((e,k)=>e.classList.toggle('on',k===n))};
const auto=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>ir(n+1),5000)};
p.forEach((e,k)=>e.onclick=()=>{ir(k);auto()});
d.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});d.addEventListener('touchend',e=>{const m=e.changedTouches[0].clientX-x;if(Math.abs(m)>40){ir(n+(m<0?1:-1));auto()}});
setTimeout(auto,lado*2500)});

// tarjetas de servicios: abren su pestaña
$$('[data-pest]').forEach(a=>a.addEventListener('click',()=>{const t=document.querySelectorAll(a.getAttribute('href')+' [role=tab]')[a.dataset.pest];t&&t.click()}));
