import './js/nav.js';
import { openContact } from './js/nav.js';
import { openCommandPalette } from './js/command-palette.js';
import { openLightbox, initFiguresAndToc } from './js/lightbox.js';
import { copyText, showToast, toggleTheme } from './js/theme.js';

export { openContact, openCommandPalette, openLightbox, copyText, showToast, toggleTheme };

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFiguresAndToc);
} else {
  initFiguresAndToc();
}
