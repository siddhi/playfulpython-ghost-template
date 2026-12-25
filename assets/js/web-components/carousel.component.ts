/**
 * Carousel Web Component
 * ----------------------
 * A flexible carousel component based on Blossom Carousel with navigation support.
 *
 * Features:
 * - Native scroll-first approach with enhanced drag support
 * - Lazy loading on fine pointer devices (0kb on touch devices)
 * - Three named slots: content, prev, next
 * - Automatic navigation button event handling
 * - RTL support (automatically detects from HTML dir attribute)
 * - Smart disabled states (prev disabled at start, next disabled at end)
 *
 * Attributes:
 * - class: CSS classes for the carousel component
 * - lazy: Enable lazy loading (default: true)
 *
 * Usage:
 * ```html
 * <!-- With buttons -->
 * <carousel-component class="my-carousel">
 *   <button slot="prev" class="btn disabled:opacity-50 disabled:cursor-not-allowed">←</button>
 *   <div slot="content" class="flex gap-4 overflow-x-auto">
 *     <div class="carousel-item">Item 1</div>
 *   </div>
 *   <button slot="next" class="btn disabled:opacity-50 disabled:cursor-not-allowed">→</button>
 * </carousel-component>
 *
 * <!-- With divs (use .disabled class or [data-disabled] for styling) -->
 * <carousel-component class="my-carousel">
 *   <div slot="prev" class="nav-btn disabled:opacity-0 [&.disabled]:opacity-0">←</div>
 *   <div slot="content" class="flex gap-4 overflow-x-auto">
 *     <div class="carousel-item">Item 1</div>
 *   </div>
 *   <div slot="next" class="nav-btn disabled:opacity-0 [&.disabled]:opacity-0">→</div>
 * </carousel-component>
 * ```
 */

import { Blossom } from '@blossom-carousel/core';

export class CarouselComponent extends HTMLElement {
  private blossom: any = null;
  private contentElement: HTMLElement | null = null;
  private prevButton: HTMLElement | null = null;
  private nextButton: HTMLElement | null = null;
  private isLazy: boolean;
  private isRTL: boolean;

  constructor() {
    super();
    this.isLazy = this.getAttribute('lazy') !== 'false';
    this.isRTL = document.documentElement.getAttribute('dir') === 'rtl';
  }

  connectedCallback() {
    this.render();
    // Set initial disabled state immediately to prevent flash
    this.setInitialState();
    this.init();
  }

  disconnectedCallback() {
    this.destroy();
  }

  /**
   * Render the carousel structure with slots
   */
  private render(): void {
    const prevSlot = this.querySelector('[slot="prev"]');
    const contentSlot = this.querySelector('[slot="content"]');
    const nextSlot = this.querySelector('[slot="next"]');

    this.innerHTML = `
      ${prevSlot ? prevSlot.outerHTML : ''}
      ${contentSlot ? contentSlot.outerHTML : ''}
      ${nextSlot ? nextSlot.outerHTML : ''}
    `;

    // Get references to the rendered elements
    this.contentElement = this.querySelector('[slot="content"]');
    this.prevButton = this.querySelector('[slot="prev"]');
    this.nextButton = this.querySelector('[slot="next"]');
  }

  /**
   * Set initial disabled state to prevent flash
   */
  private setInitialState(): void {
    // Assume we start at the beginning, so disable prev button
    if (this.prevButton) {
      this.prevButton.setAttribute('disabled', '');
      this.prevButton.setAttribute('data-disabled', 'true');
      this.prevButton.classList.add('disabled');
    }

    // Enable next button initially (will be corrected by updateNavigationState if needed)
    if (this.nextButton) {
      this.nextButton.removeAttribute('disabled');
      this.nextButton.removeAttribute('data-disabled');
      this.nextButton.classList.remove('disabled');
    }
  }

  /**
   * Initialize the carousel
   */
  private async init(): Promise<void> {
    if (!this.contentElement) return;

    // Lazy load on fine pointer devices only
    if (this.isLazy) {
      const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!hasFinePointer) {
        this.setupFallbackNavigation();
        return;
      }
    }

    try {
      // Initialize Blossom carousel with RTL support
      this.blossom = Blossom(this.contentElement);

      // Apply RTL direction to content element if needed
      if (this.isRTL && this.contentElement) {
        this.contentElement.setAttribute('dir', 'rtl');
      }

      await this.blossom.init();

      // Setup navigation
      this.setupNavigation();
      this.setupScrollTracking();
      this.updateNavigationState();
    } catch (error) {
      console.warn('Carousel initialization failed, falling back to native scroll:', error);
      this.setupFallbackNavigation();
      this.setupScrollTracking();
      this.updateNavigationState();
    }
  }

  /**
   * Setup navigation button event handlers
   */
  private setupNavigation(): void {
    if (this.prevButton) {
      this.prevButton.addEventListener('click', this.handlePrevClick);
    }

    if (this.nextButton) {
      this.nextButton.addEventListener('click', this.handleNextClick);
    }
  }

  /**
   * Setup fallback navigation using native scroll
   */
  private setupFallbackNavigation(): void {
    if (!this.contentElement) return;

    if (this.prevButton) {
      this.prevButton.addEventListener('click', this.handlePrevClickFallback);
    }

    if (this.nextButton) {
      this.nextButton.addEventListener('click', this.handleNextClickFallback);
    }
  }

  /**
   * Setup scroll tracking for navigation state
   */
  private setupScrollTracking(): void {
    if (!this.contentElement) return;

    // Use throttled scroll listener for performance
    let scrollTimeout: number;
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        this.updateNavigationState();
      }, 100);
    };

    this.contentElement.addEventListener('scroll', handleScroll, { passive: true });

    // Also listen for resize events to update state when content changes
    window.addEventListener('resize', () => this.updateNavigationState());
  }

  /**
   * Update navigation button disabled states
   */
  private updateNavigationState(): void {
    if (!this.contentElement || !this.prevButton || !this.nextButton) return;

    const { scrollLeft, scrollWidth, clientWidth } = this.contentElement;

    // Check if at start (accounting for RTL)
    const isAtStart = this.isRTL
      ? scrollLeft >= 0  // RTL: scrollLeft is 0 or positive when at start
      : scrollLeft <= 0; // LTR: scrollLeft is 0 or negative when at start

    // Check if at end (accounting for RTL and browser differences)
    const isAtEnd = this.isRTL
      ? Math.abs(scrollLeft) >= scrollWidth - clientWidth - 1 // RTL: scrollLeft is negative
      : scrollLeft >= scrollWidth - clientWidth - 1;          // LTR: scrollLeft is positive

    // Update disabled attributes/classes
    if (isAtStart) {
      this.prevButton.setAttribute('disabled', '');
      this.prevButton.setAttribute('data-disabled', 'true');
      this.prevButton.classList.add('disabled');
    } else {
      this.prevButton.removeAttribute('disabled');
      this.prevButton.removeAttribute('data-disabled');
      this.prevButton.classList.remove('disabled');
    }

    if (isAtEnd) {
      this.nextButton.setAttribute('disabled', '');
      this.nextButton.setAttribute('data-disabled', 'true');
      this.nextButton.classList.add('disabled');
    } else {
      this.nextButton.removeAttribute('disabled');
      this.nextButton.removeAttribute('data-disabled');
      this.nextButton.classList.remove('disabled');
    }
  }

  /**
   * Check if an element is disabled
   */
  private isElementDisabled(element: HTMLElement | null): boolean {
    if (!element) return true;

    return element.hasAttribute('disabled') ||
           element.hasAttribute('data-disabled') ||
           element.classList.contains('disabled');
  }

  /**
   * Handle previous button click
   */
  private handlePrevClick = (): void => {
    if (this.isElementDisabled(this.prevButton)) return;

    if (this.blossom && this.blossom.prev) {
      this.blossom.prev();
    } else {
      this.handlePrevClickFallback();
    }

    // Update state after a short delay to account for smooth scrolling
    setTimeout(() => this.updateNavigationState(), 50);
  }

  /**
   * Handle next button click
   */
  private handleNextClick = (): void => {
    if (this.isElementDisabled(this.nextButton)) return;

    if (this.blossom && this.blossom.next) {
      this.blossom.next();
    } else {
      this.handleNextClickFallback();
    }

    // Update state after a short delay to account for smooth scrolling
    setTimeout(() => this.updateNavigationState(), 50);
  }

  /**
   * Fallback previous navigation using native scroll
   */
  private handlePrevClickFallback = (): void => {
    if (!this.contentElement) return;

    const scrollAmount = this.contentElement.clientWidth * 0.8;
    // In RTL, previous means scroll right (positive), in LTR it means scroll left (negative)
    const direction = this.isRTL ? scrollAmount : -scrollAmount;

    this.contentElement.scrollBy({
      left: direction,
      behavior: 'smooth'
    });
  }

  /**
   * Fallback next navigation using native scroll
   */
  private handleNextClickFallback = (): void => {
    if (!this.contentElement) return;

    const scrollAmount = this.contentElement.clientWidth * 0.8;
    // In RTL, next means scroll left (negative), in LTR it means scroll right (positive)
    const direction = this.isRTL ? -scrollAmount : scrollAmount;

    this.contentElement.scrollBy({
      left: direction,
      behavior: 'smooth'
    });
  }

  /**
   * Destroy the carousel and cleanup
   */
  private destroy(): void {
    if (this.blossom && this.blossom.destroy) {
      this.blossom.destroy();
      this.blossom = null;
    }

    // Remove event listeners
    if (this.prevButton) {
      this.prevButton.removeEventListener('click', this.handlePrevClick);
      this.prevButton.removeEventListener('click', this.handlePrevClickFallback);
    }

    if (this.nextButton) {
      this.nextButton.removeEventListener('click', this.handleNextClick);
      this.nextButton.removeEventListener('click', this.handleNextClickFallback);
    }
  }

  /**
   * Get the carousel instance (for external control)
   */
  public getCarouselInstance(): any {
    return this.blossom;
  }
}

// Register the custom element
if (!customElements.get('carousel-component')) {
  customElements.define('carousel-component', CarouselComponent);
}