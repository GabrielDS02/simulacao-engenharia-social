/* =========================================================
   CONFIGURAÇÕES
   ========================================================= */
const CONFIG = {
  lineDelay: 380,        // pausa entre linhas do terminal (ms)
  alertDuration: 6000,   // AGORA: 6 segundos de alerta (antes: 3200)
  typingSpeed: 18,       // velocidade de digitação (ms/caractere)
};

/* =========================================================
   ELEMENTOS
   ========================================================= */
const $ = (sel) => document.querySelector(sel);

const el = {
  progress:    $("#progressBar"),
  sceneTerm:   $("#sceneTerminal"),
  sceneAlert:  $("#sceneAlert"),
  sceneReveal: $("#sceneReveal"),
  terminal:    $("#terminalBody"),
  skipBtn:     $("#skipBtn"),
  countdown:   $("#countdown"),
};

/* =========================================================
   CONTROLE DA BARRA DE PROGRESSO
   ---------------------------------------------------------
   Tudo via requestAnimationFrame para acompanhar suavemente
   cada fase da experiência (terminal → alerta → reveal).
   ========================================================= */
let progressValue = 0;
let progressRaf = null;

function setProgress(value, animate = false, duration = 400) {
  if (progressRaf) cancelAnimationFrame(progressRaf);

  if (!animate) {
    progressValue = value;
    el.progress.style.width = value + "%";
    return;
  }

  const from = progressValue;
  const start = performance.now();

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    // ease-out cubic — desacelera no final, fica elegante
    const eased = 1 - Math.pow(1 - t, 3);
    progressValue = from + (value - from) * eased;
    el.progress.style.width = progressValue + "%";
    if (t < 1) progressRaf = requestAnimationFrame(tick);
  }
  progressRaf = requestAnimationFrame(tick);
}

/* =========================================================
   DETECÇÃO DE DISPOSITIVO (apenas exibição local)
   ========================================================= */
function detectBrowser() {
  const ua = navigator.userAgent;
  if (ua.includes("Edg"))     return "Microsoft Edge";
  if (ua.includes("Chrome"))  return "Google Chrome";
  if (ua.includes("Firefox")) return "Mozilla Firefox";
  if (ua.includes("Safari"))  return "Safari";
  return "Navegador desconhecido";
}
function detectDevice() {
  return /Mobi|Android/i.test(navigator.userAgent)
    ? "Dispositivo Móvel"
    : "Computador";
}

/* =========================================================
   ROTEIRO DO TERMINAL
   ========================================================= */
function buildScript() {
  return [
    { text: "> Iniciando varredura de segurança...", class: "" },
    { text: "> Conectando ao dispositivo do visitante...", class: "" },
    { text: `> ✔ Dispositivo detectado: ${detectDevice()}`, class: "ok" },
    { text: `> ✔ Navegador detectado: ${detectBrowser()}`, class: "ok" },
    { text: "> Lendo configurações públicas do navegador...", class: "" },
    { text: "> Verificando protocolos de segurança...", class: "" },
    { text: "> ⚠ 3 vulnerabilidades encontradas", class: "warn" },
    { text: "> ⚠ Acesso não autorizado detectado", class: "err" },
    { text: "> Redirecionando...", class: "err" },
  ];
}

/* =========================================================
   DIGITAÇÃO CARACTERE A CARACTERE
   ========================================================= */
function typeLine(lineEl, text, speed = CONFIG.typingSpeed) {
  return new Promise((resolve) => {
    let i = 0;
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    lineEl.appendChild(cursor);

    const timer = setInterval(() => {
      cursor.insertAdjacentText("beforebegin", text[i] ?? "");
      i++;
      if (i > text.length) {
        clearInterval(timer);
        cursor.remove();
        resolve();
      }
    }, speed);
  });
}

/* =========================================================
   SEQUÊNCIA DO TERMINAL
   ---------------------------------------------------------
   A barra sobe de 0 a 33% conforme as linhas aparecem.
   ========================================================= */
let skipRequested = false;

async function runTerminal() {
  const script = buildScript();
  const total = script.length;
  el.terminal.innerHTML = "";

  for (let i = 0; i < total; i++) {
    if (skipRequested) break;
    const line = script[i];

    const div = document.createElement("div");
    if (line.class) div.className = line.class;
    el.terminal.appendChild(div);

    await typeLine(div, line.text);
    await sleep(CONFIG.lineDelay);

    // Barra acompanha: 0% → 33% ao longo das linhas
    const pct = ((i + 1) / total) * 33;
    setProgress(pct, true, 300);
  }

  // Se pulou, preenche tudo de uma vez
  if (skipRequested) {
    el.terminal.innerHTML = "";
    for (const line of script) {
      const div = document.createElement("div");
      if (line.class) div.className = line.class;
      div.textContent = line.text;
      el.terminal.appendChild(div);
    }
    setProgress(33, true, 300);
    await sleep(400);
  }

  goToAlert();
}

/* =========================================================
   TROCA DE CENAS
   ========================================================= */
function setScene(active) {
  [el.sceneTerm, el.sceneAlert, el.sceneReveal].forEach((s) => {
    s.classList.remove("is-active");
  });
  active.classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* =========================================================
   CENA 2 — ALERTA (mais lento + contagem regressiva)
   ========================================================= */
function goToAlert() {
  setScene(el.sceneAlert);

  // Barra sobe suavemente de 33% → 66% durante todo o alerta
  setProgress(66, true, CONFIG.alertDuration);

  // Confete "de erro" — só no início
  if (window.confetti) {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff4757", "#c0392b", "#f5c518"],
      scalar: 0.9,
    });
  }

  // Contagem regressiva visível
  let remaining = Math.ceil(CONFIG.alertDuration / 1000);
  if (el.countdown) el.countdown.textContent = remaining;

  const countdownInterval = setInterval(() => {
    remaining--;
    if (remaining >= 0 && el.countdown) {
      el.countdown.textContent = remaining;
    } else {
      clearInterval(countdownInterval);
    }
  }, 1000);

  // Depois de 6 segundos, revela
  setTimeout(() => {
    clearInterval(countdownInterval);
    goToReveal();
  }, CONFIG.alertDuration);
}

/* =========================================================
   CENA 3 — REVELAÇÃO (barra acompanha scroll)
   ========================================================= */
function goToReveal() {
  setScene(el.sceneReveal);

  // Barra completa o trecho 66% → 100% suavemente
  setProgress(100, true, 800);

  // Confete "de alívio"
  if (window.confetti) {
    const duration = 2500;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#22c55e", "#4ade80", "#4f8cff", "#ffffff"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#22c55e", "#4ade80", "#4f8cff", "#ffffff"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  startCounters();
  startScrollReveal();

  // Ativa o acompanhamento por scroll
  window.addEventListener("scroll", onRevealScroll, { passive: true });
}

/* Barra acompanha o scroll real da página no reveal.
   Aqui ela vai de 66% a 100% conforme você desce. */
function onRevealScroll() {
  if (!el.sceneReveal.classList.contains("is-active")) return;

  const scrollTop = window.scrollY;
  const docHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  if (docHeight <= 0) return;

  const scrollPct = Math.min(scrollTop / docHeight, 1);
  const barValue = 66 + scrollPct * 34; // 66 → 100

  // Atualização direta (sem animação) para colar no dedo do usuário
  progressValue = barValue;
  el.progress.style.width = barValue + "%";
}

/* =========================================================
   CONTADORES
   ========================================================= */
function startCounters() {
  document.querySelectorAll(".counter").forEach((c) => {
    const target = parseInt(c.dataset.target, 10) || 0;
    animateCounter(c, target);
  });
}

function animateCounter(node, target) {
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* =========================================================
   SCROLL REVEAL (fade-in das seções)
   ========================================================= */
function startScrollReveal() {
  const items = document.querySelectorAll(".fade-in");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((i) => io.observe(i));
}

/* =========================================================
   UTIL
   ========================================================= */
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/* =========================================================
   BOOT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  setProgress(0, false); // começa em 0, sem animação
  el.skipBtn.addEventListener("click", () => {
    skipRequested = true;
  });
  runTerminal();
});