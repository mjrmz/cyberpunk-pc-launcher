// GAME DATA
const games = [
  { name:"Dota 2", icon:"assets/dota.png", path:"C:/Games/Dota2/dota2.exe", category:"moba" },
  { name:"League of Legends", icon:"assets/lol.png", path:"C:/Games/LOL/lol.exe", category:"moba" },

  { name:"Valorant", icon:"assets/valorant.png", path:"C:/Games/Valorant/valorant.exe", category:"fps" },
  { name:"CS2", icon:"assets/cs2.png", path:"C:/Games/CS2/cs2.exe", category:"fps" },

  { name:"ML Emulator", icon:"assets/ml.png", path:"C:/Games/ML/ml.exe", category:"emu" },

  { name:"GTA V", icon:"assets/gta.png", path:"C:/Games/GTA/gta.exe", category:"open" },
];

const wrap = document.getElementById("games");
const hoverSound = document.getElementById("hover-sound");
const clickSound = document.getElementById("click-sound");

// RENDER GAME CARDS
function renderGames(category="all") {
  wrap.innerHTML = "";

  games
    .filter(g => category==="all" || g.category===category)
    .forEach(g => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${g.icon}">
        <p>${g.name}</p>
      `;

      // SFX
      card.onmouseenter = () => hoverSound.play();
      card.onclick = () => {
        clickSound.play();
        window.open(g.path);
      };

      wrap.appendChild(card);
    });
}
renderGames();

// CATEGORY FILTER
function filterCategory(cat){
  renderGames(cat);
}

/* -----------------
   ADMIN SHORTCUT
-------------------*/
const adminOverlay = document.getElementById('admin-overlay');
adminOverlay.style.display = 'none';

document.addEventListener("keydown", e => {
  if (e.ctrlKey && e.altKey && e.key === "v") {
    adminOverlay.style.display = "flex";
    document.getElementById("admin-pw").focus();
  }
});

function checkAdminPw(){
  if(document.getElementById("admin-pw").value === "12345"){
    clickSound.play();
    alert("Admin authenticated!");
  } else {
    alert("❌ Wrong password");
  }
}

/* -----------------
   PARTICLE SYSTEM
-------------------*/
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

class Particle {
  constructor(){
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random()*2 + 1;
    this.speedX = (Math.random() - 0.5) * 1;
    this.speedY = (Math.random() - 0.5) * 1;
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw(){
    ctx.fillStyle = "rgba(0,255,255,0.6)";
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#0ff";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fill();
  }
}

function initParticles(){
  for(let i=0; i<150; i++) particles.push(new Particle());
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}

initParticles();
animate();