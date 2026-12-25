/**
 * Table of Contents Web Component
 * -------------------------------
 * Automatically generates a table of contents from headings in the content area.
 * Highlights the current section based on scroll position.
 *
 * Features:
 * - Extracts h2-h6 headings from [data-content] element
 * - Generates hierarchical navigation
 * - Active state tracking on scroll
 * - Smooth scroll to sections
 * - GitHub-style "On this page" design
 *
 * Attributes:
 * - content-selector: CSS selector for content element (default: '[data-content]')
 * - title: Title for the TOC (default: 'On this page')
 *
 * Usage:
 * ```html
 * <table-of-contents></table-of-contents>
 * ```
 */

interface TocItem {
  id: string;
  text: string;
  level: number;
  element: HTMLElement;
}

export class TableOfContentsComponent extends HTMLElement {
  private contentElement: HTMLElement | null = null;
  private tocItems: TocItem[] = [];
  private observer: IntersectionObserver | null = null;
  private activeId: string = '';

  constructor() {
    super();
  }

  connectedCallback() {
    this.findContentElement();
    if (this.contentElement) {
      this.extractHeadings();
      if (this.tocItems.length > 0) {
        this.render();
        this.setupIntersectionObserver();
      } else {
        this.style.display = 'none';
      }
    } else {
      this.style.display = 'none';
    }
  }

  disconnectedCallback() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private findContentElement() {
    const selector = this.getAttribute('content-selector') || '[data-content]';
    this.contentElement = document.querySelector(selector);
  }

  private extractHeadings() {
    if (!this.contentElement) return;

    // Only extract h2 and h3 headings (Ghost limitation)
    const headings = this.contentElement.querySelectorAll('h2, h3');

    headings.forEach((heading, index) => {
      const element = heading as HTMLElement;
      let id = element.id;

      // Generate ID if not present
      if (!id) {
        id = `heading-${index}-${element.textContent?.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')}`;
        element.id = id;
      }

      const level = parseInt(element.tagName.substring(1));

      this.tocItems.push({
        id,
        text: element.textContent?.trim() || '',
        level,
        element
      });
    });
  }

  private render() {
    // Create nav element
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Table of contents');
    nav.innerHTML = this.renderList();

    // Append nav after any existing content (title)
    this.appendChild(nav);

    // Add click listeners
    this.querySelectorAll('a[data-id]').forEach(link => {
      link.addEventListener('click', this.handleLinkClick);
    });
  }

  private renderList(): string {
    if (this.tocItems.length === 0) return '';

    const listClass = this.getAttribute('list-class') || '';
    const h2Class = this.getAttribute('h2-class') || '';
    const h3Class = this.getAttribute('h3-class') || '';

    return `
      <ul class="${listClass}">
        ${this.tocItems.map(item => {
          // Apply h2-class for h2 headings, h3-class for h3 headings
          const itemClass = item.level === 2 ? h2Class : h3Class;
          return `
            <li>
              <a href="#${item.id}" class="${itemClass}" data-id="${item.id}">
                ${item.text}
              </a>
            </li>
          `;
        }).join('')}
      </ul>
    `;
  }

  private handleLinkClick = (event: Event) => {
    event.preventDefault();
    const link = event.currentTarget as HTMLAnchorElement;
    const targetId = link.getAttribute('data-id');

    if (targetId) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });

        // Update URL without jumping
        history.pushState(null, '', `#${targetId}`);

        // Update active state
        this.setActiveLink(targetId);
      }
    }
  };

  private setupIntersectionObserver() {
    const options = {
      rootMargin: '-80px 0px -80% 0px',
      threshold: 0
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.setActiveLink(entry.target.id);
        }
      });
    }, options);

    // Observe all heading elements
    this.tocItems.forEach(item => {
      this.observer?.observe(item.element);
    });
  }

  private setActiveLink(id: string) {
    if (this.activeId === id) return;

    this.activeId = id;

    // Remove data-active attribute from all links
    this.querySelectorAll('a[data-id]').forEach(link => {
      link.removeAttribute('data-active');
    });

    // Add data-active attribute to current link
    const activeLink = this.querySelector(`a[data-id="${id}"]`);
    if (activeLink) {
      activeLink.setAttribute('data-active', 'true');
    }
  }
}

if (!customElements.get('table-of-contents')) {
  customElements.define('table-of-contents', TableOfContentsComponent);
}
