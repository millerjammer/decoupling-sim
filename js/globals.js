// js/globals.js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(60, 2, 0.1, 1000);
export const renderer = new THREE.WebGLRenderer({ alpha: true });
export const orbit = new OrbitControls(camera, renderer.domElement);

export const capacitors = [];
export let dragControls = null;
export let inputFeed = null;
export let outputFeed = null;

export const boardWidth = 10;
export const boardDepth = 6;
export let traceWidthMil = 10;
export let topSurfaceY = 0;
export const layers = [];
export let goldTrace = null;