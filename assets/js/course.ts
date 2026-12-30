// Ghost controls disclosure behaviour. Give each button its question and state.
document.querySelectorAll('.course-layout .kg-toggle-card').forEach((card, index) => {
  const button = card.querySelector('button');
  const title = card.querySelector('.kg-toggle-heading-text');
  const answer = card.querySelector('.kg-toggle-content');
  if (!button || !title || !answer) return;

  title.id = `topic-${index}`;
  answer.id = `answer-${index}`;
  button.setAttribute('aria-labelledby', title.id);
  button.setAttribute('aria-controls', answer.id);
  const update = () => {
    const open = card.getAttribute('data-kg-toggle-state') === 'open';
    button.setAttribute('aria-expanded', String(open));
    answer.toggleAttribute('inert', !open);
  };
  update();
  new MutationObserver(update).observe(card, { attributeFilter: ['data-kg-toggle-state'] });
});
