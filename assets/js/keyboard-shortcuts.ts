/**
 * Keyboard Shortcuts Manager
 * --------------------------
 * Handles keyboard shortcuts for various site functionality.
 *
 * Features:
 * - Search activation with Cmd/Ctrl + K
 * - Platform-specific key bindings (Mac vs Windows/Linux)
 * - Focus management for search input
 * - Dynamic hint text updates based on platform
 */

const selectors = {
  search: '[data-ghost-search]',
  searchInput: '[data-ghost-search] input',
  searchHint: '[data-search-hint]'
}

export class KeyboardShortcuts {
  private searchElement: HTMLElement | null;
  private searchInput: HTMLInputElement | null;
  private searchHint: HTMLElement | null;
  private isMac: boolean;

  constructor() {
    this.searchElement = document.querySelector(selectors.search);
    this.searchInput = document.querySelector(selectors.searchInput);
    this.searchHint = document.querySelector(selectors.searchHint);
    this.isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;

    this.init();
  }

  private init(): void {
    // Update search hint text based on platform
    this.updateSearchHint();

    // Add keyboard event listener
    document.addEventListener('keydown', this.handleKeydown);
  }

  /**
   * Update search hint text to show correct key combination for platform
   */
  private updateSearchHint(): void {
    if (this.searchHint) {
      this.searchHint.textContent = this.isMac ? '⌘K' : 'Ctrl+K';
    }
  }

  /**
   * Handle keyboard shortcuts
   */
  private handleKeydown = (event: KeyboardEvent): void => {
    // Check for search shortcut (Cmd/Ctrl + K)
    if (event.key === 'k' || event.key === 'K') {
      const isModifierPressed = this.isMac ? event.metaKey : event.ctrlKey;

      if (isModifierPressed && this.searchInput) {
        event.preventDefault();
        this.activateSearch();
      }
    }

    // Handle Escape to blur search input
    if (event.key === 'Escape' && document.activeElement === this.searchInput) {
      this.searchInput?.blur();
    }
  }

  /**
   * Activate search functionality
   */
  private activateSearch(): void {
    if (this.searchInput) {
      // Focus the search input
      this.searchInput?.focus();

      // Select all text if there's any
      this.searchInput?.select();

      // Trigger a custom event that Ghost search can listen to
      if (this.searchElement) {
        const event = new CustomEvent('keyboard-search-activate', {
          bubbles: true,
          detail: { source: 'keyboard-shortcut' }
        });
        this.searchElement?.dispatchEvent(event);
      }
    }
  }

  /**
   * Get the current platform's search shortcut text
   */
  getSearchShortcut(): string {
    return this.isMac ? '⌘K' : 'Ctrl+K';
  }
}