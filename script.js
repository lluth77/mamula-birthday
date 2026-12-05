const slides=[...document.querySelectorAll('.slide')];
const dotsHost=document.getElementById('dots');
const pageCount=document.getElementById('pageCount');
const prev=document.getElementById('prevButton');
const next=document.getElementById('nextButton');
const readingProgress=document.getElementById('readingProgress');
let current=0;
slides.forEach((_,i)=>{const b=document.createElement('button');b.className='dot'+(i===0?' active':'');b.setAttribute('aria-label',`Перейти к разделу ${i+1}`);b.addEventListener('click',()=>showSlide(i));dotsHost.appendChild(b)});
const dots=[...dotsHost.children];
function updateCurrent(n){
 current=Math.max(0,Math.min(slides.length-1,n));
 slides.forEach((s,i)=>s.classList.toggle('active',i===current));
 dots.forEach((d,i)=>d.classList.toggle('active',i===current));
 pageCount.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 prev.disabled=current===0;next.disabled=current===slides.length-1;
}
function showSlide(n){
 const target=Math.max(0,Math.min(slides.length-1,n));
 updateCurrent(target);
 slides[target].scrollIntoView({behavior:'smooth',block:'start'});
}
prev.addEventListener('click',()=>showSlide(current-1));
next.addEventListener('click',()=>showSlide(current+1));
document.querySelectorAll('.next-button').forEach(b=>b.addEventListener('click',()=>showSlide(current+1)));
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showSlide(current+1);if(e.key==='ArrowLeft')showSlide(current-1)});
let touchX=0;document.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true});
document.addEventListener('touchend',e=>{let dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>95){const r=slides[current].getBoundingClientRect();if(r.top<window.innerHeight*.65&&r.bottom>window.innerHeight*.35)showSlide(current+(dx<0?1:-1))}},{passive:true});
function updateScrollProgress(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 readingProgress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
 let best=0,bestDistance=Infinity;
 slides.forEach((s,i)=>{const distance=Math.abs(s.getBoundingClientRect().top-24);if(distance<bestDistance){bestDistance=distance;best=i}});
 if(best!==current)updateCurrent(best);
}
window.addEventListener('scroll',updateScrollProgress,{passive:true});
window.addEventListener('resize',updateScrollProgress);

const questions=[
 {q:'Что я больше всего хочу подарить тебе сегодня?',a:['Большой букет цветов','Целый день отдыха','Много-много объятий'],correct:2,why:'Именно! Объятий для тебя никогда не бывает слишком много. 💗'},
 {q:'Какой должна быть твоя сегодняшняя забота о себе?',a:['Никуда не спешить','Улыбаться и радоваться','Разрешить себе всё приятное'],correct:1,why:'Да! Сегодня твоя улыбка — самое главное украшение праздника.'},
 {q:'Чего я желаю тебе больше всего?',a:['Счастья каждый день','Миллион подарков','Чтобы всегда светило солнце'],correct:0,why:'Верно. Пусть счастье находит тебя даже в самых обычных днях!'}
];
let qIndex=0;
const qTitle=document.getElementById('choiceQuestion'),qOptions=document.getElementById('choiceOptions'),qFeedback=document.getElementById('choiceFeedback'),qNext=document.getElementById('choiceNext'),qProgress=document.getElementById('choiceProgress');
function renderQuestion(){const q=questions[qIndex];qTitle.textContent=q.q;qOptions.innerHTML='';qFeedback.textContent='';qNext.classList.add('hidden');document.querySelector('.quiz-progress span').textContent=`ВОПРОС ${qIndex+1} ИЗ ${questions.length}`;qProgress.style.width=((qIndex+1)/questions.length*100)+'%';q.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='choice-option';b.textContent=answer;b.addEventListener('click',()=>{[...qOptions.children].forEach(x=>x.disabled=true);b.classList.add('selected');qFeedback.textContent=q.why;if(i!==q.correct)qFeedback.textContent='Почти! Но главное — ты заслуживаешь всего самого лучшего. 💗';qNext.textContent=qIndex===questions.length-1?'Завершить игру ♡':'Следующий вопрос →';qNext.classList.remove('hidden')});qOptions.appendChild(b)})}
qNext.addEventListener('click',()=>{if(qIndex<questions.length-1){qIndex++;renderQuestion()}else{qTitle.textContent='Ты прошла эту маленькую игру!';qOptions.innerHTML='';qFeedback.textContent='А главный приз — моя любовь, которая не заканчивается. ♡';qNext.classList.add('hidden');burst(32)}});
renderQuestion();

const wishButton=document.getElementById('wishButton'),wishText=document.getElementById('wishText');
wishButton.addEventListener('click',()=>{wishButton.classList.remove('sent');void wishButton.offsetWidth;wishButton.classList.add('sent');wishButton.textContent='♥';wishText.textContent='Пусть твоё желание обязательно сбудется. А я всегда буду за тебя болеть!';burst(24);setTimeout(()=>wishButton.classList.remove('sent'),650)});

const toast=document.getElementById('toast');let toastTimer;
function showToast(t){toast.textContent=t;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500)}
function burst(count=25){const layer=document.getElementById('petals');for(let i=0;i<count;i++){const p=document.createElement('span');p.className='petal';p.textContent=['✿','♡','✧','❀'][Math.floor(Math.random()*4)];p.style.left=(Math.random()*100)+'vw';p.style.fontSize=(10+Math.random()*16)+'px';p.style.setProperty('--drift',((Math.random()-.5)*260)+'px');p.style.animationDuration=(3+Math.random()*3)+'s';layer.appendChild(p);setTimeout(()=>p.remove(),6500)}}
setInterval(()=>{if(document.hidden)return;const layer=document.getElementById('petals'),p=document.createElement('span');p.className='petal';p.textContent=Math.random()>.5?'✿':'♡';p.style.left=Math.random()*100+'vw';p.style.setProperty('--drift',((Math.random()-.5)*150)+'px');p.style.animationDuration=(7+Math.random()*5)+'s';layer.appendChild(p);setTimeout(()=>p.remove(),13000)},1300);
document.getElementById('finalConfetti').addEventListener('click',()=>{burst(65);showToast('Пусть сегодня сбудется что-нибудь чудесное! ♡')});
document.getElementById('restartButton').addEventListener('click',()=>{qIndex=0;renderQuestion();showSlide(0);window.scrollTo({top:0,behavior:'smooth'})});

// Лёгкая мелодия создаётся браузером, без внешних аудиофайлов.
let audioCtx=null,melodyTimer=null,melodyStep=0;
const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];
function playNote(){if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=notes[melodyStep++%notes.length];gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.035,audioCtx.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.65);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.7)}
const soundButton=document.getElementById('soundButton'),soundIcon=document.getElementById('soundIcon'),soundText=document.getElementById('soundText');
soundButton.addEventListener('click',async()=>{if(!audioCtx){const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx){showToast('Этот браузер не поддерживает музыку');return}audioCtx=new Ctx()}if(audioCtx.state==='suspended')await audioCtx.resume();if(melodyTimer){clearInterval(melodyTimer);melodyTimer=null;soundIcon.textContent='♫';soundText.textContent='Музыка';showToast('Музыка выключена');return}playNote();melodyTimer=setInterval(playNote,720);soundIcon.textContent='Ⅱ';soundText.textContent='Выключить';showToast('Нежная мелодия включена ♡')});
updateCurrent(0);
updateScrollProgress();
