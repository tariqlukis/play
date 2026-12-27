(() => {
 const q=selector=>document.querySelector(selector);
 const i=['command-core','walk-em-down','air-raid'].indexOf(location.pathname.split('/')[1]);
 if(i<0)return;
 document.body.dataset.game=i;
 const style=document.createElement('style');
 style.textContent=`body{isolation:isolate;width:min(970px,92%);color:white;background:var(--bg);--a:#60edff;--bg:#030e1c;--ink:#041322;--line:#59cfff50;--accent:var(--a);--green:var(--a)}
body[data-game="1"]{--a:#ff633d;--bg:#130e0e;--line:#ff693960;--ink:#1a0904}
#sky,#sky:before,#sky:after{position:fixed;inset:0;pointer-events:none;z-index:-1;overflow:hidden}
#sky{background:radial-gradient(ellipse at 50% 40%,var(--bg) 30%,transparent),linear-gradient(#45bdff10 1px,transparent 1px),linear-gradient(90deg,#45bdff10 1px,transparent 1px);background-size:auto,42px 42px,42px 42px}
#sky i{position:absolute;font:13px/1 monospace;writing-mode:vertical-rl;text-orientation:upright;color:var(--a);opacity:.22;animation:fall linear infinite;mask-image:linear-gradient(transparent,#000)}
@keyframes fall{from{transform:translateY(-100%)}to{transform:translateY(100vh)}}
@media(prefers-reduced-motion:reduce){#sky i{animation-play-state:paused}}
h1{font:700 clamp(34px,6vw,76px)/1 Consolas,monospace;letter-spacing:-.05em;margin:7px 0;text-transform:uppercase}
h1:before{content:'> ';color:var(--a)}
[data-game="1"] h1{font:italic 1000 clamp(31px,6vw,76px)/1 Arial;letter-spacing:-.07em;text-shadow:3px 3px #af3114}
[data-game="1"] h1:before{content:'/// ';letter-spacing:-.13em;margin-right:.15em}
body[data-game="2"]{--a:#fff;--bg:#042b20;--line:#ebfff860;--ink:#063328}
[data-game="2"] #sky{background:repeating-linear-gradient(0deg,#ffffff22 0 2px,transparent 2px 96px,#ffffff22 96px 98px,#ffffff06 98px 192px),linear-gradient(90deg,#116143,#04281e 38% 62%,#116143)}
[data-game="2"] h1{font:1000 clamp(44px,6vw,80px)/1 'Arial Black',Arial,sans-serif;letter-spacing:-.055em;text-shadow:0 3px #063426,0 5px #ffffff80}
[data-game="2"] h1:before{content:none}
[data-game="2"] #stage:not(:fullscreen){border:4px double #fff;border-radius:0}
[data-game="2"] #full,[data-game="2"] header b{transform:none}
[data-game="1"] #sky{background:radial-gradient(ellipse,#120c10 36%,transparent 80%),radial-gradient(#ff673424 1px,transparent 1.7px) 0 0/6px 6px,linear-gradient(125deg,#781b10,#200c11 36% 70%,#6e170c)}
[data-game="1"] #stage:not(:fullscreen){border:2px solid #ff542b;border-image:none;box-shadow:5px 5px #000,8px 8px #a52112}
.side{position:absolute;width:clamp(160px,19vw,400px);top:0;height:100%;color:white;opacity:.65}
.left{left:0}.right{right:0;transform:scaleX(-1) translateY(8%)}
.route{stroke-dasharray:1;animation:draw 6s ease-in-out infinite}
.right .route{animation-delay:-3s}
@keyframes draw{0%{stroke-dashoffset:1}45%,85%{stroke-dashoffset:0;opacity:1}100%{opacity:0}}
.mark{width:clamp(96px,14vw,180px);height:78px;flex-shrink:0;margin-right:auto}
@media(max-width:760px){.mark{display:none}.side{opacity:.18}.bar:first-child{position:relative}}
@media(max-width:650px){.mark{display:block;position:absolute;right:0;bottom:-6px;height:54px;width:110px}.side{opacity:.13}}


.impact{position:absolute;opacity:.43;overflow:visible}
@media(max-width:1200px){.impact{opacity:.2}}
@media(prefers-reduced-motion:reduce){.impact{display:none}}
.hit,.bubble,.flares{transform-box:fill-box;transform-origin:center}
.hit{animation:punch 1s ease-out both}
.bubble{animation:pop .38s ease-out both}
.flares{animation:flick .52s ease-out both}
@keyframes punch{
 0%{transform:scale(.4) rotate(-10deg);opacity:0}
 14%{transform:scale(1.12) rotate(4deg);opacity:1}
 25%{transform:scale(.94) rotate(-2deg)}
 40%,66%{transform:scale(1);opacity:1}
 100%{transform:scale(.76) translateY(-8%);opacity:0}
}
@keyframes pop{0%,10%{transform:scale(.4)}50%{transform:scale(1.14)}100%{transform:scale(1)}}
@keyframes flick{0%,12%{opacity:0;transform:scale(.7)}35%{opacity:1}100%{opacity:0;transform:scale(1.25)}}

@media(max-width:1200px){.side{opacity:.28}}
@media(max-width:760px){.side{opacity:.18}}
@media(prefers-reduced-motion:reduce){.route,.hit{animation:none}}

[data-game="0"] #sky{
 --fade:max(12%,calc(50% - 445px));
 mask-image:linear-gradient(90deg,#000 0%,#000e calc(var(--fade)*.46),#0004 var(--fade),#0004 calc(100% - var(--fade)),#000e calc(100% - var(--fade)*.46),#000);
 background-image:radial-gradient(ellipse at 50% 40%,var(--bg) 28%,transparent 80%),linear-gradient(#45bdff19 1px,transparent 1px),linear-gradient(90deg,#45bdff19 1px,transparent 1px)
}
[data-game="0"] #sky i{opacity:.36;color:#56d9ff;mask-image:linear-gradient(transparent,#000a 52%,#000)}
[data-game="0"] #sky i::after{content:"1";color:#c1faff;text-shadow:0 0 6px #46dfff}

[data-game="0"] #stage:not(:fullscreen){background:#010610;outline:1px solid #4095b4;box-shadow:0 0 0 4px #010610,0 10px 44px 12px #000b}
[data-game="0"] #full:not(:hover){background:#092637;color:#9eefff;border:1px solid #4587a1}
[data-game="0"] h1{font-size:clamp(29px,5vw,62px)}
[data-game="0"] .bar:first-child{margin:20px 0 16px}
@media(max-width:650px){[data-game="0"] #sky i{opacity:.21}}


header .brand b,#full{background:var(--a);color:var(--ink)}
#full{border-radius:0;padding:13px 18px;transform:skew(-7deg);font:bold 14px Arial;text-transform:uppercase;letter-spacing:.05em}
#full:hover{background:white;color:#061324}
header .fx{margin-left:auto;padding:0;width:32px;height:32px;flex:none;border-radius:50%;border:1px solid var(--line);background:var(--bg);color:var(--a);font-size:13px}
header .fx:hover{background:var(--a);color:var(--ink)}
footer{color:#dae4eb}
.label{font-family:monospace}
kbd{border-color:var(--line)}
#stage{border-radius:0;background:var(--bg)}
#loading{background-image:linear-gradient(#010610a8,#010610ed),url(cover.jpg);background-color:var(--bg)}
section+section{border-top:1px solid var(--line);padding-top:30px}
section a{text-decoration:underline;text-underline-offset:4px}
body.code-paused #sky *,body.code-paused .route,body:has(:fullscreen) #sky *,body:has(:fullscreen) .route{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){header .fx{display:none}}
@media(max-width:650px){.bar:first-child{flex-direction:column;align-items:start;gap:12px}#full{padding:10px 14px;font-size:12px}}
@media(max-width:400px){header{gap:8px;font-size:13px}header .brand{gap:6px;font-size:16px}}
@media(pointer:fine) and (max-height:850px){body[data-game="0"] .bar:first-child{margin:8px 0}body[data-game="0"] h1{font-size:clamp(26px,4vw,36px);margin:0}}
@media(pointer:coarse) and (orientation:landscape){body[data-game="0"] #sky{display:none}}

[data-game="0"] #sky{opacity:.68}
#exit-full{display:none;position:absolute;z-index:20;right:12px;top:4px;padding:6px 12px;font:700 14px/20px Arial;border-radius:6px;background:#101317;color:var(--a);border:1px solid currentColor}
#exit-full:hover,#exit-full:focus-visible{background:var(--a);color:#080b0e}
#stage:fullscreen,body.expanded #stage:not(:fullscreen){
 position:fixed;inset:0;z-index:50;display:grid;place-items:center;width:100%!important;height:100dvh;
 margin:0!important;aspect-ratio:auto;background:black;border:0!important;box-shadow:none!important;
 padding:42px 0 0;--ratio:1.77777778
}
body[data-game="2"] #stage{--ratio:2.13333333}
#stage:fullscreen #game,body.expanded #stage #game{
 width:min(100%,calc((100dvh - 42px)*var(--ratio)));height:auto;
 aspect-ratio:var(--ratio);max-height:100%;object-fit:contain
}
#stage:fullscreen #exit-full,body.expanded #exit-full{display:block}
body.expanded{overflow:hidden}
@media(pointer:coarse) and (orientation:landscape){
 body[data-game="0"]:not(.windowed) #stage{padding-top:38px}
 body[data-game="0"]:not(.windowed) #exit-full{display:block;top:2px}
 body.windowed[data-game="0"]{overflow:auto;overscroll-behavior:auto}
 body.windowed #stage:not(:fullscreen){position:relative;inset:auto;aspect-ratio:16/9}
 body.windowed header,body.windowed footer,body.windowed .bar{display:flex}
 body.windowed section{display:grid}
 body.windowed #full{display:inline-block}
 body.windowed[data-game="0"] #sky{display:block}
}
`;
 document.head.append(style);
 // Fullscreen the container so the exit control stays outside the Unity canvas.
 const stage=q('#stage'), canvas=q('#game'), enter=q('#full');
 const exit=document.createElement('button');
 exit.id='exit-full';
 exit.type='button';
 exit.textContent='Exit Full Screen';
 stage.append(exit);
 const landscape=matchMedia('(pointer:coarse) and (orientation:landscape)');
 function restore(){
   document.body.classList.remove('expanded');
   if(i===0 && landscape.matches) document.body.classList.add('windowed');
   canvas.focus({preventScroll:true});
 }
 function expand(){
   if(i===0 && landscape.matches){
     document.body.classList.remove('windowed');
   }else document.body.classList.add('expanded');
   canvas.focus({preventScroll:true});
 }
 enter.addEventListener('click',event=>{
   event.stopImmediatePropagation();
   if(document.fullscreenEnabled && stage.requestFullscreen)stage.requestFullscreen().catch(expand);
   else expand();
 },true);
 exit.onclick=()=>{
   if(document.fullscreenElement)document.exitFullscreen().catch(console.warn);
   else restore();
 };
 document.addEventListener('fullscreenchange',()=>{
   if(document.fullscreenElement===stage) canvas.focus({preventScroll:true});
   else restore();
 });
 document.addEventListener('keydown',event=>{
   if(event.key==='Escape' && !document.fullscreenElement && exit.offsetWidth)restore();
 },true);
 if(i===0 && !document.fullscreenEnabled){
   const ready=new MutationObserver(()=>{
     if(q('#loading').hidden){enter.hidden=false;enter.disabled=false;ready.disconnect()}
   });
   ready.observe(q('#loading'),{attributes:true,attributeFilter:['hidden']});
 }

 const layer=document.createElement('div');
 layer.id='sky';
 layer.setAttribute('aria-hidden','true');
 document.body.prepend(layer);
 let button = document.querySelector('button.fx');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'fx';
    document.querySelector('header a:last-child').before(button);
  }
  function pause(stopped) {
    document.body.classList.toggle('code-paused', stopped);
    button.title = (stopped ? 'Play' : 'Pause') + ' page animation';
    button.setAttribute('aria-label', button.title);
    button.textContent = stopped ? '▶' : 'Ⅱ';
  }
  let paused = false;
  try { paused = localStorage.getItem('tl-code-paused') === 'true'; } catch {}
  pause(paused);
  button.onclick = () => {
    paused = !paused;
    pause(paused);
    try { localStorage.setItem('tl-code-paused', String(paused)); } catch {}
  };

function backgroundHits(burst){
 const sky=q('#sky'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let last=-1;
 function spawn(){
   if(!paused&&!document.fullscreenElement&&!document.hidden&&!reduce.matches){
     const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
     art.setAttribute('viewBox','0 0 170 120');
     art.setAttribute('class','impact');
     art.innerHTML=burst;
     const width=Math.min(240,Math.max(96,innerWidth*.14))*(.76+Math.random()*.44);
     const edge=Math.random()<.5?'left':'right';
     let y=18+Math.random()*73;
     if(Math.abs(y-last)<16)y=18+(y-18+36)%73;
     last=y;
     const inset=Math.max(0,(innerWidth-970)/2-width*.57);
     art.style.width=width+'px';
     art.style[edge]=(-width*(.22+Math.random()*.23)+Math.random()*inset*.68)+'px';
     art.style.top=y+'%';
     art.style.transform='translateY(-50%) rotate('+(Math.random()*50-25)+'deg)';
     sky.append(art);
     setTimeout(()=>art.remove(),1050);
   }
   setTimeout(spawn,1150+Math.random()*1700);
 }
 setTimeout(spawn,220);
}
function artwork(i){
 if(!i)return false;

 const burst=`<g class="jump"><g class="hit"><path fill="#ff4623" d="M0 67 49 56 24 17 64 43 76 0 85 41 139 8 105 49 170 36 112 69 145 82 95 80 104 115 71 91 28 119 48 82 7 92 35 69Z"/><g class="bubble"><path fill="#ffda28" stroke="#230f12" stroke-width="3.2" d="M42 75C24 72 31 51 47 51C39 35 58 28 70 40C76 22 99 25 98 42C117 29 129 44 119 56C143 59 126 82 109 76C114 95 90 96 82 84C66 102 52 88 57 79Q47 83 42 75Z"/><path fill="#fffceb" d="M49 66 71 57 65 46 82 54 104 41 94 58 113 61 90 68 91 80 77 70 63 78 69 66Z"/></g><path class="flares" stroke="#ffe04a" stroke-width="4" stroke-linecap="round" d="M46 23l-7-12M100 21l10-13M141 55l18-2M119 94l12 12M51 97l-8 11M24 51l-14-6"/></g></g>`;
 if(i===1) backgroundHits(burst);
 const field=`<g fill="none" stroke="white" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="29" cy="98" r="7"/><circle cx="82" cy="98" r="7"/><path d="M129 92l12 12m0-12-12 12"/><path class="route" pathLength="1" d="M29 82V48L79 15m-15 0h15l-4 14M82 82Q82 60 104 60H153m-10-10 10 10-10 10"/></g>`;
 if(i===2) q('#full').insertAdjacentHTML('beforebegin','<svg class="mark" aria-hidden="true" viewBox="0 0 170 120">'+field+'</svg>');
 for(const side of ['left','right']){
 const graphic=i===1?`<g fill="#ff4d25"><path d="M0 18 210 250 0 95M0 114 142 220 0 132M0 590 207 320 0 524M0 488 132 369 0 452M0 700 155 428 0 632"/><path fill="#fff3e2" d="M0 101 120 207 0 112M0 520 115 397 0 508"/></g>`:`<g stroke="white" fill="none" stroke-width="3"><path opacity=".45" stroke-dasharray="2 12" stroke-width="12" d="M20 0V800M197 0V800"/><g transform="translate(20 80)">${field}</g><circle cx="58" cy="573" r="10"/><circle cx="156" cy="573" r="10"/><path d="M97 564l18 18m0-18-18 18"/><path class="route" pathLength="1" d="M58 554V415L150 318m-22 3 22-3-1 22M156 554V473H95m15-14-15 14 15 14"/></g>`;
 q('#sky').insertAdjacentHTML('beforeend','<svg class="side '+side+'" viewBox="0 0 220 740" preserveAspectRatio="none">'+graphic+'</svg>');
 }
 return true;
}




if(!artwork(i)){
 const chars='01[]{}<>';
 for(let n=0;n<70;n++){
 const el=document.createElement('i');el.style.left=n*100/70+'%';
 el.style.animationDuration=8+Math.random()*9+'s';el.style.animationDelay=-Math.random()*17+'s';
 el.textContent=Array.from({length:14},()=>chars[Math.floor(Math.random()*chars.length)]).join('');q('#sky').append(el)
 }
}
})();