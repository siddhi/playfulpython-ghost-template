function label(tag: string, text: string) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

export function initCatalog(root: HTMLElement) {
  const config = root.querySelector('[data-config]');
  if (!config) return;

  // Only the same-origin Ghost Admin preview frame gets editing feedback.
  function warn(message: string) {
    try {
      if (window.parent !== window && window.parent.location.pathname.startsWith('/ghost/')) {
        config!.before(label('p', 'Learning pathways — ' + message));
      }
    } catch {
      // Cross-origin embeds are public.
    }
  }

  const cards = config.querySelectorAll('script#learning-pathways[type="application/json"]');
  if (cards.length !== 1 || !cards[0].textContent?.trim()) {
    return warn('Add one learning-pathways HTML card containing JSON.');
  }
  let data;
  try {
    data = JSON.parse(cards[0].textContent);
  } catch {
    return warn('Invalid JSON. Check double quotes, brackets and commas.');
  }
  if (!Array.isArray(data?.pathways) || !data.pathways.length) {
    return warn('Provide a nonempty pathways array.');
  }

  const courses = new Map<string, HTMLAnchorElement>();
  root.querySelectorAll<HTMLAnchorElement>('[data-workshop]').forEach(card => {
    courses.set(card.dataset.workshop!, card);
  });
  const branches = root.querySelector('.branches')!;
  for (const [index, path] of data.pathways.entries()) {
    const field = 'pathways[' + index + ']';
    if (typeof path?.title !== 'string' || !path.title.trim()) {
      warn(field + '.title must be nonempty text.');
      continue;
    }
    if (path.description !== undefined && typeof path.description !== 'string') {
      warn(field + '.description must be text.');
      continue;
    }
    if (!Array.isArray(path.courses) || !path.courses.length) {
      warn(field + '.courses needs an array of workshop slugs.');
      continue;
    }

    const list = document.createElement('ol');
    let total = 0;
    for (const [step, slug] of path.courses.entries()) {
      const position = field + '.courses[' + step + ']';
      if (typeof slug !== 'string' || !/^[\p{L}\p{M}\p{N}_-]+$/u.test(slug)) {
        warn(position + ' must be a slug without a domain or slash.');
        continue;
      }
      const card = courses.get(slug);
      if (!card) {
        warn(position + ': check the slug, publication and #course tag for ' + slug);
        continue;
      }
      const link = document.createElement('a');
      link.href = card.href;
      link.textContent = card.querySelector('h3')!.textContent;
      const item = document.createElement('li');
      item.append(link);
      list.append(item);
      // Missing days make the entire sum NaN.
      total += Number(card.querySelector<HTMLElement>('[data-days]')?.dataset.days);
    }
    const count = list.childElementCount;
    if (!count) continue;
    const column = document.createElement('section');
    column.append(label('h4', path.title));
    if (path.description?.trim()) column.append(label('p', path.description));
    let summary = count + (count === 1 ? ' workshop' : ' workshops');
    if (Number.isFinite(total)) summary += ' · ' + total + (total === 1 ? ' day' : ' days');
    column.append(label('strong', summary), list);
    branches.append(column);
  }
  if (branches.childElementCount) {
    root.querySelector<HTMLElement>('#pathways')!.hidden = false;
    root.querySelector<HTMLAnchorElement>('a[href="#pathways"]')!.hidden = false;
  }
}
