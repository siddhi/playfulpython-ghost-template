/*
  Dialog Manager
  --------------
  Handles native <dialog> element with hash navigation.
  Opens/closes dialogs based on URL hash without page jumps.
*/

export class DialogManager {
  constructor() {
    this.init();
  }

  private init(): void {
    // Handle hash-triggered dialog opening
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement;

      if (link && link.hash) {
        const hash = link.hash.substring(1);
        const dialog = document.getElementById(`${hash}-dialog`) as HTMLDialogElement;

        if (dialog && dialog.tagName === 'DIALOG') {
          e.preventDefault();
          dialog.showModal();
        }
      }
    });

    // Close dialog on backdrop click
    document.addEventListener('click', (e) => {
      const dialog = (e.target as HTMLElement).closest('dialog') as HTMLDialogElement;
      if (dialog && e.target === dialog) {
        dialog.close();
      }
    });

    // Handle close button clicks
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const closeButton = target.closest('[data-dialog-close]');

      if (closeButton) {
        const dialog = closeButton.closest('dialog') as HTMLDialogElement;
        if (dialog) {
          e.preventDefault();
          dialog.close();
        }
      }
    });

    // Clean up hash when dialog closes
    document.querySelectorAll('dialog').forEach(dialog => {
      dialog.addEventListener('close', () => {
        if (window.location.hash) {
          history.replaceState(null, null, ' ');
        }
      });
    });
  }
}
