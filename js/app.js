const screens = [...document.querySelectorAll(".screen")];
function go(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));

let hint1Used=false;
document.getElementById("check1").addEventListener("click",()=>{
 const val=document.getElementById("answer1").value.trim();
 const fb=document.getElementById("feedback1");
 if(Number(val)===CREATOR_BIRTHDAY_DAY){fb.textContent="CÓDIGO VALIDADO. Primera barrera superada.";fb.style.color="#62e6a8";setTimeout(()=>{startVisual();go("mission2")},650);}
 else{fb.textContent="Código incorrecto. Revisa el expediente y vuelve a intentarlo.";}
});
document.getElementById("hint1").addEventListener("click",()=>{
 if(hint1Used)return;hint1Used=true;document.getElementById("feedback1").textContent="Pista: es un número entre 1 y 31. No necesitas el mes ni el año.";
});

let stage=0, hints=2, startedAt=0, timerInterval=null, found=[];
const board=document.getElementById("visualBoard");
function startVisual(){stage=0;hints=2;found=[];startedAt=Date.now();clearInterval(timerInterval);timerInterval=setInterval(updateTimer,1000);renderStage();}
function updateTimer(){let sec=Math.floor((Date.now()-startedAt)/1000);document.getElementById("timer").textContent=String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0");}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function renderStage(){
 const cfg=VISUAL_STAGES[stage];document.getElementById("stageLabel").textContent=cfg.title;document.getElementById("progressLabel").textContent=stage+" DE 3 SEÑALES";document.getElementById("visualClue").textContent=cfg.clue;
 document.getElementById("feedback2").textContent="Señal no localizada. Examina cada detalle.";
 let cells=Array(cfg.count).fill(null).map(()=>cfg.distractors[Math.floor(Math.random()*cfg.distractors.length)]);
 cells[cfg.answer]=cfg.target;shuffle(cells); // la posición se vuelve a calcular tras mezclar
 const correctIndex=cells.indexOf(cfg.target);
 board.innerHTML="";
 cells.forEach((symbol,i)=>{const btn=document.createElement("button");btn.className="symbol";btn.type="button";btn.textContent=symbol;btn.setAttribute("aria-label","Marca "+(i+1));btn.addEventListener("click",()=>{
  if(i===correctIndex){btn.classList.add("found");btn.disabled=true;document.getElementById("feedback2").textContent="SEÑAL IDENTIFICADA. Analizando la siguiente capa…";document.getElementById("feedback2").style.color="#62e6a8";setTimeout(()=>{stage++;found.push(true);if(stage<3)renderStage();else{clearInterval(timerInterval);document.getElementById("feedback2").textContent="LAS TRES SEÑALES HAN SIDO LOCALIZADAS. Acceso a la última misión concedido.";setTimeout(()=>go("mission3"),1100);}},700);}
  else{btn.classList.add("wrong");document.getElementById("feedback2").textContent="FALSO POSITIVO. Esa marca no coincide con la regla. Sigue buscando.";setTimeout(()=>btn.classList.remove("wrong"),300);}
 });board.appendChild(btn);});
}
document.getElementById("hint2").addEventListener("click",()=>{if(hints<=0){document.getElementById("feedback2").textContent="No quedan pistas disponibles en esta operación.";return;}hints--;document.getElementById("feedback2").textContent=VISUAL_STAGES[stage].hint+" ("+hints+" pistas restantes)";document.getElementById("feedback2").style.color="#ffbd75";});
document.getElementById("reset2").addEventListener("click",renderStage);

document.getElementById("check3").addEventListener("click",()=>{let v=document.getElementById("answer3").value.trim().toLowerCase();if(["enero","january"].includes(v)){document.getElementById("feedback3").textContent="CLAVE CORRECTA. El archivo secreto está abierto.";document.getElementById("feedback3").style.color="#62e6a8";setTimeout(()=>{makeStars();go("universe")},650);}else document.getElementById("feedback3").textContent="La clave no coincide. Vuelve a leer el acertijo.";});
document.getElementById("hint3").addEventListener("click",()=>document.getElementById("feedback3").textContent="Pista: es el primer mes del año.");

const messages=["Que este año te sorprenda con cosas bonitas. ✨","Que nunca te falten motivos para sonreír. ❤️","Que cada sueño encuentre su camino. 🌙","Que lleguen aventuras que valga la pena recordar. ⭐","Y que nunca olvides lo especial que eres. 💫"];
function makeStars(){const area=document.getElementById("stars");area.innerHTML="";for(let i=0;i<messages.length;i++){let b=document.createElement("button");b.className="star";b.textContent="✦";b.style.left=(8+i*18)+"%";b.style.top=(20+(i%2)*85)+"px";b.addEventListener("click",()=>document.getElementById("starMessage").textContent=messages[i]);area.appendChild(b);}}
document.getElementById("toFinal").addEventListener("click",()=>go("finale"));
