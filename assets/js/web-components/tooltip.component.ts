import throttle from '../lib/throttle';

/**
 * Tooltip Web Component
 * --------------------
 * A component to display information on hover or click.
 *
 * Features:
 * - Trigger on hover or click.
 * - Position tooltip at top, bottom, left, or right.
 * - Align tooltip to start, center, or end of the trigger element.
 * - Customizable offset distance from trigger element.
 * - Automatically flips direction to stay within the viewport.
 * - Accessible with ARIA attributes.
 * - Sets data-ready="true" when component is ready.
 *
 * Attributes:
 * - direction: 'top' | 'bottom' | 'left' | 'right' (default: 'top')
 * - align: 'start' | 'center' | 'end' (default: 'center')
 * - trigger: 'hover' | 'click' (default: 'hover')
 * - offset: number in pixels (default: 8)
 * - data-ready: automatically set to "true" when component is ready
 *
 * Usage:
 * ```html
 * <tooltip-component direction="top" align="center" trigger="hover" offset="12">
 *   <button slot="trigger">Hover over me</button>
 *   <div slot="content">Tooltip content</div>
 * </tooltip-component>
 *
 * <tooltip-component direction="bottom" align="start" trigger="click" offset="4">
 *   <button slot="trigger">Click me</button>
 *   <div slot="content">
 *     <h4>Tooltip with HTML</h4>
 *     <p>This is some more detailed content.</p>
 *   </div>
 * </tooltip-component>
 * ```
 */

export class TooltipComponent extends HTMLElement {
  private triggerSlot: HTMLSlotElement | null = null;
  private tooltipContent: HTMLElement | null = null;
  private triggerElement: HTMLElement | null = null;
  private readonly contentId = `tooltip-content-${crypto.randomUUID()}`;
  
  private isOpen: boolean = false;
  private throttledPositionRecalculator: () => void;
  private mouseIsDown: boolean = false;

  static get observedAttributes() {
    return ['direction', 'align', 'trigger', 'offset', 'arrow'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    this.throttledPositionRecalculator = throttle(() => {
      if (this.isOpen) {
        this.positionTooltip();
      }
    }, 100);
  }

  connectedCallback() {
    this.render();
    this.setupInitialState();
    this.setupEventListeners();
          window.addEventListener('resize', this.throttledPositionRecalculator);
        this.setAttribute('data-ready', 'true');
  }
  
  disconnectedCallback() {
      this.removeEventListeners()
      window.removeEventListener('resize', this.throttledPositionRecalculator);
      this.removeAttribute('data-ready');
  }

  private render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          position: relative;
          box-sizing: border-box;
        }

        .tooltip-content {
          position: absolute;
          z-index: 1000;
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.1s ease-out, visibility 0s linear 0.1s;
          box-sizing: border-box;
        }

        .tooltip-content::before {
          content: '';
          position: absolute;
          inset: -${parseInt(this.getAttribute('offset') || '8', 10) + 2}px;
          pointer-events: all !important;
          z-index: -1;
        }

        .tooltip-content[aria-hidden="false"] {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
          transition: opacity 0.1s ease-out, visibility 0s linear 0s;
        }
      </style>

      <slot name="trigger"></slot>
      <div 
        class="tooltip-content" 
        part="content"
        id="${this.contentId}"
        role="tooltip"
        aria-hidden="true"
      >
        <slot name="content"></slot>
      </div>
    `;

    this.triggerSlot = this.shadowRoot.querySelector('slot[name="trigger"]');
    this.tooltipContent = this.shadowRoot.querySelector<HTMLElement>('.tooltip-content');
  }

  private setupInitialState() {
    if (!this.triggerSlot) return;

    // Get the actual trigger element
    const triggerElements = this.triggerSlot.assignedElements({ flatten: true });
    this.triggerElement = triggerElements.length > 0 ? (triggerElements[0] as HTMLElement) : this;
    this.triggerElement.setAttribute('aria-describedby', this.contentId);
    this.triggerElement.setAttribute('aria-expanded', 'false');
  }

  private setupEventListeners() {
    if (!this.triggerElement) return;

    const triggerAction = this.getAttribute('trigger') || 'hover';

    if (triggerAction === 'click') {
      this.triggerElement.addEventListener('mousedown', this.handleMouseDown);
      this.triggerElement.addEventListener('mouseup', this.handleMouseUp);
      this.triggerElement.addEventListener('focus', this.handleFocus);
      this.triggerElement.addEventListener('click', this.toggle);
    } else { // hover
      this.triggerElement.addEventListener('focus', this.show);
      this.triggerElement.addEventListener('mouseenter', this.show);
      this.addEventListener('mouseleave', this.hide);
      this.addEventListener('focusout', this.handleFocusOut);
    }

    document.addEventListener('keydown', this.handleKeyDown);
  }
  
  private removeEventListeners() {
      if (!this.triggerElement) return;

      this.triggerElement.removeEventListener('click', this.toggle);
      this.triggerElement.removeEventListener('mouseenter', this.show);
      this.removeEventListener('mouseleave', this.hide);
      this.triggerElement.removeEventListener('focus', this.show);
      this.triggerElement.removeEventListener('focus', this.handleFocus);
      this.removeEventListener('focusout', this.handleFocusOut);
      this.triggerElement.removeEventListener('mousedown', this.handleMouseDown);
      this.triggerElement.removeEventListener('mouseup', this.handleMouseUp);
      
      this.triggerElement.removeAttribute('aria-describedby');
      this.triggerElement.removeAttribute('aria-expanded');

      document.removeEventListener('keydown', this.handleKeyDown);
      document.removeEventListener('click', this.handleClickOutside);
  }
  
  private handleMouseDown = () => { this.mouseIsDown = true; };
  private handleMouseUp = () => { this.mouseIsDown = false; };
  private handleFocus = () => {
    if (!this.mouseIsDown) {
      this.show();
    }
  };

  private handleFocusOut = (event: FocusEvent) => {
    if (!this.contains(event.relatedTarget as Node)) {
      this.hide();
    }
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    if (this.isOpen && event.key === 'Escape') {
      if (this.isFocusInsideContent()) {
        this.triggerElement?.focus();
      }
      this.hide();
    }
  }
  
  private handleClickOutside = (event: MouseEvent) => {
    if (this.isOpen && !this.contains(event.target as Node)) {
      this.hide();
    }
  }

  private isFocusInsideContent(): boolean {
    const contentSlot = this.shadowRoot?.querySelector('slot[name="content"]') as HTMLSlotElement | null;
    if (!contentSlot) return false;

    const assignedElements = contentSlot.assignedElements({ flatten: true });
    const activeElement = document.activeElement;
    if (!activeElement) return false;

    for (const element of assignedElements) {
      if (element === activeElement || element.contains(activeElement)) {
        return true;
      }
    }
    return false;
  }

  private show = () => {
    if (this.isOpen || !this.tooltipContent || !this.triggerElement) return;
    
    this.isOpen = true;
    this.tooltipContent.setAttribute('aria-hidden', 'false');
    this.triggerElement.setAttribute('aria-expanded', 'true');
    
    requestAnimationFrame(() => {
      this.positionTooltip();
    });
    
    document.addEventListener('click', this.handleClickOutside, true);
  };

  private hide = () => {
    if (!this.isOpen || !this.tooltipContent) return;
    
    this.isOpen = false;
    this.tooltipContent.setAttribute('aria-hidden', 'true');
    this.triggerElement?.setAttribute('aria-expanded', 'false');
    
    document.removeEventListener('click', this.handleClickOutside, true);
  };
  
  private toggle = (event: Event) => {
    event.stopPropagation();
    this.isOpen ? this.hide() : this.show();
  };

  private positionTooltip() {
    if (!this.triggerElement || !this.tooltipContent || !this.isOpen) return;

    const triggerRect = this.triggerElement.getBoundingClientRect();
    const hostRect = this.getBoundingClientRect();
    const tooltipRect = this.tooltipContent.getBoundingClientRect();
    const offset = parseInt(this.getAttribute('offset') || '8', 10);

    let direction = this.getAttribute('direction') || 'top';
    const initialAlign = this.getAttribute('align') || 'center';

    const getViewportPosition = (dir: string, currentAlign: string) => {
      let top = 0;
      let left = 0;

      const alignY = () => {
        switch (currentAlign) {
          case 'start': return triggerRect.top;
          case 'end': return triggerRect.bottom - tooltipRect.height;
          default: return triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
        }
      };
      const alignX = () => {
        switch (currentAlign) {
          case 'start': return triggerRect.left;
          case 'end': return triggerRect.right - tooltipRect.width;
          default: return triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
        }
      };

      switch (dir) {
        case 'top':
          top = triggerRect.top - tooltipRect.height - offset;
          left = alignX();
          break;
        case 'bottom':
          top = triggerRect.bottom + offset;
          left = alignX();
          break;
        case 'left':
          top = alignY();
          left = triggerRect.left - tooltipRect.width - offset;
          break;
        case 'right':
          top = alignY();
          left = triggerRect.right + offset;
          break;
      }
      return { top, left };
    };
    
    // 1. Find the best alignment based on user-defined cascade.
    const alignmentOrders = {
      start: ['start', 'center', 'end'],
      center: ['center', 'start', 'end'],
      end: ['end', 'center', 'start'],
    };
    const preferredAlignOrder = alignmentOrders[initialAlign] || alignmentOrders.center;

    let align = preferredAlignOrder[preferredAlignOrder.length - 1]; // Default to last resort
    for (const currentAlign of preferredAlignOrder) {
      const testPos = getViewportPosition(direction, currentAlign);
      const isHorizontal = direction === 'top' || direction === 'bottom';
      
      const overflowsLeft = testPos.left < 0;
      const overflowsRight = testPos.left + tooltipRect.width > window.innerWidth;
      const overflowsTop = testPos.top < 0;
      const overflowsBottom = testPos.top + tooltipRect.height > window.innerHeight;

      if (isHorizontal) {
        if (!overflowsLeft && !overflowsRight) {
          align = currentAlign;
          break; 
        }
      } else { // Vertical check
        if (!overflowsTop && !overflowsBottom) {
          align = currentAlign;
          break;
        }
      }
    }

    // 2. With the best alignment, check if direction needs to flip.
    let pos = getViewportPosition(direction, align);
    if (direction === 'top' && pos.top < 0) {
      direction = 'bottom';
    } else if (direction === 'bottom' && pos.top + tooltipRect.height > window.innerHeight) {
      direction = 'top';
    } else if (direction === 'left' && pos.left < 0) {
      direction = 'right';
    } else if (direction === 'right' && pos.left + tooltipRect.width > window.innerWidth) {
      direction = 'left';
    }

    // 3. Get final position with optimal settings.
    pos = getViewportPosition(direction, align);

    // 4. Final boundary check to ensure it's always on screen.
    if (pos.left < 0) pos.left = 0;
    if (pos.left + tooltipRect.width > window.innerWidth) pos.left = window.innerWidth - tooltipRect.width;
    if (pos.top < 0) pos.top = 0;
    if (pos.top + tooltipRect.height > window.innerHeight) pos.top = window.innerHeight - tooltipRect.height;

    const finalTop = pos.top - hostRect.top;
    const finalLeft = pos.left - hostRect.left;
    
    this.tooltipContent.style.top = `${finalTop}px`;
    this.tooltipContent.style.left = `${finalLeft}px`;
    
    if (this.getAttribute('arrow') === 'true') {
      this.dataset.arrowDirection = direction;
      this.positionArrow(direction);
    } else {
      delete this.dataset.arrowDirection;
      this.style.setProperty('--arrow-top', 'initial');
      this.style.setProperty('--arrow-left', 'initial');
    }
  }

  private positionArrow(direction: string) {
    if (!this.triggerElement || !this.tooltipContent) return;

    const triggerRect = this.triggerElement.getBoundingClientRect();
    const tooltipRect = this.tooltipContent.getBoundingClientRect();
    
    let arrowTop = 0;
    let arrowLeft = 0;

    switch (direction) {
        case 'top':
            arrowTop = tooltipRect.height;
            arrowLeft = (triggerRect.left + triggerRect.width / 2) - tooltipRect.left;
            break;
        case 'bottom':
            arrowTop = 0;
            arrowLeft = (triggerRect.left + triggerRect.width / 2) - tooltipRect.left;
            break;
        case 'left':
            arrowTop = (triggerRect.top + triggerRect.height / 2) - tooltipRect.top;
            arrowLeft = tooltipRect.width;
            break;
        case 'right':
            arrowTop = (triggerRect.top + triggerRect.height / 2) - tooltipRect.top;
            arrowLeft = 0;
            break;
    }

    this.style.setProperty('--arrow-top', `${arrowTop}px`);
    this.style.setProperty('--arrow-left', `${arrowLeft}px`);
  }
}

if (!customElements.get('tooltip-component')) {
  customElements.define('tooltip-component', TooltipComponent);
} 