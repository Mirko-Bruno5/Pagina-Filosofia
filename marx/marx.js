const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) link.classList.add("active");
  });
});


const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.1 });
reveals.forEach((r) => observer.observe(r));


const info = document.getElementById("ice-info");
const levels = document.querySelectorAll(".ice-level");
const data = {
  1: {
        t:"Religiosa",
        d:"El hombre crea a Dios y luego se subordina a su creación.",
        q:"“La religión es el suspiro de la criatura oprimida.”"
    },
  2: {
        t:"Política",
        d:"El Estado se erige como poder separado del pueblo.",
        q:"“El Estado es la forma en que los individuos de una clase dominante hacen valer sus intereses.”"
    },
  3: {
        t:"Filosófica",
        d:"El pensamiento se aleja de la práctica.",
        q:"“De lo que se trata es de transformar el mundo.”"
    },
  4: {
        t:"Social",
        d:"Las relaciones humanas se cosifican.",
        q:"“Todo lo sólido se desvanece en el aire.”"
    },
  5: {
        t:"Económica",
        d:"El trabajador se aliena de su propio trabajo.",
        q:"“El trabajo produce maravillas para los ricos y miseria para el trabajador.”"
    }
};
levels.forEach(l=>{
  l.addEventListener("click",()=>{
    const d=data[l.dataset.level];
    info.innerHTML=`<h3>${d.t}</h3><p>${d.d}</p><p class="quote">${d.q}</p>`;
  });
});


const form = document.getElementById("rulesForm");
const ineq = document.getElementById("ineq");
const alien = document.getElementById("alien");
const ineqVal = document.getElementById("ineqVal");
const alienVal = document.getElementById("alienVal");
form.addEventListener("change",()=>{
  let i=70,a=75;
  const f=new FormData(form);
  if(f.get("privateProperty")){
    i+=10;a+=5;
    }
  else{
        i-=10;a-=8;
    }
  if(f.get("fixedWage")){
    i+=8;a+=6;
    }
  if(f.get("freeMarket")){
    i+=15;a+=12;
    }
  if(f.get("workerControl")){
    i-=10;a-=15;
    }
  i=Math.min(100,Math.max(0,i));
  a=Math.min(100,Math.max(0,a));
  ineq.value=i;alien.value=a;
  ineqVal.textContent=i;alienVal.textContent=a;
});


const timelineBtns = document.querySelectorAll(".timeline button");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const closeBtn = document.querySelector(".modal-close");
const timelineData = {
  1:{
        t:"1818 - Nacimiento",
        c:"Nace en Tréveris, Alemania."
    },
  2:{
        t:
        "1843 - Crítica a Hegel",
        c:"Desarrolla sus ideas sobre la alienación y la religión."
    },
  3:{
        t:"1848 - Manifiesto Comunista",
        c:"Junto a Engels proclama: '¡Proletarios del mundo, uníos!'"
    },
  4:{
        t:"1850 - Exilio",
        c:"Escribe en Londres y analiza el capitalismo industrial."
    },
  5:{
        t:"1867 - El Capital",
        c:"Publica su obra más importante, analizando las leyes del valor y la plusvalía."
    },
  6:{
        t:"1883 - Muerte",
        c:"Fallece en Londres, dejando una obra que influenciaría todo el siglo XX."
    }
};
timelineBtns.forEach(b=>{
  b.addEventListener("click",()=>{
    const d=timelineData[b.dataset.id];
    modalTitle.textContent=d.t;
    modalContent.innerHTML=`<p>${d.c}</p>`;
    modal.setAttribute("aria-hidden","false");
  });
});
closeBtn.addEventListener("click",()=>modal.setAttribute("aria-hidden","true"));
modal.addEventListener("click",e=> {
    if(e.target===modal)modal.setAttribute("aria-hidden","true");
});


const roleBtns=document.querySelectorAll(".role-btn");
const feedback=document.getElementById("roleFeedback");
const roles={
  trabajador:"Tu salario depende de tu fuerza de trabajo. <em>“El trabajo produce maravillas para los ricos y miseria para el trabajador.”</em>",
  patron:"Controlás los medios de producción, pero dependés del trabajo ajeno para sostener tus beneficios.",
  burocrata:"Mediás entre ambos mundos: mantenés la estructura sin crear riqueza directamente."
};
roleBtns.forEach(b=>{
  b.addEventListener("click",()=>{
    feedback.innerHTML=`<p>${roles[b.dataset.role]}</p>`;
  });
});

const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  navMenu.classList.toggle("open");
});
