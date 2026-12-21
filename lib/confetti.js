export function confetti() {
  const cols = ["#ff5c8a", "#ffb938", "#2de2b0", "#3ea6ff", "#8b5cff"];
  for (let i = 0; i < 46; i++) {
    const e = document.createElement("i"); e.className = "cf"; e.style.background = cols[i % 5];
    e.style.setProperty("--dx", (Math.random() - .5) * 700 + "px"); e.style.setProperty("--dy", -(200 + Math.random() * 450) + "px"); e.style.setProperty("--r", Math.random() * 720 + "deg");
    document.body.appendChild(e); setTimeout(() => e.remove(), 1700);
  }
}
