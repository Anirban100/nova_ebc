/**
 * Shared Three.js + GLTFLoader loader.
 * Both NovaFab and NovaMini import this — the scripts are loaded
 * exactly once regardless of which component mounts first.
 */
let _promise = null;

export function loadThree() {
  if (_promise) return _promise;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  _promise = (async () => {
    await loadScript('https://unpkg.com/three@0.128.0/build/three.min.js');
    // Wait until window.THREE is actually available
    await new Promise(resolve => {
      const check = () => window.THREE ? resolve() : requestAnimationFrame(check);
      check();
    });
    await loadScript('https://unpkg.com/three@0.128.0/examples/js/loaders/GLTFLoader.js');
    // Wait until GLTFLoader is attached to THREE
    await new Promise(resolve => {
      const check = () => (window.THREE && window.THREE.GLTFLoader) ? resolve() : requestAnimationFrame(check);
      check();
    });
    return window.THREE;
  })();

  return _promise;
}
