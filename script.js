const clock = document.getElementById('clock');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');
const modeLabel = document.getElementById('mode');
const cyclesEl = document.getElementById('cycles');
const chips = document.querySelectorAll('.chip');

let totalSeconds = 25 * 60;
let remaining = totalSeconds;
let intervalId = null;
let running = false;
let cycles = 0;

function format(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return m + ':' + s;
}

function render() {
  clock.textContent = format(remaining);
  document.title = running ? format(remaining) + ' — Foco' : 'Timer de Foco — Pomodoro';
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch (e) {
    // áudio indisponível neste navegador
  }
}

function tick() {
  remaining -= 1;
  if (remaining <= 0) {
    finish();
    return;
  }
  render();
}

function start() {
  if (running || remaining <= 0) return;
  running = true;
  startBtn.textContent = 'Pausar';
  intervalId = setInterval(tick, 1000);
  render();
}

function stop() {
  running = false;
  startBtn.textContent = 'Iniciar';
  clearInterval(intervalId);
  intervalId = null;
  render();
}

function finish() {
  stop();
  remaining = 0;
  render();
  beep();
  modeLabel.textContent = 'Tempo! Ciclo concluído';
  cycles += 1;
  cyclesEl.textContent = cycles;
}

function reset() {
  stop();
  remaining = totalSeconds;
  modeLabel.textContent = 'Foco';
  render();
}

function setMinutes(minutes) {
  totalSeconds = minutes * 60;
  remaining = totalSeconds;
  stop();
  render();
}

startBtn.addEventListener('click', function () {
  if (running) {
    stop();
  } else {
    start();
  }
});

resetBtn.addEventListener('click', reset);

chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    chips.forEach(function (c) {
      c.classList.remove('active');
    });
    chip.classList.add('active');
    setMinutes(Number(chip.dataset.minutes));
  });
});

render();
