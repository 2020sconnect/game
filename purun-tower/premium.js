/* 👑 プレミアム（ゲームの中だけのとくべつモード・むりょう）
   どのゲームでも <script src="premium.js"></script> で使える。
   ON のとき: window.PREMIUM=true、<html> に class="premium"、'premiumchange' イベントがとぶ */
(()=>{
 if(window.__premiumLoaded)return;window.__premiumLoaded=true;
 const KEY='game_premium';
 let on=false;try{on=localStorage.getItem(KEY)==='1'}catch(e){}
 window.PREMIUM=on;
 const css=`
#pmBtn{position:fixed;left:0;top:46%;z-index:2147483000;width:34px;height:46px;border:0;border-radius:0 14px 14px 0;
 background:linear-gradient(160deg,#fff3a6,#ffcf33 55%,#e0a000);box-shadow:0 3px 10px #0003;font-size:20px;cursor:pointer;padding:0;opacity:.88}
html.premium #pmBtn{background:linear-gradient(160deg,#fff,#ffe066 40%,#ff9ec4 70%,#b98aff);animation:pmGlow 1.6s ease-in-out infinite alternate}
@keyframes pmGlow{to{box-shadow:0 0 14px #ffcf33,0 0 26px #ff9ec4}}
html.premium body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:2147482999;
 box-shadow:inset 0 0 0 4px #ffcf33cc,inset 0 0 22px #ffcf3388;border-radius:4px}
#pmBox{position:fixed;inset:0;z-index:2147483001;background:#2b214066;display:flex;align-items:center;justify-content:center;padding:16px;font-family:"M PLUS Rounded 1c","Zen Maru Gothic",sans-serif}
#pmBox[hidden]{display:none}
#pmBox .pm{background:#fff;border-radius:22px;padding:16px 16px 14px;width:min(360px,100%);text-align:center;color:#4a2338;
 box-shadow:0 0 0 4px #ffcf33,0 0 0 8px #ff9ec4,0 10px 30px #0004;animation:pmPop .35s both}
@keyframes pmPop{from{transform:scale(.6);opacity:0}}
#pmBox h3{margin:0 0 4px;font-size:24px;background:linear-gradient(90deg,#e0a000,#ff5f9e,#8a5cf6);-webkit-background-clip:text;background-clip:text;color:transparent}
#pmBox ul{text-align:left;margin:8px 0 12px;padding-left:1.2em;font-size:14px;line-height:1.8}
#pmBox button{border:0;border-radius:999px;min-height:46px;padding:0 22px;font:inherit;font-weight:900;font-size:16px;cursor:pointer}
#pmGo{background:linear-gradient(90deg,#ffcf33,#ff9ec4);color:#4a2338;box-shadow:0 4px 0 #d18a3a}
#pmOff{background:#eee;color:#666;margin-top:6px}
#pmX{background:#fff3f8;color:#c2577f;margin-top:8px;min-height:36px!important;font-size:13px!important}
.pmSpark{position:fixed;pointer-events:none;z-index:2147483002;font-size:22px;animation:pmFly 1.4s ease-out forwards}
@keyframes pmFly{to{transform:translate(var(--dx),var(--dy)) scale(.3) rotate(200deg);opacity:0}}
#pmTag{position:fixed;right:6px;bottom:6px;z-index:2147482998;font:900 10px sans-serif;color:#a07000;background:#fff3a6;border-radius:8px;padding:1px 6px;pointer-events:none;display:none}
html.premium #pmTag{display:block}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const perks=document.currentScript&&document.currentScript.dataset.perks||'';
 const pos=document.currentScript&&document.currentScript.dataset.pos||'';
 if(pos==='tr'){const st2=document.createElement('style');st2.textContent='#pmBtn{left:auto;right:4px;top:max(6px,env(safe-area-inset-top));width:32px;height:32px;border-radius:50%;font-size:17px}';document.head.appendChild(st2)}
 function build(){
  const b=document.createElement('button');b.id='pmBtn';b.type='button';b.setAttribute('aria-label','プレミアム');b.textContent='👑';
  const box=document.createElement('div');box.id='pmBox';box.hidden=true;
  const tag=document.createElement('div');tag.id='pmTag';tag.textContent='👑 プレミアム';
  document.body.append(b,box,tag);
  const draw=()=>{
   box.innerHTML=`<div class="pm">${on?'<div style="font-size:44px">👑</div><h3>プレミアム中！</h3><p style="margin:0">いま、とくべつモードだよ✨</p>':'<div style="font-size:44px">👑</div><h3>プレミアム</h3><p style="margin:0">ゲームが もっと たのしくなる、とくべつモード！<br><b>むりょう</b>で つかえるよ</p>'}
    <ul><li>キラキラの きんいろ わくに なる</li><li>ぜんぶの ゲームで つかえる</li>${perks?perks.split('/').map(p=>`<li>${p}</li>`).join(''):''}</ul>
    ${on?'<button id="pmOff">プレミアムを やめる</button>':'<button id="pmGo">👑 プレミアムに なる</button>'}<br><button id="pmX">とじる</button></div>`;
   const go=box.querySelector('#pmGo'),off=box.querySelector('#pmOff');
   if(go)go.onclick=()=>{set(true);sparkle();draw()};
   if(off)off.onclick=()=>{set(false);draw()};
   box.querySelector('#pmX').onclick=()=>box.hidden=true;
  };
  b.onclick=()=>{draw();box.hidden=false};
  box.addEventListener('click',e=>{if(e.target===box)box.hidden=true});
 }
 function set(v){
  on=v;window.PREMIUM=v;try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}
  document.documentElement.classList.toggle('premium',v);
  dispatchEvent(new CustomEvent('premiumchange',{detail:v}));
 }
 function sparkle(){
  const E=['✨','👑','⭐','💖','🌟'];
  for(let i=0;i<24;i++){const s=document.createElement('div');s.className='pmSpark';s.textContent=E[i%E.length];
   s.style.left=innerWidth/2+'px';s.style.top=innerHeight/2+'px';const a=Math.random()*6.28,r=120+Math.random()*160;
   s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1500)}
  try{const ac=new (window.AudioContext||window.webkitAudioContext)();[523,659,784,1047,1319].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.15,ac.currentTime+i*.08);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+i*.08+.3);o.connect(g).connect(ac.destination);o.start(ac.currentTime+i*.08);o.stop(ac.currentTime+i*.08+.32)})}catch(e){}
 }
 document.documentElement.classList.toggle('premium',on);
 if(document.body)build();else addEventListener('DOMContentLoaded',build);
})();
