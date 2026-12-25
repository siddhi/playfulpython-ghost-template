/**
 * Copy Button Web Component
 * -------------------------
 * A button that copies a given text value to the clipboard when clicked.
 * It can display as icon-only with tooltip or with inline text.
 *
 * Features:
 * - Copies the text provided in the `value` attribute.
 * - Shows an icon in the button and optionally inline text.
 * - Displays a descriptive label in a tooltip on hover/focus (can be hidden).
 * - Temporarily switches to a "copied" state with a different icon and label upon success.
 * - The duration of the success state is configurable.
 *
 * Attributes:
 * - value: The string to be copied to the clipboard.
 * - label: The text displayed in the tooltip by default.
 * - label-copied: The text displayed in the tooltip after a successful copy.
 * - inline-text: Optional text to display inline next to the icon (e.g., "Copy link").
 * - inline-text-copied: Optional text to display inline after successful copy (e.g., "Copied!").
 * - icon: The name of the icon to display in the button by default.
 * - icon-copied: The name of the icon to display after a successful copy.
 * - success-duration: The time in milliseconds to show the copied state (default: 2000).
 * - button-class: CSS classes to apply to the internal button div.
 * - icon-class: CSS classes to apply to the icon span.
 * - icon-wrapper-class: Optional CSS classes to apply to a wrapper div around the icon.
 * - text-class: CSS classes to apply to the inline text span.
 * - tooltip-content-class: CSS classes to apply to the tooltip's content div.
 *
 * Usage:
 * ```html
 * <!-- Icon-only with tooltip -->
 * <copy-button
 *   value="Text to copy"
 *   label="Copy to clipboard"
 *   icon="copy"
 *   label-copied="Copied!"
 *   icon-copied="ok"
 *   icon-class="scale-115"
 *   button-class="custom-button-class"
 *   tooltip-content-class="custom-tooltip-class"
 * >
 * </copy-button>
 *
 * <!-- With inline text -->
 * <copy-button
 *   value="https://example.com"
 *   inline-text="Copy link"
 *   inline-text-copied="Copied!"
 *   icon="link"
 *   icon-copied="ok"
 *   button-class="flex items-center gap-2"
 *   tooltip-content-class="hidden"
 * >
 * </copy-button>
 * ```
 */

export class CopyButtonComponent extends HTMLElement {
  private button: HTMLDivElement | null = null;
  private iconEl: HTMLElement | null = null;
  private textEl: HTMLElement | null = null;
  private tooltipContentEl: HTMLElement | null = null;
  private successTimer: number | undefined;

  constructor() {
    super();
  }

  connectedCallback() {
    this.render();

    this.button = this.querySelector('[role="button"]') as HTMLDivElement;
    this.iconEl = this.querySelector('.icon') as HTMLElement;
    this.textEl = this.querySelector('.inline-text') as HTMLElement;
    this.tooltipContentEl = this.querySelector('.tooltip-content') as HTMLElement;

    this.updateState(
      this.getAttribute('label'),
      this.getAttribute('icon'),
      this.getAttribute('inline-text')
    );
    this.setupEventListeners();
  }

  disconnectedCallback() {
    this.removeEventListeners();
    clearTimeout(this.successTimer);
  }

  private render() {
    this.style.display = 'inline-flex';
    this.style.cursor = 'pointer';

    const buttonClass = this.getAttribute('button-class') || '';
    const iconClass = this.getAttribute('icon-class') || '';
    const iconWrapperClass = this.getAttribute('icon-wrapper-class') || '';
    const textClass = this.getAttribute('text-class') || '';
    const tooltipContentClass = this.getAttribute('tooltip-content-class') || '';
    const hasInlineText = this.hasAttribute('inline-text');
    const hasIconWrapper = this.hasAttribute('icon-wrapper-class');

    const iconHtml = hasIconWrapper
      ? `<div class="${iconWrapperClass}"><div class="icon ${iconClass}" part="icon" aria-hidden="true"></div></div>`
      : `<div class="icon ${iconClass}" part="icon" aria-hidden="true"></div>`;

    this.innerHTML = `
      <tooltip-component part="tooltip" direction="top" align="center" arrow="true" class="w-full">
        <div slot="trigger" part="button" role="button" tabindex="0" class="${buttonClass}">
          ${iconHtml}
          ${hasInlineText ? `<span class="inline-text ${textClass}" part="text"></span>` : ''}
        </div>
        <div slot="content" class="tooltip-content ${tooltipContentClass}" part="tooltip-content"></div>
      </tooltip-component>
    `;
  }

  private setupEventListeners() {
    this.button?.addEventListener('click', this.handleCopy);
    this.button?.addEventListener('keydown', this.handleKeyDown);
  }

  private removeEventListeners() {
    this.button?.removeEventListener('click', this.handleCopy);
    this.button?.removeEventListener('keydown', this.handleKeyDown);
  }
  
  private handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.handleCopy();
    }
  }

  private handleCopy = async () => {
    const value = this.getAttribute('value');
    if (!value) {
      console.error('CopyButton: "value" attribute is missing.');
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      this.showSuccessState();
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  private showSuccessState() {
    const copiedLabel = this.getAttribute('label-copied');
    const copiedIcon = this.getAttribute('icon-copied');
    const copiedText = this.getAttribute('inline-text-copied');
    const defaultLabel = this.getAttribute('label');
    const defaultIcon = this.getAttribute('icon');
    const defaultText = this.getAttribute('inline-text');
    const duration = parseInt(this.getAttribute('success-duration') || '1500', 10);

    this.button?.setAttribute('data-copied', 'true');
    this.updateState(copiedLabel, copiedIcon, copiedText);

    clearTimeout(this.successTimer);
    this.successTimer = window.setTimeout(() => {
      this.button?.removeAttribute('data-copied');
      this.updateState(defaultLabel, defaultIcon, defaultText);
    }, duration);
  }

  private updateState(label: string | null, icon: string | null, inlineText: string | null = null) {
    if (this.tooltipContentEl) {
      this.tooltipContentEl.textContent = label || '';
    }

    if (this.iconEl) {
      if (icon) {
        this.iconEl.setAttribute('data-icon', icon);
        this.iconEl.style.display = '';
      } else {
        this.iconEl.style.display = 'none';
      }
    }

    if (this.textEl) {
      this.textEl.textContent = inlineText || '';
    }
  }
}

if (!customElements.get('copy-button')) {
  customElements.define('copy-button', CopyButtonComponent);
} 