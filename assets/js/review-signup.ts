// Ghost owns delivery and sets the loading, error and success classes.
for (const signup of document.querySelectorAll<HTMLFormElement>('#newsletter form[data-members-form], .member-form')) {
  const submit = signup.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const syncState = () => {
    const busy = signup.classList.contains('loading');
    submit.disabled = busy || signup.classList.contains('success');
    signup.setAttribute('aria-busy', String(busy));
  };
  new MutationObserver(syncState).observe(signup, { attributes: true, attributeFilter: ['class'] });
  syncState();
  if (signup.matches('.member-form')) {
    // Portal listens on the form. Cancel native submission even if Portal failed to load.
    signup.addEventListener('submit', event => {
      event.preventDefault();
      setTimeout(() => {
        signup.querySelector<HTMLElement>('.member-unavailable')!.hidden =
          signup.matches('.loading, .success, .error');
      }, 0);
    });
  }
  signup.addEventListener('submit', event => {
    if (submit.disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}

// Ghost 6 exposes paid plans in @member.subscriptions, but newsletter
// membership is available only from the signed-in reader's account.
const issue = document.querySelector<HTMLElement>('[data-review-issue]');
if (issue) {
  fetch('/members/api/member/', { credentials: 'same-origin', cache: 'no-store' })
    .then(response => response.ok ? response.json() : null)
    .then(member => {
      if (member?.newsletters?.some((list: { name: string }) => list.name === issue.dataset.reviewIssue)) {
        issue.hidden = false;
      }
    })
    .catch(() => {
      // The server-rendered preferences link remains usable if status is unknown.
    });
}
