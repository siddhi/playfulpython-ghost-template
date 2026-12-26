// Ghost mounts same-origin frames on demand. Leave checkout and unrelated embeds alone.
const portalStyle = document.querySelector<HTMLScriptElement>('script[data-portal-style]')?.dataset.portalStyle;
const frames = 'iframe[title="portal-popup"],iframe[title="portal-notification"],iframe[title="portal-trigger"]';

function mountPortalStyles(href: string) {
  let opener: HTMLAnchorElement | null = null;
  let open = false;
  const watched = new WeakSet<HTMLIFrameElement>();

  function apply(frame: HTMLIFrameElement) {
    const doc = frame.contentDocument;
    if (!doc?.head) return;
    doc.documentElement.dataset.colorScheme = document.documentElement.dataset.colorScheme || 'light';
    if (!doc.head.querySelector('link[data-review-portal]')) {
      const link = doc.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.reviewPortal = '';
      doc.head.append(link);
      // Imported cover URLs can be missing. Keep the rest of the share card.
      doc.addEventListener('error', event => {
        const image = event.target as HTMLImageElement | null;
        if (image?.matches?.('img.gh-portal-share-preview-image')) image.hidden = true;
      }, true);
      const preview = doc.querySelector<HTMLImageElement>('img.gh-portal-share-preview-image');
      if (preview?.complete && !preview.naturalWidth) preview.hidden = true;
    }
  }

  function sync() {
    let popup = false;
    for (const frame of document.querySelectorAll<HTMLIFrameElement>(frames)) {
      if (frame.title === 'portal-popup') popup = true;
      if (!watched.has(frame)) {
        watched.add(frame);
        frame.addEventListener('load', () => apply(frame));
      }
      apply(frame);
    }
    if (open && !popup) {
      if (document.activeElement === document.body) opener?.focus();
      opener = null;
    }
    open = popup;
  }

  document.addEventListener('click', event => {
    if (!open && event.target instanceof Element) {
      opener = event.target.closest<HTMLAnchorElement>('a[href^="#/portal/"]');
    }
  }, true);
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-color-scheme'],
  });
  new MutationObserver(changes => {
    if (changes.some(change => [...change.addedNodes, ...change.removedNodes].some(node =>
      node instanceof Element && (node.matches(frames) || node.querySelector(frames))
    ))) sync();
  }).observe(document.body, { childList: true, subtree: true });
  sync();
}

if (portalStyle) mountPortalStyles(portalStyle);
