// ---------- Элементы ----------

const loader = document.getElementById("loader");
const startButton = document.getElementById("startButton");
const music = document.getElementById("music");
const yesButton = document.getElementById("yesButton");
const heart = document.getElementById("heart");
const hidden = document.getElementById("hiddenMessage");
const fireworks = document.getElementById("fireworks");
const nextButton = document.getElementById("nextButton");

let clicks = 0;

// ---------- Открытие сайта ----------

startButton.addEventListener("click", () => {

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
    }, 800);

    music.play().catch(() => {});

});

// ---------- Кнопка Продолжить ----------

nextButton.addEventListener("click", () => {

    document.querySelector(".story").scrollIntoView({
        behavior: "smooth"
    });

});

// ---------- Кнопка "Я согласна" ----------

yesButton.addEventListener("click", () => {

    createHearts(120);

    launchFireworks();

    yesButton.innerHTML = "❤️ Спасибо ❤️";

    setTimeout(() => {

        alert(
`❤️

Наше свидание официально назначено!

📅 20 августа 2026

📍 Любимово Молл

Я уже считаю дни до нашей встречи ❤️`
        );

    },700);

});

// ---------- Секрет ----------

heart.addEventListener("click", () => {

    clicks++;

    heart.style.transform =
        `scale(${1 + clicks*0.1})`;

    if(clicks >= 7){

        hidden.style.display = "flex";

        hidden.scrollIntoView({
            behavior:"smooth"
        });

    }

});

// ---------- Сердечки ----------

function createHearts(count){

    for(let i=0;i<count;i++){

        let h=document.createElement("div");

        h.className="heart";

        h.innerHTML="❤️";

        h.style.left=Math.random()*100+"vw";

        h.style.fontSize=
            (16+Math.random()*30)+"px";

        h.style.animationDuration=
            (4+Math.random()*5)+"s";

        document.body.appendChild(h);

        setTimeout(()=>{

            h.remove();

        },9000);

    }

}

// ---------- Салют ----------

function launchFireworks(){

    for(let i=0;i<35;i++){

        let dot=document.createElement("div");

        dot.style.position="fixed";

        dot.style.width="8px";

        dot.style.height="8px";

        dot.style.borderRadius="50%";

        dot.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        dot.style.left="50%";

        dot.style.top="50%";

        fireworks.appendChild(dot);

        const x=(Math.random()-0.5)*900;

        const y=(Math.random()-0.5)*900;

        dot.animate(

        [

            {
                transform:"translate(0,0)",
                opacity:1
            },

            {
                transform:`translate(${x}px,${y}px)`,
                opacity:0
            }

        ],

        {

            duration:1800,

            easing:"ease-out"

        });

        setTimeout(()=>{

            dot.remove();

        },1800);

    }

}

// ---------- Обратный отсчёт ----------

const invite = document.querySelector(".invite");

const timer = document.createElement("h3");

timer.style.marginTop = "35px";
timer.style.fontWeight = "400";

invite.appendChild(timer);

function updateCountdown(){

    const target = new Date("2026-08-20T18:00:00");

    const now = new Date();

    const diff = target - now;

    if(diff <= 0){

        timer.innerHTML =
        "❤️ Сегодня тот самый день!";

        return;

    }

    const days =
        Math.floor(diff/1000/60/60/24);

    const hours =
        Math.floor(diff/1000/60/60)%24;

    const minutes =
        Math.floor(diff/1000/60)%60;

    timer.innerHTML =
    `До нашей встречи осталось:
    ${days} дн.
    ${hours} ч.
    ${minutes} мин.`;

}

updateCountdown();

setInterval(updateCountdown,60000);