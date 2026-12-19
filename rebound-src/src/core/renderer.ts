import * as THREE from 'three';

export type RendererFactory = (opts: THREE.WebGLRendererParameters) => THREE.WebGLRenderer;

let factory: RendererFactory = (opts) => new THREE.WebGLRenderer(opts);

/** Allows tests (or future wrappers such as Tauri/Capacitor) to inject a renderer. */
export function setRendererFactory(f: RendererFactory) {
  factory = f;
}

export function createRenderer(opts: THREE.WebGLRendererParameters): THREE.WebGLRenderer {
  return factory(opts);
}
