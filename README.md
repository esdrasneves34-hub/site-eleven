<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Eleven Marketing</title>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: white;
  overflow-x: hidden;
  background: linear-gradient(-45deg, #000000, #001f5c, #000000, #000814);
  background-size: 400% 400%;
  animation: bg 12s ease infinite;
}

/* LOADING */
#loader {
  position: fixed;
  width: 100%;
  height: 100%;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

#loader h1 {
  color: #0077ff;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0% {opacity: 0.3;}
  50% {opacity: 1;}
  100% {opacity: 0.3;}
}

/* FUNDO */
@keyframes bg {
  0% {background-position: 0% 50%;}
  50% {background-position: 100% 50%;}
  100% {background-position: 0% 50%;}
}

/* GLOW */
.glow {
  position: fixed;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(0,119,255,0.2), transparent);
  pointer-events: none;
  transform: translate(-50%, -50%);
}

/* NAV */
nav {
  padding: 20px;
  position: fixed;
  width: 100%;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(10px);
}

/* HERO */
.hero {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px;
}

.hero h1 { font-size: 48px; }

.whatsapp {
  margin-top: 20px;
  padding: 15px 25px;
  background: linear-gradient(45deg, #0077ff, #00c3ff);
  border-radius: 30px;
  text-decoration: none;
  color: white;
}

/* ILHAS 3D */
.ilhas {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 40px;
}

.card {
  flex: 1;
  min-width: 200px;
  height: 140px;
  border-radius: 20px;
  background: rgba(255,255,255,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
  transform-style: preserve-3d;
}

/* CONTADOR */
.stats {
  padding: 40px;
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.stat {
  font-size: 30px;
}

/* CONTATO */
.contato {
  padding: 40px;
}

/* BOTÃO FIXO */
.whatsapp-fixo {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #25D366;
  padding: 15px 20px;
  border-radius: 30px;
  color: white;
  text-decoration: none;
}

/* PARTÍCULAS */
.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: #00aaff;
  border-radius: 50%;
  opacity: 0.4;
  animation: subir linear infinite;
}

@keyframes subir {
  from { transform: translateY(100vh); }
  to { transform: translateY(-10vh); }
}
</style>
</head>

<body>

<div id="loader"><h1>ELEVEN</h1></div>
<div class="glow"></div>

<nav>
  <h2>ELEVEN</h2>
</nav>

<section class="hero">
  <h1>Design que gera clientes.</h1>
  <a href="https://wa.me/558192094589?text=Quero%20clientes" class="whatsapp">
    Quero clientes
  </a>
</section>

<section class="ilhas">
  <div class="card" id="f1"></div>
  <div class="card" id="f2"></div>
  <div class="card" id="f3"></div>
  <div class="card" id="f4"></div>
</section>

<!-- CONTADOR -->
<section class="stats">
  <div class="stat"><span class="num" data-target="50">0</span>+ Clientes</div>
  <div class="stat"><span class="num" data-target="120">0</span>+ Projetos</div>
</section>

<section class="contato">
  <h2>Contato</h2>

  <a class="whatsapp" href="https://wa.me/558192094589?text=Quero%20clientes">
    Vitor
  </a>

  <a class="whatsapp" href="https://wa.me/558192532176?text=Quero%20design">
    Esdras
  </a>
</section>

<a class="whatsapp-fixo" href="https://wa.me/558192094589?text=Quero%20clientes">
  WhatsApp
</a>

<script>
/* LOADING */
window.onload = () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 1500);
};

/* FRASES */
const frases = [
"Design que vende",
"Autoridade gera clientes",
"Mais clientes, menos likes",
"Seu perfil precisa converter"
];

function trocar(){
  for(let i=1;i<=4;i++){
    document.getElementById("f"+i).innerText =
    frases[Math.random()*frases.length|0];
  }
}
setInterval(trocar,2000);
trocar();

/* GLOW */
const glow = document.querySelector('.glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

/* PARTÍCULAS */
for(let i=0;i<30;i++){
  let p = document.createElement("div");
  p.classList.add("particle");
  p.style.left = Math.random()*100+"%";
  p.style.animationDuration = (Math.random()*10+5)+"s";
  document.body.appendChild(p);
}

/* CONTADOR */
const nums = document.querySelectorAll('.num');
nums.forEach(n => {
  let update = () => {
    let target = +n.getAttribute('data-target');
    let count = +n.innerText;
    let inc = target / 50;

    if(count < target){
      n.innerText = Math.ceil(count + inc);
      setTimeout(update, 30);
    } else {
      n.innerText = target;
    }
  };
  update();
});

/* 3D CARD */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    let x = e.offsetX;
    let y = e.offsetY;
    let centerX = card.offsetWidth/2;
    let centerY = card.offsetHeight/2;

    let rotateX = -(y - centerY)/10;
    let rotateY = (x - centerX)/10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = `rotateX(0) rotateY(0)`;
  });
});
</script>

</body>
</html>
