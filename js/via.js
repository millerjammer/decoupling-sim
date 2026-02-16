import * as THREE from 'three';
import { scene } from './sceneSetup.js';

export function createVia(x, z, y) {
    let via = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 0.02, 32),
        new THREE.MeshStandardMaterial({ color: 0xffaa00 })
    );
    via.rotation.y = Math.PI / 2;
    via.position.set(x, y, z);
    scene.add(via);
    return via;
}