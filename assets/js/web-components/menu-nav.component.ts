import { formatMenuNavItems, getValueByPath, getGridColumnsClass, MenuNavItem, MenuNavGroup as NavGroup } from './menu-nav.helpers';

/**
 * Menu Navigation Web Component
 * -----------------------------
 * A flexible custom element for rendering grouped navigation menus with customizable layout and styling.
 * 
 * Features:
 * - Organizes navigation into groups with optional headers
 * - Supports both horizontal grid and vertical flex layouts
 * - Responsive grid system (2 columns on mobile, adaptive on larger screens)
 * - External links automatically open in new tab
 * - Icon support via svg-icon component
 * - Customizable styling for headers, items, groups, and icons
 * 
 * Attributes:
 * - values-path: Path to navigation data in window object (e.g., "themeConfig.site.secondaryNavigation")
 * - nav-class: CSS classes for the navigation container (default: auto-generated based on orientation)
 * - item-class: CSS classes for direct nav link children (default: "text-base font-medium")
 * - group-class: CSS classes for each group container (default: "flex flex-col gap-y-1")
 * - group-header-class: CSS classes for group headers (default: "text-lg font-bold")
 * - group-item-class: CSS classes for navigation items within groups (default: "text-base font-medium")
 * - orientation: Layout orientation - "horizontal" or "vertical" (default: "vertical")
 * - icon-class: CSS classes for icons (default: "size-[1em]")
 * - show-external-icon: Whether to show external link icons (default: "false")
 * 
 * Usage:
 * ```html
 * <menu-nav
 *   values-path="themeConfig.site.secondaryNavigation"
 *   nav-class="custom-nav-container"
 *   item-class="text-sm hover:text-accent"
 *   group-class="space-y-2"
 *   group-header-class="text-xl font-semibold"
 *   group-item-class="text-sm hover:text-accent"
 *   orientation="horizontal"
 *   icon-class="w-5 h-5"
 *   show-external-icon="true">
 * </menu-nav>
 * ```
 * 
 * Data Structure:
 * Navigation data should be an array of objects with url, label, and optional icon properties.
 * Items with url="#" are treated as group headers.
 * Items with labels starting with "-" are grouped under the preceding group header.
 * Items without "-" prefix are treated as standalone items (unless they're group headers).
 */

type MenuNavOrientation = 'horizontal' | 'vertical';

export class MenuNav extends HTMLElement {
  private _items: (MenuNavItem | NavGroup)[] = [];
  private _navClass: string;
  private _itemClass: string;
  private _groupClass: string;
  private _groupHeaderClass: string;
  private _groupItemClass: string;
  private _orientation: MenuNavOrientation = 'vertical';
  private _iconClass: string;
  private _showExternalIcon: boolean;
  private _ariaLabel: string;

  constructor() {
    super();
    this._items = formatMenuNavItems(getValueByPath(this.getAttribute('values-path') || '', window));
    this._navClass = this.getAttribute('nav-class') || '';
    this._itemClass = this.getAttribute('item-class') || 'text-base font-medium';
    this._groupClass = this.getAttribute('group-class') || 'flex flex-col gap-y-1';
    this._groupHeaderClass = this.getAttribute('group-header-class') || 'text-lg font-bold';
    this._groupItemClass = this.getAttribute('group-item-class') || 'text-base font-medium';
    this._orientation = this.getAttribute('orientation') as MenuNavOrientation || 'vertical';
    this._iconClass = this.getAttribute('icon-class') || 'size-[1em]';
    this._showExternalIcon = this.getAttribute('show-external-icon') === 'true';
    this._ariaLabel = this.getAttribute('aria-label') || '';
  }

  connectedCallback() {
    this.render();
  }

  /**
   * Renders the navigation with groups and standalone items
   */
  render = () => {
    const defaultClassNames = this._orientation === 'horizontal'
      ? `grid gap-8 ${getGridColumnsClass(this._items.length)}`
      : `flex flex-col`;

    const classNames = `${defaultClassNames} ${this._navClass}`;

    const ariaLabelAttr = this._ariaLabel ? `aria-label="${this._ariaLabel}"` : '';

    this.innerHTML = `
      <nav role="navigation" class="${classNames}" ${ariaLabelAttr}>
        ${this._items.map(item => this.renderItem(item)).join('')}
      </nav>
    `;
  }

  /**
   * Renders a navigation item or group
   * @param {MenuNavItem | NavGroup} item - The item or group to render
   * @returns {string} HTML markup for the item/group
   */
  private renderItem = (item: MenuNavItem | NavGroup) => {
    // Check if it's a group (has 'items' property)
    if ('items' in item) {
      return this.renderGroup(item);
    } else {
      return this.renderNavigationItem(item);
    }
  }

  /**
   * Renders a single navigation group
   * @param {NavGroup} group - The group to render
   * @returns {string} HTML markup for the group
   */
  private renderGroup = (group: NavGroup) => {
    return `
      <div class="${this._groupClass}">
        ${group.title ? `<div class="${this._groupHeaderClass}">${group.title}</div>` : ''}
        ${group.items.map(item => this.renderGroupItem(item)).join('')}
      </div>
    `;
  }

  /**
   * Renders a navigation item (direct child of nav)
   * @param {MenuNavItem} item - The navigation item to render
   * @returns {string} HTML markup for the item
   */
  private renderNavigationItem = (item: MenuNavItem) => {
    const externalAttrs = item.isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
    const currentAttrs = item.isCurrent ? 'aria-current="page"' : '';

    return `
      <a href="${item.url}" class="flex items-center ${this._itemClass}" ${externalAttrs} ${currentAttrs}>
        ${item.icon ? `<svg-icon icon="${item.icon}" class="mr-1 ${this._iconClass}"></svg-icon>` : ''}
        ${item.label}
      </a>
    `;
  }

  /**
   * Renders a navigation item within a group
   * @param {MenuNavItem} item - The navigation item to render
   * @returns {string} HTML markup for the item
   */
  private renderGroupItem = (item: MenuNavItem) => {
    const externalAttrs = item.isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
    const currentAttrs = item.isCurrent ? 'aria-current="page"' : '';

    return `
      <a href="${item.url}" class="flex items-center ${this._groupItemClass}" ${externalAttrs} ${currentAttrs}>
        ${item.icon ? `<svg-icon icon="${item.icon}" class="mr-1 ${this._iconClass}"></svg-icon>` : ''}
        ${item.label}
      </a>
    `;
  }
}

// Register the custom element
if (!customElements.get('menu-nav')) {
  customElements.define('menu-nav', MenuNav);
} 