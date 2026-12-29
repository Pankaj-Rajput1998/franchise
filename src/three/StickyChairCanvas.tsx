import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  buildDesignerChair,
  type ProceduralChairResult,
  type UpholsteryFinish,
} from './chairBuilder';
import { LUXOX_ASSETS } from '../data/luxoxData';

export type ChairAnimationMode = 'float' | 'orbit' | 'tilt' | 'spotlight';

interface StickyChairCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<{ x: number; y: number }>;
  introReady: boolean;
  reducedMotion: boolean;
  animationMode: ChairAnimationMode;
  upholsteryFinish: UpholsteryFinish;
}

interface StagePose {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  spotIntensity: number;
  visibility: number;
}

const KEYFRAMES: { t: number; pose: StagePose }[] = [
  {
    // 01. Hero — Centered floating chair framed cleanly BELOW headline and ABOVE controls
    t: 0.0,
    pose: {
      x: 0.0,
      y: -0.22,
      z: 0.0,
      rotX: 0.07,
      rotY: 0.52,
      rotZ: 0.0,
      scale: 0.72,
      spotIntensity: 1.35,
      visibility: 1.0,
    },
  },
  {
    // 02. Massive Typography — Slides right & pivots 90 deg beside headline
    t: 0.17,
    pose: {
      x: 1.48,
      y: -0.08,
      z: 0.08,
      rotX: 0.05,
      rotY: Math.PI * 0.58,
      rotZ: -0.02,
      scale: 0.82,
      spotIntensity: 1.3,
      visibility: 0.96,
    },
  },
  {
    // Transition cleanly out BEFORE entering "Crafted for every elevation." cards
    t: 0.27,
    pose: {
      x: 1.85,
      y: -0.25,
      z: -0.8,
      rotX: 0.08,
      rotY: Math.PI * 0.85,
      rotZ: 0.0,
      scale: 0.65,
      spotIntensity: 0.8,
      visibility: 0.0,
    },
  },
  {
    // 03. Collection Cards — Completely hidden so chair NEVER overlaps cards
    t: 0.48,
    pose: {
      x: 1.35,
      y: -0.35,
      z: -1.1,
      rotX: 0.06,
      rotY: Math.PI * 1.42,
      rotZ: 0.0,
      scale: 0.65,
      spotIntensity: 0.6,
      visibility: 0.0,
    },
  },
  {
    // 04. Immersive Showroom — Re-enters gracefully inside dark flagship room on right
    t: 0.56,
    pose: {
      x: 1.02,
      y: -0.22,
      z: -0.05,
      rotX: 0.06,
      rotY: Math.PI * 1.72,
      rotZ: -0.01,
      scale: 0.78,
      spotIntensity: 1.65,
      visibility: 0.95,
    },
  },
  {
    // 05. Franchise Opportunity & Journey — Fades cleanly behind editorial sections
    t: 0.67,
    pose: {
      x: -0.4,
      y: 0.0,
      z: -1.4,
      rotX: 0.08,
      rotY: Math.PI * 2.1,
      rotZ: 0.0,
      scale: 0.6,
      spotIntensity: 0.8,
      visibility: 0.0,
    },
  },
  {
    // Stay cleared out during Franchise Roadmap
    t: 0.78,
    pose: {
      x: 0.0,
      y: -0.2,
      z: -0.6,
      rotX: 0.08,
      rotY: Math.PI * 2.35,
      rotZ: 0.0,
      scale: 0.7,
      spotIntensity: 1.0,
      visibility: 0.0,
    },
  },
  {
    // 06. Final Dark Espresso Spotlight — Returns centered under warm sculptural spotlight
    t: 0.86,
    pose: {
      x: 0.0,
      y: -0.18,
      z: 0.1,
      rotX: 0.08,
      rotY: Math.PI * 2.55,
      rotZ: 0.0,
      scale: 0.8,
      spotIntensity: 2.15,
      visibility: 1.0,
    },
  },
  {
    // 07. Contact & Footer — Smooth fade down away from form inputs
    t: 0.95,
    pose: {
      x: 0.0,
      y: -1.55,
      z: -0.6,
      rotX: 0.14,
      rotY: Math.PI * 2.8,
      rotZ: 0.0,
      scale: 0.8,
      spotIntensity: 0.5,
      visibility: 0.0,
    },
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function samplePose(progress: number, out: StagePose): StagePose {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const k0 = KEYFRAMES[i];
    const k1 = KEYFRAMES[i + 1];
    if (p >= k0.t && p <= k1.t) {
      const localT = smoothstep((p - k0.t) / Math.max(0.0001, k1.t - k0.t));
      out.x = lerp(k0.pose.x, k1.pose.x, localT);
      out.y = lerp(k0.pose.y, k1.pose.y, localT);
      out.z = lerp(k0.pose.z, k1.pose.z, localT);
      out.rotX = lerp(k0.pose.rotX, k1.pose.rotX, localT);
      out.rotY = lerp(k0.pose.rotY, k1.pose.rotY, localT);
      out.rotZ = lerp(k0.pose.rotZ, k1.pose.rotZ, localT);
      out.scale = lerp(k0.pose.scale, k1.pose.scale, localT);
      out.spotIntensity = lerp(k0.pose.spotIntensity, k1.pose.spotIntensity, localT);
      out.visibility = lerp(k0.pose.visibility, k1.pose.visibility, localT);
      return out;
    }
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1].pose;
  Object.assign(out, last);
  return out;
}

function detectSoftwareGl(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|Softpipe|Software Rasterizer/i.test(rendererStr);
  } catch {
    return true;
  }
}

export function StickyChairCanvas({
  scrollProgressRef,
  mouseRef,
  introReady,
  reducedMotion,
  animationMode,
  upholsteryFinish,
}: StickyChairCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const introReadyRef = useRef(introReady);
  const modeRef = useRef<ChairAnimationMode>(animationMode);
  const finishRef = useRef<UpholsteryFinish>(upholsteryFinish);
  const chairApiRef = useRef<ProceduralChairResult | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    introReadyRef.current = introReady;
  }, [introReady]);

  useEffect(() => {
    modeRef.current = animationMode;
  }, [animationMode]);

  useEffect(() => {
    finishRef.current = upholsteryFinish;
    chairApiRef.current?.setUpholsteryFinish(upholsteryFinish);
  }, [upholsteryFinish]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl && !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(aspect < 0.85 ? 44 : 34, aspect, 0.1, 40);
    camera.position.set(0, 0.56, aspect < 0.85 ? 6.0 : 4.9);
    camera.lookAt(0, -0.05, 0);

    // Environment reflection via PMREM + RoomEnvironment (zero external .hdr fetches)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Sculptural gallery lighting rig (calibrated for rich shadows & zero ivory highlight blowout)
    const hemiLight = new THREE.HemisphereLight('#F7EBDA', '#261C15', 0.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFEAD1', 1.28);
    keyLight.position.set(4.5, 4.8, 3.8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#8F98A3', 0.28);
    fillLight.position.set(-4.0, 1.2, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#D9B17C', 0.88);
    rimLight.position.set(-4.2, 3.2, -3.5);
    scene.add(rimLight);

    const spotLight = new THREE.SpotLight('#FFF0DA', 1.35, 22, Math.PI * 0.28, 0.82, 1.25);
    spotLight.position.set(1.2, 5.2, 2.6);
    scene.add(spotLight);
    scene.add(spotLight.target);

    // Procedural Italian lounge chair & grounded contact shadow
    const maxAniso = isSoftwareGl ? 1 : Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const chair = buildDesignerChair(maxAniso);
    chairApiRef.current = chair;
    chair.setUpholsteryFinish(finishRef.current);
    scene.add(chair.group);
    scene.add(chair.shadowMesh);

    const targetPose: StagePose = { ...KEYFRAMES[0].pose };
    const currentPose: StagePose = { ...KEYFRAMES[0].pose };
    let introProgress = introReadyRef.current ? 1 : 0;
    let accumOrbitYaw = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let disposed = false;

    const rawGl = renderer.getContext();
    const gl2 =
      typeof WebGL2RenderingContext !== 'undefined' && rawGl instanceof WebGL2RenderingContext
        ? rawGl
        : null;
    let pendingFence: WebGLSync | null = null;
    const afterDraw = (nextTick: () => void) => {
      if (!isSoftwareGl || !gl2) {
        rafId = requestAnimationFrame(nextTick);
        return;
      }
      pendingFence = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl2.flush();
      const poll = () => {
        if (disposed) return;
        if (!pendingFence) {
          rafId = requestAnimationFrame(nextTick);
          return;
        }
        const status = gl2.clientWaitSync(pendingFence, 0, 0);
        if (status === gl2.CONDITION_SATISFIED || status === gl2.ALREADY_SIGNALED) {
          gl2.deleteSync(pendingFence);
          pendingFence = null;
          rafId = requestAnimationFrame(nextTick);
        } else {
          setTimeout(poll, 4);
        }
      };
      poll();
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const asp = w / h;
      camera.aspect = asp;
      camera.fov = asp < 0.85 ? 44 : 34;
      camera.position.z = asp < 0.85 ? 6.0 : 4.9;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      if (introReadyRef.current && introProgress < 1) {
        introProgress = Math.min(1, introProgress + dt * 0.9);
      }

      samplePose(scrollProgressRef.current, targetPose);

      const currentAspect = camera.aspect;
      const xMultiplier = currentAspect < 0.85 ? 0.25 : 1.0;

      const dampFactor = reducedMotion ? 16 : 6.4;
      currentPose.x = THREE.MathUtils.damp(currentPose.x, targetPose.x * xMultiplier, dampFactor, dt);
      currentPose.y = THREE.MathUtils.damp(currentPose.y, targetPose.y, dampFactor, dt);
      currentPose.z = THREE.MathUtils.damp(currentPose.z, targetPose.z, dampFactor, dt);
      currentPose.rotX = THREE.MathUtils.damp(currentPose.rotX, targetPose.rotX, dampFactor, dt);
      currentPose.rotY = THREE.MathUtils.damp(currentPose.rotY, targetPose.rotY, dampFactor, dt);
      currentPose.rotZ = THREE.MathUtils.damp(currentPose.rotZ, targetPose.rotZ, dampFactor, dt);
      currentPose.scale = THREE.MathUtils.damp(currentPose.scale, targetPose.scale, dampFactor, dt);
      currentPose.spotIntensity = THREE.MathUtils.damp(
        currentPose.spotIntensity,
        targetPose.spotIntensity,
        5.5,
        dt
      );
      currentPose.visibility = THREE.MathUtils.damp(
        currentPose.visibility,
        targetPose.visibility,
        8.5,
        dt
      );

      // Distinct real-time Chair Animation Effects driven by active mode
      const activeMode = modeRef.current;
      const mx = reducedMotion ? 0 : mouseRef.current.x;
      const my = reducedMotion ? 0 : mouseRef.current.y;

      let extraY = 0;
      let extraRotX = 0;
      let extraRotY = 0;
      let extraRotZ = 0;
      let extraScale = 1.0;
      let spotX = 0.4;
      let spotZ = 2.4;
      let spotBoost = 1.0;

      if (!reducedMotion) {
        if (activeMode === 'float') {
          extraY = Math.sin(elapsed * 1.3) * 0.06;
          extraRotY = Math.sin(elapsed * 0.55) * 0.28 + mx * 0.24;
          extraRotX = my * 0.12;
          extraRotZ = Math.sin(elapsed * 0.9) * 0.018 - mx * 0.035;
        } else if (activeMode === 'orbit') {
          accumOrbitYaw += dt * 0.82;
          extraY = Math.sin(elapsed * 1.0) * 0.03;
          extraRotY = accumOrbitYaw + mx * 0.18;
          extraRotX = my * 0.08;
        } else if (activeMode === 'tilt') {
          extraY = Math.sin(elapsed * 1.8) * 0.025 + my * 0.07;
          extraRotY = mx * 0.72;
          extraRotX = my * 0.3;
          extraRotZ = -mx * 0.1;
          extraScale = 1.0 + Math.abs(mx) * 0.05;
        } else if (activeMode === 'spotlight') {
          extraY = Math.sin(elapsed * 1.65) * 0.04;
          extraRotY = Math.sin(elapsed * 0.45) * 0.38 + mx * 0.2;
          extraScale = 1.0 + Math.sin(elapsed * 1.65) * 0.04;
          spotX = Math.cos(elapsed * 1.15) * 4.2;
          spotZ = Math.sin(elapsed * 1.15) * 3.4 + 0.8;
          spotBoost = 1.65;
        }
      }

      const introEase = 1 - Math.pow(1 - introProgress, 3);
      const introSpin = reducedMotion ? 0 : (1 - introEase) * -Math.PI * 0.8;
      const introScale = reducedMotion ? 1 : 0.78 + introEase * 0.22;

      chair.group.position.set(
        currentPose.x + mx * (activeMode === 'tilt' ? 0.16 : 0.07),
        currentPose.y + extraY,
        currentPose.z
      );
      chair.group.rotation.set(
        currentPose.rotX + extraRotX,
        currentPose.rotY + extraRotY + introSpin,
        currentPose.rotZ + extraRotZ
      );

      const finalScale =
        currentPose.scale * extraScale * introScale * (currentAspect < 0.85 ? 0.8 : 1.0);
      chair.group.scale.setScalar(finalScale);

      chair.shadowMesh.position.set(
        currentPose.x + mx * 0.05,
        currentPose.y - 0.88,
        currentPose.z
      );
      const shadowScale = finalScale * (1.0 - extraY * 0.8);
      chair.shadowMesh.scale.setScalar(Math.max(0.4, shadowScale));

      const shadowMat = chair.shadowMesh.material as THREE.MeshBasicMaterial;
      shadowMat.opacity = 0.8 * currentPose.visibility;

      spotLight.position.set(currentPose.x + spotX, 5.1, spotZ);
      spotLight.intensity = currentPose.spotIntensity * spotBoost;
      spotLight.target.position.set(currentPose.x, currentPose.y, currentPose.z);
      spotLight.target.updateMatrixWorld();

      if (wrapRef.current) {
        const clamped = Math.max(0, Math.min(1, currentPose.visibility));
        wrapRef.current.style.opacity = String(clamped);
        wrapRef.current.style.visibility = clamped < 0.01 ? 'hidden' : 'visible';
      }

      renderer.render(scene, camera);
      afterDraw(() => tick(performance.now()));
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (pendingFence && gl2) {
        gl2.deleteSync(pendingFence);
      }
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      chairApiRef.current = null;
      chair.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseRef, reducedMotion, scrollProgressRef]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {!webglUnavailable ? (
        <div ref={mountRef} className="h-full w-full" />
      ) : (
        <div className="flex h-full w-full items-center justify-center opacity-85">
          <img
            src={LUXOX_ASSETS.brandChair}
            alt=""
            className="h-[52vh] w-auto object-contain drop-shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
