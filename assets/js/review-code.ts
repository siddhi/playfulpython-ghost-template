const prose = document.querySelector<HTMLElement>('.review-prose');

if (prose) {
  const { copy, copied, failed } = prose.dataset;
  prose.querySelectorAll('pre').forEach(block => {
    block.tabIndex = 0;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'review-copy';
    button.textContent = copy!;
    button.setAttribute('aria-live', 'polite');
    let reset: number;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.textContent ?? '');
        button.textContent = copied!;
      } catch {
        button.textContent = failed!;
      }
      clearTimeout(reset);
      reset = window.setTimeout(() => { button.textContent = copy!; }, 3000);
    });
    block.before(button);
  });
}
