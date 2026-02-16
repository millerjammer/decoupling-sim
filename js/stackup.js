// js/stackup.js
import * as THREE from 'three';
import { scene, layers, topSurfaceY, traceWidthMil } from './globals.js';

export function addLayer(thicknessMil = 3, copperMil = 1) {
    const thicknessMM = thicknessMil * 0.0254;
    const yPos = topSurfaceY - thicknessMM / 2;

    const layer = new THREE.Mesh(
        new THREE.BoxGeometry(10, thicknessMM, 6),
        new THREE.MeshPhongMaterial({
            color: 0x004400,
            transparent: true,
            opacity: 0.4
        })
    );

    layer.position.y = yPos;
    scene.add(layer);
    layers.push(layer);

    topSurfaceY -= thicknessMM;

    renderStackEditor(thicknessMil, copperMil);
}

export function renderStackEditor(thicknessMil, copperMil) {
    const div = document.createElement("div");
    div.innerHTML = `
<div class="row mb-1">
<div class="col"><input type="number" value="${thicknessMil}" class="form-control form-control-sm" placeholder="Thickness (mil)"></div>
<div class="col"><input type="number" value="${copperMil}" class="form-control form-control-sm" placeholder="Copper (mil)"></div>
${layers.length === 1 ?
            `<div class="col"><input type="number" value="${traceWidthMil}" class="form-control form-control-sm" onchange="traceWidthMil=this.value" placeholder="Trace Width (mil)"></div>` : ``}
</div>`;
    document.getElementById("stackLayers").appendChild(div);
}