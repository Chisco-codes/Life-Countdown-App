const startBtn = document.getElementById("startBtn");
const birthInput = document.getElementById("birthdate");
const result = document.querySelector(".result");

const timeLivedEl = document.getElementById("timeLived");
const timeLeftEl = document.getElementById("timeLeft");
const progressFill = document.querySelector(".progress-fill");
const percentageEl = document.querySelector(".percentage");

const toggleButtons = document.querySelectorAll(".toggle button");
const quoteEl = document.getElementById("quote");
const themeToggle = document.getElementById("themeToggle");

const LIFE_EXPECTANCY_YEARS = 80;
let birthDate;
let unit = "years";

const quotes = [
  "Time is the only currency you spend without knowing the balance.",
  "Someday, you will not wake up. Until then — live.",
  "Your life is already ticking. What are you doing with it?",
  "Weeks pass faster than you think.",
  "Comfort steals more time than failure."
];

startBtn.addEventListener("click", () => {
  if (!birthInput.value) return;
  birthDate = new Date(birthInput.value);
  result.classList.remove("hidden");
  update();
});

toggleButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    toggleButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    unit = btn.dataset.unit;
    update();
  });
});

function animateNumber(el, value, suffix) {
  let current = 0;
  const step = Math.max(Math.floor(value / 40), 1);

  const interval = setInterval(() => {
    current += step;
    if (current >= value) {
      el.textContent = `${value}${suffix}`;
      clearInterval(interval);
    } else {
      el.textContent = `${current}${suffix}`;
    }
  }, 20);
}

function update() {
  const now = new Date();
  const diffMs = now - birthDate;

  const years = diffMs / (1000 * 60 * 60 * 24 * 365.25);
  const months = years * 12;
  const weeks = years * 52.1775;

  let lived, total;

  if (unit === "years") {
    lived = years;
    total = LIFE_EXPECTANCY_YEARS;
  } else if (unit === "months") {
    lived = months;
    total = LIFE_EXPECTANCY_YEARS * 12;
  } else {
    lived = weeks;
    total = LIFE_EXPECTANCY_YEARS * 52.1775;
  }

  const left = Math.max(total - lived, 0);
  const percent = Math.min((lived / total) * 100, 100);

  animateNumber(timeLivedEl, Math.floor(lived), ` ${unit} lived`);
  animateNumber(timeLeftEl, Math.floor(left), ` ${unit} remaining`);

  progressFill.style.width = `${percent}%`;
  percentageEl.textContent = `${percent.toFixed(1)}% of your life used`;

  quoteEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent =
    document.body.classList.contains("light") ? "🌞" : "🌙";
});
