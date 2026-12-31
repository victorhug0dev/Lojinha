const now = new Date();
const day = now.getDay(); // 0 = domingo, 6 = sábado
const hour = now.getHours();

const isOpen = day >= 1 && day <= 6 && hour >= 8 && hour < 18;

const status = document.getElementById("open-status");
status.textContent = isOpen
  ? "🟢 Aberto agora · fecha às 18h"
  : "🔴 Fechado agora · abre às 8h";
