// js/capacitor.js this is a test
import * as THREE from 'three';
import { scene } from './globals.js';

export function fetchCap() {
    window.currentCap = { value: 1e-6, esr: 0.01, esl: 0.5e-9 };
    document.getElementById("capInfo").innerHTML = "1uF | ESR 10mΩ | ESL 0.5nH";
}

export function createVia(x, z, y) {
    const via = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 0.02, 32),
        new THREE.MeshStandardMaterial({ color: 0xffaa00 })
    );
    via.rotation.y = Math.PI / 2;
    via.position.set(x, y, z);
    scene.add(via);
    return via;
}