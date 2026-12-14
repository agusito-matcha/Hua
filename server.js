// HUĀ 花 — todo en un archivo, sin dependencias. Ejecuta: npm start  →  http://localhost:3000
const http = require('http');

const PAGE = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>HUĀ 花 · Aprende mandarín</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&family=Noto+Serif+SC:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{--canvas:#f7f3ea;--surface:#fffdf8;--ink:#1b263b;--muted:#626c7c;--line:#e3ddcf;--sage:#6c8a74;--sage-soft:#e2ebe0;--sky:#5c82aa;
--c-writing:#eee2d6;--c-speaking:#f4dfde;--c-listening:#dee8f4;--c-reading:#ece8d0;--c-grammar:#e6e0f1;--c-vocab:#e0ede3}
.dark{--canvas:#111621;--surface:#192030;--ink:#ece8de;--muted:#96a0b0;--line:#2d3648;--sage:#8cb094;--sage-soft:#26342e;--sky:#82a6ce;
--c-writing:#3a302a;--c-speaking:#3e2c30;--c-listening:#263144;--c-reading:#383626;--c-grammar:#302a42;--c-vocab:#24372c}
*{box-sizing:border-box}body{margin:0;background:var(--canvas);color:var(--ink);font:15px/1.5 Nunito,system-ui,sans-serif;transition:background .25s}
h1,h2,h3{font-family:Nunito,system-ui,sans-serif;font-weight:500;margin:0}.han{font-family:"Noto Serif SC","Songti SC",serif}.muted{color:var(--muted)}
:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
.side{position:fixed;inset:0 auto 0 0;width:256px;background:var(--surface);border-right:1px solid var(--line);display:flex;flex-direction:column;z-index:30;transition:width .2s,transform .2s}
.brand{height:64px;display:flex;align-items:center;gap:12px;padding:0 22px;font:500 20px Nunito,sans-serif}.brand .han{font-size:26px;color:var(--sage)}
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
.btn{display:inline-block;background:var(--ink);color:var(--canvas);border:0;border-radius:99px;padding:10px 22px;font:500 14px Nunito;cursor:pointer;text-decoration:none}.btn[disabled]{opacity:.45;cursor:not-allowed}
.big{font:500 32px Nunito,sans-serif}.bar{height:8px;background:var(--line);border-radius:9px;overflow:hidden}.bar i{display:block;height:100%;background:var(--sage);border-radius:9px;transition:width .5s}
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

:root{--sage-d:#547058;--sky-d:#43668c;--sky-soft:#e0eaf4;--line-d:#cfc8b6;--on-sage:#fff;--on-sky:#fff;--ok-bg:#dcefdc;--bad-bg:#f8dcdc;--bad:#c0504f}
.dark{--sage-d:#5d7f66;--sky-d:#5a80aa;--sky-soft:#20304a;--line-d:#232b3a;--on-sage:#10231a;--on-sky:#0f1d30;--ok-bg:#1f3a2c;--bad-bg:#40262a;--bad:#e07a7a}
body{font-weight:600}h1,h2,h3{font-weight:800;letter-spacing:-.01em}
.card{border:2px solid var(--line);box-shadow:none;border-radius:22px}
.btn{background:var(--sage);color:var(--on-sage);font:800 15px Nunito,sans-serif;padding:13px 28px;border-radius:16px;box-shadow:0 4px 0 var(--sage-d);transition:transform .08s,box-shadow .08s,filter .15s}
.btn:hover{filter:brightness(1.05)}.btn:active{transform:translateY(4px);box-shadow:0 0 0 var(--sage-d)}
.btn[disabled]{opacity:1;background:var(--line);color:var(--muted);box-shadow:0 4px 0 var(--line-d);transform:none}
.nav a{font-weight:700;border-radius:14px;border:2px solid transparent}.nav a.on{border-color:var(--sage)}
.chips{display:flex;gap:10px}.chip2{background:var(--surface);border:2px solid var(--line);border-radius:99px;padding:4px 14px;font-weight:700;font-size:13px;color:var(--muted)}.chip2 b{color:var(--ink)}
.unit{background:var(--sage);color:var(--on-sage);border-radius:20px;padding:16px 22px;box-shadow:0 4px 0 var(--sage-d);max-width:520px;margin:0 auto}
.path{display:flex;flex-direction:column;align-items:center;gap:26px;padding:34px 0 50px}
.nw{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px}.nt{font-weight:800;font-size:14px}
.node{width:78px;height:78px;border-radius:50%;border:0;display:flex;align-items:center;justify-content:center;font:700 22px "Noto Serif SC",serif;text-decoration:none;cursor:pointer;transition:transform .1s,box-shadow .1s}
.node.done{background:var(--sage);color:var(--on-sage);box-shadow:0 6px 0 var(--sage-d)}
.node.cur{background:var(--sky);color:var(--on-sky);box-shadow:0 6px 0 var(--sky-d);animation:pulse 2.2s ease-in-out infinite}
.node.lock{background:var(--line);color:var(--muted);box-shadow:0 6px 0 var(--line-d);cursor:not-allowed}
.node:not(.lock):active{transform:translateY(5px);box-shadow:none}
.bub{position:absolute;top:-40px;background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:3px 12px;font-weight:800;color:var(--sky)}
@keyframes pulse{50%{transform:scale(1.06)}}
.ls{position:fixed;inset:0;background:var(--canvas);z-index:50;display:flex;flex-direction:column}
.lt{display:flex;align-items:center;gap:16px;max-width:760px;width:100%;margin:0 auto;padding:20px 20px 0}
.x{background:none;border:0;font-size:28px;line-height:1;color:var(--muted);cursor:pointer}
.pb{flex:1;height:16px;background:var(--line);border-radius:99px;overflow:hidden}.pb i{display:block;height:100%;background:var(--sage);border-radius:99px;transition:width .5s cubic-bezier(.3,1.3,.4,1)}
.lb{flex:1;overflow:auto;max-width:760px;width:100%;margin:0 auto;padding:32px 20px}
.foot{border-top:2px solid var(--line);padding:18px 20px;transition:background .25s}.foot>div{max-width:760px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
.foot.ok{background:var(--ok-bg)}.foot.bad{background:var(--bad-bg)}.foot.bad .btn{background:var(--bad);color:#fff;box-shadow:0 4px 0 #8f3a3a}.foot p{margin:2px 0 0;font-weight:600}
.opt{display:block;width:100%;text-align:left;background:var(--surface);color:var(--ink);border:2px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:12px;font:700 17px Nunito,sans-serif;cursor:pointer;box-shadow:0 3px 0 var(--line);transition:transform .08s,box-shadow .08s,background .15s}
.opt.han{font:700 26px "Noto Serif SC",serif}.opt:active{transform:translateY(3px);box-shadow:none}
.opt.sel{border-color:var(--sky);background:var(--sky-soft);box-shadow:0 3px 0 var(--sky)}.opt.ok{border-color:var(--sage);background:var(--ok-bg);box-shadow:0 3px 0 var(--sage)}.opt.bad{border-color:var(--bad);background:var(--bad-bg);box-shadow:0 3px 0 var(--bad)}
.ck .opt,.ck .chip{pointer-events:none}
.tcard{text-align:center}.hz{font:700 92px/1.15 "Noto Serif SC",serif}.py{font-size:26px;font-weight:800;color:var(--sky)}.es{font-size:20px;margin-top:4px}
.note{margin:22px auto 0;max-width:460px;background:var(--sage-soft);border-radius:16px;padding:14px 18px;font-size:15px}
.spk{margin-top:14px;background:var(--sky-soft);color:var(--sky-d);border:2px solid var(--sky);border-radius:99px;padding:6px 18px;font:800 14px Nunito,sans-serif;cursor:pointer}
.chip{display:inline-block;background:var(--surface);color:var(--ink);border:2px solid var(--line);border-bottom-width:5px;border-radius:14px;padding:8px 18px;font:700 26px "Noto Serif SC",serif;cursor:pointer;margin:5px}.chip.used{opacity:.25;pointer-events:none}
.ansline{min-height:70px;border-bottom:2px solid var(--line);margin:18px 0;padding-bottom:6px}
.step{animation:slide .3s ease}@keyframes slide{from{opacity:0;transform:translateY(14px)}}
.wrow{display:flex;align-items:center;gap:16px;margin-bottom:10px;padding:14px 18px;flex-wrap:wrap}.whz{font:700 34px "Noto Serif SC",serif;min-width:96px}.py2{font-weight:800;color:var(--sky)}
.wact{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.wact .pill{padding:3px 12px;font-size:12px;font-weight:700}.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}
.hide{filter:blur(7px);transition:filter .2s}.hide:hover{filter:none}.spk2{background:none;border:0;color:var(--sky);font:800 13px Nunito,sans-serif;cursor:pointer;padding:0}
.gs{display:flex;gap:10px;flex-wrap:wrap;width:100%;justify-content:center}.gs .btn{padding:12px 20px;font-size:14px}.gb0{background:var(--bad)!important;color:#fff!important;box-shadow:0 4px 0 #8f3a3a!important}.gb1{background:var(--sky)!important;color:var(--on-sky)!important;box-shadow:0 4px 0 var(--sky-d)!important}
.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:var(--ink);color:var(--canvas);padding:10px 20px;border-radius:14px;font-weight:700;z-index:99}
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

function T(zh,py,es,note,tone){return{t:'teach',zh:zh,py:py,es:es,note:note||'',tone:tone||0}}
function M(q,o,a,why,x){var s={t:'mc',q:q,o:o,a:a,why:why||''};for(var k in x)s[k]=x[k];return s}
function O(q,w,ans,why){return{t:'order',q:q,w:w,ans:ans,why:why||''}}
var LESSONS=[
{id:'u1l1',zh:'声调',title:'Los cuatro tonos',steps:[
T('妈','mā','mamá','Primer tono: agudo y plano, como sostener una nota alta.',1),
T('麻','má','cáñamo','Segundo tono: sube, como un «¿eh?» de sorpresa.',2),
T('马','mǎ','caballo','Tercer tono: baja y vuelve a subir.',3),
T('骂','mà','regañar','Cuarto tono: cae con fuerza, como una orden corta.',4),
M('¿Qué significa 马 (mǎ)?',['caballo','mamá','regañar','cáñamo'],0,'马 es «caballo». No lo confundas con 妈 (mamá).'),
M('¿Qué tono tiene mà?',['Primero (plano)','Segundo (ascendente)','Tercero (baja y sube)','Cuarto (descendente)'],3,'El acento grave indica el cuarto tono: cae.',{sk:'listening'}),
M('Elige el pinyin de 骂 (regañar)',['mā','má','mǎ','mà'],3,'骂 es de cuarto tono: mà.'),
M('Escucha y elige el tono',['Primero','Segundo','Tercero','Cuarto'],1,'Esa sílaba sube: segundo tono (má).',{say:'麻',sp:'má',sk:'listening'}),
M('¿Qué carácter significa «mamá»?',['妈','麻','马','骂'],0,'妈 (mā) lleva el radical 女 (mujer).',{hz:1}),
M('¿Cuál de estas sílabas es de tono ascendente?',['mā','má','mǎ','mà'],1,'El acento agudo marca el segundo tono.')]},
{id:'u1l2',zh:'词语',title:'Tus primeras palabras',steps:[
T('你好','nǐ hǎo','hola','Dos terceros tonos seguidos: el primero suena como segundo (ní hǎo), pero se escribe nǐ.'),
T('谢谢','xièxie','gracias','La segunda sílaba es átona (tono neutro): corta y ligera.'),
T('再见','zàijiàn','adiós','Literalmente significa «volver a ver».'),
T('老师','lǎoshī','profesor/a','Sirve tanto para profesor como para profesora.'),
T('学生','xuésheng','estudiante','Tono neutro en la segunda sílaba.'),
M('¿Qué significa 谢谢?',['gracias','hola','adiós','estudiante'],0,'谢谢 (xièxie) es «gracias».'),
M('¿Cómo se dice «adiós»?',['你好','谢谢','再见','老师'],2,'再见 (zàijiàn).',{hz:1}),
M('Elige el pinyin de 老师',['lǎoshī','lǎoshí','láoshī','lāoshī'],0,'老 es de tercer tono y 师 de primero: lǎoshī.'),
M('¿Qué palabra has oído?',['hola','gracias','adiós','estudiante'],0,'你好 significa «hola».',{say:'你好',sp:'nǐ hǎo',sk:'listening'}),
M('¿Qué significa 学生?',['estudiante','profesor','gracias','adiós'],0,'学生 (xuésheng) es «estudiante».')]},
{id:'u1l3',zh:'问候',title:'Saludar y responder',steps:[
T('你好吗？','nǐ hǎo ma?','¿cómo estás?','La partícula 吗 convierte una afirmación en pregunta de sí o no.'),
T('我很好','wǒ hěn hǎo','estoy bien','Con adjetivos como 好 se suele poner 很 delante; no hace falta traducirlo como «muy».'),
T('不客气','bú kèqi','de nada','Aquí 不 se pronuncia bú porque la sílaba siguiente es de cuarto tono.'),
T('对不起','duìbuqǐ','lo siento','Se usa para pedir disculpas.'),
T('没关系','méi guānxi','no pasa nada','Es la respuesta habitual a una disculpa.'),
M('¿Qué significa 你好吗？',['¿cómo estás?','hola','adiós','gracias'],0,'你好吗 = 你好 + 吗, la pregunta de sí o no.'),
M('Alguien te dice 谢谢. ¿Qué respondes?',['不客气','对不起','再见','你好吗？'],0,'不客气 es «de nada».',{hz:1}),
O('Ordena: «Estoy bien»',['我','很','好'],'我很好','Orden: sujeto + 很 + adjetivo.'),
O('Ordena: «¿Cómo estás?»',['你','好','吗'],'你好吗','La partícula 吗 va al final de la frase.'),
M('Pisas a alguien sin querer. ¿Qué dices?',['对不起','没关系','不客气','再见'],0,'对不起 es «lo siento».',{hz:1}),
M('¿Qué significa 没关系?',['no pasa nada','lo siento','de nada','estoy bien'],0,'Es lo que se responde a 对不起.')]}];
var TOTAL_LESSONS=LESSONS.length,L=null,TTS=true;
var AU=null;
function toast(m){var d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},3000)}
function say(t){
 try{if(AU)AU.pause()}catch(e){}
 AU=new Audio('/tts?t='+encodeURIComponent(t));AU.playbackRate=.9;
 var fb=function(){if('speechSynthesis' in window){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=.8;speechSynthesis.speak(u)}else toast('No se pudo reproducir el audio')};
 AU.onerror=fb;var p=AU.play();if(p&&p.catch)p.catch(function(e){if(!e||e.name!=='AbortError')fb()})}
document.addEventListener('click',function(e){if(!e.target.closest('[data-test]'))return;var m=document.getElementById('tmsg'),a=new Audio('/tts?t='+encodeURIComponent('你好，欢迎来到花'));
 m.textContent='Cargando audio…';a.onerror=function(){m.textContent='El servidor no pudo generar el audio. Mira los registros (Logs) de Render.'};
 a.play().then(function(){m.textContent='Se está reproduciendo. Si no oyes nada, sube el volumen o revisa que el Chromebook no esté en silencio.'}).catch(function(){m.textContent='No se pudo reproducir el audio.'})});
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function nextLesson(){for(var i=0;i<LESSONS.length;i++)if(S.done.indexOf(LESSONS[i].id)<0)return LESSONS[i];return null}
function unlockedIx(){var n=nextLesson();return n?LESSONS.indexOf(n):LESSONS.length-1}
function contBtn(){var n=nextLesson();return n?'<a class="btn" href="#/lesson/'+n.id+'">Continuar aprendiendo</a>':'<button class="btn" disabled>Todo completado</button>'}
function path(){var cur=nextLesson(),o=[0,44,64,44,0,-44,-64,-44],h='<div class="unit"><div style="opacity:.85;font-size:13px">Principiante absoluto · 入门</div><h2 style="font-size:21px">Unidad 1: Sonidos y primeras palabras</h2></div><div class="path">';
 LESSONS.forEach(function(l,i){var st=S.done.indexOf(l.id)>=0?'done':(cur&&cur.id===l.id?'cur':'lock');
  h+='<div class="nw" style="transform:translateX('+o[i%8]+'px)">'+(st==='cur'?'<div class="bub">Empezar</div>':'')+(st==='lock'?'<button class="node lock" disabled aria-label="Bloqueada">'+l.zh+'</button>':'<a class="node '+st+'" href="#/lesson/'+l.id+'">'+l.zh+'</a>')+'<div class="nt">'+l.title+'</div></div>'});
 return h+'</div>'}
function contour(n){var d=['','M4 8 L40 8','M4 30 L40 8','M4 14 L16 34 L40 8','M4 6 L40 34'][n];return '<svg width="64" height="42" viewBox="0 0 44 40"><path d="'+d+'" fill="none" stroke="var(--sky)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function spk(t){return TTS?'<div><button class="spk" data-l="say" data-t="'+t+'">Escuchar</button></div>':''}
function renderLesson(){
 var id=location.hash.slice(9),app=document.getElementById('app'),ix=-1,i;
 if(!L||L.l.id!==id){for(i=0;i<LESSONS.length;i++)if(LESSONS[i].id===id)ix=i;
  if(ix<0||ix>unlockedIx()){location.hash='#/curriculum';return}
  L={l:LESSONS[ix],q:LESSONS[ix].steps.slice(),n:LESSONS[ix].steps.length,d:0,sel:[],ck:null,err:0,qs:0,qc:0,fin:false,bs:null}}
 app.className='';theme();
 if(!L.q.length){return finish(app)}
 var s=L.q[0],b='',f='',n=s.o?s.o.length:(s.w?s.w.length:0),ck=L.ck;
 if(n&&L.bs!==s){L.bs=s;L.ord=[];for(i=0;i<n;i++)L.ord.push(i);shuf(L.ord);if(s.t==='order'&&L.ord.join()===L.ord.slice().sort().join())L.ord.reverse()}
 if(s.t==='teach'){b='<div class="tcard step">'+(s.tone?contour(s.tone):'')+'<div class="hz">'+s.zh+'</div><div class="py">'+s.py+'</div><div class="es">'+s.es+'</div>'+spk(s.zh)+(s.note?'<div class="note">'+s.note+'</div>':'')+'</div>';f='<button class="btn" data-l="next">Continuar</button>'}
 else{
  if(s.t==='mc'){b='<div class="step"><h2 style="font-size:26px;margin-bottom:18px">'+s.q+'</h2>'+(s.say?(TTS?spk(s.say):'<div class="py" style="margin-bottom:12px">'+s.sp+'</div>'):'')+'<div class="'+(ck?'ck':'')+'">'+L.ord.map(function(k){var c='opt'+(s.hz?' han':'');
    if(ck&&k===s.a)c+=' ok';else if(ck&&k===L.sel[0])c+=' bad';else if(L.sel[0]===k)c+=' sel';return '<button class="'+c+'" data-l="pick" data-i="'+k+'">'+s.o[k]+'</button>'}).join('')+'</div></div>'}
  else{b='<div class="step"><h2 style="font-size:26px">'+s.q+'</h2><div class="ansline '+(ck?'ck':'')+'">'+L.sel.map(function(k){return '<button class="chip" data-l="rm" data-i="'+k+'">'+s.w[k]+'</button>'}).join('')+'</div><div class="'+(ck?'ck':'')+'">'+L.ord.map(function(k){return '<button class="chip'+(L.sel.indexOf(k)>=0?' used':'')+'" data-l="chip" data-i="'+k+'">'+s.w[k]+'</button>'}).join('')+'</div></div>'}
  if(!ck)f='<button class="btn" data-l="check"'+(L.sel.length?'':' disabled')+'>Comprobar</button>';
  else f='<div><b style="font-size:20px">'+(ck.ok?'¡Correcto!':'Casi. Respuesta: '+(s.t==='mc'?s.o[s.a]:s.ans))+'</b><p>'+s.why+'</p></div><button class="btn" data-l="next">Continuar</button>'}
 app.innerHTML='<div class="ls"><div class="lt"><button class="x" data-l="exit" aria-label="Salir">×</button><div class="pb"><i style="width:'+(L.d/L.n*100)+'%"></i></div></div><div class="lb">'+b+'</div><div class="foot'+(ck?(ck.ok?' ok':' bad'):'')+'"><div>'+(s.t==='teach'?'<span></span>':'')+f+'</div></div></div>'}
function finish(app){
 var acc=L.qs?Math.round(L.qc/L.qs*100):100,xp=10+(L.err?0:5);
 if(!L.fin){L.fin=true;S.xp+=xp;var t=dk(new Date());S.activity[t]=(S.activity[t]||0)+xp;
  if(S.done.indexOf(L.l.id)<0)S.done.push(L.l.id);
  L.l.steps.forEach(function(s){if(s.t==='teach'&&S.seen.indexOf(s.zh)<0){S.seen.push(s.zh);addSrs(s.zh)}});
  S.words=S.seen.length;var m={};S.seen.join('').split('').forEach(function(c){var k=c.charCodeAt(0);if(k>=19968&&k<=40959)m[c]=1});S.chars=Object.keys(m).length;save()}
 app.innerHTML='<div class="ls"><div class="lb" style="text-align:center;padding-top:12vh"><div class="hz step" style="color:var(--sage)">花</div><h1 style="font-size:34px">¡Lección completada!</h1><p class="muted">'+L.l.title+'</p><div class="grid g2" style="max-width:380px;margin:26px auto 0"><div class="card"><div class="muted">XP ganado</div><div class="big">+'+xp+'</div></div><div class="card"><div class="muted">Precisión</div><div class="big">'+acc+'%</div></div></div></div><div class="foot"><div><span></span><a class="btn" href="#/curriculum">Continuar</a></div></div></div>'}
document.addEventListener('click',function(e){var t=e.target.closest('[data-l]');if(!t||!L)return;var a=t.dataset.l,s=L.q[0];
 if(a==='say'){say(t.dataset.t);return}
 if(a==='exit'){if(confirm('¿Salir? Perderás el progreso de esta lección.')){L=null;location.hash='#/curriculum'}return}
 if(a==='pick'&&!L.ck)L.sel=[+t.dataset.i];
 else if(a==='chip'&&!L.ck&&L.sel.indexOf(+t.dataset.i)<0)L.sel.push(+t.dataset.i);
 else if(a==='rm'&&!L.ck)L.sel.splice(L.sel.indexOf(+t.dataset.i),1);
 else if(a==='check'&&!L.ck&&L.sel.length){var ok=s.t==='mc'?L.sel[0]===s.a:L.sel.map(function(k){return s.w[k]}).join('')===s.ans,k=s.sk||(s.t==='order'?'grammar':'vocab');
  L.ck={ok:ok};L.qs++;S.skills[k][0]++;if(ok){L.qc++;S.skills[k][1]++}else{L.err++;L.q.push(s)}}
 else if(a==='next'){L.q.shift();if(s.t==='teach'||(L.ck&&L.ck.ok))L.d++;L.sel=[];L.ck=null;L.bs=null}
 else return;
 save();renderLesson()});


var W={},CAT={u1l1:'Tonos',u1l2:'Básico',u1l3:'Cortesía'},R=null,VF='all';
LESSONS.forEach(function(l){l.steps.forEach(function(s){if(s.t==='teach')W[s.zh]={zh:s.zh,py:s.py,es:s.es,cat:CAT[l.id]}})});
function word(z){return W[z]||S.custom.filter(function(w){return w.zh===z})[0]||{zh:z,py:'',es:'',cat:''}}
function addSrs(z){if(!S.srs[z])S.srs[z]={ef:2.5,n:0,iv:0,due:dk(new Date()),lapses:0,mark:''}}
function ensureSrs(){S.seen.forEach(addSrs);S.custom.forEach(function(w){addSrs(w.zh)})}
function dueList(){var t=dk(new Date());return Object.keys(S.srs).filter(function(z){return S.srs[z].due<=t}).sort(function(a,b){return S.srs[b].lapses-S.srs[a].lapses||(S.srs[a].due<S.srs[b].due?-1:1)})}
function mastered(c){return c.mark==='mastered'||c.iv>=21}
function isHard(c){return c.mark==='hard'||c.lapses>=2||c.ef<1.8}
function stat(c){return mastered(c)?'Dominada':c.n===0?(c.lapses?'Olvidada':'Nueva'):'Aprendiendo'}
// SM-2 simplificado. g: 0 otra vez, 1 difícil, 2 bien, 3 fácil
function grade(c,g){
 if(g===0){c.n=0;c.iv=0;c.lapses++;c.ef=Math.max(1.3,c.ef-.2)}
 else{c.n++;var b=c.n===1?1:c.n===2?3:Math.round(c.iv*c.ef);
  if(g===1){b=Math.max(1,Math.round(c.iv*1.2));c.ef=Math.max(1.3,c.ef-.15)}
  if(g===3){b=Math.round(Math.max(b,1)*1.4)+(c.n===1?2:0);c.ef+=.15}
  c.iv=Math.max(1,b)}
 c.due=dk(sh(c.iv))}
function reviewCard(){var n=dueList().length,t=Object.keys(S.srs).length;return '<div class="card" style="margin-top:16px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap"><div><h2 style="font-size:20px">Repaso espaciado</h2><p class="muted" style="margin:2px 0 0">'+(t?(n?n+' palabras listas para repasar hoy.':'Nada pendiente hoy. Buen trabajo.'):'Completa una lección para empezar a repasar vocabulario.')+'</p></div>'+(n?'<a class="btn" href="#/review">Repasar ('+n+')</a>':'')+'</div>'}
function vocab(){
 var ks=Object.keys(S.srs),n=dueList().length,t=dk(new Date()),f={all:'Todas',due:'Para repasar',hard:'Difíciles',done:'Dominadas'},
 ok=S.rev[1]?Math.round(S.rev[0]/S.rev[1]*100)+'%':'—',
 st=function(l,v){return '<div class="card"><span class="muted">'+l+'</span><div class="big">'+v+'</div></div>'};
 var list=ks.filter(function(z){var c=S.srs[z];return VF==='all'||(VF==='due'&&c.due<=t)||(VF==='hard'&&isHard(c))||(VF==='done'&&mastered(c))});
 var rows=list.map(function(z){var c=S.srs[z],w=word(z),mk=function(v,l){return '<button class="pill'+(c.mark===v?' on':'')+'" data-w="mark" data-z="'+esc(z)+'" data-v="'+v+'">'+l+'</button>'};
  return '<div class="card wrow"><div class="whz">'+esc(z)+'</div><div style="flex:1;min-width:150px"><div class="py2'+(S.prefs.pinyin?'':' hide')+'">'+esc(w.py)+'</div><div>'+esc(w.es)+'</div><div class="muted" style="font-size:12px">'+esc(w.cat)+' · '+(c.due<=t?'repaso: hoy':'próximo repaso: '+c.due)+(TTS?' · <button class="spk2" data-w="sayw" data-z="'+esc(z)+'">Escuchar</button>':'')+'</div></div><div class="wact"><span class="chip2">'+stat(c)+'</span>'+mk('easy','Fácil')+mk('hard','Difícil')+mk('mastered','Dominada')+'</div></div>'}).join('');
 var tabs=Object.keys(f).map(function(k){return '<button class="pill'+(VF===k?' on':'')+'" data-w="filter" data-v="'+k+'">'+f[k]+'</button>'}).join('');
 return '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;margin-bottom:20px"><h1 style="font-size:32px">Vocabulario <span class="han" style="color:var(--sage)">词汇</span></h1>'+(n?'<a class="btn" href="#/review">Repasar ahora ('+n+')</a>':'<button class="btn" disabled>Sin repasos pendientes</button>')+'</div>'
 +'<div class="grid g6" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">'+st('Para hoy',n)+st('En repaso',ks.length)+st('Dominadas',ks.filter(function(z){return mastered(S.srs[z])}).length)+st('Retención',ok)+'</div>'
 +'<div class="tabs">'+tabs+'</div>'+(rows||'<div class="empty"><h3 style="font-size:18px">Aquí no hay palabras todavía</h3><p class="muted">Las palabras entran en repaso al completar una lección. También puedes añadir las tuyas abajo.</p></div>')
 +'<div class="card" style="margin-top:20px"><h2 style="font-size:19px">Añadir palabra propia</h2><p class="muted" style="margin:2px 0 12px">Tu lista personal. El pinyin y el significado los pones tú: no se verifican.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><input type="text" id="cw-zh" placeholder="汉字" style="width:110px"><input type="text" id="cw-py" placeholder="pinyin" style="width:150px"><input type="text" id="cw-es" placeholder="significado" style="flex:1;min-width:150px"><button class="btn" data-w="add">Añadir</button></div></div>'}
function spkR(t){return TTS?'<div><button class="spk" data-r="say" data-t="'+esc(t)+'">Escuchar</button></div>':''}
function renderReview(){
 var app=document.getElementById('app');
 if(!R){var q=dueList();if(!q.length){location.hash='#/vocabulary';return}R={q:q,show:false,d:0,n:q.length,ok:0,g:0,fin:false,xp:0}}
 app.className='';theme();
 if(!R.q.length){
  if(!R.fin){R.fin=true;R.xp=Math.max(5,Math.min(20,R.n*2));S.xp+=R.xp;var t=dk(new Date());S.activity[t]=(S.activity[t]||0)+R.xp;save()}
  app.innerHTML='<div class="ls"><div class="lb" style="text-align:center;padding-top:12vh"><div class="hz step" style="color:var(--sage)">花</div><h1 style="font-size:34px">Repaso terminado</h1><div class="grid g2" style="max-width:380px;margin:26px auto 0"><div class="card"><div class="muted">XP ganado</div><div class="big">+'+R.xp+'</div></div><div class="card"><div class="muted">Recordadas</div><div class="big">'+(R.g?Math.round(R.ok/R.g*100):100)+'%</div></div></div></div><div class="foot"><div><span></span><a class="btn" href="#/vocabulary">Continuar</a></div></div></div>';return}
 var z=R.q[0],w=word(z),b='<div class="tcard step"><p class="muted">¿Qué significa?</p><div class="hz">'+esc(z)+'</div>'+(R.show?'<div class="py">'+esc(w.py)+'</div><div class="es">'+esc(w.es)+'</div>'+spkR(z):'')+'</div>';
 var f=R.show?'<div class="gs"><button class="btn gb0" data-r="g" data-g="0">Otra vez</button><button class="btn gb1" data-r="g" data-g="1">Difícil</button><button class="btn" data-r="g" data-g="2">Bien</button><button class="btn" data-r="g" data-g="3">Fácil</button></div>':'<button class="btn" data-r="show">Mostrar respuesta</button>';
 app.innerHTML='<div class="ls"><div class="lt"><button class="x" data-r="exit" aria-label="Salir">×</button><div class="pb"><i style="width:'+(R.d/R.n*100)+'%"></i></div></div><div class="lb">'+b+'</div><div class="foot"><div>'+f+'</div></div></div>'}
document.addEventListener('click',function(e){var t=e.target.closest('[data-r]');if(!t||!R)return;var a=t.dataset.r;
 if(a==='say'){say(t.dataset.t);return}
 if(a==='exit'){R=null;location.hash='#/vocabulary';return}
 if(a==='show')R.show=true;
 else if(a==='g'){var z=R.q.shift(),g=+t.dataset.g;grade(S.srs[z],g);S.rev[1]++;S.skills.vocab[0]++;R.g++;if(g>=2){S.rev[0]++;S.skills.vocab[1]++;R.ok++}
  if(g===0)R.q.push(z);else R.d++;R.show=false}
 else return;
 save();renderReview()});
document.addEventListener('click',function(e){var t=e.target.closest('[data-w]');if(!t)return;var a=t.dataset.w,z=t.dataset.z;
 if(a==='filter')VF=t.dataset.v;
 else if(a==='sayw'){say(z);return}
 else if(a==='mark'){var c=S.srs[z],v=t.dataset.v;if(!c)return;
  if(c.mark===v)c.mark='';else{c.mark=v;if(v==='mastered'){c.iv=Math.max(c.iv,30);c.n=Math.max(c.n,3);c.due=dk(sh(c.iv))}else if(v==='hard'){c.ef=Math.min(c.ef,1.7);c.iv=0;c.due=dk(new Date())}else c.ef+=.3}}
 else if(a==='add'){var h=document.getElementById('cw-zh').value.trim(),p=document.getElementById('cw-py').value.trim(),m=document.getElementById('cw-es').value.trim();
  if(!h||!m||S.srs[h])return;S.custom.push({zh:h,py:p,es:m,cat:'Mis palabras'});addSrs(h)}
 else return;
 save();render()});
var K='hua:v1',drawer=false;
function def(){return{name:'',prefs:{theme:'system',goal:30,collapsed:false,pinyin:true},xp:0,activity:{},done:[],seen:[],srs:{},rev:[0,0],custom:[],words:0,chars:0,skills:{writing:[0,0],speaking:[0,0],listening:[0,0],reading:[0,0],grammar:[0,0],vocab:[0,0]}}}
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
 return '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:24px"><div><h1 style="font-size:34px">'+(S.name?'Hola, '+esc(S.name):'Bienvenido a HUĀ')+' <span class="han" style="color:var(--sage)">你好</span></h1><p class="muted" style="margin:4px 0 0">Nivel actual: Principiante absoluto · '+S.done.length+' de '+TOTAL_LESSONS+' lecciones</p></div>'+contBtn()+'</div>'
 +'<div class="grid g3"><div class="card"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h2 style="font-size:20px">Objetivo de hoy</h2><span class="muted">'+today+' de '+goal+' XP</span></div><label class="muted">Meta diaria <select data-act="goal">'+opts+'</select> XP</label></div><div class="bar" style="margin-top:12px"><i style="width:'+Math.min(100,today/goal*100)+'%"></i></div><div class="chart">'+bars+'</div></div>'
 +'<div class="grid g2">'+stat('Racha',streak()+' días')+stat('XP total',S.xp)+stat('Palabras',S.words)+stat('Caracteres',S.chars,1)+'</div></div>'
 +reviewCard()+'<div class="card" style="margin-top:16px"><h2 style="font-size:20px">Habilidades</h2><p class="muted" style="margin:2px 0 14px">Precisión calculada con tus ejercicios reales (aciertos ÷ intentos).</p><div class="grid g6">'+sk+'</div></div>'}
function settings(){
 var th=[['system','Sistema'],['light','Claro'],['dark','Oscuro']].map(function(t){return '<button class="pill'+(S.prefs.theme===t[0]?' on':'')+'" data-act="theme" data-v="'+t[0]+'">'+t[1]+'</button>'}).join(' ');
 return '<h1 style="font-size:32px;margin-bottom:16px">Ajustes <span class="han" style="color:var(--sage)">设置</span></h1><div class="card" style="max-width:560px;display:grid;gap:20px"><label>Tu nombre<br><input type="text" data-act="name" value="'+esc(S.name)+'" placeholder="Opcional" style="width:100%;margin-top:4px"></label><div>Tema<br><div style="margin-top:6px;display:flex;gap:8px">'+th+'</div></div><label><input type="checkbox" data-act="pinyin"'+(S.prefs.pinyin?' checked':'')+'> Mostrar pinyin por defecto (podrás ocultarlo para entrenar el reconocimiento)</label><div><button class="btn" data-test="1">Probar audio</button><p class="muted" id="tmsg" style="margin:8px 0 0;font-size:13px">Reproduce una frase en chino para comprobar el sonido.</p></div><small class="muted">Tus datos se guardan en este navegador (localStorage).</small></div>'}
function module(n){return '<h1 style="font-size:32px">'+n[1]+' <span class="han" style="color:var(--sage)">'+n[2]+'</span></h1><p class="muted">'+n[4]+'</p><div class="card" style="max-width:640px;margin-top:16px"><h2 style="font-size:19px">Se construye en la Fase '+n[3]+'</h2><ul class="pl">'+n[5].map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul></div>'}
function render(){
 ensureSrs();
 if(location.hash==='#/review'){renderReview();return}
 if(location.hash.indexOf('#/lesson/')===0){renderLesson();return}
 L=null;R=null;
 var p=(location.hash||'#/').slice(1)||'/',cur=NAV.filter(function(n){return n[0]===p})[0]||NAV[0];
 var links=NAV.map(function(n){return '<a href="#'+n[0]+'" class="'+(n[0]===cur[0]?'on':'')+'" title="'+n[1]+'"><span class="lbl">'+n[1]+'</span><span class="han">'+(S.prefs.collapsed?n[2].slice(0,2):n[2])+'</span></a>'}).join('');
 var page=cur[0]==='/'?dash():cur[0]==='/settings'?settings():cur[0]==='/curriculum'?path():cur[0]==='/vocabulary'?vocab():module(cur);
 var app=document.getElementById('app');app.className=S.prefs.collapsed?'col':'';
 app.innerHTML='<div class="scrim'+(drawer?' open':'')+'" data-act="close"></div><aside class="side'+(drawer?' open':'')+'"><div class="brand"><span class="han">花</span><span class="t">HUĀ</span></div><nav class="nav">'+links+'</nav><button class="collapse" data-act="collapse"><span class="lbl">Contraer menú</span><span>⇔</span></button></aside><div class="main"><header class="top"><button class="ico burger" data-act="open">Menú</button><span class="chips"><span class="chip2"><b>'+streak()+'</b> racha</span><span class="chip2"><b>'+S.xp+'</b> XP</span></span><button class="ico" data-act="dark">'+(isDark()?'Modo claro':'Modo oscuro')+'</button></header><main class="wrap">'+page+'</main></div>';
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

// ---- Audio (TTS) ----
// 1) Si defines AZURE_SPEECH_KEY y AZURE_SPEECH_REGION se usa Azure Speech (voz neuronal zh-CN-XiaoxiaoNeural, capa gratuita).
// 2) Si no, se usa el endpoint público de Google Translate (no oficial: puede cambiar o limitarse).
const cache = new Map();
async function synth(text) {
  if (cache.has(text)) return cache.get(text);
  let buf = null;
  const key = process.env.AZURE_SPEECH_KEY, region = process.env.AZURE_SPEECH_REGION;
  if (key && region && /^[a-z0-9]+$/i.test(region)) {
    try {
      const x = text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
      const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: 'POST',
        headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3', 'User-Agent': 'hua-mandarin' },
        body: `<speak version="1.0" xml:lang="zh-CN"><voice name="zh-CN-XiaoxiaoNeural">${x}</voice></speak>`,
      });
      if (r.ok) buf = Buffer.from(await r.arrayBuffer());
      else console.log('Azure TTS error', r.status);
    } catch (e) { console.log('Azure TTS fallo', e.message); }
  }
  if (!buf) {
    try {
      const r = await fetch('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=' + encodeURIComponent(text), { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (r.ok) buf = Buffer.from(await r.arrayBuffer());
      else console.log('Google TTS error', r.status);
    } catch (e) { console.log('Google TTS fallo', e.message); }
  }
  if (buf && buf.length > 100) { if (cache.size > 500) cache.clear(); cache.set(text, buf); return buf; }
  return null;
}

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/tts') {
    const t = (u.searchParams.get('t') || '').trim();
    if (!t || t.length > 120) { res.writeHead(400); return res.end('Texto no valido'); }
    const b = await synth(t);
    if (!b) { res.writeHead(502); return res.end('Sin audio'); }
    res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Content-Length': b.length, 'Cache-Control': 'public, max-age=86400' });
    return res.end(b);
  }
  const ok = u.pathname === '/';
  res.writeHead(ok ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(ok ? PAGE : 'No encontrado');
}).listen(process.env.PORT || 3000, () => console.log('HUĀ en http://localhost:' + (process.env.PORT || 3000)));
