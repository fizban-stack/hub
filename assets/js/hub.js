// Animate status dots with staggered delays
document.querySelectorAll('.hub-status-dot').forEach((dot, i) => {
  dot.style.animationDelay = `${i * 0.4}s`;
});
