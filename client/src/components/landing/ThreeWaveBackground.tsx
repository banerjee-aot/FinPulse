import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let rafId = 0;

    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x000000, 0.055);

      const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 3.6, 10.5);
      camera.lookAt(0, -0.8, 0);

      const cols = 48;
      const rows = 28;
      const sep = 0.56;
      const count = cols * rows;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const baseX = new Float32Array(count);
      const baseZ = new Float32Array(count);

      const limeCol = new THREE.Color(0xc6ef4e);
      const beigeCol = new THREE.Color(0xeaecdf);

      let idx = 0;
      for (let ix = 0; ix < cols; ix += 1) {
        for (let iz = 0; iz < rows; iz += 1) {
          const x = (ix - cols / 2) * sep;
          const z = (iz - rows / 2) * sep - 1.5;
          positions[idx * 3] = x;
          positions[idx * 3 + 1] = -1.6;
          positions[idx * 3 + 2] = z;
          baseX[idx] = x;
          baseZ[idx] = z;
          const c = beigeCol.clone().lerp(limeCol, ((ix / cols) * 0.65 + (iz / rows) * 0.35) * 0.72);
          colors[idx * 3] = c.r;
          colors[idx * 3 + 1] = c.g;
          colors[idx * 3 + 2] = c.b;
          idx += 1;
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const wavePoints = new THREE.Points(
        geo,
        new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.52 })
      );
      scene.add(wavePoints);

      const mouse = { x: 0, y: 0 };
      const onMove = (e: MouseEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('resize', onResize);

      let phase = 0;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        phase += 0.011;
        const posAttr = geo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < count; i += 1) {
          arr[i * 3 + 1] = -1.75 + Math.sin(baseX[i] * 0.42 + phase) * 0.34 + Math.cos(baseZ[i] * 0.38 + phase * 0.85) * 0.28;
        }
        posAttr.needsUpdate = true;
        camera.position.x += (mouse.x * 0.55 - camera.position.x) * 0.025;
        camera.position.y += (3.6 - mouse.y * 0.35 - camera.position.y) * 0.025;
        camera.lookAt(0, -0.8, 0);
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 size-full" />;
}
