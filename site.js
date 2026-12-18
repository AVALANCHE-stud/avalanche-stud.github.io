// Game filters
const cards = [...document.querySelectorAll(".card")];
const chips = [...document.querySelectorAll(".filters .btn-chip")];
chips.forEach((chip) => chip.addEventListener("click", () => {
  const f = chip.dataset.f;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  cards.forEach((card) => { card.hidden = !(f === "all" || card.dataset.tag === f); });
}));

// The snowball jumps when you tap it
const mascot = document.querySelector(".mascot");
if (mascot) {
  mascot.addEventListener("click", () => {
    mascot.classList.remove("jump");
    void mascot.offsetWidth;
    mascot.classList.add("jump");
  });
}

// Falling snow
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const snow = document.querySelector(".snow");
  const count = innerWidth < 600 ? 22 : 40;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("i");
    const size = 4 + Math.random() * 7;
    s.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${(0.35 + Math.random() * 0.5).toFixed(2)};animation-duration:${(9 + Math.random() * 12).toFixed(1)}s;animation-delay:${(-Math.random() * 20).toFixed(1)}s;--dx:${Math.round(Math.random() * 80 - 40)}px`;
    snow.appendChild(s);
  }
}
