const f=document.getElementById('hoja');
f.fecha.value=new Date().toLocaleDateString('es-PE');
f.numero.value='R-'+new Date().toISOString().replace(/\D/g,'').slice(0,14);
f.onsubmit=e=>{e.preventDefault();
const t='HOJA DE RECLAMACIÓN '+f.numero.value+'\n'+[...f.elements].filter(x=>x.name&&x.name!=='numero'&&(x.type!=='radio'||x.checked)).map(x=>x.closest('label,fieldset').dataset.n+': '+(x.value||'-')).join('\n');
document.getElementById('copia').textContent=t;document.getElementById('enviado').hidden=false;
location.href='mailto:info@altcorp.com.pe?subject='+encodeURIComponent('Hoja de reclamación '+f.numero.value)+'&body='+encodeURIComponent(t)};
document.getElementById('imprimir').onclick=()=>print();
