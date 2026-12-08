/* Общий код всех страниц сайта: иконки, данные Со-Бытий и экспертов, карточки, тест, качели, анимации */
(()=>{
const HOME=document.body.dataset.home||'';           // на внутренних страницах ссылки ведут на index.html
const $=id=>document.getElementById(id);

/* ---------- иконки ---------- */
const IC={
 heart:'<use href="#heart" x="8" y="9" width="32" height="30" fill="currentColor"/>',
 book:'<path d="M8 12q8-4 16 2q8-6 16-2v26q-8-4-16 2q-8-6-16-2z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24 14v26" stroke="currentColor" stroke-width="2"/>',
 flame:'<path d="M24 6c4 8 12 12 12 22a12 12 0 0 1-24 0c0-6 4-9 5-14c3 4 3 7 5 8c2-5 1-10 2-16z" fill="currentColor"/>',
 rings:'<circle cx="18" cy="27" r="10" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="27" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 4l3 5h-6z" fill="currentColor"/>',
 dice:'<rect x="9" y="9" width="30" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="17" cy="17" r="2.6" fill="currentColor"/><circle cx="31" cy="31" r="2.6" fill="currentColor"/><use href="#heart" x="19" y="19" width="10" height="9" fill="currentColor"/>',
 note:'<path d="M18 34V12l20-5v22" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="34" cy="29" r="5" fill="currentColor"/>',
 male:'<circle cx="20" cy="28" r="11" fill="none" stroke="currentColor" stroke-width="3"/><path d="M28 20L39 9M30 9h9v9" fill="none" stroke="currentColor" stroke-width="3"/>',
 female:'<circle cx="24" cy="19" r="11" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 30v12M18 37h12" stroke="currentColor" stroke-width="3"/>',
 circle:[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${(24+14*Math.cos(i*Math.PI/4)).toFixed(1)}" cy="${(24+14*Math.sin(i*Math.PI/4)).toFixed(1)}" r="3.4" fill="currentColor"/>`).join('')+'<use href="#heart" x="19" y="19" width="10" height="9" fill="currentColor"/>',
 tent:'<path d="M4 40L24 8L44 40z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24 40l-6-12h12z" fill="currentColor"/><circle cx="38" cy="10" r="3" fill="currentColor"/>',
 family:'<circle cx="14" cy="14" r="5" fill="currentColor"/><circle cx="34" cy="14" r="5" fill="currentColor"/><circle cx="24" cy="26" r="4" fill="currentColor"/><path d="M8 40v-14q6-4 12 0M28 26q6-4 12 0v14M20 42v-8h8v8" fill="none" stroke="currentColor" stroke-width="3"/>',
 talk:'<path d="M6 10h36v22H22l-8 8v-8H6z" fill="none" stroke="currentColor" stroke-width="2.5"/><use href="#heart" x="17" y="14" width="14" height="13" fill="currentColor"/>',
 breath:'<circle cx="24" cy="24" r="6" fill="currentColor"/><circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="2" opacity=".6"/><circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".35"/>',
 shield:'<path d="M24 5l15 6v11c0 10-7 18-15 21C16 40 9 32 9 22V11z" fill="none" stroke="currentColor" stroke-width="2.5"/><use href="#heart" x="17" y="17" width="14" height="13" fill="currentColor"/>',
 scroll:'<path d="M12 8h22a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V12" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M17 17h14M17 24h14M17 31h9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
 lock:'<rect x="10" y="21" width="28" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16 21v-5a8 8 0 0 1 16 0v5" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="24" cy="31" r="3" fill="currentColor"/>',
 hands:'<path d="M6 30c6-2 10 2 14 2h8c2 0 2-4 0-4h-7M6 38l8-1 10 3c3 1 5 0 8-2l10-7c2-2 0-5-3-4l-8 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><use href="#heart" x="20" y="6" width="14" height="13" fill="currentColor"/>',
 brain:'<path d="M20 8a6 6 0 0 0-6 6a6 6 0 0 0-4 10a6 6 0 0 0 4 10a6 6 0 0 0 10 4V10a5 5 0 0 0-4-2zM28 8a6 6 0 0 1 6 6a6 6 0 0 1 4 10a6 6 0 0 1-4 10a6 6 0 0 1-10 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>',
 leaf:'<path d="M10 38C10 18 22 8 40 8c0 18-10 30-30 30z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M10 38L30 18" stroke="currentColor" stroke-width="2.5"/>',
 drop:'<path d="M24 6C18 16 12 22 12 30a12 12 0 0 0 24 0c0-8-6-14-12-24z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 30a6 6 0 0 0 6 6" fill="none" stroke="currentColor" stroke-width="2.5"/>',
 coin:'<circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" stroke-width="2.5"/><use href="#heart" x="17" y="17" width="14" height="13" fill="currentColor"/>',
 child:'<circle cx="24" cy="13" r="6" fill="currentColor"/><path d="M14 24l10-4 10 4M24 20v10l-6 10M24 30l6 10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
 star:'<path d="M24 5l5 13h14l-11 8 4 14-12-8-12 8 4-14L5 18h14z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>'
};
const ico=(k,c='var(--rose)')=>`<svg viewBox="0 0 48 48" aria-hidden="true" style="color:${c}">${IC[k]}</svg>`;
window.VS={IC,ico,HOME};
document.querySelectorAll('i[data-ic]').forEach(el=>el.outerHTML=ico(el.dataset.ic,el.dataset.c));

/* ---------- Со-Бытия (пример расписания) ----------
   p — для каких путей: s одиноким, p парам, r парам в кризисе, f семьям, o онлайн */
const EVENTS=[
 {d:'14',m:'января',t:'Вечер знакомств «Разговоры о главном»',city:'Москва',who:'для тех, кто один, 35–50',tag:'Знакомства',img:'v-dinner',v:'Надежда',p:'s',
  what:['Знакомство в кругу с ведущим','Игра «36 вопросов» со сменой собеседников','Ужин и свободное общение'],host:'Ведёт психолог Вселенной',seats:[7,24],price:['Гостям — 3 500 ₽','участникам от «Притяжения» — бесплатно']},
 {d:'17',m:'января',t:'Тантра для пар: осознанная близость',city:'Санкт-Петербург',who:'для пар',tag:'Практика',img:'v-intimacy',v:'Близость',p:'p',
  what:['Дыхание и контакт глаза в глаза','Практики доверия — в одежде','Чайная церемония для двоих'],host:'Сертифицированные ведущие телесных практик',seats:[4,12],unit:'пар',price:['Паре-гостю — 7 000 ₽','входит в «Двойной Млечный путь»']},
 {d:'20',m:'января',t:'Лекция «Мозг влюблённого человека»',city:'Москва и онлайн',who:'для всех',tag:'Лекция',img:'v-lecture',v:'Развитие',p:'spro',
  what:['Что происходит с мозгом, когда мы влюбляемся','Почему страсть угасает — и как её вернуть','Вопросы эксперту'],host:'Нейробиолог — приглашённый эксперт',seats:[31,80],price:['Гостям — 1 500 ₽','онлайн — входит во все уровни']},
 {d:'22',m:'января',t:'Открытый эфир «Как пережить кризис и не потерять друг друга»',city:'Онлайн',who:'для всех, бесплатно',tag:'Эфир',img:'p-return',v:'Надежда',p:'pro',
  what:['Почему кризис — не приговор','Как начать разговор, который всё меняет','Ответы на вопросы в прямом эфире'],host:'Ведёт семейный психолог',price:['Бесплатно','нужна только регистрация']},
 {d:'24',m:'января',t:'Вечер медленных танцев',city:'Дубай',who:'для одиноких и пар',tag:'Вечеринка',img:'v-dance',v:'Надежда',p:'sp',
  what:['Урок медленного танца для начинающих','Живая музыка','Знакомства без неловкости'],host:'Ведущие-хореографы',seats:[18,60],price:['Гостям — 3 500 ₽','участникам — по уровню']},
 {d:'28',m:'января',t:'Мужская группа «Опора»',city:'Москва',who:'для мужчин',tag:'Мужская орбита',img:'v-men',v:'Принадлежность',p:'spr',
  what:['Круг 8–12 мужчин с ведущим','Тема встречи: сила и нежность','Без оценок и советов «как надо»'],host:'Ведёт психолог-мужчина',seats:[3,12],price:['Гостям — 2 500 ₽','входит в «Космос» и выше']},
 {d:'1',m:'февраля',t:'Семейный день: мастерская для родителей и детей',city:'Москва',who:'с детьми',tag:'Семья',img:'v-family',v:'Будущее',p:'fp',
  what:['Мастерская для родителей и детей','Игры на доверие для всей семьи','Семейный обед'],host:'Детский и семейный психологи',seats:[9,15],unit:'семей',price:['Семье-гостю — 5 000 ₽','входит в опцию «С детьми»']},
 {d:'13–15',m:'февраля',t:'Кэмп выходного дня «Двойная звезда»',city:'Ленинградская область',who:'для пар',tag:'Выезд',img:'v-camp',v:'Близость',p:'pr',
  what:['Два дня практик для пар','Баня, костёр и вечер у камина','Сессия с семейным психологом'],host:'Команда Вселенной',seats:[5,16],unit:'пар',price:['От 48 000 ₽ за пару','−30% на уровне «Галактика»']}
];
const VQ={'Принадлежность':'Я среди своих людей','Надежда':'Я ещё могу встретить настоящую любовь','Близость':'Меня видят, слышат и понимают','Развитие':'Я могу научиться создавать счастливые отношения','Будущее':'У меня может быть семья и любовь на всю жизнь'};
const FILTERS=[['all','Все'],['s','Одиноким'],['p','Парам'],['r','Если трудно'],['f','Семьям'],['o','Онлайн']];

const evCard=e=>{
  const seats=e.seats?`<div class="seats">Осталось ${e.seats[0]} мест${e.unit?' для '+e.unit:''} из ${e.seats[1]}<i><b style="width:${Math.round(100-e.seats[0]/e.seats[1]*100)}%"></b></i></div>`:'<div class="seats">Онлайн · без ограничения мест</div>';
  return `<article class="evc"><div class="im"><img src="img/${e.img}.jpg" alt="" loading="lazy"><div class="dt">${e.d}<small>${e.m}</small></div><span class="tg">${e.tag}</span></div>
  <div class="bd"><div class="meta">${e.city} · ${e.who}</div><h3>${e.t}</h3>${e.v?`<div class="val">✦ ${e.v} — «${VQ[e.v]}»</div>`:''}<ul>${e.what.map(w=>`<li>${w}</li>`).join('')}</ul>
  <div class="host">${e.host}</div>${seats}
  <div class="ft"><div class="pr"><b>${e.price[0]}</b>${e.price[1]}</div><a class="btn primary" href="${HOME}#form">Записаться</a></div></div></article>`};

function renderEvents(box){
  const fixed=box.dataset.path;            // на страницах путей — фиксированный фильтр
  const grid=document.createElement('div');grid.className='evg';
  const draw=f=>{grid.innerHTML=EVENTS.filter(e=>f==='all'||e.p.includes(f)).map(evCard).join('');reveal(grid.children)};
  if(!fixed){
    const bar=document.createElement('div');bar.className='evf';bar.setAttribute('role','group');bar.setAttribute('aria-label','Фильтр Со-Бытий');
    bar.innerHTML=FILTERS.map(([k,n],i)=>`<button type="button" data-f="${k}" aria-pressed="${!i}">${n}</button>`).join('');
    bar.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.f)};
    box.append(bar);
  }
  box.append(grid);draw(fixed||'all');
}

/* ---------- эксперты ---------- */
const EXPERTS={
 founder:{ic:'heart',dir:'Сексология · Геронтология',name:'Ольга Скворцова',topic:'Любовь и сексуальность в любом возрасте',who:'Основатель Вселенной. Предприниматель, психолог-сексолог, геронтолог',lead:1},
 neuro:{ic:'brain',dir:'Нейробиология',topic:'Мозг влюблённого человека'},
 sex:{ic:'flame',dir:'Сексология',topic:'Сексуальность в длительных отношениях'},
 geron:{ic:'leaf',dir:'Геронтология',topic:'Любовь и активное долголетие'},
 family:{ic:'rings',dir:'Семейная психология',topic:'Конфликты, привязанность, доверие'},
 endo:{ic:'drop',dir:'Эндокринология',topic:'Гормоны, возраст и либидо'},
 fin:{ic:'coin',dir:'Финансовая психология',topic:'Деньги и отношения в паре'},
 kids:{ic:'child',dir:'Детская психология',topic:'Воспитание и семейные сценарии'},
 philo:{ic:'star',dir:'Философия',topic:'Смысл жизни, любовь и свобода'}
};
function renderExperts(box){
  const keys=(box.dataset.keys||Object.keys(EXPERTS).join(' ')).split(' ');
  box.innerHTML=keys.map(k=>{const x=EXPERTS[k];
    return `<div class="ex${x.lead?' lead-ex':''}"><div class="av">${x.lead?'<img src="img/founder-av.jpg" alt="Ольга Скворцова">':ico(x.ic)}</div><div><div class="dir">${x.dir}</div><b>${x.name||x.topic}</b><div class="who2">${x.lead?x.who+'<br>Тема: «'+x.topic+'»':'Приглашённый эксперт — имя, образование и опыт объявим к запуску'}</div></div></div>`}).join('');
}

/* ---------- тест «На какой орбите любви вы сейчас?» ---------- */
function initQuiz(box){
  const Q=[
   ['Что для вас сейчас самое важное?',['Встретить своего человека','Углубить существующие отношения','Преодолеть кризис в отношениях','Лучше понять себя и свои желания']],
   ['Как вам комфортнее начать?',['Сначала присмотреться: онлайн-лекции и эфиры','Живые встречи пару раз в месяц','Глубокая работа в группе с психологом','Всё сразу: встречи, группы, выезды']],
   ['Где вы живёте?',['Москва','Дубай','Санкт-Петербург','В другом городе']]];
  const ORB=[['Открытый космос','#ba8e88','Вы пока присматриваетесь — и это правильно. Начните с бесплатных эфиров, подкаста и одного пробного Со-Бытия.'],
   ['Созвездие','#d4a08f','Вам важно быть среди своих людей. Живые встречи и знакомства по ценностям — ваш формат.'],
   ['Со-Бытия','#c5a47e','Вы готовы к глубине. Малые группы с психологом и практики дадут самые сильные перемены.'],
   ['Сердце Вселенной','#9b4458','Вы хотите прожить это по-настоящему: встречи, группы, выезды и свои люди рядом.']];
  const PATH=[['Путь к встрече','single.html','s'],['Путь глубины','pair.html','p'],['Путь возвращения','return.html','r'],['Путь к встрече: начать с себя','single.html','s']];
  const TIER=[[['Гость — бесплатно, затем «Звезда»','от 0 ₽'],['Притяжение','5 900 ₽ в месяц'],['Космос','17 900 ₽ в месяц'],['Галактика','29 900 ₽ в месяц']],
   [['Гость — бесплатно, затем «Двойная звезда»','от 0 ₽'],['Двойной Млечный путь','17 400 ₽ в месяц за двоих'],['Двойной космос','31 400 ₽ в месяц за двоих'],['Двойная галактика','51 900 ₽ в месяц за двоих']]];
  const WHO=['Один / одна','В паре','Мы в паре, и нам трудно','Один / одна'];
  const CITY=['Москва','Дубай','Санкт-Петербург'];
  let i=0;const a=[];
  const draw=()=>{
    if(i<Q.length){
      box.innerHTML=`<div class="qstep"><span>Вопрос ${i+1} из ${Q.length}</span><span>${Math.round((i+1)/Q.length*100)}%</span></div><div class="qbar"><i style="width:${(i+1)/Q.length*100}%"></i></div>
      <div class="qq">${Q[i][0]}</div><div class="qopts">${Q[i][1].map((o,k)=>`<button type="button" data-k="${k}" aria-pressed="${a[i]===k}">${o}</button>`).join('')}</div>
      <div class="qnav"><button type="button" class="btn ghost" data-act="back"${i?'':' hidden'}>Назад</button><button type="button" class="btn primary" data-act="next"${a[i]==null?' disabled':''}>${i<Q.length-1?'Далее':'Узнать результат'}</button></div>`;
    }else{
      const [p,f,c]=a,o=ORB[f],pt=PATH[p],t=TIER[p===1||p===2?1:0][f];
      const ev=c<3?EVENTS.find(e=>e.city.startsWith(CITY[c])&&e.p.includes(pt[2]))||EVENTS.find(e=>e.city.startsWith(CITY[c])):null;
      const near=ev?`Ближайшее Со-Бытие для вас: <b>${ev.d} ${ev.m} — ${ev.t}</b>.`:'Начните онлайн: вся онлайн-часть доступна из любой точки мира, а выезды и кэмпы открыты для всех.';
      box.innerHTML=`<div class="qres"><div class="orb" style="--c:${o[1]}"></div><div class="qk">Ваша орбита</div><h3>${o[0]}</h3><p>${o[2]}</p>
      <div class="qrec"><div><span>Ваш путь</span><b>${pt[0]}</b></div><div><span>Подходящий уровень</span><b>${t[0]}</b><small>${t[1]}</small></div></div>
      ${p===2?'<p><b>Первая консультация семейного психолога — бесплатно.</b></p>':''}<p class="qnear">${near}</p>
      <div class="cta" style="justify-content:center"><a class="btn primary" href="${HOME}#form" data-act="form">Прийти бесплатно</a><a class="btn ghost" href="${pt[1]}">Открыть ваш путь →</a></div>
      <button type="button" class="qagain" data-act="again">Пройти заново</button></div>`;
      const w=document.getElementById('f-who');if(w)w.value=WHO[p];
      const cs=document.getElementById('f-city');if(cs)cs.selectedIndex=Math.min(c,3);
    }
  };
  box.addEventListener('click',ev=>{const b=ev.target.closest('button,a');if(!b)return;
    if(b.dataset.k!=null){a[i]=+b.dataset.k;draw();return}
    if(b.dataset.act==='next'&&a[i]!=null){i++;draw()}
    if(b.dataset.act==='back'){i--;draw()}
    if(b.dataset.act==='again'){i=0;a.length=0;draw()}
  });
  draw();
}

/* ---------- качели «привязанность — автономность» ---------- */
function initSeesaw(ss){
  const btns=ss.querySelectorAll('.ss-t');let timer=null;
  const set=v=>{ss.dataset.s=v;btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v))};
  btns.forEach(b=>b.onclick=()=>{clearInterval(timer);timer=null;set(b.dataset.v)});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){set('tilt');return}
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();
    setTimeout(()=>{set('tilt');timer=setInterval(()=>set(ss.dataset.s==='tilt'?'bal':'tilt'),4200)},900)}},{threshold:.5}).observe(ss);
}

/* ---------- плавное появление блоков ---------- */
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window);
const io=still?null:new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
function reveal(els){if(still)return;[...els].forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)})}
window.VS.reveal=reveal;

document.querySelectorAll('[data-events]').forEach(renderEvents);
document.querySelectorAll('[data-experts]').forEach(renderExperts);
const qz=$('quizbox');if(qz)initQuiz(qz);
document.querySelectorAll('.seesaw').forEach(initSeesaw);
document.addEventListener('DOMContentLoaded',()=>reveal(document.querySelectorAll('.path,.fmt,.topic,.mosaic figure,.f16 figure,.v5g figure,.moment,.rit>div,.layer,.vals li,.sfc>div,.steps li,.ex,.bene>div,.values>div')));
})();
