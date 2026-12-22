// Juego "Construye tu edificio"
(()=>{const c=document.getElementById('obra-juego');if(!c)return;
const g=c.getContext('2d'),W=360,H=460,A=30,SUELO=40,btn=document.getElementById('soltar'),marca=document.getElementById('marca'),fin=document.getElementById('fin'),txt=document.getElementById('fin-txt'),wa=document.getElementById('fin-wa');
const d=Math.min(devicePixelRatio||1,2);c.width=W*d;c.height=H*d;g.scale(d,d);
let pisos,mov,dir,cam,estado='listo',raf=0,antes=0,record=0,visible=true;
try{record=+localStorage.getItem('altcorp-pisos')||0}catch{}
const contar=()=>marca.textContent='Pisos: '+(pisos.length-1)+(record?' · Tu récord: '+record:'');
const nuevoMovil=()=>{const t=pisos[pisos.length-1];dir=pisos.length%2?1:-1;mov={x:dir>0?0:W-t.w,w:t.w}};
function reiniciar(){pisos=[{x:80,w:200}];cam=0;nuevoMovil();contar();fin.hidden=true;btn.textContent='Soltar piso';estado='listo';dibujar()}
const y=i=>H-SUELO-(i+1)*A+cam;
function piso(x,yy,w,i){g.fillStyle=i===0?'#64748b':i%2?'#1d4ed8':'#2563eb';g.fillRect(x,yy,w,A-2);g.fillStyle='#cfe0ff';for(let v=x+8;v+10<x+w-4;v+=20)g.fillRect(v,yy+7,10,14);g.fillStyle='#cbd5e1';g.fillRect(x-2,yy+A-4,w+4,4)}
function dibujar(){const cielo=g.createLinearGradient(0,0,0,H);cielo.addColorStop(0,'#bfe0ff');cielo.addColorStop(1,'#eef6ff');g.fillStyle=cielo;g.fillRect(0,0,W,H);
g.fillStyle='#a8763e';g.fillRect(0,H-SUELO+cam,W,SUELO);
pisos.forEach((p,i)=>{if(y(i)<H)piso(p.x,y(i),p.w,i)});
if(estado!=='fin'){const yy=y(pisos.length)-6;g.strokeStyle='#f59e0b';g.lineWidth=3;g.beginPath();g.moveTo(mov.x+mov.w/2,0);g.lineTo(mov.x+mov.w/2,yy);g.stroke();piso(mov.x,yy,mov.w,pisos.length)}}
function paso(t){const s=Math.min((t-antes)/1000,.05);antes=t;
const vel=110+Math.min(pisos.length*9,190);mov.x+=dir*vel*s;
if(mov.x+mov.w>W){mov.x=W-mov.w;dir=-1}if(mov.x<0){mov.x=0;dir=1}
const meta=Math.max(0,(pisos.length+3)*A+SUELO-H+60);cam+=(meta-cam)*Math.min(1,s*6);
dibujar();if(estado==='juega'&&visible)raf=requestAnimationFrame(paso);else raf=0}
const andar=()=>{if(!raf&&estado==='juega'&&visible){antes=performance.now();raf=requestAnimationFrame(paso)}};
function soltar(){if(estado==='fin'){reiniciar();return}
if(estado==='listo'){estado='juega';andar();return}
const t=pisos[pisos.length-1],ini=Math.max(mov.x,t.x),fn=Math.min(mov.x+mov.w,t.x+t.w);
if(fn-ini<=0){terminar();return}
pisos.push(Math.abs(mov.x-t.x)<5?{x:t.x,w:t.w}:{x:ini,w:fn-ini});contar();nuevoMovil()}
function terminar(){estado='fin';const n=pisos.length-1;if(n>record){record=n;try{localStorage.setItem('altcorp-pisos',n)}catch{}}
contar();dibujar();txt.textContent='Llegaste a '+n+(n===1?' piso.':' pisos.');wa.href='https://wa.me/51902748807?text='+encodeURIComponent('Hola ALTCORP, construí '+n+' pisos en su juego y quiero cotizar mi obra.');fin.hidden=false;btn.textContent='Jugar otra vez'}
btn.addEventListener('click',soltar);c.addEventListener('pointerdown',e=>{e.preventDefault();if(estado!=='fin')soltar()});
new IntersectionObserver(e=>{visible=e[0].isIntersecting;andar()}).observe(c);
reiniciar()})();
