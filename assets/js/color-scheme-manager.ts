/**
 * Color Scheme Manager
 * --------------------
 * Handles theme color scheme preferences and system sync.
 * 
 * Features:
 * - Light/Dark/System preference modes
 * - URL parameter override support
 * - System preference sync
 * - Session storage persistence
 */

/** Available color scheme options */
enum ColorSchemeType {
  Light = 'light',
  Dark = 'dark',
  System = 'system'
}

export class ColorSchemeManager {
  /** Storage key for persisting color scheme preference */
  private readonly STORAGE_KEY = 'color-scheme';
  /** Selector for toggle elements */
  private readonly TOGGLE_SELECTOR = '[data-color-scheme-toggle]';

  /**
   * Checks URL parameters, stored preferences, and system settings and initializes the theme
   */
  constructor() {
    const urlParams = new URLSearchParams(window.location.search);
    const colorSchemeParam = urlParams.get('color-scheme') as ColorSchemeType;
    const storedScheme = sessionStorage.getItem(this.STORAGE_KEY) as ColorSchemeType;

    if (colorSchemeParam && Object.values(ColorSchemeType).includes(colorSchemeParam)) {
      this.setColorScheme(colorSchemeParam);
    } else if (storedScheme && Object.values(ColorSchemeType).includes(storedScheme)) {
      this.setColorScheme(storedScheme);
    } else if (document.documentElement.dataset.colorScheme === ColorSchemeType.System) {
      this.initialize();
    }

    // Initialize toggle functionality
    this.initToggleListeners();
    this.syncSwitch();
  }

  private syncSwitch(): void {
    document.querySelectorAll('[data-color-scheme-toggle][role="switch"]').forEach(control => {
      control.setAttribute('aria-checked', String(this.isDarkMode()));
    });
  }

  /**
   * Sets the color scheme and stores the preference
   * @param scheme - The color scheme to set
   * @private
   */
  private setColorScheme(scheme: ColorSchemeType): void {
    document.documentElement.dataset.colorScheme = scheme;
    this.syncSwitch();
    sessionStorage.setItem(this.STORAGE_KEY, scheme);
    
    if (scheme === ColorSchemeType.System) {
      this.initialize();
    }
  }

  /**
   * Initializes system preference monitoring
   * @private
   */
  private initialize(): void {
    this.updateTheme(window.matchMedia('(prefers-color-scheme: dark)').matches);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      this.updateTheme(e.matches);
    });
  }

  /**
   * Updates the theme based on system dark mode preference
   * @param isDark - Whether system is in dark mode
   * @private
   */
  private updateTheme(isDark: boolean): void {
    document.documentElement.dataset.colorScheme = isDark ? ColorSchemeType.Dark : ColorSchemeType.Light;
    this.syncSwitch();
  }

  /**
   * Initialize toggle functionality for elements with data-color-scheme-toggle
   * @private
   */
  private initToggleListeners(): void {
    // Use event delegation to handle all toggle elements
    document.addEventListener('click', this.handleToggleClick);
  }

  /**
   * Handle click events on toggle elements
   * @private
   */
  private handleToggleClick = (event: Event): void => {
    const target = event.target as HTMLElement;

    // Check if the clicked element or its parent has the toggle attribute
    const toggleElement = target.closest(this.TOGGLE_SELECTOR);

    if (toggleElement) {
      event.preventDefault();
      this.toggleColorScheme();
    }
  }

  /**
   * Toggle between light and dark color schemes
   * @private
   */
  private toggleColorScheme(): void {
    const isDark = this.isDarkMode();
    const newScheme = isDark ? ColorSchemeType.Light : ColorSchemeType.Dark;
    this.setColorScheme(newScheme);
  }

  /**
   * Determine if the current color scheme is dark
   * @private
   */
  private isDarkMode(): boolean {
    const currentScheme = document.documentElement.dataset.colorScheme;

    if (currentScheme === ColorSchemeType.Dark) {
      return true;
    } else if (currentScheme === ColorSchemeType.Light) {
      return false;
    } else if (currentScheme === ColorSchemeType.System) {
      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    // Default fallback
    return false;
  }
}
