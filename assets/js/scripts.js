import { popup } from './popup.js';
import { initSliders } from './sliders.js';
import { passwordToggle } from './helpers.js';
import { initAccordeon } from './accordeon.js';
import { initSelectFields } from './select.js';

popup.init();
window.popup = popup;
initSliders();
initAccordeon();
passwordToggle();
initSelectFields();
