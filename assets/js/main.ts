import './review-code';
import './course';
/*
  Main Entry
  ---------
  Application initialization and setup.
  Loads and configures all site features.
*/

import './review-menu';
import './review-portal';
import './review-signup';
import reframe from "reframe.js";

import './web-components/svg-icon.component';
import './web-components/menu-nav.component';
import './web-components/social-icons.component';
import './web-components/scroll-indicator.component';
import './web-components/carousel.component';
import './web-components/accordion.component';
import './web-components/tooltip.component';
import './web-components/copy-button.component';
import './web-components/table-of-contents.component';

import { themeConfig } from "./config.ts";

import { NavigationToggle } from './navigation-toggle.ts';
import { FormHandler } from './form-handler.ts';
import { Lightbox } from './lightbox.ts';
import { SyntaxHighlighting } from './syntax-highlighting';
import { ProgressiveWebAppManager } from "./pwa-manager.ts";
import { ColorSchemeManager } from './color-scheme-manager.ts';
import { KeyboardShortcuts } from './keyboard-shortcuts.ts';
import { PostsDeduplicator } from './posts-deduplicator.ts';
import { DialogManager } from './dialog-manager.ts';

new ColorSchemeManager();
new NavigationToggle();
new KeyboardShortcuts();
// Legacy imports can point at missing files.
for (const image of document.querySelectorAll<HTMLImageElement>('.review-archive-grid img, .review-listing main img, .review-member .review-cover img')) {
  const removeBrokenImage = () => (image.closest('.review-member .review-cover') ?? image).remove();
  image.addEventListener('error', removeBrokenImage, { once: true });
  if (image.complete && !image.naturalWidth) removeBrokenImage();
}
new SyntaxHighlighting();
new PostsDeduplicator();
new DialogManager();

if (themeConfig?.site) {
  new ProgressiveWebAppManager(themeConfig.site);
}

document.querySelectorAll<HTMLFormElement>(FormHandler.SELECTOR).forEach(form => new FormHandler(form));
document.querySelectorAll<HTMLElement>(Lightbox.SELECTOR).forEach(lightbox => new Lightbox(lightbox));

reframe('iframe[src*="youtube.com"]', {
  class: 'reframe-iframe',
});

// Only unlocked video posts with the Ghost title block enabled have a player.
const player = document.querySelector<HTMLElement>('.review-post .review-player');
if (player) {
  const card = document.querySelector('.review-post .review-prose > :is(.kg-video-card, .kg-embed-card)');
  if (card) {
    player.append(card);
    player.hidden = false;
  }
}

// Ghost supplies public workshops. Keep the first as the no-script fallback.
const workshops = document.querySelectorAll<HTMLAnchorElement>('.review-rail .review-workshop');
if (workshops.length > 1) {
  const selected = Math.floor(Math.random() * workshops.length);
  workshops.forEach((link, index) => { link.hidden = index !== selected; });
}
import { initCatalog } from './catalog';

document.querySelectorAll<HTMLElement>('main.catalog').forEach(initCatalog);
