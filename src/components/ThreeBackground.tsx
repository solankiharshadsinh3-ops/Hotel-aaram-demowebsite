import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated lookAt target to avoid per-frame GC allocations
const _lookAtTarget = new THREE.Vector3(0, 0, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBokehTexture(innerRgba: string, midRgba: string, outerRgba: string): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 1, half, half, half);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.45, midRgba);
    grad.addColorStop(1, outerRgba);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const getOptimalDpr = (vpW: number) =>
      isSoftwareGl ? 1 : vpW < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(getOptimalDpr(width));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Zero-dependency procedural studio environment map for metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 1.8, 12);

    // Balanced warm/cool hospitality lighting rig
    const hemiLight = new THREE.HemisphereLight(0xe5d2a7, 0x0b1628, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7b8, 2.1);
    keyLight.position.set(7, 9, 8);
    scene.add(keyLight);

    const coolFillLight = new THREE.DirectionalLight(0x7aa4dc, 0.9);
    coolFillLight.position.set(-8, -4, 6);
    scene.add(coolFillLight);

    const rimLight = new THREE.PointLight(0xc6a464, 3.2, 32, 1.5);
    rimLight.position.set(0, 3, -4);
    scene.add(rimLight);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Shared luxury PBR materials (varied roughness >= 0.25 between adjacent gold & sapphire)
    const goldMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc6a464,
        metalness: 0.92,
        roughness: 0.2,
        clearcoat: 0.35,
        clearcoatRoughness: 0.18,
        transparent: true,
        opacity: 0.44,
      })
    );

    const burnishedBronzeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa88647,
        metalness: 0.84,
        roughness: 0.34,
        transparent: true,
        opacity: 0.4,
      })
    );

    const sapphireMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f213d,
        metalness: 0.32,
        roughness: 0.62,
        transparent: true,
        opacity: 0.34,
      })
    );

    const pearlAccentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe5d2a7,
        emissive: 0xc6a464,
        emissiveIntensity: 0.14,
        metalness: 0.55,
        roughness: 0.28,
        transparent: true,
        opacity: 0.52,
      })
    );

    // Shared particle sprite textures
    const goldBokehTex = createBokehTexture(
      'rgba(232, 203, 138, 0.95)',
      'rgba(198, 164, 100, 0.4)',
      'rgba(198, 164, 100, 0)'
    );
    textures.push(goldBokehTex);

    const navyBokehTex = createBokehTexture(
      'rgba(29, 51, 84, 0.72)',
      'rgba(19, 35, 60, 0.3)',
      'rgba(11, 22, 40, 0)'
    );
    textures.push(navyBokehTex);

    // --- Composite Assembly 1: Celestial Astrolabe Medallion (Upper-Right Flank) ---
    const astrolabeGroup = new THREE.Group();
    const outerRingGeo = trackGeo(new THREE.TorusGeometry(1.55, 0.028, 16, 72));
    const midRingGeo = trackGeo(new THREE.TorusGeometry(1.12, 0.022, 14, 60));
    const innerCollarGeo = trackGeo(new THREE.TorusGeometry(0.62, 0.018, 12, 48));
    const coreGemGeo = trackGeo(new THREE.OctahedronGeometry(0.42, 0));
    const finialSphereGeo = trackGeo(new THREE.SphereGeometry(0.065, 14, 14));

    const astroOuter = new THREE.Mesh(outerRingGeo, goldMat);
    const astroMid = new THREE.Mesh(midRingGeo, burnishedBronzeMat);
    astroMid.rotation.set(Math.PI / 3, Math.PI / 5, 0);
    const astroCollar = new THREE.Mesh(innerCollarGeo, goldMat);
    astroCollar.rotation.set(-Math.PI / 4, Math.PI / 3, 0);
    const astroCore = new THREE.Mesh(coreGemGeo, sapphireMat);

    astrolabeGroup.add(astroOuter, astroMid, astroCollar, astroCore);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const finial = new THREE.Mesh(finialSphereGeo, pearlAccentMat);
      finial.position.set(Math.cos(angle) * 1.55, Math.sin(angle) * 1.55, 0);
      astrolabeGroup.add(finial);
    }
    scene.add(astrolabeGroup);

    // --- Composite Assembly 2: Boutique Brass Knot & Halo (Mid-Left Flank) ---
    const lanternGroup = new THREE.Group();
    const knotGeo = trackGeo(new THREE.TorusKnotGeometry(0.76, 0.04, 88, 12, 2, 3));
    const haloGeo = trackGeo(new THREE.TorusGeometry(1.36, 0.024, 14, 64));
    const spindlePoints = [
      new THREE.Vector2(0.0, -0.22),
      new THREE.Vector2(0.09, -0.08),
      new THREE.Vector2(0.04, 0.08),
      new THREE.Vector2(0.0, 0.22),
    ];
    const spindleGeo = trackGeo(new THREE.LatheGeometry(spindlePoints, 20));

    const knotMesh = new THREE.Mesh(knotGeo, goldMat);
    const haloMesh = new THREE.Mesh(haloGeo, sapphireMat);
    haloMesh.rotation.x = Math.PI / 2.4;
    const topFinial = new THREE.Mesh(spindleGeo, burnishedBronzeMat);
    topFinial.position.y = 1.38;
    const bottomFinial = new THREE.Mesh(spindleGeo, burnishedBronzeMat);
    bottomFinial.position.y = -1.38;
    bottomFinial.rotation.z = Math.PI;

    lanternGroup.add(knotMesh, haloMesh, topFinial, bottomFinial);
    scene.add(lanternGroup);

    // --- Composite Assembly 3: Architectural Lotus Prism Ring (Lower-Right Flank) ---
    const prismGroup = new THREE.Group();
    const hexFrameGeo = trackGeo(new THREE.TorusGeometry(1.42, 0.024, 6, 6));
    const octFrameGeo = trackGeo(new THREE.TorusGeometry(1.04, 0.02, 8, 8));
    const prismCoreGeo = trackGeo(new THREE.IcosahedronGeometry(0.4, 0));

    const hexFrame = new THREE.Mesh(hexFrameGeo, goldMat);
    const octFrame = new THREE.Mesh(octFrameGeo, burnishedBronzeMat);
    octFrame.rotation.set(Math.PI / 5, Math.PI / 4, 0);
    const prismCore = new THREE.Mesh(prismCoreGeo, sapphireMat);
    const prismPearlA = new THREE.Mesh(finialSphereGeo, pearlAccentMat);
    prismPearlA.position.set(1.42, 0, 0);
    const prismPearlB = new THREE.Mesh(finialSphereGeo, pearlAccentMat);
    prismPearlB.position.set(-1.42, 0, 0);

    prismGroup.add(hexFrame, octFrame, prismCore, prismPearlA, prismPearlB);
    scene.add(prismGroup);

    // --- Layered Floating Particle Systems ---
    const goldParticleCount = width < 768 ? 95 : 150;
    const goldPositions = new Float32Array(goldParticleCount * 3);
    for (let i = 0; i < goldParticleCount; i++) {
      goldPositions[i * 3] = (Math.random() - 0.5) * 24;
      goldPositions[i * 3 + 1] = -18 + Math.random() * 28;
      goldPositions[i * 3 + 2] = -7 + Math.random() * 8;
    }
    const goldParticlesGeo = trackGeo(new THREE.BufferGeometry());
    goldParticlesGeo.setAttribute('position', new THREE.BufferAttribute(goldPositions, 3));
    const goldParticlesMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.24,
        map: goldBokehTex,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        blending: THREE.NormalBlending,
        sizeAttenuation: true,
      })
    );
    const goldParticles = new THREE.Points(goldParticlesGeo, goldParticlesMat);
    scene.add(goldParticles);

    const navyParticleCount = 70;
    const navyPositions = new Float32Array(navyParticleCount * 3);
    for (let i = 0; i < navyParticleCount; i++) {
      navyPositions[i * 3] = (Math.random() - 0.5) * 22;
      navyPositions[i * 3 + 1] = -18 + Math.random() * 28;
      navyPositions[i * 3 + 2] = -8 + Math.random() * 7;
    }
    const navyParticlesGeo = trackGeo(new THREE.BufferGeometry());
    navyParticlesGeo.setAttribute('position', new THREE.BufferAttribute(navyPositions, 3));
    const navyParticlesMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.28,
        map: navyBokehTex,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    const navyParticles = new THREE.Points(navyParticlesGeo, navyParticlesMat);
    scene.add(navyParticles);

    // Responsive placement helper
    const updateResponsiveLayout = (vpWidth: number) => {
      const isCompact = vpWidth < 768;
      const scaleFactor = isCompact ? 0.56 : vpWidth < 1100 ? 0.78 : 0.95;
      const spreadX = isCompact ? 2.5 : vpWidth < 1100 ? 4.2 : 5.4;

      astrolabeGroup.scale.setScalar(scaleFactor);
      astrolabeGroup.position.set(spreadX, 1.9, -2.2);

      lanternGroup.scale.setScalar(scaleFactor * 0.92);
      lanternGroup.position.set(-spreadX, -4.4, -2.8);

      prismGroup.scale.setScalar(scaleFactor * 0.96);
      prismGroup.position.set(spreadX * 0.96, -10.4, -2.4);
    };
    updateResponsiveLayout(width);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Scroll & subtle pointer parallax state
    let targetScroll = 0;
    let smoothScroll = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    let cachedMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const updateMaxScroll = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const computeScrollProgress = () => {
      targetScroll = THREE.MathUtils.clamp(window.scrollY / cachedMaxScroll, 0, 1);
    };
    computeScrollProgress();
    smoothScroll = targetScroll;

    const onScroll = () => {
      computeScrollProgress();
      if (prefersReducedMotion) {
        smoothScroll = targetScroll;
        camera.position.y = 1.8 - smoothScroll * 12.6;
        _lookAtTarget.set(0, camera.position.y - 0.5, -2.5);
        camera.lookAt(_lookAtTarget);
        renderer.render(scene, camera);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(getOptimalDpr(w));
      updateResponsiveLayout(w);
      updateMaxScroll();
      computeScrollProgress();
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            updateMaxScroll();
            computeScrollProgress();
          })
        : null;
    resizeObserver?.observe(document.documentElement);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // Animation loop state
    let frameId = 0;
    let isDisposed = false;
    let isPaused = document.hidden;
    const clock = new THREE.Clock();

    const updateScene = (delta: number, elapsed: number) => {
      // Smooth exponential damping for scroll and pointer parallax
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 4.5, delta);
      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, targetPointerX, 3.2, delta);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, targetPointerY, 3.2, delta);

      const camY = 1.8 - smoothScroll * 12.6;
      const swayX = Math.sin(smoothScroll * Math.PI * 1.4) * 0.45 + smoothPointerX * 0.38;
      const swayY = -smoothPointerY * 0.24;

      camera.position.set(swayX, camY + swayY, 12);
      _lookAtTarget.set(swayX * 0.35, camY - 0.4, -2.5);
      camera.lookAt(_lookAtTarget);

      // Gentle continuous architectural sculpture motion + scroll reaction
      astrolabeGroup.rotation.y = elapsed * 0.12 + smoothScroll * 1.6;
      astrolabeGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.14 + smoothScroll * 0.45;
      astroMid.rotation.z = elapsed * 0.18;
      astroCore.rotation.y = -elapsed * 0.25;

      lanternGroup.rotation.y = -elapsed * 0.1 + smoothScroll * 1.8;
      lanternGroup.rotation.z = Math.cos(elapsed * 0.18) * 0.12;
      haloMesh.rotation.z = elapsed * 0.16;

      prismGroup.rotation.y = elapsed * 0.11 - smoothScroll * 1.5;
      prismGroup.rotation.x = Math.sin(elapsed * 0.19) * 0.16;
      octFrame.rotation.z = -elapsed * 0.15;

      // GPU-friendly subtle floating particle drift (zero per-frame buffer re-uploads)
      goldParticles.position.y = Math.sin(elapsed * 0.28) * 0.45;
      goldParticles.rotation.y = elapsed * 0.018 + smoothPointerX * 0.04;
      navyParticles.position.y = Math.cos(elapsed * 0.22) * 0.35;
      navyParticles.rotation.y = -elapsed * 0.014 - smoothPointerX * 0.03;
    };

    const afterDraw = (cb: () => void) => {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (isDisposed || isPaused) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      updateScene(delta, elapsed);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    let isContextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const onContextRestored = () => {
      isContextLost = false;
      if (!isPaused && !prefersReducedMotion && !isDisposed) {
        clock.getDelta();
        tick();
      } else if (prefersReducedMotion && !isDisposed) {
        renderer.render(scene, camera);
      }
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);

    const onVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused && !isContextLost && !prefersReducedMotion && !isDisposed) {
        clock.getDelta();
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (prefersReducedMotion) {
      updateScene(0.016, 0);
      renderer.render(scene, camera);
    } else if (!isPaused) {
      tick();
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored, false);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-[5] pointer-events-none select-none overflow-hidden"
    />
  );
}

export default ThreeBackground;
