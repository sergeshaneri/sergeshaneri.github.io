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
      card.hidden = button !== filters.firstElementChild && card.dataset.group !== button.textContent;
      if (!card.hidden) count++;
    }
    document.querySelector('#projects sup').textContent = String(count).padStart(2, '0');
  });
}
