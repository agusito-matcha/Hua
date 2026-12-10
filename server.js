// HUĀ 花 — todo en un archivo, sin dependencias. Ejecuta: npm start  →  http://localhost:3000
const http = require('http');

const PAGE = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>HUĀ 花 · Aprende mandarín</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Noto+Serif+SC:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{--canvas:#f7f3ea;--surface:#fffdf8;--ink:#1b263b;--muted:#626c7c;--line:#e3ddcf;--sage:#6c8a74;--sage-soft:#e2ebe0;--sky:#5c82aa;
--c-writing:#eee2d6;--c-speaking:#f4dfde;--c-listening:#dee8f4;--c-reading:#ece8d0;--c-grammar:#e6e0f1;--c-vocab:#e0ede3}
.dark{--canvas:#111621;--surface:#192030;--ink:#ece8de;--muted:#96a0b0;--line:#2d3648;--sage:#8cb094;--sage-soft:#26342e;--sky:#82a6ce;
--c-writing:#3a302a;--c-speaking:#3e2c30;--c-listening:#263144;--c-reading:#383626;--c-grammar:#302a42;--c-vocab:#24372c}
*{box-sizing:border-box}body{margin:0;background:var(--canvas);color:var(--ink);font:15px/1.5 "DM Sans",system-ui,sans-serif;transition:background .25s}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:500;margin:0}.han{font-family:"Noto Serif SC","Songti SC",serif}.muted{color:var(--muted)}
:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
.side{position:fixed;inset:0 auto 0 0;width:256px;background:var(--surface);border-right:1px solid var(--line);display:flex;flex-direction:column;z-index:30;transition:width .2s,transform .2s}
.brand{height:64px;display:flex;align-items:center;gap:12px;padding:0 22px;font:500 20px Fraunces,serif}.brand .han{font-size:26px;color:var(--sage)}
.nav{flex:1;overflow:auto;padding:8px 12px;display:flex;flex-direction:column;gap:2px}
.nav a,.collapse{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;color:var(--muted);text-decoration:none;font-size:14px;background:none;border:0;cursor:pointer;font-family:inherit;width:100%}
.nav a:hover,.collapse:hover{background:var(--sage-soft);color:var(--ink)}.nav a.on{background:var(--sage-soft);color:var(--ink);font-weight:500}.nav .han{font-size:12px;opacity:.7}
.collapse{margin:12px;width:calc(100% - 24px)}
.col .side{width:76px}.col .side .lbl,.col .brand span.t{display:none}.col .nav a{justify-content:center}.col .main{padding-left:76px}
.main{padding-left:256px;transition:padding .2s}
.top{position:sticky;top:0;z-index:20;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 32px;background:color-mix(in srgb,var(--canvas) 88%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.ico{border:1px solid var(--line);background:none;color:var(--muted);border-radius:99px;padding:7px 14px;cursor:pointer;font:inherit;font-size:13px}.ico:hover{color:var(--ink)}
.burger{display:none}
.wrap{max-width:1100px;margin:0 auto;padding:32px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:20px;box-shadow:0 8px 24px -14px rgba(27,38,59,.18)}
.grid{display:grid;gap:16px}.g3{grid-template-columns:2fr 1fr}.g2{grid-template-columns:1fr 1fr}.g6{grid-template-columns:repeat(3,1fr)}
.btn{display:inline-block;background:var(--ink);color:var(--canvas);border:0;border-radius:99px;padding:10px 22px;font:500 14px "DM Sans";cursor:pointer;text-decoration:none}.btn[disabled]{opacity:.45;cursor:not-allowed}
.big{font:500 32px Fraunces,serif}.bar{height:8px;background:var(--line);border-radius:9px;overflow:hidden}.bar i{display:block;height:100%;background:var(--sage);border-radius:9px;transition:width .5s}
.chart{display:flex;align-items:flex-end;gap:12px;height:110px;margin-top:20px}.chart div{flex:1;text-align:center;font-size:12px;color:var(--muted)}
.chart span{display:flex;align-items:flex-end;height:84px;background:var(--canvas);border-radius:10px;margin-bottom:6px}.chart b{display:block;width:100%;border-radius:10px;background:color-mix(in srgb,var(--sky) 60%,transparent)}.chart .today b{background:var(--sage)}
.skill{border-radius:16px;padding:16px}.skill p{margin:6px 0 0;font-size:13px}
.empty{border:1px dashed var(--line);border-radius:20px;padding:22px}.empty p{margin:6px 0 0;max-width:60ch}
select,input[type=text]{background:var(--canvas);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit}
.pill{border:1px solid var(--line);background:none;color:var(--ink);border-radius:99px;padding:6px 16px;cursor:pointer;font:inherit}.pill.on{background:var(--ink);color:var(--canvas);border-color:var(--ink)}
ul.pl{padding-left:18px;margin:10px 0 0}ul.pl li{margin:6px 0}
.scrim{display:none}
@media(max-width:1023px){.side{transform:translateX(-100%);width:280px!important}.side.open{transform:none}.main,.col .main{padding-left:0}.burger{display:inline-block}.col .side .lbl{display:inline}
.scrim.open{display:block;position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:25}.top{padding:0 16px}.wrap{padding:20px 16px}.g3,.g2{grid-template-columns:1fr}.g6{grid-template-columns:1fr 1fr}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head>
<body><div id="app"></div>
<script>
var NAV=[
['/','Inicio','首页'],
['/curriculum','Currículo','课程',3,'Niveles, unidades y lecciones con progresión pedagógica.',['Motor de lecciones: concepto, ejemplos, práctica y evaluación','Evaluaciones de unidad y de nivel','Currículo como datos: añadir lecciones sin tocar la app']],
['/vocabulary','Vocabulario','词汇',4,'Repetición espaciada tipo Anki con tus palabras difíciles.',['Algoritmo SM-2 con programación de repasos','Listas personalizadas y marcas fácil / difícil / dominada','Datos de listas HSK y CC-CEDICT']],
['/grammar','Gramática','语法',5,'Estructuras ordenadas por nivel, explicadas en español.',['Estructura, orden de palabras y errores comunes','Ejercicios y mini-evaluación por punto gramatical']],
['/reading','Lectura','阅读',5,'Textos graduados con pinyin y traducción ocultables.',['Palabras clicables con definición y ejemplos','Preguntas de comprensión']],
['/writing','Escritura','汉字书写',6,'Orden de trazos animado y práctica sobre lienzo.',['Datos de trazos de Hanzi Writer (no inventados)','Modo calco, escritura libre y corrección trazo a trazo']],
['/listening','Escucha','听力',7,'Audio con velocidad ajustable y subtítulos ocultables.',['Voz zh-CN del navegador (Web Speech API)','Dictado, huecos e identificación de tonos']],
['/speaking','Habla','口语',8,'Tonos, sílabas y conversaciones guiadas.',['Reconocimiento de voz (transcripción, no evaluación fonética)','Pares mínimos y ejercicios de tonos']],
['/tutor','Tutor IA','老师',8,'Explicaciones y correcciones en español.',['IA mediante servidor (la clave nunca va al navegador)','Modo sin clave con explicaciones predefinidas']],
['/progress','Progreso','进度',9,'Estadísticas por habilidad y logros.',['Logros, metas semanales y progreso mensual']],
['/settings','Ajustes','设置']];
var SK=[['writing','Escritura','书写'],['speaking','Habla','口语'],['listening','Escucha','听力'],['reading','Lectura','阅读'],['grammar','Gramática','语法'],['vocab','Vocabulario','词汇']];
var TOTAL_LESSONS=0; // se llenará en la Fase 3
var K='hua:v1',drawer=false;
function def(){return{name:'',prefs:{theme:'system',goal:30,collapsed:false,pinyin:true},xp:0,activity:{},done:[],words:0,chars:0,skills:{writing:[0,0],speaking:[0,0],listening:[0,0],reading:[0,0],grammar:[0,0],vocab:[0,0]}}}
var S;try{S=Object.assign(def(),JSON.parse(localStorage.getItem(K)||'{}'));S.prefs=Object.assign(def().prefs,S.prefs)}catch(e){S=def()}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dk(d){return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function sh(n){var d=new Date();d.setDate(d.getDate()+n);return d}
function streak(){var i=S.activity[dk(new Date())]>0?0:-1,n=0;while(S.activity[dk(sh(i))]>0){n++;i--}return n}
function isDark(){var t=S.prefs.theme;return t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches)}
function theme(){document.documentElement.classList.toggle('dark',isDark())}
function dash(){
 var today=S.activity[dk(new Date())]||0,goal=S.prefs.goal,wk=[],mx=goal,k,d;
 for(k=0;k<7;k++){d=sh(k-6);var x=S.activity[dk(d)]||0;mx=Math.max(mx,x);wk.push([d.toLocaleDateString('es',{weekday:'short'}).slice(0,3),x,k===6])}
 var bars=wk.map(function(w){return '<div class="'+(w[2]?'today':'')+'"><span><b title="'+w[1]+' XP" style="height:'+(w[1]/mx*100)+'%;min-height:'+(w[1]?4:0)+'px"></b></span>'+w[0]+'</div>'}).join('');
 var opts=[10,20,30,50,80].map(function(g){return '<option'+(g===goal?' selected':'')+'>'+g+'</option>'}).join('');
 var sk=SK.map(function(s){var a=S.skills[s[0]],acc=a[0]?Math.round(a[1]/a[0]*100)+'% de aciertos · '+a[0]+' intentos':'Aún sin ejercicios';
  return '<div class="skill" style="background:var(--c-'+s[0]+')"><b>'+s[1]+'</b> <span class="han muted" style="float:right;font-size:13px">'+s[2]+'</span><p class="muted">'+acc+'</p></div>'}).join('');
 var stat=function(l,v,h){return '<div class="card"><span class="muted">'+l+'</span><div class="big'+(h?' han':'')+'">'+v+'</div></div>'};
 return '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:24px"><div><h1 style="font-size:34px">'+(S.name?'Hola, '+esc(S.name):'Bienvenido a HUĀ')+' <span class="han" style="color:var(--sage)">你好</span></h1><p class="muted" style="margin:4px 0 0">Nivel actual: Principiante absoluto · '+S.done.length+' de '+TOTAL_LESSONS+' lecciones</p></div><button class="btn" '+(TOTAL_LESSONS?'':'disabled')+'>Continuar aprendiendo</button></div>'
 +'<div class="grid g3"><div class="card"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h2 style="font-size:20px">Objetivo de hoy</h2><span class="muted">'+today+' de '+goal+' XP</span></div><label class="muted">Meta diaria <select data-act="goal">'+opts+'</select> XP</label></div><div class="bar" style="margin-top:12px"><i style="width:'+Math.min(100,today/goal*100)+'%"></i></div><div class="chart">'+bars+'</div></div>'
 +'<div class="grid g2">'+stat('Racha',streak()+' días')+stat('XP total',S.xp)+stat('Palabras',S.words)+stat('Caracteres',S.chars,1)+'</div></div>'
 +'<div class="card" style="margin-top:16px"><h2 style="font-size:20px">Habilidades</h2><p class="muted" style="margin:2px 0 14px">Precisión calculada con tus ejercicios reales (aciertos ÷ intentos).</p><div class="grid g6">'+sk+'</div></div>'
 +'<div class="empty" style="margin-top:16px"><h3 style="font-size:18px">Las lecciones llegan en la Fase 3</h3><p class="muted">La navegación, el diseño y el guardado de progreso ya funcionan. «Continuar aprendiendo» se activará cuando exista el motor de lecciones.</p></div>'}
function settings(){
 var th=[['system','Sistema'],['light','Claro'],['dark','Oscuro']].map(function(t){return '<button class="pill'+(S.prefs.theme===t[0]?' on':'')+'" data-act="theme" data-v="'+t[0]+'">'+t[1]+'</button>'}).join(' ');
 return '<h1 style="font-size:32px;margin-bottom:16px">Ajustes <span class="han" style="color:var(--sage)">设置</span></h1><div class="card" style="max-width:560px;display:grid;gap:20px"><label>Tu nombre<br><input type="text" data-act="name" value="'+esc(S.name)+'" placeholder="Opcional" style="width:100%;margin-top:4px"></label><div>Tema<br><div style="margin-top:6px;display:flex;gap:8px">'+th+'</div></div><label><input type="checkbox" data-act="pinyin"'+(S.prefs.pinyin?' checked':'')+'> Mostrar pinyin por defecto (podrás ocultarlo para entrenar el reconocimiento)</label><small class="muted">Tus datos se guardan en este navegador (localStorage).</small></div>'}
function module(n){return '<h1 style="font-size:32px">'+n[1]+' <span class="han" style="color:var(--sage)">'+n[2]+'</span></h1><p class="muted">'+n[4]+'</p><div class="card" style="max-width:640px;margin-top:16px"><h2 style="font-size:19px">Se construye en la Fase '+n[3]+'</h2><ul class="pl">'+n[5].map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul></div>'}
function render(){
 var p=(location.hash||'#/').slice(1)||'/',cur=NAV.filter(function(n){return n[0]===p})[0]||NAV[0];
 var links=NAV.map(function(n){return '<a href="#'+n[0]+'" class="'+(n[0]===cur[0]?'on':'')+'" title="'+n[1]+'"><span class="lbl">'+n[1]+'</span><span class="han">'+(S.prefs.collapsed?n[2].slice(0,2):n[2])+'</span></a>'}).join('');
 var page=cur[0]==='/'?dash():cur[0]==='/settings'?settings():module(cur);
 var app=document.getElementById('app');app.className=S.prefs.collapsed?'col':'';
 app.innerHTML='<div class="scrim'+(drawer?' open':'')+'" data-act="close"></div><aside class="side'+(drawer?' open':'')+'"><div class="brand"><span class="han">花</span><span class="t">HUĀ</span></div><nav class="nav">'+links+'</nav><button class="collapse" data-act="collapse"><span class="lbl">Contraer menú</span><span>⇔</span></button></aside><div class="main"><header class="top"><button class="ico burger" data-act="open">Menú</button><span></span><button class="ico" data-act="dark">'+(isDark()?'Modo claro':'Modo oscuro')+'</button></header><main class="wrap">'+page+'</main></div>';
 theme()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act;
 if(a==='collapse'){S.prefs.collapsed=!S.prefs.collapsed}else if(a==='dark'){S.prefs.theme=isDark()?'light':'dark'}else if(a==='theme'){S.prefs.theme=t.dataset.v}
 else if(a==='open'){drawer=true}else if(a==='close'){drawer=false}else return;save();render()});
document.addEventListener('change',function(e){var t=e.target,a=t.dataset.act;if(!a)return;
 if(a==='goal')S.prefs.goal=Number(t.value);else if(a==='name')S.name=t.value.trim();else if(a==='pinyin')S.prefs.pinyin=t.checked;else return;save();render()});
window.addEventListener('hashchange',function(){drawer=false;render();scrollTo(0,0)});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(S.prefs.theme==='system')render()});
render();
</script></body></html>`;

http.createServer((req, res) => {
  const ok = req.url === '/' || req.url.startsWith('/?');
  res.writeHead(ok ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(ok ? PAGE : 'No encontrado');
}).listen(process.env.PORT || 3000, () => console.log('HUĀ en http://localhost:' + (process.env.PORT || 3000)));
