import React, { useRef, useEffect } from "react";
import { loadThree } from "./novaThreeLoader.js";

export default function NovaMini({ onClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let renderer, animId, model = null;
    let meshes = [], t = 0;
    let blinkTimer = 0, blinkState = 0, nextBlink = 3 + Math.random() * 4;
    let mounted = true;

    async function init() {
      const THREE = await loadThree();
      if (!mounted) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      // Canvas is 80x80 CSS — renderer uses devicePixelRatio for sharpness
      const W = 80, H = 80;
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
      renderer.setClearColor(0x000000, 0);

      const scene  = new THREE.Scene();
      // Tight framing — face only, no neck
      const camera = new THREE.PerspectiveCamera(16, W / H, 0.1, 100);
      camera.position.set(0, 1.67, 0.52);
      camera.lookAt(0, 1.65, 0);

      scene.add(new THREE.AmbientLight(0x001833, 0.9));
      const fl = new THREE.DirectionalLight(0x00e5ff, 1.5);
      fl.position.set(0, 2, 4); scene.add(fl);
      const rl = new THREE.DirectionalLight(0x0033aa, 0.45);
      rl.position.set(-3, 0.5, -1); scene.add(rl);
      scene.add(new THREE.DirectionalLight(0x0066cc, 0.35)).position.set(0, 5, 1);

      function setMorph(name, val) {
        meshes.forEach(m => {
          if (m.morphTargetDictionary && name in m.morphTargetDictionary)
            m.morphTargetInfluences[m.morphTargetDictionary[name]] = Math.max(0, Math.min(1, val));
        });
      }
      function lerp(a, b, f) { return a + (b - a) * f; }

      const loader = new THREE.GLTFLoader();
      loader.load(
        'https://cdn.jsdelivr.net/gh/met4citizen/TalkingHead@1.3/avatars/brunette.glb',
        (gltf) => {
          if (!mounted) return;
          model = gltf.scene;
          model.traverse(child => {
            if (!child.isMesh) return;
            if (child.name === 'Wolf3D_Head') {
              child.material = new THREE.MeshStandardMaterial({
                color: 0x0044aa, emissive: 0x001133, emissiveIntensity: 0.5,
                metalness: 0.1, roughness: 0.6, transparent: true, opacity: 0.93
              });
              meshes.push(child); child.visible = true;
            } else if (child.name === 'EyeLeft' || child.name === 'EyeRight') {
              child.material = new THREE.MeshStandardMaterial({
                color: 0x00aadd, emissive: 0x00e5ff, emissiveIntensity: 2.2,
                transparent: true, opacity: 0.96
              });
              meshes.push(child); child.visible = true;
            } else if (child.name === 'Wolf3D_Teeth') {
              child.material = new THREE.MeshStandardMaterial({
                color: 0x0055cc, emissive: 0x001a44, emissiveIntensity: 0.5,
                transparent: true, opacity: 0.88
              });
              meshes.push(child); child.visible = true;
            } else {
              child.visible = false;
            }
          });
          scene.add(model);
        },
        undefined,
        (err) => console.warn('NovaMini GLB load error:', err)
      );

      function animate() {
        animId = requestAnimationFrame(animate);
        t += 0.016;
        if (!model) { renderer.render(scene, camera); return; }

        // Subtle breathing sway
        model.rotation.y = Math.sin(t * 0.28) * 0.04;
        model.rotation.x = Math.sin(t * 0.19) * 0.01 - 0.012;
        model.scale.setScalar(1 + Math.sin(t * 0.9) * 0.003);

        // Blink
        blinkTimer += 0.016;
        if (blinkTimer > nextBlink && blinkState === 0) {
          blinkState = 1; blinkTimer = 0;
          nextBlink = 3 + Math.random() * 5;
        }
        if (blinkState === 1) {
          const v = Math.min(blinkTimer / 0.055, 1);
          setMorph('eyeBlinkLeft', v); setMorph('eyeBlinkRight', v);
          if (v >= 1) { blinkState = 2; blinkTimer = 0; }
        } else if (blinkState === 2) {
          const v = Math.max(1 - blinkTimer / 0.075, 0);
          setMorph('eyeBlinkLeft', v); setMorph('eyeBlinkRight', v);
          if (v <= 0) { blinkState = 0; blinkTimer = 0; }
        }

        // Eye drift
        const lx = Math.sin(t * 0.17) * 0.08;
        const ly = Math.sin(t * 0.12) * 0.04;
        setMorph('eyeLookInLeft',    Math.max( lx, 0));
        setMorph('eyeLookOutLeft',   Math.max(-lx, 0));
        setMorph('eyeLookInRight',   Math.max(-lx, 0));
        setMorph('eyeLookOutRight',  Math.max( lx, 0));
        setMorph('eyeLookUpLeft',    Math.max( ly, 0));
        setMorph('eyeLookUpRight',   Math.max( ly, 0));
        setMorph('eyeLookDownLeft',  Math.max(-ly, 0));
        setMorph('eyeLookDownRight', Math.max(-ly, 0));

        renderer.render(scene, camera);
      }
      animate();
    }

    init().catch(err => console.warn('NovaMini init error:', err));

    return () => {
      mounted = false;
      if (animId) cancelAnimationFrame(animId);
      if (renderer) {
        try { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); } catch(e){}
      }
    };
  }, []);

  return (
    <div
      className="nova-mini"
      onClick={onClick}
      title="NOVA · Click to open"
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick && onClick()}
    >
      <canvas ref={canvasRef} width={80} height={80} className="nova-mini__canvas" />
    </div>
  );
}
