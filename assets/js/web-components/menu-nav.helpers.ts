import { GhostNavigationItem } from "../config";

// Type definitions
export type MenuNavItem = {
  icon?: string;
  label: string;
  url: string;
  isExternal: boolean;
  isCurrent: boolean;
}

export type MenuNavGroup = {
  title: string;
  items: MenuNavItem[];
}

/**
 * Get a value from an object by path string
 * @param {string} pathString - The path string to the value
 * @param {any} object - The object to get the value from
 * @returns {any} The value
 */
export function getValueByPath(pathString: string, object: any = window) {
  const keys = pathString.split('.');
  let current = object;
  for (let i = 0; i < keys.length; i++) {
    if (current === undefined || current === null || !current.hasOwnProperty(keys[i])) {
      return undefined;
    }
    current = current[keys[i]];
  }
  return current;
}


/**
 * Determines if a URL is external
 * @param {string} url - The URL to check
 * @returns {boolean} True if the URL is external
 */
export function isExternalUrl(url: string): boolean {
  if (!url) return false;
  
  // Skip anchor links and javascript: links
  if (url.startsWith('#') || url.startsWith('javascript:')) {
    return false;
  }
  
  try {
    // Try to create a URL object - this will throw if invalid
    const urlObj = new URL(url, window.location.origin);
    
    // Check if the domain is different from the current domain
    return urlObj.hostname !== window.location.hostname;
  } catch (e) {
    // If URL parsing fails, it's likely a relative URL (not external)
    return false;
  }
}

/**
 * Format a navigation item into a MenuNavItem
 * @param {GhostNavigationItem} item - The navigation item from the theme config
 * @returns {MenuNavItem} The formatted navigation item
 */
/**
 * Decode HTML entities in a string
 * @param {string} str - The string to decode
 * @returns {string} The decoded string
 */
function decodeHtmlEntities(str: string): string {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = str;
  return textarea.value;
}

export function formatMenuNavItem(item: GhostNavigationItem): MenuNavItem {
  /* If item has [icon=...] anywhere in the label, use it as the icon */
  // First decode HTML entities, then extract icon
  const decodedLabel = item.label ? decodeHtmlEntities(item.label) : '';
  const iconMatch = decodedLabel?.match(/\[icon=([^\]]+)\]/);
  const icon = iconMatch?.[1]?.replace(/^['"\s]+|['"\s]+$/g, '');
  const label = decodedLabel?.replace(/\[icon=[^\]]+\]/, '').trim();

  const itemUrl = item.url || '';
  const currentUrl = window.location.pathname;
  const isCurrent = itemUrl ? currentUrl === itemUrl : false;

  return {
    icon,
    label: label || '',
    url: itemUrl,
    isExternal: isExternalUrl(itemUrl),
    isCurrent
  };
}

/**
 * Format the navigation items into groups and standalone items
 * @param {GhostNavigationItem[]} items - The navigation items from the theme config
 * @returns {(MenuNavItem | MenuNavGroup)[]} An array of navigation items and group objects
 */
export function formatMenuNavItems(items: GhostNavigationItem[]): (MenuNavItem | MenuNavGroup)[] {
  // Handle empty or invalid items
  if (!items || !Array.isArray(items) || items.length === 0) {
    return [];
  }
  
  const result: (MenuNavItem | MenuNavGroup)[] = [];
  let currentGroup: MenuNavGroup | null = null;

  for (const item of items) {
    const menuItem = formatMenuNavItem(item);

    // If the item has # as URL, it's a group header
    if (menuItem.url === '#') {
      // Create a new group with this item as the title
      currentGroup = {
        title: menuItem.label,
        items: []
      };
      result.push(currentGroup);
    } else if (menuItem.label.startsWith('-')) {
      // Item starts with '-', so it belongs to the current group
      if (currentGroup) {
        // Remove the '-' prefix and any extra whitespace
        const cleanLabel = menuItem.label.replace(/^-\s*/, '').trim();
        currentGroup.items.push({
          icon: menuItem.icon,
          label: cleanLabel,
          url: menuItem.url,
          isExternal: menuItem.isExternal,
          isCurrent: menuItem.isCurrent
        });
      } else {
        // No current group exists, add as standalone item
        const cleanLabel = menuItem.label.replace(/^-\s*/, '').trim();
        result.push({
          icon: menuItem.icon,
          label: cleanLabel,
          url: menuItem.url,
          isExternal: menuItem.isExternal,
          isCurrent: menuItem.isCurrent
        });
      }
    } else {
      // Standalone item (doesn't start with '-' and isn't a group header)
      // Add directly to result as individual item
      result.push({
        icon: menuItem.icon,
        label: menuItem.label,
        url: menuItem.url,
        isExternal: menuItem.isExternal,
        isCurrent: menuItem.isCurrent
      });
      // Reset current group since this is standalone
      currentGroup = null;
    }
  }

  return result;
}

/**
 * Get the appropriate grid columns class based on column count
 * @param {number} columnCount - Number of columns/groups
 * @returns {string} The CSS class for grid columns
 */
export function getGridColumnsClass(columnCount: number): string {
  if (columnCount <= 0) {
    return 'grid-cols-1';
  }

  const classGroups = [
    'grid-cols-2 sm:grid-cols-1',
    'grid-cols-2 sm:grid-cols-2',
    'grid-cols-2 sm:grid-cols-3',
    'grid-cols-2 sm:grid-cols-4', 
  ];

  const index = Math.min(columnCount - 1, 3);
  return classGroups[index];
} 