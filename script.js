const slides = [
  {left:'IMG-20261211-WA0071(1).jpg',main:'IMG-20261211-WA0085.jpg',right:'IMG-20261211-WA0089.jpg',title:'Добрые истории для маленьких сердец',alts:['Обложка книги «Добрые истории»','Иллюстрированный книжный разворот','Авторские стикеры']},
  {left:'IMG-20261211-WA0065.jpg',main:'IMG-20261211-WA0063.jpg',right:'IMG-20261211-WA0095.jpg',title:'Упаковка с характером',alts:['Дизайн этикетки мёда','Упаковка мёда Asalim','Дизайн подарочного пакета']},
  {left:'IMG-20261211-WA0077(1).jpg',main:'IMG-20261211-WA0081.jpg',right:'IMG-20261211-WA0083.jpg',title:'Иллюстрации для книг',alts:['Иллюстрированный разворот','Книжный разворот с вечерним городом','Книжный разворот с кухней']},
  {left:'IMG-20261211-WA0091.jpg',main:'IMG-20261211-WA0088.jpg',right:'IMG-20261211-WA0092.jpg',title:'Открытки, раскраски и печатная продукция',alts:['Набор открыток','Раскраска для детей','Иллюстрированная страница раскраски']},
  {left:'IMG-20261211-WA0059.jpg',main:'IMG-20261211-WA0086.jpg',right:'IMG-20261211-WA0062.jpg',title:'Праздничные коробочки',alts:['Развёртка праздничной коробочки','Готовая бирюзовая коробочка','Развёртка коробочки с радугой']},
  {left:'IMG-20261211-WA0066.jpg',main:'IMG-20261211-WA0094.jpg',right:'IMG-20261211-WA0070(1).jpg',title:'Праздничная упаковка',alts:['Бирюзовая подарочная коробочка','Развёртка праздничной коробочки','Розовая праздничная коробочка']},
  {left:'IMG-20261211-WA0061.jpg',main:'IMG-20261211-WA0093.jpg',right:'IMG-20261211-WA0078.jpg',title:'Пакеты и оформление подарков',alts:['Подарочный пакет с орнаментом','Пакет Ramadan Mubarak','Развёртка розовой коробочки']},
  {left:'IMG-20261211-WA0067.jpg',main:'IMG-20261211-WA0069.jpg',right:'IMG-20261211-WA0080.jpg',title:'Раскраски и детские книги',alts:['Обложка раскраски','Открытая детская раскраска','Иллюстрированная страница раскраски']},
  {left:'IMG-20261211-WA0073(1).jpg',main:'IMG-20261211-WA0074.jpg',right:'IMG-20261211-WA0075(1).jpg',title:'Истории в иллюстрациях',alts:['Разворот детской книги','Семья под звёздным небом','Иллюстрированный книжный разворот']},
  {left:'IMG-20261211-WA0082.jpg',main:'IMG-20261211-WA0087.jpg',right:'IMG-20261211-WA0084.jpg',title:'Книжные развороты',alts:['Иллюстрация вечернего города','Иллюстрация мечети в книге','Раскраска с интерьером']},
  {left:'IMG-20261211-WA0064.jpg',main:'IMG-20261211-WA0068.jpg',right:'IMG-20261211-WA0072.jpg',title:'Авторские стикерпаки',alts:['Бирюзовый набор стикеров','Бежевый набор стикеров','Розовый набор стикеров']},
  {left:'IMG-20261211-WA0076.jpg',main:'IMG-20261211-WA0079(1).jpg',right:'IMG-20261211-WA0090.jpg',title:'Планеры и печатные проекты',alts:['Лист стикеров','Дневник мусульманки','Авторская иллюстрация для книги']},
  {left:'IMG-20261211-WA0096.jpg',main:'IMG-20261211-WA0060.jpg',right:'IMG-20261211-WA0059.jpg',title:'Иллюстрации с теплом и смыслом',alts:['Страница раскраски','Авторская иллюстрация мечети','Дизайн праздничной коробочки']}
];
const wall=document.querySelector('#gallery-rail');
const showcase=document.querySelector('#portfolio-showcase');
const finale=document.querySelector('#gallery-finale');
const counter=document.querySelector('#gallery-count');
const portfolioFiles=[...new Set(slides.flatMap(slide=>[slide.left,slide.main,slide.right]))];
const portfolioTitles=['Добрые истории для маленьких сердец','Упаковка с характером','Иллюстрации для книг','Открытки и печатная продукция','Праздничные коробочки','Подарочная упаковка','Пакеты с историей','Раскраски и детские книги','Истории в иллюстрациях','Книжные развороты','Авторские стикерпаки','Планеры и печатные проекты','Иллюстрации с теплом и смыслом'];
const positions=[12,53,32,72,8,47,80,25,61,15,73,39,5,55,30,77,18,65,41];
const pieces=portfolioFiles.map((file,index)=>{
  const figure=document.createElement('figure');
  figure.className='gallery-piece';
  figure.style.setProperty('--x',`${positions[index%positions.length]}%`);
  figure.style.setProperty('--size',`${[21,27,18,24,20,26,19][index%7]}%`);
  figure.innerHTML=`<img src="assets/portfolio/${file}" alt="${portfolioTitles[Math.floor(index/3)%portfolioTitles.length]} — работа ${index+1}" loading="lazy" decoding="async">`;
  wall.append(figure);
  return figure;
});
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const smoothstep=value=>{const t=clamp(value,0,1);return t*t*(3-2*t)};
let targetProgress=0;
let displayedProgress=0;
let lastFrame=0;
let galleryFrame=0;
function readGalleryProgress(){
  const bounds=showcase.getBoundingClientRect();
  const distance=Math.max(1,bounds.height-window.innerHeight);
  return clamp(-bounds.top/distance,0,1);
}
function renderGallery(progress){
  const height=wall.clientHeight;
  const duration=.12;
  pieces.forEach((piece,index)=>{
    const start=-.07+index*.021;
    const phase=(progress-start)/duration;
    const visible=phase>0&&phase<1;
    piece.style.visibility=visible?'visible':'hidden';
    if(!visible)return;
    const travel=smoothstep(phase);
    const y=height*(1.12-travel*1.58);
    const drift=height*(Math.sin(index*2.7)*.055)*(travel-.5);
    const edge=smoothstep(phase/.14)*smoothstep((1-phase)/.17);
    const tilt=Math.sin(index*1.8)*3+(travel-.5)*2;
    piece.style.opacity=String(edge);
    piece.style.transform=`translate3d(${drift.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${tilt.toFixed(2)}deg) scale(${(0.94+edge*.06).toFixed(3)})`;
  });
  const nameOpacity=smoothstep((progress-.85)/.09);
  finale.style.opacity=String(nameOpacity);
  finale.style.transform=`translate(-50%,${((1-nameOpacity)*30).toFixed(1)}px) scale(${(.94+nameOpacity*.06).toFixed(3)})`;
  counter.textContent=`${String(Math.min(portfolioFiles.length,Math.floor(progress/.82*portfolioFiles.length)+1)).padStart(2,'0')} / ${portfolioFiles.length}`;
}
function animateGallery(time){
  const elapsed=lastFrame?Math.min(time-lastFrame,64):16;
  lastFrame=time;
  displayedProgress+=(targetProgress-displayedProgress)*(1-Math.exp(-elapsed/115));
  if(Math.abs(targetProgress-displayedProgress)<.00015)displayedProgress=targetProgress;
  renderGallery(displayedProgress);
  galleryFrame=displayedProgress===targetProgress?0:requestAnimationFrame(animateGallery);
}
function queueGallery(){
  if(reduceMotion)return;
  targetProgress=readGalleryProgress();
  if(!galleryFrame){lastFrame=0;galleryFrame=requestAnimationFrame(animateGallery)}
}
window.addEventListener('scroll',queueGallery,{passive:true});
window.addEventListener('resize',queueGallery);
if(reduceMotion){showcase.classList.add('reduced-motion');counter.textContent=`${portfolioFiles.length} / ${portfolioFiles.length}`;finale.style.opacity='1'}
else{displayedProgress=readGalleryProgress();targetProgress=displayedProgress;renderGallery(displayedProgress)}
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
