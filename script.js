// Contador de dias desde 19/04/2025
function atualizarContador() {
  const inicio = new Date("2025-04-19");
  const hoje = new Date();
  const diff = Math.floor((hoje - inicio) / (1000 * 60 * 60 * 24));
  document.getElementById("contador").innerText =
    `Estamos juntos há ${diff} dias 💖`;
}
atualizarContador();

// Modal da cartinha
function abrirCartinha() {
  document.getElementById("cartinha").style.display = "flex";
}
function fecharCartinha() {
  document.getElementById("cartinha").style.display = "none";
}

// Mostrar motivos só quando clicar
function mostrarMotivos() {
  document.getElementById("motivos").classList.remove("hidden");
  document.getElementById("motivos").scrollIntoView({ behavior: "smooth" });
}

// Animação de corações no fundo
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hearts = [];
function Heart(x, y, size, speed) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.speed = speed;
}
function drawHeart(h) {
  ctx.beginPath();
  ctx.fillStyle = "rgba(233,69,96,0.7)";
  ctx.moveTo(h.x, h.y);
  ctx.bezierCurveTo(h.x - h.size/2, h.y - h.size/2, h.x - h.size, h.y + h.size/3, h.x, h.y + h.size);
  ctx.bezierCurveTo(h.x + h.size, h.y + h.size/3, h.x + h.size/2, h.y - h.size/2, h.x, h.y);
  ctx.fill();
}
function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  hearts.forEach((h, i) => {
    h.y -= h.speed;
    drawHeart(h);
    if (h.y < -10) hearts.splice(i,1);
  });
  requestAnimationFrame(animate);
}
setInterval(() => {
  hearts.push(new Heart(Math.random()*canvas.width, canvas.height+10, 10+Math.random()*20, 1+Math.random()*2));
}, 300);
animate();

// Pétalas 🌹
let petalasAtivas = false;
function togglePetalas() {
  petalasAtivas = !petalasAtivas;
  if (petalasAtivas) {
    let interval = setInterval(() => {
      if (!petalasAtivas) { clearInterval(interval); return; }
      const petala = document.createElement("div");
      petala.innerText = "🌹";
      petala.style.position = "fixed";
      petala.style.left = Math.random()*100 + "vw";
      petala.style.top = "-50px";
      petala.style.fontSize = "24px";
      petala.style.animation = "cair 5s linear";
      document.body.appendChild(petala);
      setTimeout(()=>petala.remove(),5000);
    },500);
  }
}

// animação de queda de pétalas
const style = document.createElement("style");
style.innerHTML = `
@keyframes cair {
  from { transform: translateY(0); }
  to { transform: translateY(100vh); }
}`;
document.head.appendChild(style);