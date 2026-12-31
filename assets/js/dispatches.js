(() => {
  const buttons = [...document.querySelectorAll('[data-dispatch-filter]')];
  const cards = [...document.querySelectorAll('[data-dispatch-category]')];
  const empty = document.querySelector('[data-dispatch-empty]');
  const latest = document.querySelector('.magazine-latest');
  if (!buttons.length) return;
  for (const button of buttons) button.addEventListener('click', () => {
    const category = button.dataset.dispatchFilter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.dispatchCategory !== category; });
    latest.hidden = !cards.some(c => c.classList.contains('magazine-story') && !c.hidden);
    empty.hidden = cards.some(c => !c.hidden);
  });
})();
