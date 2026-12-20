"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { frameBudget } from "@/components/kit/frameBudget";
import { localModelSrc } from "@/components/kit/localModelSrc";
import { useWebildHold } from "@/components/kit/webildReady";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type LaptopScrollProps = {
  title: string;
  tag?: string;
  imageAlt?: string;
  className?: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const MODEL = "https://storage.googleapis.com/webild/default/models/laptop-macbook/model.3f5c76cc8d91.glb";
const HINGE = new THREE.Vector3(0, -0.3085, -0.2155);
const DISPLAY = { x: 0, y: 0.0274, z: -0.3525, width: 0.969, height: 0.6232, lean: 0.3485 };
const FIRST_LID_NODE = 99;
const HIDDEN_NODES = ["Object_107", "Object_109", "Object_113", "Object_115", "Object_123"];
const LOGO_NODE = "Object_125";
const KEYS_NODE = "Object_84";
const KEY_PLATE_NODE = "Object_34";
const VIEW_TILT = 0.49;
const OPEN_ANGLE = DISPLAY.lean - VIEW_TILT;
const CLOSED_ANGLE = Math.PI / 2 + DISPLAY.lean;
const DISTANCE = 3.4;
const SCREEN_RATIO = DISPLAY.width / DISPLAY.height;
const CORNER = 0.012;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

const roundedScreen = () => {
  const w = DISPLAY.width / 2;
  const h = DISPLAY.height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w + CORNER, -h);
  shape.lineTo(w - CORNER, -h);
  shape.quadraticCurveTo(w, -h, w, -h + CORNER);
  shape.lineTo(w, h - CORNER);
  shape.quadraticCurveTo(w, h, w - CORNER, h);
  shape.lineTo(-w + CORNER, h);
  shape.quadraticCurveTo(-w, h, -w, h - CORNER);
  shape.lineTo(-w, -h + CORNER);
  shape.quadraticCurveTo(-w, -h, -w + CORNER, -h);
  const geometry = new THREE.ShapeGeometry(shape, 8);
  const uv = geometry.attributes.uv;
  const position = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / DISPLAY.width + 0.5, position.getY(i) / DISPLAY.height + 0.5);
  return geometry;
};

const studioLight = (renderer: THREE.WebGLRenderer) => {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.46, 0.47, 0.49);
  const panel = new THREE.PlaneGeometry(1, 1);
  const materials: THREE.MeshBasicMaterial[] = [];
  const add = (light: number, position: [number, number, number], width: number, height: number) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(light, light, light * 1.02), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(panel, material);
    mesh.position.set(...position);
    mesh.scale.set(width, height, 1);
    mesh.lookAt(0, 0, 0);
    materials.push(material);
    studio.add(mesh);
  };
  add(2.9, [-3, 5.4, -3.4], 3.4, 4.4);
  add(0.75, [2.2, 5.8, -3.8], 4, 4);
  add(3, [-6, 2, 2], 2, 6);
  add(2.4, [6, 2, 2], 2, 6);
  add(1.8, [0, 4.4, 6], 9, 1.6);
  add(0.28, [0, 0.4, 8], 12, 2);
  add(0.12, [0, -6, 0], 14, 8);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.03);
  pmrem.dispose();
  panel.dispose();
  materials.forEach((material) => material.dispose());
  return target;
};

const softShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.shadowOffsetX = 512;
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowBlur = 40;
    ctx.fillRect(52 - 512, 60, 152, 140);
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = 14;
    ctx.fillRect(46 - 512, 48, 164, 160);
  }
  return new THREE.CanvasTexture(canvas);
};

const LaptopScroll = ({ title, tag, imageSrc, videoSrc, imageAlt = "", className }: LaptopScrollProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const ready = useWebildHold(canvasRef);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const heading = titleRef.current;
    const canvas = canvasRef.current;
    const screen = screenRef.current;
    if (!section || !stage || !heading || !canvas || !screen) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const media = screen.firstElementChild as HTMLImageElement | HTMLVideoElement;
    const video = media instanceof HTMLVideoElement ? media : null;
    if (reduce) video?.pause();

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch (error) {
      console.warn("LaptopScroll: WebGL unavailable", error);
      ready();
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 12);
    const world = new THREE.Group();
    const body = new THREE.Group();
    const lid = new THREE.Group();
    world.rotation.x = VIEW_TILT;
    body.position.copy(HINGE).negate();
    world.add(body, lid);
    scene.add(world);
    camera.position.z = DISTANCE;

    const texture = video ? new THREE.VideoTexture(video) : new THREE.Texture(media as HTMLImageElement);
    texture.colorSpace = THREE.SRGBColorSpace;
    const displayMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
    const display = new THREE.Mesh(roundedScreen(), displayMaterial);
    display.position.set(DISPLAY.x, DISPLAY.y, DISPLAY.z).sub(HINGE);
    display.rotation.x = -DISPLAY.lean;
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.978, 0.64), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    glass.position.copy(display.position);
    glass.rotation.copy(display.rotation);
    glass.translateZ(0.002);
    display.translateZ(0.0035);
    lid.add(glass, display);

    const shadowTexture = softShadow();
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 1.14), new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.338, 0.14);
    const keyBed = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.318), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    keyBed.rotation.x = -Math.PI / 2;
    keyBed.position.set(0, -0.2983, 0.0075);
    body.add(shadow, keyBed);

    const budget = frameBudget();
    let environment: THREE.WebGLRenderTarget | null = null;
    let loaded = false;
    let dead = false;
    let inView = true;
    let lastOpened = -1;
    let lastZoom = -1;
    let lastDraw = 0;
    let videoFrame = 0;

    const draw = (opened: number, zoom: number) => {
      if (!renderer || !loaded) return;
      lastOpened = opened;
      lastZoom = zoom;

      lid.rotation.x = mix(CLOSED_ANGLE, OPEN_ANGLE, opened);
      displayMaterial.color.setScalar(smooth(range(opened, 0.15, 0.75)));

      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const portrait = stageWidth < stageHeight;
      const baseHinge = stageHeight * (reduce ? 0.74 : portrait ? 0.6 : 0.62);
      const defaultHingeOffset = stageHeight / 2 - baseHinge;

      if (zoom > 0) {
        lid.rotation.x = OPEN_ANGLE;
        world.updateMatrixWorld(true);
        display.updateMatrixWorld(true);
        const displayWorld = new THREE.Vector3();
        display.getWorldPosition(displayWorld);

        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const viewH = 2 * Math.tan(fovRad / 2);
        const viewW = viewH * camera.aspect;
        const targetDist = Math.min(DISPLAY.height / viewH, DISPLAY.width / viewW) * 0.98;

        const targetZ = displayWorld.z + targetDist;
        const targetY = displayWorld.y;
        const targetX = displayWorld.x;

        camera.position.x = mix(0, targetX, zoom);
        camera.position.y = mix(0, targetY, zoom);
        camera.position.z = mix(DISTANCE, targetZ, zoom);

        const currentHinge = mix(defaultHingeOffset, 0, zoom);
        camera.setViewOffset(stageWidth, stageHeight, 0, currentHinge, stageWidth, stageHeight);
        camera.updateMatrixWorld();
      } else {
        camera.position.set(0, 0, DISTANCE);
        camera.setViewOffset(stageWidth, stageHeight, 0, defaultHingeOffset, stageWidth, stageHeight);
        camera.updateMatrixWorld();
      }

      renderer.render(scene, camera);
    };

    const updateScreenPosition = (opened: number, zoom: number) => {
      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      display.updateMatrixWorld(true);
      camera.updateMatrixWorld();

      const corner = (x: number, y: number) => display.localToWorld(new THREE.Vector3((x * DISPLAY.width) / 2, (y * DISPLAY.height) / 2, 0)).project(camera);
      const a = corner(-1, 1);
      const b = corner(1, -1);

      let width = ((b.x - a.x) / 2) * stageWidth;
      let height = ((a.y - b.y) / 2) * stageHeight;
      let left = ((a.x + 1) / 2) * stageWidth;
      let top = ((1 - a.y) / 2) * stageHeight;
      let radius = (CORNER / DISPLAY.width) * width;

      if (zoom > 0.85) {
        const t = smooth(range(zoom, 0.85, 1.0));
        left = mix(left, 0, t);
        top = mix(top, 0, t);
        width = mix(width, stageWidth, t);
        height = mix(height, stageHeight, t);
        radius = mix(radius, 0, t);
      }

      screen.style.left = `${left.toFixed(2)}px`;
      screen.style.top = `${top.toFixed(2)}px`;
      screen.style.width = `${width.toFixed(2)}px`;
      screen.style.height = `${height.toFixed(2)}px`;
      screen.style.borderRadius = `${radius.toFixed(2)}px`;

      const settled = loaded ? range(opened, 0.25, 0.55) : 0;
      screen.style.opacity = String(renderer ? settled : opened);
    };

    const render = () => {
      const travel = section.offsetHeight - stage.offsetHeight;
      const progress = reduce ? 1 : clamp01(-section.getBoundingClientRect().top / Math.max(1, travel));
      const opened = smooth(range(progress, 0, 0.35));
      const zoom = reduce ? 0 : smooth(range(progress, 0.35, 0.88));
      const faded = reduce ? 0 : range(progress, 0.05, 0.28);

      heading.style.opacity = String(1 - faded);
      heading.style.transform = `translate3d(0, ${(-faded * 4).toFixed(3)}rem, 0)`;
      canvas.style.opacity = loaded ? "1" : "0";

      if (inView && (opened !== lastOpened || zoom !== lastZoom)) {
        const now = performance.now();
        if (renderer && now - lastDraw < 80 && budget.measure(now - lastDraw)) {
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * budget.scale());
        }
        lastDraw = now;
        draw(opened, zoom);
      }

      updateScreenPosition(opened, zoom);

      if (video && !reduce) {
        const open = opened > 0.4;
        if (open && video.paused) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else if (!open && !video.paused) {
          video.pause();
          video.currentTime = 0;
        }
      }
    };

    const measure = () => {
      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const portrait = stageWidth < stageHeight;
      const laptop = portrait ? Math.min(stageWidth * 0.75, stageHeight * 0.5) : Math.min(stageWidth * 0.5, stageHeight * (reduce ? 0.6 : 0.76));
      const hinge = stageHeight * (reduce ? 0.74 : portrait ? 0.6 : 0.62);

      camera.aspect = stageWidth / stageHeight;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(stageHeight / laptop / (2 * DISTANCE)));
      camera.setViewOffset(stageWidth, stageHeight, 0, stageHeight / 2 - hinge, stageWidth, stageHeight);
      camera.updateMatrixWorld();
      lid.rotation.x = OPEN_ANGLE;
      world.updateMatrixWorld(true);

      renderer?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * budget.scale());
      renderer?.setSize(stageWidth, stageHeight, false);
      lastOpened = -1;
      lastZoom = -1;
      render();
    };

    const showMedia = () => {
      const width = video ? video.videoWidth : (media as HTMLImageElement).naturalWidth;
      const height = video ? video.videoHeight : (media as HTMLImageElement).naturalHeight;
      if (!width || !height || dead) return;
      const ratio = width / height;
      if (ratio < SCREEN_RATIO) texture.repeat.set(1, ratio / SCREEN_RATIO);
      else texture.repeat.set(SCREEN_RATIO / ratio, 1);
      texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
      if (renderer) texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.needsUpdate = true;
      displayMaterial.map = texture;
      displayMaterial.needsUpdate = true;
      lastOpened = -1;
      lastZoom = -1;
      render();
    };
    const mediaEvent = video ? "loadeddata" : "load";
    media.addEventListener(mediaEvent, showMedia);
    if (video ? video.readyState >= 2 : (media as HTMLImageElement).complete) showMedia();

    const playFrame = () => {
      if (inView && lastOpened > 0.2 && Number(screen.style.opacity) < 1) draw(lastOpened, lastZoom);
      videoFrame = video?.requestVideoFrameCallback?.(playFrame) ?? 0;
    };
    if (video && !reduce) videoFrame = video.requestVideoFrameCallback?.(playFrame) ?? 0;

    if (renderer) {
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1;
      environment = studioLight(renderer);
      scene.environment = environment.texture;
      new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .loadAsync(localModelSrc(MODEL))
        .then(async ({ scene: model }) => {
          if (dead || !renderer) return;
          const meshes: THREE.Mesh[] = [];
          model.traverse((node) => {
            if (node instanceof THREE.Mesh) meshes.push(node);
          });
          const lidParts = new THREE.Group();
          lidParts.position.copy(HINGE).negate();
          lid.add(lidParts);
          body.add(model);
          meshes.forEach((mesh) => {
            const material = mesh.material as THREE.MeshStandardMaterial;
            if (HIDDEN_NODES.includes(mesh.name) || (material.transparent && material.opacity === 0)) mesh.visible = false;
            if (mesh.name === LOGO_NODE) {
              mesh.material = new THREE.MeshStandardMaterial({ color: 0x8d9095, metalness: 1, roughness: 0.12 });
              mesh.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, Math.sin(DISPLAY.lean), Math.cos(DISPLAY.lean)), Math.PI));
            }
            if (mesh.name === KEYS_NODE) mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x474747, roughness: 1, specularIntensity: 0 });
            if (mesh.name === KEY_PLATE_NODE) mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 1, specularIntensity: 0 });
            if (Number(mesh.name.split("_")[1]) >= FIRST_LID_NODE) lidParts.add(mesh);
          });
          await renderer.compileAsync(scene, camera);
          if (dead) return;
          loaded = true;
          lastOpened = -1;
          lastZoom = -1;
          render();
          ready();
        })
        .catch((error) => {
          if (dead) return;
          console.warn("LaptopScroll: model failed to load", error);
          renderer?.dispose();
          renderer = null;
          render();
          ready();
        });
    }

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) render();
    });
    view.observe(section);
    if (!reduce) window.addEventListener("scroll", render, { passive: true });

    return () => {
      dead = true;
      resize.disconnect();
      view.disconnect();
      window.removeEventListener("scroll", render);
      media.removeEventListener(mediaEvent, showMedia);
      if (videoFrame) video?.cancelVideoFrameCallback?.(videoFrame);
      scene.traverse((node) => {
        if (!(node instanceof THREE.Mesh)) return;
        node.geometry.dispose();
        const material = node.material as THREE.Material;
        Object.values(material).forEach((value) => value instanceof THREE.Texture && value.dispose());
        material.dispose();
      });
      texture.dispose();
      environment?.dispose();
      renderer?.dispose();
    };
  }, [imageSrc, videoSrc, ready]);

  return (
    <section ref={sectionRef} className={cn("relative h-[260svh] w-full md:h-[300svh] motion-reduce:h-svh", className)}>
      <div ref={stageRef} className="sticky top-0 h-svh w-full overflow-clip">
        <div ref={titleRef} className="absolute inset-x-[6vw] top-[20svh] text-center md:top-[15svh] motion-reduce:top-[7svh]">
          {tag && (
            <p className="mb-[0.5rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5] text-accent">
              {tag}
            </p>
          )}
          <h2 className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-none text-foreground lg:text-[length:var(--text-h1)]">
            {title}
          </h2>
        </div>
        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-0" />
        <div ref={screenRef} className="absolute overflow-hidden opacity-0 shadow-2xl">
          <div className="absolute inset-0 z-0">
            {videoSrc ? (
              <video src={videoSrc} crossOrigin="anonymous" aria-label={imageAlt || title} muted loop playsInline preload="auto" className="h-full w-full object-cover" />
            ) : (
              <img src={imageSrc} crossOrigin="anonymous" alt={imageAlt} draggable={false} className="h-full w-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/70" />
          </div>

          <div className="relative z-10 flex h-full w-full flex-col justify-between p-3 sm:p-6 text-foreground font-[family-name:var(--font-body)]">
            <div className="flex items-center justify-between border-b border-foreground/15 pb-2.5 backdrop-blur-md bg-background/80 px-3.5">
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 bg-accent"></span>
                </span>
                <span className="font-[family-name:var(--font-label)] text-[10px] sm:text-xs uppercase tracking-[var(--label-tracking)] text-accent font-medium">
                  CASEY CONSOLIDATED MEDIA
                </span>
              </div>
              <span className="hidden sm:inline-block text-[10px] font-[family-name:var(--font-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)]">
                Live Interactive Experience
              </span>
            </div>

            <div className="my-auto text-center px-4 py-6 max-w-xl mx-auto">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3 text-[10px] sm:text-xs font-[family-name:var(--font-label)] bg-black/85 text-accent border border-accent/60 uppercase tracking-[var(--label-tracking)] rounded-full backdrop-blur-md shadow-lg hover:border-accent hover:bg-black transition-all cursor-pointer"
              >
                <span className="size-2 rounded-full bg-accent animate-ping" />
                <span>Scroll to Enter Website</span>
                <span>→</span>
              </a>
              <h3 className="text-xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.045em] text-foreground mb-3 font-[family-name:var(--font-heading)] drop-shadow-md">
                Website Experience Inside 3D Display
              </h3>
              <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground/90 max-w-md mx-auto leading-relaxed mb-5">
                Explore our digital packages, media creation, and national video production solutions below.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <ButtonExpand text="View Packages" href="#pricing" variant="accent" />
                <ButtonExpand text="Explore Video Ads" href="#gallery" variant="glass" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-foreground/15 px-3.5 text-[10px] sm:text-xs font-[family-name:var(--font-label)] text-muted-foreground">
              <div className="flex items-center space-x-2">
                <span className="text-accent animate-bounce">↓</span>
                <span>Transitioning to site packages</span>
              </div>
              <span className="text-accent uppercase tracking-[var(--label-tracking)]">Full Site Portal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaptopScroll;
