// js/board.js
import * as THREE from 'three';
import { scene, layers, topSurfaceY, capacitors, inputFeed, outputFeed } from './globals.js';
import { createVia } from './capacitor.js';
import { redrawTrace } from './trace.js';
import { updateChart } from './impedance.js';
import { updateDragControls } from './drag.js';

export function createFeeds() {
    const insetX = 10 * 0.4;
    const insetZ = 6 * 0.4;
    const y = layers[0].position.y + layers[0].geometry.parameters.height / 2 + 0.02;

    const mat = new THREE.MeshStandardMaterial({ color: 0xffd700 });

    inputFeed = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.3), mat);
    outputFeed = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.3), mat);

    inputFeed.position.set(-insetX, y, -insetZ);
    outputFeed.position.set(insetX, y, -insetZ);

    scene.add(inputFeed);
    scene.add(outputFeed);
}

export function addCap(capData) {
    const cap = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 0.8, 0.6),
        new THREE.MeshStandardMaterial({ color: 0x8888ff })
    );

    cap.rotation.y = Math.PI / 2;

    const topY = layers[0].position.y + layers[0].geometry.parameters.height / 2;
    cap.position.set(0, topY + 0.8 / 2 + 0.035, inputFeed.position.z);

    scene.add(cap);

    // Create via
    const traceY = inputFeed.position.y + 0.035 / 2;
    const via = createVia(cap.position.x + 1.0 / 2 + 0.6, cap.position.z, traceY);

    cap.userData = { ...capData, via: via };
    capacitors.push(cap);

    updateDragControls();
    redrawTrace();
    updateChart();
}