/**
 * SVG Icon Web Component
 * ------------------------------------
 * A minimalist component that renders an SVG icon.
 * 
 * Features:
 * - Simple icon rendering
 * - Customizable icon class
 * 
 * Attributes:
 * - class: CSS classes for the icon
 * - icon: The icon to render
 * 
 * Usage:
 * ```html
 * <svg-icon class="custom-icon-class" icon="custom-icon"></svg-icon>
 * ```
 */

const ICON_BASE_URL = 'https://cdn.jsdelivr.net/npm/lucide-static@0.539.0/icons/';

export class SvgIconComponent extends HTMLElement {
  private _iconClass: string;

  constructor() {
    super();
    this._iconClass = this.getAttribute('class') || '';
  }

  connectedCallback() {
    const iconName = this.getAttribute('icon');
    if (!iconName) return;
    
    this.innerHTML = `
      <svg 
        class="${this._iconClass}" 
        width="1em" 
        height="1em"
        style="background: currentColor; -webkit-mask-image:url(${ICON_BASE_URL}${iconName}.svg);-webkit-mask-repeat:no-repeat;-webkit-mask-position:center;mask-image:url(${ICON_BASE_URL}${iconName}.svg);mask-repeat:no-repeat;mask-position:center;mask-size:100%">
      </svg>
    `;
  }
}

// Register the custom element
if (!customElements.get('svg-icon')) {
  customElements.define('svg-icon', SvgIconComponent);
} 