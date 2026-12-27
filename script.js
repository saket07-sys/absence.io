const fonts = [
  "'Faster One', cursive",
  "'Wallpoet', cursive",
  "'Syncopate', sans-serif",
  "'Electrolize', sans-serif",
  "'Major Mono Display', monospace"
];

const logo = document.getElementById("Absence");
let fontIdx = 0;

setInterval(() => {
  fontIdx = (fontIdx + 1) % fonts.length;
  logo.style.fontFamily = fonts[fontIdx];
}, 100);

const form = document.getElementById("calculatorForm");
const errorBox = document.getElementById("errorBox");
const resultContainer = document.getElementById("resultContainer");
const percentDisplay = document.getElementById("currentPercentDisplay");
const messageCard = document.getElementById("actionMessageCard");
const messageText = document.getElementById("actionMessageText");

function showError(msg) {
  resultContainer.classList.add("hidden");
  errorBox.textContent = msg;
  errorBox.classList.remove("hidden");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorBox.classList.add("hidden");

  const target = parseFloat(document.getElementById("targetPercentage").value);
  const total = parseInt(document.getElementById("totalClasses").value, 10);
  const present = parseInt(document.getElementById("presentClasses").value, 10);

  if (total <= 0) {
    return showError("Total classes happened must be greater than 0.");
  }

  if (present > total) {
    return showError("Present classes cannot exceed total classes.");
  }

  const currentPct = (present / total) * 100;
  percentDisplay.textContent = `${currentPct.toFixed(2)}%`;
  resultContainer.classList.remove("hidden");

  if (currentPct < target) {
    const needed = Math.ceil((target * total - 100 * present) / (100 - target));

    percentDisplay.className = "text-4xl font-black text-red-600";
    messageCard.className = "mt-4 p-4 rounded-xl border bg-red-50 border-red-200 text-red-800";
    messageText.innerHTML = `You are short of attendance!<br>You must attend <strong>${needed}</strong> more consecutive class(es) to reach ${target}%.`;
    return;
  }

  const canBunk = Math.floor((100 * present - target * total) / target);
  percentDisplay.className = "text-4xl font-black text-emerald-600";

  if (canBunk === 0) {
    messageCard.className = "mt-4 p-4 rounded-xl border bg-amber-50 border-amber-200 text-amber-800";
    messageText.innerHTML = `You are exactly at your target!<br><strong>You cannot bunk the next class.</strong>`;
  } else {
    messageCard.className = "mt-4 p-4 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-800";
    messageText.innerHTML = `You are safe!<br>You can bunk the next <strong>${canBunk}</strong> consecutive class(es) and stay above ${target}%.`;
  }
});