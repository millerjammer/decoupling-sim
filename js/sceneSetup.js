// js/sceneSetup.js
import { scene, camera, renderer } from './globals.js';

renderer.setSize(document.getElementById("threeContainer").clientWidth, 500);
document.getElementById("threeContainer").appendChild(renderer.domElement);

camera.position.set(0, 5, 12);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

const dir = new THREE.DirectionalLight(0xffffff, 0.8);
dir.position.set(5, 10, 5);
scene.add(dir);

// Animate loop
export function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}