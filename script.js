const portfolioWorks = [
  ['IMG-20261211-WA0060.jpg','Книжный разворот — мечеть и уютная гостиная'],
  ['IMG-20261211-WA0061.jpg','Подарочный пакет для платков'],
  ['IMG-20261211-WA0063.jpg','Упаковка мёда Asalim'],
  ['IMG-20261211-WA0066.jpg','Праздничная коробочка в интерьере'],
  ['IMG-20261211-WA0067.jpg','Детская книга «В доме юной мусульманки»'],
  ['IMG-20261211-WA0069.jpg','Разворот детской книги'],
  ['IMG-20261211-WA0070(1).jpg','Праздничная упаковка Eid Mubarak'],
  ['IMG-20261211-WA0071(1).jpg','Детская книга с иллюстрациями'],
  ['IMG-20261211-WA0073(1).jpg','Книжный разворот — игра и велосипед'],
  ['IMG-20261212-good-deeds-mockup.jpeg','Мотивационный плакат «Корона добрых дел» и наклейки'],
  ['IMG-20261211-WA0075(1).jpg','Разворот книги о Коране'],
  ['IMG-20261211-WA0077(1).jpg','Подарочное оформление Корана'],
  ['IMG-20261211-WA0079(1).jpg','Иллюстрированная детская книга'],
  ['IMG-20261211-WA0081.jpg','Книжный разворот — история о городе'],
  ['IMG-20261211-WA0083.jpg','Иллюстрации для книги о готовке'],
  ['IMG-20261211-WA0085.jpg','Книжный разворот — семья под звёздами'],
  ['IMG-20261211-WA0086.jpg','Праздничная коробочка Eid Mubarak'],
  ['IMG-20261211-WA0089.jpg','Авторские стикерпаки'],
  ['IMG-20261211-WA0091.jpg','Открытки с добрыми пожеланиями'],
  ['IMG-20261211-WA0093.jpg','Пакет Ramadan Mubarak']
];
const wall=document.querySelector('#gallery-rail');
const showcase=document.querySelector('#portfolio-showcase');
const finale=document.querySelector('#gallery-finale');
const counter=document.querySelector('#gallery-count');
const portfolioFiles=portfolioWorks.map(([file])=>file);
counter.textContent=`01 / ${portfolioFiles.length}`;
const positions=[12,53,32,72,8,47,80,25,61,15,73,39,5,55,30,77,18,65,41];
const pieces=portfolioFiles.map((file,index)=>{
  const figure=document.createElement('figure');
  figure.className='gallery-piece';
  figure.style.setProperty('--x',`${positions[index%positions.length]}%`);
  figure.style.setProperty('--size',`${[21,27,18,24,20,26,19][index%7]}%`);
  figure.innerHTML=`<img src="assets/portfolio/${file}" alt="${portfolioWorks[index][1]}" loading="eager" decoding="async">`;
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
  const duration=.105;
  pieces.forEach((piece,index)=>{
    const start=-.04+index*.041;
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
  const nameOpacity=smoothstep((progress-.82)/.10);
  finale.style.opacity=String(nameOpacity);
  finale.style.transform=`translate(-50%,${((1-nameOpacity)*30).toFixed(1)}px) scale(${(.94+nameOpacity*.06).toFixed(3)})`;
  counter.textContent=`${String(Math.min(portfolioFiles.length,Math.floor(progress/.84*portfolioFiles.length)+1)).padStart(2,'0')} / ${portfolioFiles.length}`;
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
