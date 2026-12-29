import { useEffect, useRef } from 'react';

// Animated 3D city hero from the approved preview design.
// Three.js is loaded lazily so it never blocks first paint.
export default function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let disposed = false;
    let cleanup = () => {};

    import('three').then((THREE) => {
      if (disposed) return;
      try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x063a5e, 16, 34);
        const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 80);
        camera.position.set(0, 4.6, 15.5);
        scene.add(new THREE.AmbientLight(0xbfe3f5, 0.75));
        const key = new THREE.DirectionalLight(0xffffff, 1.5);
        key.position.set(6, 10, 7);
        scene.add(key);
        const rim = new THREE.PointLight(0x7ac74f, 60, 40);
        rim.position.set(-8, 4, 4);
        scene.add(rim);
        const rim2 = new THREE.PointLight(0x1b8fd6, 50, 40);
        rim2.position.set(9, 2, -4);
        scene.add(rim2);

        function towerTexture(hue) {
          const c = document.createElement('canvas');
          c.width = 128; c.height = 256;
          const g = c.getContext('2d');
          const grad = g.createLinearGradient(0, 0, 0, 256);
          grad.addColorStop(0, hue[0]); grad.addColorStop(1, hue[1]);
          g.fillStyle = grad; g.fillRect(0, 0, 128, 256);
          for (let y = 10; y < 246; y += 16) {
            for (let x = 9; x < 118; x += 15) {
              const lit = Math.random();
              g.fillStyle = lit > 0.62 ? 'rgba(190,235,160,.95)'
                : lit > 0.3 ? 'rgba(140,210,245,.55)' : 'rgba(10,40,64,.55)';
              g.fillRect(x, y, 9, 10);
            }
          }
          return new THREE.CanvasTexture(c);
        }

        const city = new THREE.Group();
        scene.add(city);
        const palettes = [['#0d4a75', '#06304f'], ['#14532d', '#0a3d33'], ['#0b5a8a', '#073a5e'], ['#1d6b3a', '#0a4038']];
        const layout = [[-4.6, 3.4, 1.5, -1.6], [-3.1, 5.2, 1.7, -0.6], [-1.5, 4.0, 1.4, 0.4], [0, 6.4, 1.9, -0.9],
          [1.7, 4.6, 1.5, 0.5], [3.3, 5.8, 1.7, -0.5], [4.8, 3.6, 1.4, -1.7], [-2.3, 2.6, 1.2, 1.6],
          [2.5, 2.8, 1.2, 1.7], [0.2, 3.2, 1.3, 1.9]];
        layout.forEach((L, i) => {
          const tex = towerTexture(palettes[i % palettes.length]);
          const mat = new THREE.MeshStandardMaterial({
            map: tex, roughness: 0.32, metalness: 0.55, emissive: 0x0a2a3d, emissiveIntensity: 0.35,
          });
          const tower = new THREE.Mesh(new THREE.BoxGeometry(L[2], L[1], L[2]), mat);
          tower.position.set(L[0], L[1] / 2, L[3]);
          city.add(tower);
          const cap = new THREE.Mesh(
            new THREE.BoxGeometry(L[2] * 0.55, 0.28, L[2] * 0.55),
            new THREE.MeshStandardMaterial({ color: 0x7ac74f, emissive: 0x5dbb63, emissiveIntensity: 0.9, roughness: 0.4 }),
          );
          cap.position.set(L[0], L[1] + 0.14, L[3]);
          city.add(cap);
        });

        const disc = new THREE.Mesh(
          new THREE.CircleGeometry(7.6, 56),
          new THREE.MeshStandardMaterial({ color: 0x063a5e, roughness: 0.85, metalness: 0.2, transparent: true, opacity: 0.92 }),
        );
        disc.rotation.x = -Math.PI / 2;
        disc.position.y = -0.02;
        city.add(disc);
        [3.2, 5.1, 7.0].forEach((r, i) => {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(r, 0.022, 10, 90),
            new THREE.MeshBasicMaterial({ color: i % 2 ? 0x1b8fd6 : 0x7ac74f, transparent: true, opacity: 0.75 }),
          );
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 0.03;
          city.add(ring);
        });

        const orbit = new THREE.Group();
        scene.add(orbit);
        const bigRing = new THREE.Mesh(
          new THREE.TorusGeometry(6.4, 0.035, 12, 120),
          new THREE.MeshStandardMaterial({ color: 0x2ea37a, emissive: 0x2ea37a, emissiveIntensity: 0.55, roughness: 0.3, metalness: 0.6 }),
        );
        bigRing.rotation.x = Math.PI / 2.35;
        orbit.add(bigRing);
        const bigRing2 = new THREE.Mesh(
          new THREE.TorusGeometry(6.9, 0.025, 12, 120),
          new THREE.MeshStandardMaterial({ color: 0x1b8fd6, emissive: 0x1b8fd6, emissiveIntensity: 0.5, roughness: 0.3, metalness: 0.6 }),
        );
        bigRing2.rotation.x = Math.PI / 1.85;
        bigRing2.rotation.y = 0.5;
        orbit.add(bigRing2);
        orbit.position.y = 3.1;

        const spheres = [];
        [[-7.6, 7.4, -1, 0.3, 0x4db2e8], [7.2, 5.4, -0.5, 0.27, 0x7ac74f],
          [6.2, 8.0, -2.4, 0.2, 0x1b8fd6], [-7.2, 2.6, 1.6, 0.2, 0x2ea37a]].forEach((s) => {
          const m = new THREE.Mesh(
            new THREE.SphereGeometry(s[3], 28, 28),
            new THREE.MeshStandardMaterial({ color: s[4], emissive: s[4], emissiveIntensity: 0.45, roughness: 0.18, metalness: 0.35 }),
          );
          m.position.set(s[0], s[1], s[2]);
          m.userData.y = s[1];
          scene.add(m);
          spheres.push(m);
        });

        const pGeo = new THREE.BufferGeometry();
        const pts = [];
        for (let i = 0; i < 340; i += 1) {
          pts.push((Math.random() - 0.5) * 26, Math.random() * 11, (Math.random() - 0.5) * 14 - 2);
        }
        pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        const pc = document.createElement('canvas');
        pc.width = 64; pc.height = 64;
        const pg = pc.getContext('2d');
        const rg = pg.createRadialGradient(32, 32, 0, 32, 32, 32);
        rg.addColorStop(0, 'rgba(255,255,255,1)');
        rg.addColorStop(0.4, 'rgba(160,225,200,.7)');
        rg.addColorStop(1, 'rgba(160,225,200,0)');
        pg.fillStyle = rg;
        pg.fillRect(0, 0, 64, 64);
        const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
          size: 0.17, map: new THREE.CanvasTexture(pc), transparent: true, depthWrite: false, opacity: 0.85,
        }));
        scene.add(particles);

        let mx = 0; let my = 0; let tx = 0; let ty = 0;
        const onPointer = (e) => {
          tx = (e.clientX / window.innerWidth - 0.5) * 2;
          ty = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('pointermove', onPointer, { passive: true });

        function resize() {
          const w = canvas.clientWidth || window.innerWidth;
          const h = canvas.clientHeight || 600;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          const wide = w > 1020;
          city.position.x = wide ? 4.0 : 0;
          orbit.position.x = wide ? 4.0 : 0;
          city.position.y = wide ? 0 : -2.6;
          orbit.position.y = wide ? 3.1 : 0.4;
          const sc = wide ? 1 : 0.68;
          city.scale.set(sc, sc, sc);
          orbit.scale.set(sc, sc, sc);
          camera.position.z = wide ? 15.5 : 19.5;
          camera.updateProjectionMatrix();
        }
        window.addEventListener('resize', resize);
        resize();

        const clock = new THREE.Clock();
        let visible = true;
        const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; });
        io.observe(canvas);
        let raf = 0;
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (!visible) return;
          const t = clock.getElapsedTime();
          mx += (tx - mx) * 0.045;
          my += (ty - my) * 0.045;
          city.rotation.y = Math.sin(t * 0.14) * 0.34 + mx * 0.22;
          orbit.rotation.y = t * 0.16;
          orbit.rotation.z = Math.sin(t * 0.3) * 0.05;
          spheres.forEach((s, i) => { s.position.y = s.userData.y + Math.sin(t * 1.1 + i * 1.7) * 0.32; });
          particles.rotation.y = t * 0.02;
          camera.position.x = mx * 1.1;
          camera.position.y = 4.6 - my * 0.8;
          camera.lookAt(city.position.x * 0.72, 2.7, 0);
          renderer.render(scene, camera);
        };
        loop();

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          window.removeEventListener('resize', resize);
          window.removeEventListener('pointermove', onPointer);
          scene.traverse((obj) => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
              (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => {
                if (m.map) m.map.dispose();
                m.dispose();
              });
            }
          });
          renderer.dispose();
        };
      } catch {
        // Hero still looks complete without WebGL.
      }
    }).catch(() => {});

    return () => { disposed = true; cleanup(); };
  }, []);

  return <canvas id="scene" ref={canvasRef} aria-hidden="true" />;
}
