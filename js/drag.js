// js/drag.js
import { DragControls } from 'three/examples/jsm/controls/DragControls.js';
import { orbit, camera, inputFeed, capacitors} from './globals.js';
import { updateChart } from './impedance.js';   // <-- correct module
import { redrawTrace } from './trace.js';

export let dragControls = null;

function updateDragControls() {
    if (dragControls) dragControls.dispose();

    // Collect all draggable objects: capacitors + their vias
    const draggableObjects = [];
    capacitors.forEach(c => {
        draggableObjects.push(c);
        if (c.userData.via) draggableObjects.push(c.userData.via);
    });

    dragControls = new DragControls(draggableObjects, camera, renderer.domElement);

    dragControls.addEventListener('dragstart', () => orbit.enabled = false);

    dragControls.addEventListener('drag', e => {
        let obj = e.object;

        // Keep capacitors on top surface
        if (capacitors.includes(obj)) {
            const topY = layers[0].position.y + layers[0].geometry.parameters.height / 2 + obj.geometry.parameters.height / 2 + 0.035;
            obj.position.y = topY;
        }

        // Keep vias at trace height
        if (capacitors.some(c => c.userData.via === obj)) {
            const traceY = inputFeed.position.y + 0.035 / 2;
            obj.position.y = traceY;
        }

        redrawTrace();
        updateChart();
    });

    dragControls.addEventListener('dragend', () => orbit.enabled = true);
}