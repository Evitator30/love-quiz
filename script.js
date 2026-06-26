const questions = [
{
    question:"🤭 О чём нам надо поговорить?",
    answers:[
        {text:"Почему опять закончился чай",correct:false},
        {text:"Когда наконец купить ещё один кактус",correct:false},
        {text:"О том, что ты вчера заставила меня сделать... 🙈",correct:true},
        {text:"О том, кто поправит простынь",correct:false}
    ]
},

{
    question:"❤️ Кто моя самая любимая красотка?",
    answers:[
        {text:"Саня",correct:false},
        {text:"Котик из интернета",correct:false},
        {text:"Мигрень 😅",correct:false},
        {text:"Ирочка Соколова ❤️",correct:true}
    ]
},

{
    question:"🥰 С кем я планирую провести всю жизнь?",
    answers:[
        {text:"С мигренью",correct:false},
        {text:"С компьютером",correct:false},
        {text:"С диваном",correct:false},
        {text:"С женой ❤️",correct:true}
    ]
},

{
    question:"💕 Кто самый счастливый человек благодаря тебе?",
    answers:[
        {text:"Наш кот",correct:false},
        {text:"Твой бывший 😄",correct:false},
        {text:"Курьер",correct:false},
        {text:"Лёха Соколов ❤️",correct:true}
    ]
}

];

let currentQuestion=0;

function startQuiz(){

document.getElementById("start").style.display="none";
document.getElementById("quiz").style.display="block";

showQuestion();

}

function showQuestion(){

const q=questions[currentQuestion];

document.getElementById("question").innerHTML=q.question;

const answers=document.getElementById("answers");

answers.innerHTML="";

document.getElementById("message").innerHTML="";

q.answers.forEach(answer=>{

const btn=document.createElement("button");

btn.className="answer";

btn.innerHTML=answer.text;

btn.onclick=()=>checkAnswer(answer.correct,btn);

answers.appendChild(btn);

});

}

function checkAnswer(correct,button){

const message=document.getElementById("message");

if(correct){

message.style.color="#43a047";
message.innerHTML="❤️ Правильно!";

setTimeout(()=>{

currentQuestion++;

if(currentQuestion>=questions.length){

document.getElementById("quiz").style.display="none";
document.getElementById("finish").style.display="block";

createConfetti();

}else{

showQuestion();

}

},900);

}else{

button.classList.remove("shake");

void button.offsetWidth;

button.classList.add("shake");

message.style.color="#ff4081";
message.innerHTML="😄 Нееет... Попробуй ещё!";

}

}

function createHearts(){

const container=document.getElementById("hearts");

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.animationDuration=(6+Math.random()*6)+"s";

container.appendChild(heart);

setTimeout(()=>{

heart.remove();

},12000);

},500);

}

function createConfetti(){

for(let i=0;i<180;i++){

const conf=document.createElement("div");

conf.style.position="fixed";
conf.style.left=Math.random()*100+"vw";
conf.style.top="-20px";
conf.style.width="10px";
conf.style.height="10px";
conf.style.background=["#ff5d9e","#ffd54f","#81c784","#64b5f6","#ba68c8"][Math.floor(Math.random()*5)];
conf.style.borderRadius="50%";
conf.style.zIndex="9999";
conf.style.pointerEvents="none";
conf.style.transition="4s linear";

document.body.appendChild(conf);

setTimeout(()=>{

conf.style.transform=`translateY(${window.innerHeight+200}px) rotate(720deg)`;
conf.style.opacity="0";

},50);

setTimeout(()=>{

conf.remove();

},4200);

}

}

createHearts();