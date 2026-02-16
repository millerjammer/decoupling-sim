// js/index.js
import './globals.js';
import './sceneSetup.js';
import './board.js';
import './capacitor.js';
import './trace.js';
import './drag.js';
import './stackup.js';
import './impedance.js';

import { addLayer } from './stackup.js';
import { createFeeds, addCap } from './board.js';
import { fetchCap } from './capacitor.js';
import { animate } from './sceneSetup.js';

addLayer();       // initialize single layer
createFeeds();    // create input/output feeds
animate();        // start animation loop

// Expose functions to HTML buttons
window.fetchCap = fetchCap;
window.addCap = () => addCap(window.currentCap);
window.addLayer = addLayer;