
const lessons = [
  {
    title:"Basic Greetings & Politeness",
    badge:"🎉 Greetings",
    note:"Think of each phrase as one little Lego block. You do not need to understand the grammar yet.",
    words:[
      {es:"Hola",say:"OH-la",icon:"👋",en:"Hello",example:"Hola 👋"},
      {es:"Buenos días",say:"BWEH-nos DEE-as",icon:"☀️",en:"Good morning",example:"Buenos días 👋"},
      {es:"Por favor",say:"por fa-VOR",icon:"🙏",en:"Please",example:"Un café, por favor ☕"},
      {es:"Gracias",say:"GRA-see-as",icon:"❤️",en:"Thank you",example:"Gracias ❤️"},
      {es:"Sí",say:"see",icon:"👍",en:"Yes",example:"Sí, gracias."},
      {es:"No",say:"no",icon:"👎",en:"No",example:"No, gracias."},
    ],
    quiz:[
      {q:"👋 Which means “hello”?",options:["Gracias","Hola","Por favor"],answer:"Hola"},
      {q:"☕ Complete: Un café, ____.",options:["por favor","hola","no"],answer:"por favor"},
      {q:"❤️ What does “gracias” mean?",options:["Hello","Thank you","Please"],answer:"Thank you"},
      {q:"☀️ How do you say “Good morning”?",options:["Buenos días","Mucho gusto","Estoy bien"],answer:"Buenos días"},
    ]
  },
  {
    title:"How are you?",
    badge:"🗣️ First Conversation",
    note:"Use “Me llamo + your name” as one chunk: Me llamo Ryan = My name is Ryan.",
    words:[
      {es:"¿Cómo estás?",say:"KOH-moh es-TAS",icon:"🙂",en:"How are you?",example:"Hola, ¿cómo estás?"},
      {es:"Estoy bien",say:"es-TOY bee-EN",icon:"😊",en:"I’m good",example:"Estoy bien, gracias."},
      {es:"Me llamo…",say:"meh YA-moh",icon:"👤",en:"My name is…",example:"Me llamo Ryan."},
      {es:"Mucho gusto",say:"MOO-choh GOOS-toh",icon:"🤝",en:"Nice to meet you",example:"Hola, mucho gusto."},
    ],
    quiz:[
      {q:"🙂 What does “¿Cómo estás?” mean?",options:["Where are you?","How are you?","What is your name?"],answer:"How are you?"},
      {q:"😊 “Estoy bien” means…",options:["I’m good","Thank you","Good morning"],answer:"I’m good"},
      {q:"👤 Complete: Me llamo ____.",options:["your name","gracias","bien"],answer:"your name"},
      {q:"🤝 “Mucho gusto” means…",options:["Nice to meet you","Please","See you later"],answer:"Nice to meet you"},
    ]
  },
  {
    title:"Numbers 1–5",
    badge:"🔢 Number Starter",
    note:"Say the numbers out loud while showing the same number of fingers. Your eyes + voice + hands help your memory.",
    words:[
      {es:"Uno",say:"OO-no",icon:"1️⃣",en:"One",example:"Uno, por favor."},
      {es:"Dos",say:"doss",icon:"2️⃣",en:"Two",example:"Dos cafés, por favor."},
      {es:"Tres",say:"tress",icon:"3️⃣",en:"Three",example:"Tres billetes."},
      {es:"Cuatro",say:"KWA-tro",icon:"4️⃣",en:"Four",example:"Mesa para cuatro."},
      {es:"Cinco",say:"SEEN-ko",icon:"5️⃣",en:"Five",example:"Cinco minutos."},
    ],
    quiz:[
      {q:"2️⃣ Which is two?",options:["Uno","Dos","Cinco"],answer:"Dos"},
      {q:"4️⃣ Which is four?",options:["Cuatro","Tres","Uno"],answer:"Cuatro"},
      {q:"5️⃣ “Cinco” means…",options:["Three","Five","Two"],answer:"Five"},
    ]
  },
  {
    title:"Ordering Food",
    badge:"🍽️ Café Basics",
    note:"A very useful pattern: “Quiero + thing” = “I want + thing”. Add “por favor” to make it polite.",
    words:[
      {es:"Quiero…",say:"kee-EH-ro",icon:"👉",en:"I want…",example:"Quiero un café, por favor."},
      {es:"Agua",say:"AH-gwa",icon:"💧",en:"Water",example:"Agua, por favor."},
      {es:"Café",say:"ka-FEH",icon:"☕",en:"Coffee",example:"Un café, por favor."},
      {es:"La cuenta",say:"la KWEN-ta",icon:"🧾",en:"The bill",example:"La cuenta, por favor."},
      {es:"Delicioso",say:"deh-lee-SYOH-so",icon:"😋",en:"Delicious",example:"¡Delicioso!"},
    ],
    quiz:[
      {q:"💧 Which means water?",options:["Agua","Café","Cuenta"],answer:"Agua"},
      {q:"🧾 How do you ask for the bill?",options:["La cuenta, por favor","Hola","Estoy bien"],answer:"La cuenta, por favor"},
      {q:"👉 “Quiero” means…",options:["I want","I am","Where is"],answer:"I want"},
    ]
  }
];

const avatars = ["🦊","🐼","🐯","🐸","🐧","🦁","🐨","🐙"];
let state = JSON.parse(localStorage.getItem("holaFamiliaState")) || {
  profiles: [{name:"Ryan",avatar:"🦊",points:8,streak:1,lesson:1,mastery:{
    "Hola":3,"Gracias":3,"Por favor":3,"Buenos días":3,"Sí":1,"No":1
  }}],
  current:null
};

function save(){ localStorage.setItem("holaFamiliaState", JSON.stringify(state)); }
function el(id){ return document.getElementById(id); }

function renderProfiles(){
  const box=el("profiles"); box.innerHTML="";
  state.profiles.forEach((p,i)=>{
    const b=document.createElement("button"); b.className="profile";
    b.innerHTML=`<span class="avatar">${p.avatar}</span><strong>${p.name}</strong><small>⭐ ${p.points} · Level ${p.lesson+1}</small>`;
    b.onclick=()=>selectProfile(i); box.appendChild(b);
  });
}

function selectProfile(i){
  state.current=i; save();
  el("profilePicker").classList.add("hidden");
  el("dashboard").classList.remove("hidden");
  renderDashboard();
}

function current(){ return state.profiles[state.current]; }

function renderDashboard(){
  const p=current();
  el("points").textContent=p.points;
  el("streak").textContent=p.streak;
  el("level").textContent=p.lesson+1;
  el("welcomeName").textContent=`Hola, ${p.name}! 👋`;
  renderReview();
  renderWordBank();
}

function knownWords(){
  const p=current(), out=[];
  Object.entries(p.mastery||{}).forEach(([es,score])=>{
    for(const lesson of lessons){
      const found=lesson.words.find(w=>w.es===es);
      if(found) out.push({...found,score});
    }
  });
  return out;
}

function renderReview(){
  const area=el("reviewArea"); area.innerHTML="";
  const words=knownWords().sort((a,b)=>a.score-b.score).slice(0,4);
  if(words.length===0){
    area.innerHTML=`<p>Nothing to review yet 🎉</p><button id="startLessonBtn">Start Lesson 1</button>`;
    el("startLessonBtn").onclick=()=>showLesson();
    return;
  }
  let answered=0;
  words.forEach((w,idx)=>{
    const q=document.createElement("div"); q.className="question";
    q.innerHTML=`<p class="question-text">${w.icon} What does <strong>${w.es}</strong> mean?</p><div class="answers"></div><div class="feedback"></div>`;
    const pool=[w.en];
    for(const k of knownWords()){
      if(k.en!==w.en && !pool.includes(k.en)) pool.push(k.en);
      if(pool.length>=3) break;
    }
    while(pool.length<3) pool.push(["Hello","Thank you","Please","Good morning","Yes","No"].find(x=>!pool.includes(x)));
    pool.sort(()=>Math.random()-.5).forEach(opt=>{
      const b=document.createElement("button"); b.className="answer"; b.textContent=opt;
      b.onclick=()=>{
        if(q.dataset.done) return;
        q.dataset.done="1";
        const p=current();
        if(opt===w.en){ b.classList.add("correct"); q.querySelector(".feedback").textContent="✅ Correct! +1 point"; p.points+=1; p.mastery[w.es]=(p.mastery[w.es]||0)+1; }
        else{ b.classList.add("wrong"); q.querySelector(".feedback").textContent=`Not quite. ${w.es} = ${w.en}`; p.mastery[w.es]=Math.max(0,(p.mastery[w.es]||1)-1); }
        answered++; save(); renderWordBank(); el("points").textContent=p.points;
        if(answered===words.length){
          const next=document.createElement("button"); next.className="next-btn"; next.textContent="Continue to today’s lesson →";
          next.onclick=showLesson; area.appendChild(next);
        }
      };
      q.querySelector(".answers").appendChild(b);
    });
    area.appendChild(q);
  });
}

function showLesson(){
  el("lessonCard").classList.remove("hidden");
  el("reviewCard").classList.add("hidden");
  const p=current(), lesson=lessons[Math.min(p.lesson,lessons.length-1)];
  el("lessonNumber").textContent=p.lesson+1;
  el("lessonTitle").textContent=lesson.title;
  el("badgePill").textContent=lesson.badge;
  el("grammarNote").textContent=lesson.note;
  const grid=el("vocabGrid"); grid.innerHTML="";
  lesson.words.forEach(w=>{
    const d=document.createElement("div"); d.className="vocab";
    d.innerHTML=`<div class="spanish">${w.icon} ${w.es}</div><div class="pronounce">${w.say}</div><div class="meaning">${w.en}</div><div class="example">✈️ ${w.example}</div>`;
    grid.appendChild(d);
  });
  renderQuiz(lesson);
}

function renderQuiz(lesson){
  const area=el("quizArea"); area.innerHTML="";
  let correct=0, answered=0;
  lesson.quiz.forEach(item=>{
    const q=document.createElement("div"); q.className="question";
    q.innerHTML=`<p class="question-text">${item.q}</p><div class="answers"></div><div class="feedback"></div>`;
    item.options.forEach(opt=>{
      const b=document.createElement("button"); b.className="answer"; b.textContent=opt;
      b.onclick=()=>{
        if(q.dataset.done) return; q.dataset.done="1";
        answered++;
        const p=current();
        if(opt===item.answer){ correct++; p.points+=1; b.classList.add("correct"); q.querySelector(".feedback").textContent="✅ Correct!"; }
        else{ b.classList.add("wrong"); q.querySelector(".feedback").textContent=`❌ Answer: ${item.answer}`; }
        save(); el("points").textContent=p.points;
        if(answered===lesson.quiz.length) finishLesson(correct, lesson);
      };
      q.querySelector(".answers").appendChild(b);
    });
    area.appendChild(q);
  });
}

function finishLesson(correct, lesson){
  const p=current();
  lesson.words.forEach(w=> p.mastery[w.es]=(p.mastery[w.es]||0)+(correct===lesson.quiz.length?2:1));
  if(correct===lesson.quiz.length) p.points+=2;
  const oldLesson=p.lesson;
  if(p.lesson<lessons.length-1) p.lesson++;
  save();
  const box=document.createElement("div");
  box.className="mini-note";
  box.innerHTML=`<strong>🎉 ${lesson.badge} unlocked!</strong><p>You got ${correct}/${lesson.quiz.length}. ${correct===lesson.quiz.length?"Perfect recall bonus: +2 ⭐": "Nice work — weaker words will come back in review."}</p><button class="next-btn">Back to dashboard</button>`;
  box.querySelector("button").onclick=()=>{
    el("lessonCard").classList.add("hidden");
    el("reviewCard").classList.remove("hidden");
    renderDashboard();
  };
  el("quizArea").appendChild(box);
  el("points").textContent=p.points;
  el("level").textContent=p.lesson+1;
  renderWordBank();
}

function renderWordBank(){
  const p=current(), box=el("wordBank"); box.innerHTML="";
  const words=knownWords();
  el("wordCount").textContent=`${words.length} words`;
  words.sort((a,b)=>a.es.localeCompare(b.es)).forEach(w=>{
    const d=document.createElement("div"); d.className="word-chip";
    const strong=w.score>=3;
    d.innerHTML=`<strong>${w.icon} ${w.es}</strong><small>${w.en} · <span class="${strong?"mastered":"learning"}">${strong?"Strong":"Learning"}</span></small>`;
    box.appendChild(d);
  });
  if(!words.length) box.innerHTML="<p>Your words will appear here after Lesson 1.</p>";
}

el("addProfileBtn").onclick=()=>{
  const input=el("newProfileName"), name=input.value.trim();
  if(!name) return;
  state.profiles.push({name,avatar:avatars[state.profiles.length%avatars.length],points:0,streak:1,lesson:0,mastery:{}});
  input.value=""; save(); renderProfiles();
};
el("switchProfile").onclick=()=>{ state.current=null; save(); el("dashboard").classList.add("hidden"); el("profilePicker").classList.remove("hidden"); renderProfiles(); };
el("resetBtn").onclick=()=>{ if(confirm("Reset all family progress?")){ localStorage.removeItem("holaFamiliaState"); location.reload(); } };

renderProfiles();
if(state.current!==null && state.profiles[state.current]) selectProfile(state.current);
