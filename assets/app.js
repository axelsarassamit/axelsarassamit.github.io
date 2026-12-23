import './js/nav.js?v=20261223j';
import { openContact } from './js/nav.js?v=20261223j';
import { openCommandPalette } from './js/command-palette.js?v=20261223j';
import { openLightbox, initFiguresAndToc } from './js/lightbox.js';
import { copyText, showToast, toggleTheme } from './js/theme.js';

export { openContact, openCommandPalette, openLightbox, copyText, showToast, toggleTheme };

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFiguresAndToc);
} else {
  initFiguresAndToc();
}
