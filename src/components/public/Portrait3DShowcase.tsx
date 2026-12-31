'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';

interface Portrait3DShowcaseProps {
  theme: 'light' | 'dark';
}

function createBackplateTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 820;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = isDark ? 'rgba(59,130,246,0.35)' : 'rgba(37,99,235,0.28)';
    ctx.lineWidth = 5;
    ctx.strokeRect(52, 56, canvas.width - 104, canvas.height - 112);

    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)';
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 76, canvas.width - 144, canvas.height - 152);

    const cx = canvas.width / 2;

    // Center monogram badge
    ctx.fillStyle = isDark ? '#1e293b' : '#111827';
    ctx.fillRect(cx - 76, 250, 152, 152);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 58px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('IF', cx, 328);

    // Name
    ctx.fillStyle = isDark ? '#f8fafc' : '#111827';
    ctx.font = '700 48px "Space Grotesk", sans-serif';
    ctx.fillText('ILHAM FAZRIL', cx, 514);

    // Role in accent blue
    ctx.fillStyle = isDark ? '#60a5fa' : '#2563eb';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText('WEB DEVELOPER · SOFTWARE ENGINEER', cx, 578);

    // Divider line
    ctx.fillStyle = isDark ? 'rgba(148,163,184,0.25)' : 'rgba(100,116,139,0.25)';
    ctx.fillRect(cx - 130, 646, 260, 2);

    // Location & Brand
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText('CIMAHI · JAWA BARAT', cx, 712);
    ctx.fillText('ILHAM.DEV · WEB DEVELOPER', cx, 756);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export const Portrait3DShowcase: React.FC<Portrait3DShowcaseProps> = ({
  theme,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const themeHandlerRef = useRef<((nextTheme: 'light' | 'dark') => void) | null>(
    null
  );

  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    themeHandlerRef.current?.(theme);
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let loopRaf = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envRenderTarget: THREE.WebGLRenderTarget | null = null;

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    try {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 400;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const gl = renderer.getContext();
      const dbg = gl.getExtension('WEBGL_DEBUG_RENDERER_INFO');
      const gpuName = dbg
        ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
        : '';
      const isSoftwareGl = /SwiftShader|llvmpipe|WARP/i.test(gpuName);

      container.innerHTML = '';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.touchAction = 'pan-y';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
      const initialCamPos = new THREE.Vector3(0.28, 0.12, 4.95);
      camera.position.copy(initialCamPos);

      const targetSpherical = new THREE.Spherical().setFromVector3(initialCamPos);
      const currentSpherical = new THREE.Spherical();

      // Studio reflection environment
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRenderTarget.texture;
      scene.environmentIntensity = 0.72;
      roomEnv.dispose();

      // 3-point balanced studio lighting
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.68);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
      keyLight.position.set(3.0, 4.0, 4.5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.68);
      fillLight.position.set(-3.5, 1.0, 2.5);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
      rimLight.position.set(-1.5, 3.0, -4.0);
      scene.add(rimLight);

      // Composite 3D Portrait Frame Group (4:5 portrait matching uploaded photo)
      const artifactGroup = new THREE.Group();
      scene.add(artifactGroup);

      const isDarkInitially = theme === 'dark';

      // 1. Beveled Outer Metallic Frame
      const outerW = 2.08;
      const outerH = 2.52;
      const innerCutoutW = 1.72;
      const innerCutoutH = 2.16;
      const frameShape = new THREE.Shape();
      frameShape.moveTo(-outerW / 2, -outerH / 2);
      frameShape.lineTo(outerW / 2, -outerH / 2);
      frameShape.lineTo(outerW / 2, outerH / 2);
      frameShape.lineTo(-outerW / 2, outerH / 2);
      frameShape.closePath();

      const holePath = new THREE.Path();
      holePath.moveTo(-innerCutoutW / 2, -innerCutoutH / 2);
      holePath.lineTo(innerCutoutW / 2, -innerCutoutH / 2);
      holePath.lineTo(innerCutoutW / 2, innerCutoutH / 2);
      holePath.lineTo(-innerCutoutW / 2, innerCutoutH / 2);
      holePath.closePath();
      frameShape.holes.push(holePath);

      const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.022,
        bevelSegments: 3,
      });
      frameGeo.translate(0, 0, -0.07);
      disposableGeometries.push(frameGeo);

      const frameMat = new THREE.MeshStandardMaterial({
        color: isDarkInitially ? 0x1e293b : 0xdbeafe,
        metalness: 0.78,
        roughness: 0.28,
      });
      disposableMaterials.push(frameMat);

      const outerFrameMesh = new THREE.Mesh(frameGeo, frameMat);
      artifactGroup.add(outerFrameMesh);

      // 2. Recessed Matte Passe-Partout Core Block
      const coreGeo = new THREE.BoxGeometry(1.9, 2.34, 0.11);
      disposableGeometries.push(coreGeo);

      const passePartoutMat = new THREE.MeshStandardMaterial({
        color: isDarkInitially ? 0x0f172a : 0xffffff,
        roughness: 0.8,
        metalness: 0.05,
      });
      disposableMaterials.push(passePartoutMat);

      const coreMesh = new THREE.Mesh(coreGeo, passePartoutMat);
      coreMesh.position.z = -0.005;
      artifactGroup.add(coreMesh);

      // 3. Front Portrait Photo Plane
      const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const photoW = 1.6;
      const photoH = 2.04;
      const photoGeo = new THREE.PlaneGeometry(photoW, photoH);
      disposableGeometries.push(photoGeo);

      const photoMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.04,
      });
      disposableMaterials.push(photoMat);

      const photoMesh = new THREE.Mesh(photoGeo, photoMat);
      photoMesh.position.z = 0.056;
      artifactGroup.add(photoMesh);

      // 4. Subtle Front Protective Glass Layer
      const glassGeo = new THREE.PlaneGeometry(1.72, 2.16);
      disposableGeometries.push(glassGeo);

      const glassMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.045,
        roughness: 0.08,
        metalness: 0.15,
        depthWrite: false,
      });
      disposableMaterials.push(glassMat);

      const glassMesh = new THREE.Mesh(glassGeo, glassMat);
      glassMesh.position.z = 0.068;
      artifactGroup.add(glassMesh);

      // 5. Engraved Collector Backplate (visible when rotated 180 deg)
      const backGeo = new THREE.PlaneGeometry(1.78, 2.22);
      disposableGeometries.push(backGeo);

      const backTexture = createBackplateTexture(isDarkInitially);
      backTexture.anisotropy = maxAnisotropy;
      disposableTextures.push(backTexture);

      const backMat = new THREE.MeshStandardMaterial({
        map: backTexture,
        roughness: 0.55,
        metalness: 0.14,
      });
      disposableMaterials.push(backMat);

      const backMesh = new THREE.Mesh(backGeo, backMat);
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -0.066;
      artifactGroup.add(backMesh);

      // 6. 4 Machined Corner Mounting Pins
      const pinGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.175, 20);
      pinGeo.rotateX(Math.PI / 2);
      disposableGeometries.push(pinGeo);

      const pinMat = new THREE.MeshStandardMaterial({
        color: isDarkInitially ? 0x60a5fa : 0x2563eb,
        metalness: 0.85,
        roughness: 0.22,
      });
      disposableMaterials.push(pinMat);

      const pinOffsetX = 0.945;
      const pinOffsetY = 1.165;
      const pinPositions: [number, number][] = [
        [-pinOffsetX, pinOffsetY],
        [pinOffsetX, pinOffsetY],
        [-pinOffsetX, -pinOffsetY],
        [pinOffsetX, -pinOffsetY],
      ];
      pinPositions.forEach(([px, py]) => {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(px, py, 0);
        artifactGroup.add(pin);
      });

      // OrbitControls — free 360 rotation, NO zoom (so page scroll never hijacks)
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableRotate = true;
      controls.rotateSpeed = 0.85;
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;

      let isDragging = false;
      let isReturningHome = false;
      let lastInteractionAt = 0;
      const IDLE_RETURN_DELAY_MS = 2200;

      // Render scheduling
      let renderRequested = false;
      const renderNow = () => {
        renderRequested = false;
        if (disposed || !renderer) return;
        renderer.render(scene, camera);
      };

      const requestRender = () => {
        if (disposed || renderRequested) return;
        renderRequested = true;
        rafId = window.requestAnimationFrame(renderNow);
      };

      // Load local portrait texture
      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(
        PORTFOLIO_PROFILE.photoSrc,
        (loadedTex) => {
          if (disposed) {
            loadedTex.dispose();
            return;
          }
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.anisotropy = maxAnisotropy;

          // Exact cover mapping so the photo never stretches or distorts
          const imgW = loadedTex.image?.width || 1;
          const imgH = loadedTex.image?.height || 1;
          const imgAspect = imgW / imgH;
          const planeAspect = photoW / photoH;
          if (imgAspect > planeAspect) {
            const repeatX = planeAspect / imgAspect;
            loadedTex.repeat.set(repeatX, 1);
            loadedTex.offset.set((1 - repeatX) / 2, 0);
          } else {
            const repeatY = imgAspect / planeAspect;
            loadedTex.repeat.set(1, repeatY);
            // Slightly favor lower center so mountain peak, face, and sneakers stay framed
            loadedTex.offset.set(0, (1 - repeatY) * 0.35);
          }

          loadedTex.needsUpdate = true;
          disposableTextures.push(loadedTex);
          photoMat.map = loadedTex;
          photoMat.needsUpdate = true;
          requestRender();
        },
        undefined,
        () => {
          if (!disposed) setWebglFailed(true);
        }
      );

      let idleCheckTimer: number | null = null;

      const scheduleAutoReturn = () => {
        if (idleCheckTimer !== null) {
          window.clearTimeout(idleCheckTimer);
        }
        idleCheckTimer = window.setTimeout(() => {
          if (disposed || isDragging) return;
          isReturningHome = true;
          if (!loopRaf && !isSoftwareGl) {
            loopRaf = window.requestAnimationFrame(tick);
          } else if (isSoftwareGl && controls) {
            camera.position.copy(initialCamPos);
            controls.target.set(0, 0, 0);
            controls.update();
            requestRender();
          }
        }, IDLE_RETURN_DELAY_MS);
      };

      const handleControlsStart = () => {
        isDragging = true;
        isReturningHome = false;
        if (idleCheckTimer !== null) {
          window.clearTimeout(idleCheckTimer);
          idleCheckTimer = null;
        }
        if (!loopRaf && !isSoftwareGl) {
          loopRaf = window.requestAnimationFrame(tick);
        }
      };

      const handleControlsEnd = () => {
        isDragging = false;
        lastInteractionAt = performance.now();
        scheduleAutoReturn();
      };

      const handleControlsChange = () => {
        requestRender();
      };

      controls.addEventListener('start', handleControlsStart);
      controls.addEventListener('end', handleControlsEnd);
      controls.addEventListener('change', handleControlsChange);

      // Active animation loop when dragging, damping, or smoothly returning to front
      const tick = () => {
        loopRaf = 0;
        if (disposed || !controls || !renderer) return;

        let needsMoreFrames = false;

        if (isReturningHome && !isDragging) {
          currentSpherical.setFromVector3(camera.position);

          let deltaTheta = targetSpherical.theta - currentSpherical.theta;
          while (deltaTheta > Math.PI) deltaTheta -= Math.PI * 2;
          while (deltaTheta < -Math.PI) deltaTheta += Math.PI * 2;

          const deltaPhi = targetSpherical.phi - currentSpherical.phi;
          const deltaRadius = targetSpherical.radius - currentSpherical.radius;

          const ease = 0.055;
          currentSpherical.theta += deltaTheta * ease;
          currentSpherical.phi += deltaPhi * ease;
          currentSpherical.radius += deltaRadius * ease;

          camera.position.setFromSpherical(currentSpherical);
          controls.target.lerp(new THREE.Vector3(0, 0, 0), ease);
          controls.update();

          if (
            Math.abs(deltaTheta) < 0.004 &&
            Math.abs(deltaPhi) < 0.004 &&
            Math.abs(deltaRadius) < 0.004
          ) {
            camera.position.copy(initialCamPos);
            controls.target.set(0, 0, 0);
            controls.update();
            isReturningHome = false;
          } else {
            needsMoreFrames = true;
          }
        } else if (isDragging || controls.enableDamping) {
          const moved = controls.update();
          if (isDragging || moved) {
            needsMoreFrames = true;
          } else if (
            !isReturningHome &&
            lastInteractionAt > 0 &&
            performance.now() - lastInteractionAt < IDLE_RETURN_DELAY_MS + 100
          ) {
            needsMoreFrames = true;
          }
        }

        renderer.render(scene, camera);

        if (needsMoreFrames) {
          loopRaf = window.requestAnimationFrame(tick);
        }
      };

      // Initial render
      requestRender();

      // Theme sync without recreating WebGLRenderer
      themeHandlerRef.current = (nextTheme: 'light' | 'dark') => {
        const dark = nextTheme === 'dark';
        frameMat.color.setHex(dark ? 0x1e293b : 0xdbeafe);
        passePartoutMat.color.setHex(dark ? 0x0f172a : 0xffffff);
        pinMat.color.setHex(dark ? 0x60a5fa : 0x2563eb);

        const nextBackTex = createBackplateTexture(dark);
        nextBackTex.anisotropy = maxAnisotropy;
        disposableTextures.push(nextBackTex);
        backMat.map = nextBackTex;
        backMat.needsUpdate = true;
        requestRender();
      };

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener(
        'webglcontextlost',
        handleContextLost
      );

      const resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry || !renderer) return;
        const nextW = Math.max(200, Math.floor(entry.contentRect.width));
        const nextH = Math.max(200, Math.floor(entry.contentRect.height));
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
        requestRender();
      });
      resizeObserver.observe(container);

      return () => {
        disposed = true;
        if (idleCheckTimer !== null) window.clearTimeout(idleCheckTimer);
        window.cancelAnimationFrame(rafId);
        window.cancelAnimationFrame(loopRaf);
        resizeObserver.disconnect();
        if (controls) {
          controls.removeEventListener('start', handleControlsStart);
          controls.removeEventListener('end', handleControlsEnd);
          controls.removeEventListener('change', handleControlsChange);
          controls.dispose();
        }
        renderer?.domElement.removeEventListener(
          'webglcontextlost',
          handleContextLost
        );
        disposableGeometries.forEach((g) => g.dispose());
        disposableMaterials.forEach((m) => m.dispose());
        disposableTextures.forEach((t) => t.dispose());
        envRenderTarget?.dispose();
        pmremGenerator?.dispose();
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  if (webglFailed) {
    return (
      <div className="w-full aspect-[4/5] rounded-2xl border border-[#dbeafe] dark:border-slate-800 bg-[#eff6ff] dark:bg-slate-900 p-2 overflow-hidden">
        <img
          src={PORTFOLIO_PROFILE.photoSrc}
          alt={PORTFOLIO_PROFILE.photoAlt}
          className="h-full w-full object-cover object-[50%_65%] rounded-xl"
        />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="relative w-full aspect-[4/5] rounded-2xl border border-[#dbeafe] dark:border-slate-800 bg-gradient-to-br from-[#eff6ff] to-[#f8fafc] dark:from-slate-900 dark:to-slate-950 overflow-hidden">
        <div
          ref={containerRef}
          className="h-full w-full cursor-grab active:cursor-grabbing"
          role="img"
          aria-label="Foto 3D interaktif Ilham Fazril yang dapat diputar 360 derajat"
        />
      </div>
    </div>
  );
};
