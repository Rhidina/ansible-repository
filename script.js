const themes = [
  {
    name: "Sunset Tropical",
    gradient: "linear-gradient(135deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3)"
  },
  {
    name: "Electric Neon",
    gradient: "linear-gradient(135deg, #00f2fe, #4facfe, #f093fb, #f5576c)"
  },
  {
    name: "Aurora Borealis",
    gradient: "linear-gradient(135deg, #43e97b, #38f9d7, #667eea, #764ba2)"
  },
  {
    name: "Candy Pop",
    gradient: "linear-gradient(135deg, #fa709a, #fee140, #30cfd0, #a8edea)"
  }
];

let currentThemeIndex = 0;

const themeBtn = document.getElementById("theme-btn");
const confettiBtn = document.getElementById("confetti-btn");
const statusText = document.getElementById("status-text");

// Cycle through vibrant background palettes
themeBtn.addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  const selected = themes[currentThemeIndex];
  document.body.style.background = selected.gradient;
  document.body.style.backgroundSize = "300% 300%";
  statusText.textContent = `Current Theme: ${selected.name}`;
});

// Spawn colorful floating dots across the screen
confettiBtn.addEventListener("click", () => {
  const colors = ["#ff6b6b", "#feca57", "#1dd1a1", "#48dbfb", "#ff9ff3", "#5f27cd"];
  
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    dot.style.left = `${Math.random() * 100}vw`;
    dot.style.top = `${60 + Math.random() * 35}vh`;
    document.body.appendChild(dot);

    setTimeout(() => dot.remove(), 1000);
  }
});
