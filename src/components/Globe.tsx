import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FOUNDER_CITIES, ORIGIN_CITY } from '../data/content';
import { detectSoftwareWebGL, prefersReducedMotion } from '../lib/motion';

interface GlobeProps {
  onFounderCountChange?: (count: number) => void;
}

const RADIUS = 1.65;
const TOTAL_POINTS = 2400;
const BASE_FOUNDER_COUNT = 1200;
const ARC_DRAW_SECONDS = 1.4;
const ARC_STAGGER_SECONDS = 0.24;

function latLonToVector3(lat: number, lon: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
  return out;
}

function power3InOut(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

// Static orthographic 2D canvas fallback for reduced-motion or no-WebGL devices
function drawStaticFallback(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const width = canvas.clientWidth || 560;
  const height = canvas.clientHeight || 560;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const cx = width * 0.5;
  const cy = height * 0.5;
  const r = Math.min(width, height) * 0.4;

  // Subtle rim aura
  const glow = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r * 1.15);
  glow.addColorStop(0, 'rgba(150, 238, 218, 0.08)');
  glow.addColorStop(1, 'rgba(6, 16, 14, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Fibonacci points projected facing Europe/Bosnia
  const yaw = THREE.MathUtils.degToRad(-112);
  const pitch = THREE.MathUtils.degToRad(26);
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const project = (v: THREE.Vector3) => {
    const x1 = v.x * cosY + v.z * sinY;
    const z1 = -v.x * sinY + v.z * cosY;
    const y2 = v.y * cosP - z1 * sinP;
    const z2 = v.y * sinP + z1 * cosP;
    return { x: cx + x1 * r, y: cy - y2 * r, z: z2 };
  };

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const tmp = new THREE.Vector3();
  for (let i = 0; i < TOTAL_POINTS; i++) {
    const y = 1 - (i / (TOTAL_POINTS - 1)) * 2;
    const rr = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    tmp.set(Math.cos(theta) * rr, y, Math.sin(theta) * rr);
    const p = project(tmp);
    if (p.z < -0.15) continue;
    ctx.fillStyle = `rgba(150, 238, 218, ${0.18 + Math.max(0, p.z) * 0.42})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.15, 0, Math.PI * 2);
    ctx.fill();
  }

  const origin3 = latLonToVector3(ORIGIN_CITY.lat, ORIGIN_CITY.lon, 1);
  const op = project(origin3);

  FOUNDER_CITIES.forEach((city) => {
    const dest3 = latLonToVector3(city.lat, city.lon, 1);
    const dp = project(dest3);
    if (dp.z < -0.25) return;
    const mid = origin3.clone().add(dest3).multiplyScalar(0.5);
    const lift = 1 + origin3.distanceTo(dest3) * 0.28;
    mid.normalize().multiplyScalar(lift);
    const mp = project(mid);

    ctx.strokeStyle = 'rgba(150, 238, 218, 0.36)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(op.x, op.y);
    ctx.quadraticCurveTo(mp.x, mp.y, dp.x, dp.y);
    ctx.stroke();

    ctx.fillStyle = '#96EEDA';
    ctx.beginPath();
    ctx.arc(dp.x, dp.y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.strokeStyle = 'rgba(150, 238, 218, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(op.x, op.y, 13, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#96EEDA';
  ctx.beginPath();
  ctx.arc(op.x, op.y, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

export default function Globe({ onFounderCountChange }: GlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const callbackRef = useRef(onFounderCountChange);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    callbackRef.current = onFounderCountChange;
  }, [onFounderCountChange]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      setUseFallback(true);
      callbackRef.current?.(BASE_FOUNDER_COUNT + FOUNDER_CITIES.length * 3);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isVisible = true;

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      const dprCap = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);

      const width = container.clientWidth || 600;
      const height = container.clientHeight || 600;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0, 5.1);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(dprCap);
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const globeGroup = new THREE.Group();
      // Tilt slightly toward Europe / Bosnia and Herzegovina
      globeGroup.rotation.x = THREE.MathUtils.degToRad(26);
      globeGroup.rotation.y = THREE.MathUtils.degToRad(-110);
      scene.add(globeGroup);

      // Subtle inner dark occlusion sphere so rear points feel naturally recessed
      const coreGeo = new THREE.SphereGeometry(RADIUS * 0.985, 48, 48);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x06100e,
        transparent: true,
        opacity: 0.86,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      globeGroup.add(coreMesh);

      // Delicate atmospheric Fresnel rim halo
      const rimGeo = new THREE.SphereGeometry(RADIUS * 1.015, 48, 48);
      const rimMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        uniforms: {
          uColor: { value: new THREE.Color('#96EEDA') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec3 viewDir = normalize(vViewPos);
            float rim = pow(clamp(0.68 - dot(vNormal, -viewDir), 0.0, 1.0), 3.4);
            gl_FragColor = vec4(uColor, rim * 0.28);
          }
        `,
      });
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      globeGroup.add(rimMesh);

      // ~2,400 mint points on a Fibonacci sphere, size 1.6px, opacity 0.55
      const fibPositions = new Float32Array(TOTAL_POINTS * 3);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < TOTAL_POINTS; i++) {
        const y = 1 - (i / (TOTAL_POINTS - 1)) * 2;
        const rAtY = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        fibPositions[i * 3] = Math.cos(theta) * rAtY * RADIUS;
        fibPositions[i * 3 + 1] = y * RADIUS;
        fibPositions[i * 3 + 2] = Math.sin(theta) * rAtY * RADIUS;
      }
      const fibGeo = new THREE.BufferGeometry();
      fibGeo.setAttribute('position', new THREE.BufferAttribute(fibPositions, 3));

      const fibMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uColor: { value: new THREE.Color('#96EEDA') },
          uOpacity: { value: 0.55 },
          uPixelRatio: { value: dprCap },
        },
        vertexShader: `
          uniform float uPixelRatio;
          varying float vDepth;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vDepth = smoothstep(-2.4, 2.2, mvPosition.z + 5.1);
            gl_PointSize = 1.6 * uPixelRatio * (1.0 + 0.35 * (mvPosition.z + 5.1));
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uOpacity;
          varying float vDepth;
          void main() {
            vec2 c = gl_PointCoord - vec2(0.5);
            float d = dot(c, c);
            if (d > 0.25) discard;
            float alpha = smoothstep(0.25, 0.04, d) * uOpacity * mix(0.28, 1.0, vDepth);
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      });
      const fibPoints = new THREE.Points(fibGeo, fibMat);
      globeGroup.add(fibPoints);

      // Subtle latitude/longitude meridian rings for sculptural legibility
      const ringLineMat = new THREE.LineBasicMaterial({
        color: 0x96eeda,
        transparent: true,
        opacity: 0.06,
      });
      const equatorPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        equatorPts.push(new THREE.Vector3(Math.cos(a) * RADIUS * 1.001, 0, Math.sin(a) * RADIUS * 1.001));
      }
      const eqGeo = new THREE.BufferGeometry().setFromPoints(equatorPts);
      const equator = new THREE.Line(eqGeo, ringLineMat);
      globeGroup.add(equator);

      // Origin: Bosnia and Herzegovina (43.9, 17.7)
      const originPos = latLonToVector3(ORIGIN_CITY.lat, ORIGIN_CITY.lon, RADIUS * 1.006);
      const originNormal = originPos.clone().normalize();
      const upVec = new THREE.Vector3(0, 0, 1);

      const originCoreGeo = new THREE.SphereGeometry(0.048, 20, 20);
      const originCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const originCore = new THREE.Mesh(originCoreGeo, originCoreMat);
      originCore.position.copy(originPos);
      globeGroup.add(originCore);

      const originHaloGeo = new THREE.SphereGeometry(0.095, 20, 20);
      const originHaloMat = new THREE.MeshBasicMaterial({
        color: 0x96eeda,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      });
      const originHalo = new THREE.Mesh(originHaloGeo, originHaloMat);
      originHalo.position.copy(originPos);
      globeGroup.add(originHalo);

      const pulseRingGeo = new THREE.RingGeometry(0.085, 0.105, 48);
      const pulseRingMat = new THREE.MeshBasicMaterial({
        color: 0x96eeda,
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
      pulseRing.position.copy(originPos).addScaledVector(originNormal, 0.008);
      pulseRing.quaternion.setFromUnitVectors(upVec, originNormal);
      globeGroup.add(pulseRing);

      // 26 founder points + quadratic bezier arcs from Bosnia
      const arcItems: {
        line: THREE.Line;
        geo: THREE.BufferGeometry;
        mat: THREE.LineBasicMaterial;
        dot: THREE.Mesh;
        dotMat: THREE.MeshBasicMaterial;
        totalVerts: number;
        startTime: number;
        landed: boolean;
      }[] = [];

      const cityDotGeo = new THREE.SphereGeometry(0.025, 12, 12);

      FOUNDER_CITIES.forEach((city, idx) => {
        const destPos = latLonToVector3(city.lat, city.lon, RADIUS * 1.005);
        const dist = originPos.distanceTo(destPos);
        const mid = originPos.clone().add(destPos).multiplyScalar(0.5);
        const lift = RADIUS + Math.min(dist * 0.44, 0.92);
        mid.normalize().multiplyScalar(lift);

        const curve = new THREE.QuadraticBezierCurve3(originPos, mid, destPos);
        const pts = curve.getPoints(56);
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        geo.setDrawRange(0, 0);

        const mat = new THREE.LineBasicMaterial({
          color: 0x96eeda,
          transparent: true,
          opacity: 0.58,
          depthWrite: false,
        });
        const line = new THREE.Line(geo, mat);
        globeGroup.add(line);

        const dotMat = new THREE.MeshBasicMaterial({
          color: 0x96eeda,
          transparent: true,
          opacity: 0,
        });
        const dot = new THREE.Mesh(cityDotGeo, dotMat);
        dot.position.copy(destPos);
        globeGroup.add(dot);

        arcItems.push({
          line,
          geo,
          mat,
          dot,
          dotMat,
          totalVerts: pts.length,
          startTime: 0.35 + idx * ARC_STAGGER_SECONDS,
          landed: false,
        });
      });

      // Interaction state: gentle drag inertia + pointer parallax tilt
      let isDragging = false;
      let lastX = 0;
      let lastY = 0;
      let velY = 0;
      let velX = 0;
      let pointerX = 0;
      let pointerY = 0;
      let smoothTiltX = 0;
      let smoothTiltY = 0;

      const dom = renderer.domElement;
      dom.style.cursor = 'grab';
      dom.style.touchAction = 'pan-y';

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        dom.style.cursor = 'grabbing';
        dom.setPointerCapture?.(e.pointerId);
      };

      const onPointerMove = (e: PointerEvent) => {
        const rect = dom.getBoundingClientRect();
        pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

        if (!isDragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = dx * 0.0045;
        velX = dy * 0.003;
      };

      const onPointerUp = (e: PointerEvent) => {
        isDragging = false;
        dom.style.cursor = 'grab';
        dom.releasePointerCapture?.(e.pointerId);
      };

      dom.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);

      // Pause rendering when off-screen
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 },
      );
      io.observe(container);

      // Resize observer
      const ro = new ResizeObserver(() => {
        if (!renderer || disposed) return;
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 600;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(container);

      let landedCount = 0;
      let startPerf = performance.now();
      let prevPerf = startPerf;

      function afterDraw(cb: () => void) {
        if (!renderer) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl.fenceSync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      }

      const tick = () => {
        if (disposed || !renderer) return;
        const now = performance.now();
        const dt = Math.min((now - prevPerf) / 1000, 0.05);
        prevPerf = now;

        if (!isVisible) {
          frameId = window.setTimeout(tick, 180);
          return;
        }

        const elapsed = (now - startPerf) / 1000;

        // Slow auto-rotation + drag inertia
        if (!isDragging) {
          globeGroup.rotation.y += 0.0016 + velY;
          globeGroup.rotation.x = THREE.MathUtils.clamp(globeGroup.rotation.x + velX, -0.35, 0.85);
          velY *= Math.pow(0.92, dt * 60);
          velX *= Math.pow(0.92, dt * 60);
        } else {
          globeGroup.rotation.y += velY;
          globeGroup.rotation.x = THREE.MathUtils.clamp(globeGroup.rotation.x + velX, -0.35, 0.85);
        }

        // Gentle pointer parallax tilt on camera
        smoothTiltX = THREE.MathUtils.damp(smoothTiltX, pointerX * 0.24, 3.2, dt);
        smoothTiltY = THREE.MathUtils.damp(smoothTiltY, -pointerY * 0.18, 3.2, dt);
        camera.position.x = smoothTiltX;
        camera.position.y = smoothTiltY;
        camera.lookAt(0, 0, 0);

        // Pulse origin ring (Bosnia)
        const pulsePhase = (elapsed * 0.65) % 1;
        const ringScale = 1 + pulsePhase * 2.1;
        pulseRing.scale.setScalar(ringScale);
        pulseRingMat.opacity = (1 - pulsePhase) * 0.72;
        originHalo.scale.setScalar(1 + Math.sin(elapsed * 2.4) * 0.16);

        // Animate arcs drawing in one by one with power3.inOut
        let newlyLanded = false;
        for (let i = 0; i < arcItems.length; i++) {
          const item = arcItems[i];
          const local = (elapsed - item.startTime) / ARC_DRAW_SECONDS;
          if (local <= 0) continue;
          const eased = power3InOut(local);
          const count = Math.max(2, Math.floor(eased * item.totalVerts));
          item.geo.setDrawRange(0, count);
          if (local >= 0.96 && !item.landed) {
            item.landed = true;
            landedCount += 1;
            newlyLanded = true;
          }
          if (local >= 0.88) {
            item.dotMat.opacity = Math.min(1, (local - 0.88) * 8);
          }
          // Slightly soften settled arcs so network stays refined
          if (local > 1.2) {
            item.mat.opacity = 0.42;
          }
        }
        if (newlyLanded) {
          callbackRef.current?.(BASE_FOUNDER_COUNT + landedCount * 3);
        }

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      callbackRef.current?.(BASE_FOUNDER_COUNT);
      renderer.compile(scene, camera);
      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        io.disconnect();
        ro.disconnect();
        dom.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh | THREE.Line | THREE.Points;
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
            else mesh.material.dispose();
          }
        });
        renderer?.dispose();
      };
    } catch {
      setUseFallback(true);
      callbackRef.current?.(BASE_FOUNDER_COUNT + FOUNDER_CITIES.length * 3);
      return () => {
        disposed = true;
        renderer?.dispose();
      };
    }
  }, []);

  useEffect(() => {
    if (!useFallback || !fallbackCanvasRef.current) return;
    const canvas = fallbackCanvasRef.current;
    drawStaticFallback(canvas);
    const onResize = () => drawStaticFallback(canvas);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [useFallback]);

  return (
    <div className="relative h-full w-full select-none" aria-hidden="true">
      {useFallback ? (
        <canvas ref={fallbackCanvasRef} className="h-full w-full" />
      ) : (
        <div ref={containerRef} className="h-full w-full" />
      )}
    </div>
  );
}
