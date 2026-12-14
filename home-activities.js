(() => {
'use strict';
const pop=document.createElement('dialog');
pop.id='nk-modal';
pop.setAttribute('aria-labelledby','dialogTitle');
const inside=document.createElement('div');
pop.append(inside);
document.body.append(pop);
const root=new URL('./', document.currentScript.src);
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const art={
  "night": "./renewal/images/night.jpg",
  "friend": "./renewal/images/friend.svg",
  "cover": "./renewal/images/cover.jpg",
  "spread": "./renewal/images/spread.jpg",
  "diary": "./renewal/images/diary.jpg",
  "news": "./renewal/images/news.jpg",
  "read": "./renewal/images/read.jpg",
  "water": "./renewal/images/water.jpg",
  "safe": "./renewal/images/safe.jpg",
  "weeks": "./renewal/images/weeks.jpg",
  "plan": "./renewal/images/plan.jpg",
  "keyring": "./renewal/images/keyring.jpg",
  "stickers": "./renewal/images/stickers.jpg",
  "flat": "./renewal/images/flat.png",
  "full": "./renewal/images/full.png",
  "card": "./renewal/images/card.png",
  "bottle": "./renewal/images/bottle.png",
  "pen": "./renewal/images/pen.png",
};
const marks={
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',up:'M5 19 19 5M6 5h13v13',top:'M12 20V4m-7 7 7-7 7 7',
 menu:'M3 6h18M3 12h18M3 18h18', close:'m5 5 14 14M19 5 5 19',check:'m4 12 5 5L20 6',
 play:'M8 4 20 12 8 20Z',help:'M10 21h4M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z',
 book:'M12 6C8 4 5 4 2 5v14q5-2 10 1 5-3 10-1V5q-5-1-10 1v14',
 box:'m2 7 10-5 10 5v10l-10 5-10-5V7Zm0 0 10 5 10-5M12 12v10M7 4.5l10 5v4',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 19h2',screen:'M2 3h20v14H2ZM12 17v4M8 21h8',
 pencil:'m3 21 5-1L21 7l-4-4L4 16l-1 5Zm11-15 4 4',
 refresh:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
 lens:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6'
};
const icon=n=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${marks[n]}"/></svg>`;
const img=(n,alt='',cl='')=>`<img class="${cl}" src="${new URL(art[n],root).href}" alt="${alt}" draggable="false">`;
const btn=(doit,label,cl='')=>`<button data-do="${doit}" class="${cl}">${label}</button>`;
const nav=(doit,label)=>btn(doit,`${label}${icon('arrow')}`,'row');
const dots=(n,j)=>`<span class="steps" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i class="${i===j?'now':''}"></i>`).join('')}</span>`;
const goods=[
 ['cover','유추학습지','1~4주차','거울 앞에서 내가 웃으면 거울 속 나도 웃어요. 내가 손을 흔들면 거울 속 나는 어떻게 할까요?','weeks'],
 ['safe','나를 지키는 힘','안전 학습지','생활 속 위험한 상황을 살펴보고 나를 지키기 위해 할 수 있는 일을 생각해요.'],
 ['water','물이 하는 일','지식 학습지','우리 몸에서 물이 하는 일을 읽고, 오늘 내가 물을 마신 때를 떠올려요.'],
 ['read','별이 말해요','읽기 활동지','별빛에 관한 글을 읽고, 마음에 남는 문장을 옮겨 적거나 소리 내어 읽어 봐요.'],
 ['diary','나의 날꾸 다이어리','기록','오늘 있었던 일과 그때의 마음을 나만의 말이나 그림으로 남겨요.'],
 ['plan','나의 첫 달 목표판','생활 실천','이번 달에 해 보고 싶은 일을 정하고, 실천한 날에 하나씩 표시해요.'],
 ['stickers','스티커와 키링','작은 선물','내가 한 일을 스티커로 표시해요. 날꾸미 키링은 늘 들고 다니는 가방에 달아 봐요.','keyring'],
 ['news','날꾸뉴스','소식지','날꾸 소식을 읽고, 나도 다른 사람과 나누고 싶은 이야기가 있는지 생각해요.']
];
const excerpts=[
 ['창문을 열고 하늘을 봐요.<br>깜깜한 밤하늘에 별이 반짝여요.','별은 왜 반짝일까요?<br>별은 아주 먼 곳에서 빛을 보내고 있어요.<br>수백 년, 수천 년 전의 빛이에요.','그 빛이 지금 내 눈에 들어와요.<br>신기하지 않나요?<br>아주 오래전 별이 보낸 빛을 지금 내가 보고 있어요.','별을 보면 생각해요.'],
 ['나보다 먼저 살았던 사람들도 이 별들을 봤을 거예요.<br>할머니의 할머니의 할머니도 이 별을 봤을 거예요.<br>나중에 태어날 아이들도 이 별을 볼 거예요.','별은 우리를 이어주는 다리 같아요.<br>과거와 현재와 미래를 연결해줘요.','밤하늘을 보면 마음이 넓어져요.<br>내 고민이 작게 느껴져요.<br>우주는 정말 크고 신비로워요.'],
 ['별빛은 조용히 말해줘요.<br>“너도 우주의 일부야.”<br>“너도 특별한 존재야.”','오늘 밤, 잠들기 전에 창문을 열고 하늘을 봐요.<br>별에게 안녕이라고 인사해요.','별이 대답하는 것 같지 않나요?','반짝, 반짝.']
];
let stage=0;
function panel(title,body,kind=''){
 const first=!pop.open;
 for(const video of document.querySelectorAll('video')) if(!video.paused) video.pause();
 inside.innerHTML=`<div class="dialogTop"><h2 id="dialogTitle" tabindex="-1">${title}</h2>${btn('close',icon('close'),'x')}</div><div class="body">${body}</div>`;
 pop.className=kind;$('.x').setAttribute('aria-label','닫기');
 if(first)pop.showModal();
 $('#dialogTitle').focus({preventScroll:true});pop.scrollTop=0;
}
function close(){if(pop.open){pop.close()}inside.innerHTML=''}
pop.addEventListener('cancel',e=>{e.preventDefault();close()});
pop.addEventListener('click',e=>{if(e.target===pop)close()});
function read(n){
 const text=n===3?`<div class="reflection"><span>다 읽고 나서</span><h2>누구와 함께 별을 보고 싶나요?</h2>그 사람에게 오늘 읽은 글에서 마음에 남은 한 줄을 들려주세요.</div>`:excerpts[n].map(t=>`<p>${t}</p>`).join('');
 panel('별이 말해요',`<div class="reading">${img('night','별이 반짝이는 밤하늘과 창문')}<div>${text}</div></div>
 <div class="readNav">${n?btn('read'+(n-1),icon('back')+' 앞장'):btn('close','덮기')}<span>${n+1} / 4</span>${n===3?btn('close','다 읽었어요 '+icon('check')):btn('read'+(n+1),(n===2?'생각하기':'다음 장')+icon('arrow'))}</div>`,'bookDialog');
}
function contents(){
 panel('첫 달 꾸러미',`<p>살펴보고 싶은 구성품을 골라 보세요.</p><div class="kitGrid">${goods.map(([a,b,c],i)=>btn('item'+i,`${img(a)}<small>${c}</small><b>${b}</b>`)).join('')}</div>
 ${nav('try','유추학습 체험하기')}`,'kit');
}
const monthPlan=`<div class="month-plan">
  <p>첫 달에는 ‘나’를 주제로 네 주 동안 활동해요.</p>
  <dl>
    <dt>1주 · 거울 속의 나</dt><dd>거울에 비친 모습과 내 표정을 비교해요.</dd>
    <dt>2주 · 내가 키우는 씨앗</dt><dd>싹이 자라듯 연습할수록 잘하게 된 일을 찾아요.</dd>
    <dt>3주 · 나의 하루 만들기</dt><dd>아침에 하는 일을 순서대로 놓아 봐요.</dd>
    <dt>4주 · 나를 소개해요</dt><dd>나를 잘 보여 주는 이야기를 골라 소개해요.</dd>
  </dl>
  <p>한 달을 마치며 다이어리와 목표판을 펼쳐 보고, 다음에 해 보고 싶은 일을 골라요.</p>
</div>`;
function item(i,flip=false){
 const [file,name,label,detail,second]=goods[i];
 const pictures= i===0?[file,'spread',second]:second?[file,second]:[file];
 const captions=i===0?['첫 주 표지','활동지 한 장','4주 구성']:['스티커','키링'];
 const which=Number(flip);
 panel(name,`<div class="detail"><div class="visual"><button data-do="zoom" aria-pressed="false">크게 보기</button>${img(pictures[which],name+' '+(pictures.length>1?captions[which]:'') )}</div>
 <div><div class="eyebrow">${label}</div>${i===0 && which===2 ? monthPlan : `<p>${detail}</p>`}
 ${pictures.length>1?`<div class="views">${pictures.map((_,k)=>`<button data-do="pic${i}${k}" aria-pressed="${k===which}">${captions[k]}</button>`).join('')}</div>`:''}
 ${i===3?nav('read0','한 편 읽기'):i===0?nav('try','유추학습 체험하기'):''}</div></div>
 <div class="readNav">${btn('kit','목록')}<span>${i+1} / 8</span>${btn('item'+((i+1)%8),`${i===7?'처음':'다음'} ${icon('arrow')}`)}</div>`,'itemDialog');
}
const card=money=>`<span class="cardpic">${img('card','교통카드')}<b>${money}원</b></span>`;
const phone=full=>`<span class="cell">${img(full?'full':'flat',full?'충전된 휴대전화':'방전된 휴대전화')}<b>${full?'100':'0'}%</b></span>`;
function drawBoard(n,focus=false){
 stage=n;
 $$('.hint').forEach(b=>{b.hidden=false;b.disabled=false});
 const q=$('#inline');
 const top=`<div class="progress"><span>활동 ${n+1} / 3</span>${dots(3,n)}${btn('hint','힌트 보기','hint')}</div>`;
 const exercise=n===0?`<div class="pairs" role="img" aria-label="휴대전화 배터리 0%에서 100%로, 교통카드 0원에서 물음표로">${phone(false)}${icon('arrow')}${phone(true)}${card('0')}${icon('arrow')}<span class="missing">?</span></div>
 <h2>위쪽 그림을 보고 물음표에 들어갈 그림을 골라요.</h2>
 <div class="answers">${btn('ans0',card('10,000')+'<span>충전한 카드</span>')}${btn('ans1',img('pen')+'<span>볼펜</span>')}${btn('ans2','<svg width="80" height="60" viewBox="0 0 80 60" aria-hidden="true"><path fill="#885337" d="M4 17q0-6 6-7L61 2q7-1 7 7v34H4z"/><rect x="4" y="12" width="70" height="44" rx="7" fill="#c28253"/><path d="M10 18H68V50H10z" stroke="#ffe3b4" fill="none" stroke-dasharray="3 3"/><rect x="48" y="25" width="30" height="18" rx="5" fill="#915932"/><circle cx="56" cy="34" r="3" fill="#ffda85"/></svg><span>지갑</span>')}</div>`:
 n===1?`<div class="promptPic">${phone(false)}${icon('arrow')}${phone(true)}</div><p>휴대전화 배터리가 다 돼서 충전했어요.</p><h2>교통카드에 돈이 다 떨어졌어요.<br>어떻게 하면 될까요?</h2>
 <div class="answerRows">${['버스 번호를 봐요.','교통카드에 돈을 충전해요.','창밖을 봐요.'].map((s,i)=>btn('ans'+i,`<small>${i+1}</small>${s}`)).join('')}</div>`:
 `<p>다 쓰면 다시 채울 수 있는 것들이 있어요.</p><h2>다 써서 다시 채워 본 것을 골라 보세요.</h2><div class="answers">${btn('ans0',card('10,000')+'<span>교통카드</span>')}${btn('ans1',phone(true)+'<span>휴대전화 배터리</span>')}${btn('ans2',img('bottle')+'<span>물</span>')}</div>${btn('done','건너뛰기 '+icon('arrow'),'line skipQ')}`;
 q.innerHTML=`${top}${exercise}<div class="response" tabindex="-1" role="status"></div><div class="source">『잘 보고, 찾고, 세어요』 중에서</div>`;
 q.tabIndex=-1;
 q.setAttribute('aria-label','유추학습 활동 '+(n+1)+' / 3');
 if(focus){q.focus({preventScroll:true});q.scrollIntoView({block:'nearest'})}
}
function hint(){
 const hints=['휴대전화 배터리가 0%에서 100%가 됐어요. 교통카드에도 돈을 채워 볼까요?','배터리가 다 되면 충전해요. 교통카드에 무엇을 채울 수 있을까요?','물을 다 마시고 물병에 물을 다시 채운 적이 있나요?'];
 const r=$('.response');if(!r||r.querySelector('button'))return;
 r.textContent=hints[stage];r.scrollIntoView({block:'nearest'});r.focus({preventScroll:true});
}
function answer(el,n){
 const r=$('.response');if(!r||r.querySelector('button'))return;
 const win=stage===2||n===stage;
 for(const b of $$('[data-do^="ans"]')){b.className=b===el?(win?'right':'retry'):'';b.setAttribute('aria-pressed',String(b===el))}
 const retry=stage===0?(n===1?'볼펜으로는 글을 써요. 0원인 카드에 돈을 채운 그림을 다시 찾아보세요.':'지갑에는 돈을 넣을 수 있어요. 카드에 돈을 채운 그림은 어떤 건가요?'):'그렇게 하면 카드에 돈이 채워질까요? 다른 방법을 골라 보세요.';
 if(win&&stage===0){$('.missing').outerHTML=card('10,000');$('.pairs').setAttribute('aria-label','배터리는 0%에서 100%로, 교통카드는 0원에서 10,000원으로 바뀌었어요.')}
 if(win){
  if(stage===2) $('.skipQ').hidden=true;
  $$('.hint').forEach(b=>b.disabled=true);
  $$('.answers button,.answerRows button').forEach(b=>b.disabled=true);
  const why=['배터리도, 교통카드도 다 쓰면 다시 채워요.','돈을 충전하면 다시 교통카드를 쓸 수 있어요.',['교통카드를 어디에서 충전했나요?','휴대전화는 어디에서 충전했나요?','물은 어디에서 다시 채웠나요?'][n]+' 그때를 떠올려 이야기해 보세요.'][stage];
  r.innerHTML=`<span>${why}</span>${btn(stage===2?'done':'stage'+(stage+1),(stage===2?'마치기':'다음')+icon('arrow'),'primary')}`;
 }else r.textContent=retry;
 r.scrollIntoView({block:'nearest'});if(win)r.querySelector('button').focus({preventScroll:true});
}
function done(){
 $$('.hint').forEach(b=>b.hidden=true);
 const q=$('#inline');
 q.setAttribute('aria-label','유추학습 완료');
 q.innerHTML=`<div class="finished">${img('friend','날꾸미')}<h2>오늘 찾은 공통점은<br>‘다 쓰면 다시 채워요’예요.</h2><p>다음에 또 무엇을 채우게 될까요?</p>${btn('stage0',icon('refresh')+'다시 해 보기','primary')}${btn('kit','꾸러미 보기 '+icon('arrow'),'line')}</div>`;
 q.focus({preventScroll:true});q.scrollIntoView({block:'nearest'});
}
const blogRoot='https://yunycho.github.io/naljabooks-blog/';
const savedPosts=[
 ['2026-12-06','권리와 문해력','AI 시대, 왜 언어와 글이 더 중요해졌을까?','why-language-matters-in-the-ai-age'],
 ['2026-12-02','배움과 일상','한 장에 하나씩, 무엇을 덜고 무엇을 남길까','one-page-one-action-learning-materials'],
 ['2026-11-24','권리와 문해력','선의의 말이 낙인이 될 때, 다시 물어볼 것','well-intentioned-words-and-intellectual-disability-stigma']
].map(([day,category,title,slug])=>({day,category,title,url:blogRoot+'archive/'+slug+'/'}));
let posts=savedPosts,feedState='initial',lastCheck=0;
function publishedPosts(items){
 const seen=new Set(), result=[];
 for(const post of items){
  if(!post||!/^ko(-|$)/i.test(post.language)||typeof post.title!=='string'||!post.title.trim()) continue;
  const stamp=Date.parse(post.date_published);
  if(!Number.isFinite(stamp)||stamp>Date.now()) continue;
  let page;
  try{page=new URL(post.url,blogRoot)}catch{continue}
  if(!page.href.startsWith(blogRoot+'archive/')||seen.has(page.pathname)) continue;
  seen.add(page.pathname);
  result.push({stamp,day:new Date(stamp+9*3600000).toISOString().slice(0,10),title:post.title.trim(),category:typeof post.category==='string'?post.category:'날자 아카이브',url:page.href});
 }
 return result.sort((a,b)=>b.stamp-a.stamp).slice(0,3);
}
async function refreshArchive(){
 if(!$('.nk-news')||Date.now()-lastCheck<600000)return;
 lastCheck=Date.now();
 const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),8000);
 try{
  const response=await fetch(blogRoot+'content/index.json',{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache'});
  if(!response.ok)throw Error('archive');
  const items=publishedPosts((await response.json()).items);
  if(items.length!==3)throw Error('incomplete');
  posts=items;feedState='live';
 }catch{feedState='saved';lastCheck=0}
 finally{clearTimeout(timer);renderPosts()}
}
window.addEventListener('online',refreshArchive);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshArchive()});
function zoomPicture(){
 const box=$('.visual');
 const big=box.classList.toggle('big');
 $('.detail').classList.toggle('expanded',big);
 const zoomBox=$('.visual button');
 zoomBox.textContent=big?'작게 보기':'크게 보기';
 zoomBox.setAttribute('aria-pressed',String(big));
 pop.scrollTop=0;
}
document.addEventListener('click', ev=>{
  const b=ev.target.closest('button[data-do]');
  if(!b) return;
  const d=b.dataset.do;
  if(d.startsWith('read'))return read(+d[4]);
  if(d.startsWith('item'))return item(+d[4]);
  if(d.startsWith('pic'))return item(+d[3],+d[4]);
  if(d.startsWith('ans'))return answer(b,+d[3]);
  if(d.startsWith('stage'))return drawBoard(+d[5],true);
  switch(d){
    case 'kit':contents();break;
    case 'hint':hint();break;
    case 'done':done();break;
    case 'close':close();break;
    case 'zoom':zoomPicture();break;
    case 'try':
      close();
      if($('#inline')){selectPanel('try',true);drawBoard(0,true)}else location.assign(new URL('experience/',root));
      break;
  }
});

function external(url, label, cls='') {
  const a=document.createElement('a');
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  a.textContent=label;
  a.setAttribute('aria-describedby','new-window');
  a.className=cls;
  return a;
}
function renderNews(box) {
  const items=posts.map(({title,url,day})=>{
    const a=external(url,title);
    const date=document.createElement('time');
    date.dateTime=day;
    date.textContent=day.replaceAll('-','. ')+'.';
    a.append(date);
    return a;
  });
  const heading=external(blogRoot,'날자 아카이브 전체 보기 ↗','nk-more');
  if(box.contains(document.activeElement)){
    box.addEventListener('focusout',()=>queueMicrotask(()=>renderNews(box)),{once:true});
    return;
  }
  if(box.closest('.digest'))box.replaceChildren(...items);
  else box.replaceChildren(heading,...items);
  box.dataset.feed=feedState;
}
function renderPosts(){
  document.querySelectorAll('.nk-news').forEach(renderNews);
}

// Keep bookmarks from the single-page design working on GitHub Pages.
function followBookmark(){
 if(document.body.dataset.page!=='home')return;
 const paths={'reviews-1':'about/#reviews-1','why-us':'about/#why-us',process:'about/#process',product:'kit/#product',try:'experience/',reviews:'stories/#reviews',field:'stories/#field',pricing:'stories/#pricing','why-us-1':'stories/#notice','why-us-2':'stories/#notice',faqs:'apply/#faqs',cta:'apply/#release',guide:'apply/',archive:'#news'};
 const id=location.hash.slice(1);
 if(Object.hasOwn(paths,id))location.replace(new URL(paths[id],root));
}
followBookmark();
window.addEventListener('hashchange',followBookmark);
const menu=$('.mobile-menu');
const summary=menu.querySelector('summary');
menu.addEventListener('toggle',()=>summary.setAttribute('aria-label',menu.open?'메뉴 닫기':'메뉴 열기'));
document.addEventListener('click',ev=>{
 if(!menu.contains(ev.target)||ev.target.closest('a'))menu.open=false;
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&menu.open){menu.open=false;summary.focus()}
});
document.addEventListener('focusin',ev=>{
 if(menu.open&&!menu.contains(ev.target))menu.open=false;
});
window.addEventListener('pageshow',()=>{menu.open=false});
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const motion=$('.motion');
if(motion){
 const syncMotion=()=>{
  motion.hidden=reduced.matches;
  const paused=document.body.classList.contains('paused');
  motion.title=paused?'움직임 재생하기':'움직임 멈추기';
  motion.setAttribute('aria-label',motion.title);
  motion.querySelector('path').setAttribute('d',paused?'M5 3v14l12-7z':'M5 3h3v14H5zM12 3h3v14h-3z');
 };
 motion.addEventListener('click',()=>{document.body.classList.toggle('paused');syncMotion()});
 reduced.addEventListener?.('change',syncMotion);
 syncMotion();
}
const rail=$('#rail');
if(rail){
 for(const button of $$('[data-move]'))button.addEventListener('click',()=>{
   const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
   const width=Math.max(1,Math.floor((rail.clientWidth+20)/step))*step;
   const max=rail.scrollWidth-rail.clientWidth;
   const dir=Number(button.dataset.move);
   let left=rail.scrollLeft+width*dir;
   if(dir>0&&rail.scrollLeft>=max-3)left=0;
   if(dir<0&&rail.scrollLeft<=4)left=max;
   rail.scrollTo({left,behavior:reduced.matches?'instant':'smooth'});
 });
}
// Each link still points to its section when scripting is unavailable.
const tabBar=$('.tabs');
const tabs=$$('.tabs a');
const panels=tabs.map(a=>document.getElementById(a.hash.slice(1)));
function selectPanel(id,push=false,focus=false){
 if(!tabBar)return;
 const requested=document.getElementById(id);
 const selected=requested?.closest('[data-panel]') || (id===''?panels[0]:null);
 if(!selected)return;
 const current=panels.indexOf(selected);
 if(current<0)return;
 if(push && location.hash!=='#'+id)history.pushState(null,'','#'+id);
 panels.forEach((part,i)=>{
  const active=i===current;
  if(!active&&!part.hidden)part.querySelectorAll('video').forEach(v=>v.pause());
  part.hidden=!active;
  tabs[i].setAttribute('aria-selected',String(active));
  tabs[i].tabIndex=active?0:-1;
 });
 if(focus)tabs[current].focus({preventScroll:true});
 if(requested && requested!==selected){
  requested.tabIndex=-1;
  requested.focus({preventScroll:true});
  requested.scrollIntoView({block:'start'});
 }else if(id || push){
  window.scrollTo(0,0);
 }
}
if(tabBar){
 tabBar.setAttribute('role','tablist');
 tabs.forEach((a,i)=>{
  const part=panels[i];
  a.setAttribute('role','tab');
  a.setAttribute('aria-controls',part.id);
  part.setAttribute('role','tabpanel');
  part.setAttribute('aria-labelledby',a.id);
  part.tabIndex=0;
  a.addEventListener('keydown',e=>{
   const keys={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1,' ':i};
   if(!Object.hasOwn(keys,e.key)||e.metaKey||e.altKey||e.ctrlKey)return;
   e.preventDefault();
   selectPanel(panels[keys[e.key]].id,true,true);
  });
 });
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  if(a.origin!==location.origin||a.pathname!==location.pathname||a.search!==location.search||!a.hash)return;
  const id=a.hash.slice(1);
  if(!document.getElementById(id)?.closest('[data-panel]'))return;
  e.preventDefault();
  selectPanel(id,true,true);
 });
 const restore=()=>selectPanel(location.hash.slice(1));
 restore();
 window.addEventListener('hashchange',restore);
 window.addEventListener('pageshow',e=>{if(e.persisted&&location.hash)restore()});
}

if($('#inline'))drawBoard(0);
if($('.nk-news')){renderPosts();refreshArchive()}
for(const pic of $$('.hero-inner>img')){
 let start;
 pic.addEventListener('pointerdown',ev=>{
  if(ev.button!==0)return;
  start=[ev.clientX,ev.clientY];pic.setPointerCapture(ev.pointerId);
 });
 pic.addEventListener('pointermove',ev=>{
  if(!start||!pic.hasPointerCapture(ev.pointerId))return;
  const clamp=v=>Math.max(-90,Math.min(v,90));
  pic.style.translate=clamp(ev.clientX-start[0])+'px '+clamp(ev.clientY-start[1])+'px';
 });
 pic.addEventListener('lostpointercapture',()=>{start=null;pic.style.translate=''});
}
if(!reduced.matches&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.animate([{opacity:.15,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,easing:'ease-out'});
   observer.unobserve(entry.target);
  }
 },{threshold:0.05});
 for(const el of $$('.heading,.triptych,.values article,.movie,.quotes figure,.railheading'))observer.observe(el);
}
})();
