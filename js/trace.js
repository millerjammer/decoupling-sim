// js/trace.js
import * as THREE from 'three';
import { scene, capacitors, inputFeed, outputFeed, traceWidthMil, goldTrace } from './globals.js';

export function addTraceSegment(start, end, material, width, height) {
    const delta = new THREE.Vector3().subVectors(end, start);
    const length = Math.sqrt(delta.x * delta.x + delta.z * delta.z);
    if (length < 0.0001) return;

    const seg = new THREE.Mesh(
        new THREE.BoxGeometry(length, height, width),
        material
    );
    seg.position.copy(new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5));
    seg.rotation.y = -Math.atan2(delta.z, delta.x);
    goldTrace.add(seg);
}

export function redrawTrace() {
    if (goldTrace) scene.remove(goldTrace);
    goldTrace = new THREE.Group();

    const traceWidthMM = traceWidthMil * 0.0254;
    const traceHeightMM = 0.035;
    const y = inputFeed.position.y + traceHeightMM / 2;
    const material = new THREE.MeshStandardMaterial({ color: 0xffd700 });

    capacitors.sort((a, b) => a.position.x - b.position.x);

    let currentPoint = new THREE.Vector3(inputFeed.position.x, y, inputFeed.position.z);
    const nodes = [...capacitors, outputFeed];

    nodes.forEach(node => {
        let targetX = node === outputFeed ? node.position.x : node.position.x - node.geometry.parameters.width / 4;
        let targetZ = node.position.z;
        const targetPoint = new THREE.Vector3(targetX, y, targetZ);
        addTraceSegment(currentPoint, targetPoint, material, traceWidthMM, traceHeightMM);

        if (node !== outputFeed) {
            const rightEdge = new THREE.Vector3(node.position.x + node.geometry.parameters.width / 2, y, node.position.z);
            currentPoint = rightEdge;

            const via = node.userData.via;
            const viaPoint = new THREE.Vector3(via.position.x, y, via.position.z);
            addTraceSegment(rightEdge, viaPoint, material, traceWidthMM, traceHeightMM);
        } else {
            currentPoint = targetPoint;
        }
    });

    scene.add(goldTrace);
}