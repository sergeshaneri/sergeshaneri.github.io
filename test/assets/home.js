const filters = document.querySelector('#filters');
const cards = document.querySelectorAll('[data-group]');
filters.hidden = false;
for (const button of filters.children) {
  button.addEventListener('click', () => {
    for (const option of filters.children) {
      option.setAttribute('aria-pressed', option === button);
    }
    let count = 0;
    for (const card of cards) {
      card.hidden = Boolean(button.dataset.category) && card.dataset.group !== button.dataset.category;
      if (!card.hidden) count++;
    }
    document.querySelector('#projects sup').textContent = String(count);
  });
}

// The static signs also work without WebGL or scripting.
function loadSigns() {
  const script = document.createElement('script');
  script.src = '../assets/signs.js';
  document.head.append(script);
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.intersectionRatio >= 0.15)) return;
    observer.disconnect();
    loadSigns();
  }, {threshold: 0.15});
  document.querySelectorAll('.plate').forEach(plate => observer.observe(plate));
}
