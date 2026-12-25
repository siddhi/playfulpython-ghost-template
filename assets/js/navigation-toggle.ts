/**
 * Navigation Toggle Manager
 * --------------------------
 * Handles navigation menu toggle functionality by managing body data-nav-open attribute.
 *
 * Features:
 * - Menu toggle using data-nav-toggle element
 * - Menu close using data-nav-close element
 * - Close menu on Escape key press
 * - Close menu when Ghost portal opens (signup/signin)
 * - Updates body data-nav-open attribute for menu state
 */

const selectors = {
  navToggle: '[data-nav-toggle]',
  navClose: '[data-nav-close]',
}

export class NavigationToggle {
  private navToggle: NodeListOf<HTMLElement>;
  private navClose: NodeListOf<HTMLElement>;
  
  constructor() {   
    this.navToggle = document.querySelectorAll(selectors.navToggle) as NodeListOf<HTMLElement>;
    this.navToggle.forEach(toggle => toggle.addEventListener('click', this.toggleNav));
    this.navClose = document.querySelectorAll(selectors.navClose) as NodeListOf<HTMLElement>;
    this.navClose.forEach(close => close.addEventListener('click', this.closeNav));
    
    document.addEventListener('keydown', this.handleKeydown);
    window.addEventListener('hashchange', this.closeNav);
  }

  private toggleNav = () => {
    document.body.dataset.navOpen = document.body.dataset.navOpen === 'true' ? 'false' : 'true';
  }

  private closeNav = () => {
    document.body.dataset.navOpen = 'false';
  }

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && document.body.dataset.navOpen === 'true') {
      this.closeNav();
    }
  }
}