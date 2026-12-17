/* Вилюй.Гид — радио «В дороге»: Сардаана и Айаал рассказывают голосами, кнопки Слушать / Пауза / Стоп / Дальше */
(function(){
 if(window.__radio)return;window.__radio=1;
 const sy=window.speechSynthesis;
 const OLD=[["f", "Вилюйск основали в 1634 году казаки под началом Посника Иванова."], ["m", "До 1821 года город назывался Оленск."], ["f", "В 1922 году город больше ста дней держал осаду, и не сдался."], ["m", "В честь Вилюйска названа малая планета, её открыла астроном Людмила Журавлёва в 1978 году."], ["f", "Кэт Марсден добралась до Вилюйска в июле 1891 года. До этого она ехала через всю Сибирь."], ["m", "В Вилюйске отбывали ссылку декабрист Матвей Муравьёв-Апостол и писатель Николай Чернышевский."], ["f", "От Якутска до Вилюйска около 592 километров, а город стоит на правом берегу реки."], ["m", "Вилюй — левый приток Лены. Название реки дало имя и городу, и всему улусу."], ["f", "Хомус — якутский варган. Его звук рождается от дыхания и движений губ и языка."], ["m", "Химик Иван Кондаков, известный работами по синтетическому каучуку, родился в Вилюйске в 1857 году."], ["f", "Марк Жирков — первый якутский композитор. Памятник ему на набережной украшает большой скрипичный ключ."], ["m", "В годы войны на фронт ушло около двух тысяч жителей района."]];
 const NEW=[
 ['f','Знаете, как долго течёт Вилюй? Около двух тысяч шестисот пятидесяти километров. Это самый длинный приток Лены.'],
 ['m','А Лена впадает в море Лаптевых. Так что любая капля вилюйской воды в конце концов попадает в Северный Ледовитый океан.'],
 ['f','Якутия — самый большой регион России. Её площадь больше трёх миллионов квадратных километров.'],
 ['m','Вилюйск живёт по якутскому времени. Оно на шесть часов впереди московского.'],
 ['f','Город стоит почти на шестьдесят четвёртой параллели. Поэтому в июне здесь белые ночи: солнце почти не уходит за горизонт.'],
 ['m','Зато зимой бывает за минус сорок. В Якутии разница между зимней и летней температурой может быть больше восьмидесяти градусов.'],
 ['f','Самое холодное обитаемое место Северного полушария тоже в Якутии. Это Оймякон, там когда-то записали около минус шестидесяти восьми.'],
 ['m','Якутская лошадь переносит морозы за минус шестьдесят. Зимой она сама добывает корм из-под снега, это называется тебеневка.'],
 ['f','Кумыс — национальный напиток из кобыльего молока. Его готовят летом, и он связан с праздником Ысыах.'],
 ['m','Ысыах — праздник лета и встречи солнца. Люди собираются на поляне, поют, танцуют и водят осуохай.'],
 ['f','Осуохай — это круговой танец-хоровод. Запевала поёт, а все подхватывают и идут по кругу под лёгкий шаг.'],
 ['m','Олонхо — якутский героический эпос. Его сказители могут рассказывать несколько дней подряд. Олонхо признан ЮНЕСКО шедевром устного наследия.'],
 ['f','Среди любимых блюд — строганина. Это мороженая рыба, нарезанная тонкими стружками, её едят с солью и перцем.'],
 ['m','А ещё куэрчэх. Это взбитые сливки с ягодами, лёгкий десерт, который любят и дети, и взрослые.'],
 ['f','Хапсагай — якутская борьба. Здесь побеждает тот, кто коснётся земли не ступнёй, а коленом, ладонью или другой частью тела соперника.'],
 ['m','Мас-рестлинг — перетягивание палки. Двое садятся на пол лицом друг к другу, упираются ногами и тянут одну палку на себя.'],
 ['f','Якутские мамонты — настоящая гордость науки. В вечной мерзлоте сохраняются не только кости, но иногда и шерсть, и мягкие ткани.'],
 ['m','Основное дерево местной тайги — лиственница. Она сбрасывает хвою на зиму и спокойно растёт в вечной мерзлоте.'],
 ['f','Вечная мерзлота здесь лежит на сотни метров вглубь. Поэтому дома в Якутии часто строят на сваях.'],
 ['m','Первую якутскую алмазную трубку «Зарница» нашла в тысяча девятьсот пятьдесят четвёртом году геолог Лариса Попугаева.'],
 ['f','Вилюйская ГЭС и её водохранилище находятся выше по течению, возле города Чернышевский. Это одна из больших плотин, построенных в зоне вечной мерзлоты.'],
 ['m','Город Чернышевский назван в честь писателя. Николай Чернышевский жил в Вилюйске с тысяча восемьсот семьдесят первого года и целых двенадцать лет.'],
 ['f','В Вилюйске он продолжал писать. Это место стало одной из самых известных ссылок русской литературы.'],
 ['m','Район в Якутии называется улус. Вилюйский улус — один из старейших, и многие семьи живут здесь много поколений.'],
 ['f','Язык саха относится к тюркским языкам. Самоназвание народа — саха, а республика называется Саха, в скобках Якутия.'],
 ['m','Зимой по замёрзшим рекам прокладывают зимники. Это дороги по льду. Если вы едете по такой дороге, держите дистанцию и не превышайте скорость.'],
 ['f','Дорожная минутка. На длинной трассе делайте остановку каждые два часа, разомнитесь и выпейте горячего чая.'],
 ['m','В Якутии говорят «алгыс» — благопожелание. Это слова добра, которые произносят перед дорогой и на празднике.'],
 ['f','Хомус, якутский варган, звучит на фестивалях по всему миру. Мастера делают его из металла, а раньше ещё и из дерева.'],
 ['m','Марк Жирков — первый якутский композитор. Он родился в Вилюйском районе, и его музыку знают во всей республике.'],
 ['f','Вилюйск — это не только прошлое. Новая набережная, школы и музеи показывают, как город бережёт память и строит будущее.'],
 ['m','Здесь много памятников людям, которые прошли войну. На фронт ушло около двух тысяч жителей района, и многие не вернулись.'],
 ['f','Если вам понравился рассказ, нажмите «Дальше», и мы расскажем что-нибудь ещё. А «Стоп» останавливает нас, пока вы смотрите по сторонам.'],
 ['m','Пока едете, смотрите на дорогу, а мы будем рассказывать. Приложение работает без интернета, озвучка тоже.']
 ];
 const FACTS=OLD.concat(NEW);
 const NM={f:'Сардаана',m:'Айаал',g:'Гид'};
 const ls={g:(k,d)=>{try{const v=localStorage.getItem('rd_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem('rd_'+k,JSON.stringify(v))}catch(e){}}};
 let mode=ls.g('mode','all'),spd=ls.g('spd',1),auto=ls.g('auto',false),open=false;
 let U=[],ui=Math.max(0,ls.g('ui',0)),li=0,ci=0,act=false,paused=false,tok=0,wl=null,flag=0;
 const ra=new Audio();ra.preload='auto';
 function halt(){tok++;if(sy)sy.cancel();ra.onended=null;ra.onerror=null;try{ra.pause()}catch(e){}}
 function playClip(L){const t=tok;
  if(window.mascotSay&&L.w!=='g')try{mascotSay(L.w,esc(strip(L.t).slice(0,200)))}catch(e){}
  upd();const bad=()=>{if(t===tok){L.a=0;L.pa=0;if(L.w==='g')L.w='f';speakLine()}};
  ra.src=L.pa?AUDIO[L.pa]:RADIO_AUDIO[L.a];ra.playbackRate=spd;ra.onended=()=>{if(t===tok){li++;ci=0;speakLine()}};ra.onerror=bad;
  const p=ra.play();if(p&&p.catch)p.catch(bad)}
 const q=id=>document.getElementById(id);
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();

 function build(){
  const fu=FACTS.map((f,i)=>[{w:f[0],t:f[1],a:i+1}]);
  let pl=[];try{pl=(typeof places!=='undefined'?places:[]).filter(p=>p.ru&&(p.dru||(typeof AUDIO!=='undefined'&&AUDIO[p.id])))}catch(e){}
  const A=typeof AUDIO!=='undefined'?AUDIO:{};
  const pu=pl.map(p=>A[p.id]?[{w:'g',t:p.ru+'. '+(p.dru||''),pa:p.id}]:[{w:p.id%2?'m':'f',t:'Расскажем про «'+p.ru+'».'},{w:p.id%2?'f':'m',t:p.dru}]);
  if(mode==='facts')U=fu;else if(mode==='places')U=pu.length?pu:fu;
  else{U=[];let a=0,b=0;while(a<fu.length||b<pu.length){for(let k=0;k<3&&a<fu.length;k++)U.push(fu[a++]);if(b<pu.length)U.push(pu[b++])}}
  if(ui>=U.length)ui=0}
 function chunks(t){
  const s=strip(t).match(/[^.!?…]+[.!?…]*\s*/g)||[strip(t)],r=[];let c='';
  s.forEach(x=>{if((c+x).length>170&&c){r.push(c.trim());c=''}c+=x});if(c.trim())r.push(c.trim());return r}
 const FEM=/female|жен|milena|alena|katya|irina|svetlana|anna|elena|tatyana|yelena|google/i,MAL=/(^|[^e])male|муж|yuri|pavel|dmitr|maxim|aleksandr|alexander|filipp/i;
 function voices(){const vs=(sy?sy.getVoices():[]).filter(v=>/^ru/i.test(v.lang));
  const f=vs.find(v=>FEM.test(v.name)&&!MAL.test(v.name))||vs[0]||null,m=vs.find(v=>MAL.test(v.name))||vs.find(v=>v!==f)||f;return{f,m,same:f===m}}
 function utter(who,text,onend){
  if(!sy)return onend();
  const V=voices(),u=new SpeechSynthesisUtterance(text);u.lang='ru-RU';
  if(V[who])u.voice=V[who];
  u.pitch=who==='f'?(V.same?1.3:1.08):(V.same?.7:.9);u.rate=spd*(who==='f'?1:.97);
  const t=tok;u.onend=()=>{if(t===tok)onend()};
  u.onerror=()=>{if(t===tok){tok++;act=false;paused=true;upd()}};
  sy.speak(u)}
 function speakLine(){
  const L=U[ui]&&U[ui][li];if(!L){return next(true)}
  if((L.pa&&typeof AUDIO!=='undefined'&&AUDIO[L.pa])||(L.a&&window.RADIO_AUDIO&&RADIO_AUDIO[L.a]))return playClip(L);
  const C=chunks(L.t);if(ci>=C.length){li++;ci=0;return speakLine()}
  if(ci===0&&window.mascotSay)try{mascotSay(L.w,esc(strip(L.t).slice(0,200)))}catch(e){}
  upd();
  utter(L.w,C[ci],()=>{ci++;speakLine()})}
 function next(auto_){halt();li=0;ci=0;ui=(ui+1)%Math.max(1,U.length);ls.s('ui',ui);
  if(act)setTimeout(speakLine,auto_===true?700:60);else upd()}
 function play(){
  if(!sy&&!window.RADIO_AUDIO){alert('В этом браузере нет синтеза речи. Откройте приложение в Chrome или Safari.');return}
  if(typeof stopAudio==='function')try{stopAudio()}catch(e){}
  if(!U.length)build();
  act=true;paused=false;halt();wake(true);session();setTimeout(speakLine,80);upd()}
 function pause(){act=false;paused=true;halt();upd()}
 function stop(){act=false;paused=false;halt();li=0;ci=0;wake(false);upd()}
 function toggle(){if(act)pause();else play()}
 async function wake(on){try{if(on&&navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){await wl.release();wl=null}}catch(e){}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&act)wake(true)});
 function session(){try{if(!navigator.mediaSession)return;
  navigator.mediaSession.metadata=new MediaMetadata({title:'Вилюй.Гид — в дороге',artist:'Сардаана и Айаал'});
  navigator.mediaSession.setActionHandler('play',play);navigator.mediaSession.setActionHandler('pause',pause);
  navigator.mediaSession.setActionHandler('stop',stop);navigator.mediaSession.setActionHandler('nexttrack',()=>next())}catch(e){}}

 /* ---------- интерфейс ---------- */
 const st=document.createElement('style');st.textContent=`
#rd{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(96vw,560px);z-index:5200;background:var(--panel,#fff);color:var(--text,#222);border:1px solid var(--line,#ccd);border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:8px 10px;font-size:14px}
#rd.idle{width:auto;left:auto;right:12px;transform:none;padding:4px;border-radius:26px}
#rd .rrow{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#rd .btn{padding:9px 14px;font-size:15px}
#rd.idle .rx,#rd.idle .rtxt,#rd.idle .rset{display:none}
#rd .rtxt{margin:6px 2px 2px;font-size:13px;line-height:1.35;max-height:3.9em;overflow:hidden;display:none}
#rd.run .rtxt{display:block}
#rd .rtxt b{color:var(--acc,#1f4e79)}
#rd .rset{display:none;margin-top:8px;border-top:1px solid var(--line,#ccd);padding-top:8px}
#rd.exp .rset{display:block}
#rd .rch{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
#rd .rch span{padding:5px 10px;border:1px solid var(--line,#ccd);border-radius:14px;cursor:pointer;font-size:13px}
#rd .rch span.on{background:var(--acc,#1f4e79);color:#fff;border-color:transparent}
#rd .rav{display:flex;gap:8px;margin:4px 0}.rav div{flex:1;text-align:center;font-size:12px;color:var(--mut,#667);opacity:.5;transition:.2s}.rav div.on{opacity:1;transform:scale(1.06);font-weight:600;color:var(--acc,#1f4e79)}
#rd .rav svg{width:46px;height:auto;display:block;margin:0 auto}
#rd .rmin{margin-left:auto}#rd small{color:var(--mut,#667)}`;
 document.head.appendChild(st);
 const box=document.createElement('div');box.id='rd';box.className='idle';
 box.innerHTML=`<div class="rrow"><button class="btn" id="rdMain" onclick="__rd.toggle()"></button><button class="btn sec rx" id="rdStop" onclick="__rd.stop()">■ Стоп</button><button class="btn sec rx" id="rdNext" onclick="__rd.next()">⏭ Дальше</button><button class="btn sec rx rmin" onclick="__rd.exp()" id="rdExp" aria-label="Настройки">⚙</button></div>
<div class="rtxt" id="rdTxt"></div>
<div class="rset"><div class="rav" id="rdAv"></div><div class="rch" id="rdMode"></div><div class="rch" id="rdSpd"></div>
<label style="display:flex;gap:8px;align-items:center;font-size:13px"><input type="checkbox" id="rdAuto"> Озвучивать все реплики гидов в приложении</label>
<small id="rdNote"></small></div>`;
 function mount(){document.body.appendChild(box);fillSet();upd()}
 function fillSet(){
  q('rdMode').innerHTML=[['all','Всё подряд'],['facts','Факты'],['places','Об объектах']].map(a=>`<span class="${mode===a[0]?'on':''}" onclick="__rd.mode('${a[0]}')">${a[1]}</span>`).join('');
  q('rdSpd').innerHTML=[[.85,'Медленно'],[1,'Обычно'],[1.2,'Быстро']].map(a=>`<span class="${spd===a[0]?'on':''}" onclick="__rd.spd(${a[0]})">${a[1]}</span>`).join('');
  q('rdAuto').checked=auto;q('rdAuto').onchange=e=>{auto=e.target.checked;ls.s('auto',auto)};
  let av='';try{const lv=window.mascotLvl?mascotLvl():0;av=['f','m'].map(g=>`<div id="rdA${g}">${window.mascotSvg?mascotSvg(g,lv,''):''}${NM[g]}</div>`).join('')}catch(e){}
  q('rdAv').innerHTML=av;
  q('rdNote').textContent=sy?'Озвучка идёт по-русски голосами вашего телефона. Пока вы слушаете, экран не гаснет. Если телефон заблокировать, браузер может остановить голос.':'В этом браузере нет синтеза речи.'}
 function upd(){
  if(!q('rd'))return;const on=act,L=U[ui]&&U[ui][li];
  box.classList.toggle('run',on||paused);box.classList.toggle('idle',!(on||paused||open));
  q('rdMain').textContent=on?'⏸ Пауза':paused?'▶ Продолжить':'🎧 Слушать';
  q('rdStop').disabled=!(on||paused);
  if(L)q('rdTxt').innerHTML='<b>'+NM[L.w]+':</b> '+esc(strip(L.t).slice(0,220))+(U.length?' <small>('+(ui+1)+'/'+U.length+')</small>':'');
  ['f','m'].forEach(g=>{const e=q('rdA'+g);if(e)e.classList.toggle('on',on&&L&&L.w===g)})}
 window.__rd={toggle,stop,next:()=>{if(!U.length)build();const w=act;next();if(!w)play()},
  exp:()=>{open=!open;box.classList.toggle('exp',open);box.classList.toggle('idle',!(act||paused||open));upd()},
  mode:m=>{mode=m;ls.s('mode',m);ui=0;li=0;ci=0;build();const w=act;if(w){halt();setTimeout(speakLine,60)}fillSet();upd()},
  spd:v=>{spd=v;ls.s('spd',v);fillSet();if(act){halt();setTimeout(speakLine,60)}}};

 /* ---------- озвучка гидов в самом приложении ---------- */
 const _ms=window.mascotSay;
 window.mascotSay=function(w,t){if(_ms)_ms.apply(this,arguments);
  if(!sy||act||paused||!(auto||Date.now()-flag<500))return;
  sy.cancel();tok++;utter(w,strip(t),()=>{})};
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#mascot .mch'))flag=Date.now()},true);
 window.addEventListener('pagehide',()=>{if(sy)sy.cancel()});
 if(sy&&sy.addEventListener)sy.addEventListener('voiceschanged',()=>{});
 if(document.body)mount();else addEventListener('DOMContentLoaded',mount);
 setTimeout(()=>{try{build()}catch(e){}},1500);
})();
