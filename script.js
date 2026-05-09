
const questions = [
  { category:"html", q:"which HTML tag is used to link an external css file?", options:["style","css","link","script"], answer:2 },
  { category:"css", q:"which css priperty is used to change tha text color?", options:["font-color","text-color","color","background-color"], answer:2 },
  { category:"javascript", q:"what does DOM stand for in javascript?", options:["document object model","data object management","display object mode","document oriented method"], answer:0 },
  { category:"javascript", q:"which of tha following is not a java script framework/library?", options:["react","angular","django","vue.js"], answer:2 },
  { category:"js function", q:"what is tha correct syntax to declare a variable in modern javascript(ES6)?", options:["var x= 5","let x= 5","variable x= 5","int x= 5"], answer:1 },
  { category:"💻 Tech", q:"What does 'HTML' stand for?", options:["HyperText Markup Language","High Tech Modern Language","HyperText Modern Links","HighText Machine Language"], answer:0 },
  { category:"css flexbox", q:"in css flexbox,which property defines tha direction of flex items?", options:["flex-wrap","flex-direction","align-items","flex-flow"], answer:1 },
  { category:"sql", q:"which of tha following is a nosql database?", options:["mysql","postgreSQL","monogo DB","SQlite"], answer:2 },
  { category:"API", q:"What dose API stand for?", options:["application programming interface","automated programming integration","application process input","advanced programming index"], answer:0 },
  { category:"💻 Tech", q:"Which language is known as the 'language of the web'?", options:["Python","Java","JavaScript","C++"], answer:2 },
];

let current=0, score=0, correct=0, wrong=0, timer=null, timeLeft=15, totalTime=0;
const letters=['A','B','C','D'];

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>{s.classList.remove('active');s.style.display='none';});
  const s=document.getElementById(id);
  s.style.display='block';
  setTimeout(()=>s.classList.add('active'),10);
}

function startQuiz(){
  current=0; score=0; correct=0; wrong=0; totalTime=0;
  updateLive();
  showScreen('quizScreen');
  loadQuestion();
}

function loadQuestion(){
  clearInterval(timer);
  timeLeft=15;
  const q=questions[current];
  document.getElementById('qNum').textContent=current+1;
  document.getElementById('qCategory').textContent=q.category;
  document.getElementById('qText').textContent=q.q;
  document.getElementById('progressFill').style.width=((current/10)*100)+'%';

  // Options
  const grid=document.getElementById('optionsGrid');
  grid.innerHTML='';
  q.options.forEach((opt,i)=>{
    const btn=document.createElement('button');
    btn.className='option-btn';
    btn.innerHTML=`<span class="opt-letter">${letters[i]}</span>${opt}`;
    btn.onclick=()=>selectAnswer(i,btn);
    grid.appendChild(btn);
  });

  startTimer();
}

function startTimer(){
  updateTimer();
  timer=setInterval(()=>{
    timeLeft--;
    totalTime++;
    updateTimer();
    if(timeLeft<=0){ clearInterval(timer); autoNext(); }
  },1000);
}

function updateTimer(){
  const circle=document.getElementById('timerCircle');
  const num=document.getElementById('timerNum');
  const pct=timeLeft/15;
  circle.style.strokeDashoffset=126*(1-pct);
  circle.style.stroke=timeLeft<=5?'var(--accent)':'var(--accent2)';
  num.textContent=timeLeft;
  num.style.color=timeLeft<=5?'var(--accent)':'var(--text)';
}

function selectAnswer(idx, btn){
  clearInterval(timer);
  const q=questions[current];
  const btns=document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.disabled=true);

  if(idx===q.answer){
    btn.classList.add('correct');
    score+=10; correct++;
  } else {
    btn.classList.add('wrong');
    btns[q.answer].classList.add('correct');
    wrong++;
  }
  updateLive();
  setTimeout(nextQuestion, 1200);
}

function autoNext(){
  const btns=document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.disabled=true);
  btns[questions[current].answer].classList.add('correct');
  wrong++;
  updateLive();
  setTimeout(nextQuestion,1000);
}

function nextQuestion(){
  current++;
  if(current<10){ loadQuestion(); }
  else { showResult(); }
}

function updateLive(){
  document.getElementById('liveScore').textContent=score;
  document.getElementById('correctCount').textContent=correct;
  document.getElementById('wrongCount').textContent=wrong;
}

function showResult(){
  document.getElementById('progressFill').style.width='100%';
  const pct=Math.round((correct/10)*100);
  let emoji,title,sub;
  if(pct===100){emoji='🏆';title='Perfect Score!';sub='You are a genius! Absolutely flawless!';}
  else if(pct>=80){emoji='🌟';title='Excellent!';sub='Amazing performance! Almost perfect!';}
  else if(pct>=60){emoji='😎';title='Good Job!';sub='Solid effort! Keep practicing!';}
  else if(pct>=40){emoji='🙂';title='Not Bad!';sub='You can do better! Try again!';}
  else{emoji='😅';title='Keep Trying!';sub='Practice makes perfect. Give it another shot!';}

  document.getElementById('resultEmoji').textContent=emoji;
  document.getElementById('resultTitle').textContent=title;
  document.getElementById('resultSub').textContent=sub;
  document.getElementById('finalScore').textContent=score;
  document.getElementById('resCorrect').textContent=correct;
  document.getElementById('resWrong').textContent=wrong;
  document.getElementById('resTime').textContent=totalTime+'s';

  showScreen('resultScreen');
  if(pct>=60) launchConfetti();
}

function restartQuiz(){ startQuiz(); }
function showStart(){ showScreen('startScreen'); }

function launchConfetti(){
  const colors=['#ff4d6d','#00f5d4','#ffd60a','#06d6a0','#a855f7'];
  for(let i=0;i<60;i++){
    const el=document.createElement('div');
    el.className='confetti-piece';
    el.style.cssText=`
      left:${Math.random()*100}vw;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${6+Math.random()*8}px;
      height:${6+Math.random()*8}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      animation-duration:${1.5+Math.random()*2}s;
      animation-delay:${Math.random()*0.5}s;
    `;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),3000);
  }
}
