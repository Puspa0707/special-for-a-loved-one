const targetDate = new Date("2026-08-25T00:00:00+08:00");
const $ = (id) => document.getElementById(id);
const music = $("bgMusic");
const musicBtn = $("musicBtn");
const openBtn = $("openBtn");

function updateCountdown(){
  const now = new Date();
  let diff = targetDate - now;
  const note = $("countdownNote");

  if(diff <= 0){
    $("days").textContent = "0";
    $("hours").textContent = "0";
    $("minutes").textContent = "0";
    $("seconds").textContent = "0";
    note.textContent = "Hari spesial kita telah tiba. Happy Anniversary, Sayang ♥";
    return;
  }

  const d = Math.floor(diff / 86400000);
  diff %= 86400000;
  const h = Math.floor(diff / 3600000);
  diff %= 3600000;
  const m = Math.floor(diff / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  $("days").textContent = d;
  $("hours").textContent = String(h).padStart(2,"0");
  $("minutes").textContent = String(m).padStart(2,"0");
  $("seconds").textContent = String(s).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown,1000);

const dayFormatter = new Intl.DateTimeFormat("id-ID",{weekday:"long",timeZone:"Asia/Makassar"});
$("dayName").textContent = dayFormatter.format(targetDate);

let autoScrollTimer = null;
let userInterrupted = false;

function startAutoScroll(){
  if(autoScrollTimer) cancelAnimationFrame(autoScrollTimer);
  userInterrupted = false;
  const step = () => {
    if(!userInterrupted && window.scrollY < document.documentElement.scrollHeight - window.innerHeight - 2){
      window.scrollBy(0, 0.55);
      autoScrollTimer = requestAnimationFrame(step);
    }
  };
  setTimeout(() => { autoScrollTimer = requestAnimationFrame(step); }, 1300);
}

["wheel","touchstart","mousedown","keydown"].forEach(evt=>{
  window.addEventListener(evt,()=>{ userInterrupted = true; },{passive:true});
});

openBtn.addEventListener("click", async ()=>{
  document.querySelector("#content").scrollIntoView({behavior:"smooth"});
  try{
    await music.play();
    musicBtn.classList.add("playing");
  }catch(e){}
  setTimeout(startAutoScroll,1400);
});

musicBtn.addEventListener("click", async ()=>{
  if(music.paused){
    try{
      await music.play();
      musicBtn.classList.add("playing");
    }catch(e){}
  }else{
    music.pause();
    musicBtn.classList.remove("playing");
  }
});

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
},{threshold:.14});

document.querySelectorAll(".section > *, .cover-card").forEach(el=>{
  if(!el.classList.contains("reveal")) el.classList.add("reveal");
  observer.observe(el);
});
setTimeout(()=>document.querySelector(".cover-card").classList.add("visible"),200);

function createPetal(){
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = Math.random() > .45 ? "♥" : "✦";
  p.style.left = Math.random()*100 + "vw";
  p.style.setProperty("--drift",(Math.random()*160-80)+"px");
  p.style.animationDuration = (7+Math.random()*7)+"s";
  p.style.fontSize = (8+Math.random()*10)+"px";
  document.querySelector("#petals").appendChild(p);
  setTimeout(()=>p.remove(),15000);
}
setInterval(createPetal,1300);
