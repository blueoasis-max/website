"use client";

/**
 * "Lumina interactive list": the founders' supplied slider (client component.md), built as is: WebGL
 * "glass" transition between images, numbered counter, split-letter title animations (a different one per
 * slide), progress-line navigation and a 5-second auto-advance.
 *
 * Integration and accessibility changes only:
 * - GSAP and three.js come from npm (loaded on demand), not CDN script tags.
 * - Sized to its own box instead of the whole window; refs instead of global ids, so it can't clash.
 * - Navigation items are real buttons; the title is announced once, not letter by letter.
 * - Respects reduced motion and the site's Pause control: no auto-advance, instant changes, no letter
 *   animations. Auto-advance also pauses on hover, keyboard focus and when the tab is hidden.
 * - The first image is a plain <img> until WebGL is ready (and stays if WebGL is unavailable).
 * - Everything is cleaned up on unmount.
 * - Only the glass effect is used, so the unused effect stubs and presets are left out.
 */

import { Cormorant_Garamond } from "next/font/google";
import { useCallback, useEffect, useRef, useState } from "react";
import type * as THREETypes from "three";
import { useMotionPreference } from "@/lib/motion";

// The component's display font, as supplied ("Cormorant Garamond").
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500"], variable: "--font-lumina-display", display: "swap" });

export type LuminaSlide = { title: string; description: string; media: string; href?: string; linkLabel?: string };

const SETTINGS = {
  transitionDuration: 2.5,
  autoSlideSpeed: 5000,
  globalIntensity: 1.0,
  speedMultiplier: 1.0,
  distortionStrength: 1.0,
  glassRefractionStrength: 1.0,
  glassChromaticAberration: 1.0,
  glassBubbleClarity: 1.0,
  glassEdgeGlow: 1.0,
  glassLiquidFlow: 1.0,
};
const PROGRESS_UPDATE_INTERVAL = 50;

const vertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const fragmentShader = `
  uniform sampler2D uTexture1, uTexture2;
  uniform float uProgress;
  uniform vec2 uResolution, uTexture1Size, uTexture2Size;
  uniform float uGlobalIntensity, uSpeedMultiplier, uDistortionStrength;
  uniform float uGlassRefractionStrength, uGlassChromaticAberration, uGlassBubbleClarity, uGlassEdgeGlow, uGlassLiquidFlow;
  varying vec2 vUv;

  vec2 getCoverUV(vec2 uv, vec2 textureSize) {
    vec2 s = uResolution / textureSize;
    float scale = max(s.x, s.y);
    vec2 scaledSize = textureSize * scale;
    vec2 offset = (uResolution - scaledSize) * 0.5;
    return (uv * uResolution - offset) / scaledSize;
  }

  vec4 glassEffect(vec2 uv, float progress) {
    float time = progress * 5.0 * uSpeedMultiplier;
    vec2 uv1 = getCoverUV(uv, uTexture1Size); vec2 uv2 = getCoverUV(uv, uTexture2Size);
    float maxR = length(uResolution) * 0.85; float br = progress * maxR;
    vec2 p = uv * uResolution; vec2 c = uResolution * 0.5;
    float d = length(p - c); float nd = d / max(br, 0.001);
    float param = smoothstep(br + 3.0, br - 3.0, d);
    vec4 img;
    if (param > 0.0) {
      float ro = 0.08 * uGlassRefractionStrength * uDistortionStrength * uGlobalIntensity * pow(smoothstep(0.3 * uGlassBubbleClarity, 1.0, nd), 1.5);
      vec2 dir = (d > 0.0) ? (p - c) / d : vec2(0.0);
      vec2 distUV = uv2 - dir * ro;
      distUV += vec2(sin(time + nd * 10.0), cos(time * 0.8 + nd * 8.0)) * 0.015 * uGlassLiquidFlow * uSpeedMultiplier * nd * param;
      float ca = 0.02 * uGlassChromaticAberration * uGlobalIntensity * pow(smoothstep(0.3, 1.0, nd), 1.2);
      img = vec4(texture2D(uTexture2, distUV + dir * ca * 1.2).r, texture2D(uTexture2, distUV + dir * ca * 0.2).g, texture2D(uTexture2, distUV - dir * ca * 0.8).b, 1.0);
      if (uGlassEdgeGlow > 0.0) {
        float rim = smoothstep(0.95, 1.0, nd) * (1.0 - smoothstep(1.0, 1.01, nd));
        img.rgb += rim * 0.08 * uGlassEdgeGlow * uGlobalIntensity;
      }
    } else { img = texture2D(uTexture2, uv2); }
    vec4 oldImg = texture2D(uTexture1, uv1);
    if (progress > 0.95) img = mix(img, texture2D(uTexture2, uv2), (progress - 0.95) / 0.05);
    return mix(oldImg, img, param);
  }

  void main() { gl_FragColor = glassEffect(vUv, uProgress); }
`;

type Gsap = typeof import("gsap").gsap;

const splitText = (text: string) =>
  text
    .split("")
    .map((char) => `<span aria-hidden="true" style="display: inline-block; opacity: 0;">${char === " " ? "&nbsp;" : char.replace(/[<>&]/g, "")}</span>`)
    .join("");

export function Component({ slides, label = "Featured work" }: { slides: LuminaSlide[]; label?: string }) {
  const { motionAllowed } = useMotionPreference();
  const wrapperRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const [current, setCurrentState] = useState(0);
  const currentRef = useRef(0);
  const setCurrent = useCallback((i: number) => {
    currentRef.current = i;
    setCurrentState(i);
  }, []);
  const [loaded, setLoaded] = useState(false);
  // Imperative API from the WebGL effect, so the React buttons can drive it.
  const goRef = useRef<(i: number) => void>(() => {});
  const holdRef = useRef<(held: boolean) => void>(() => {});

  const total = slides.length;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const titleNode = titleRef.current;
    const descNode = descRef.current;
    if (!wrapper || !canvas || total === 0) return;

    let disposed = false;
    let gsap: Gsap | null = null;
    let THREE: typeof THREETypes | null = null;
    let renderer: THREETypes.WebGLRenderer | null = null;
    let shaderMaterial: THREETypes.ShaderMaterial | null = null;
    let scene: THREETypes.Scene | null = null;
    let camera: THREETypes.OrthographicCamera | null = null;
    let raf = 0;
    const slideTextures: THREETypes.Texture[] = [];
    let currentSlideIndex = Math.min(currentRef.current, total - 1);
    let isTransitioning = false;
    let texturesLoaded = false;
    let held = false;
    let progressAnimation: ReturnType<typeof setInterval> | null = null;
    let autoSlideTimer: ReturnType<typeof setTimeout> | null = null;
    let contentTimer: ReturnType<typeof setTimeout> | null = null;
    const autoplay = motionAllowed && total > 1;

    const navItems = () => Array.from(navRef.current?.querySelectorAll<HTMLElement>(".slide-nav-item") ?? []);
    const fill = (idx: number) => navItems()[idx]?.querySelector<HTMLElement>(".slide-progress-fill") ?? null;

    const updateSlideProgress = (idx: number, prog: number) => {
      const el = fill(idx);
      if (el) { el.style.width = `${prog}%`; el.style.opacity = "1"; }
    };
    const fadeSlideProgress = (idx: number) => {
      const el = fill(idx);
      if (el) { el.style.opacity = "0"; setTimeout(() => (el.style.width = "0%"), 300); }
    };
    const quickResetProgress = (idx: number) => {
      const el = fill(idx);
      if (el) {
        el.style.transition = "width 0.2s ease-out";
        el.style.width = "0%";
        setTimeout(() => (el.style.transition = "width 0.1s ease, opacity 0.3s ease"), 200);
      }
    };

    const stopAutoSlideTimer = () => {
      if (progressAnimation) clearInterval(progressAnimation);
      if (autoSlideTimer) clearTimeout(autoSlideTimer);
      progressAnimation = null;
      autoSlideTimer = null;
    };
    const startAutoSlideTimer = () => {
      if (!autoplay || !texturesLoaded || held || disposed) return;
      stopAutoSlideTimer();
      let progress = 0;
      const increment = (100 / SETTINGS.autoSlideSpeed) * PROGRESS_UPDATE_INTERVAL;
      progressAnimation = setInterval(() => {
        progress += increment;
        updateSlideProgress(currentSlideIndex, progress);
        if (progress >= 100) {
          if (progressAnimation) clearInterval(progressAnimation);
          progressAnimation = null;
          fadeSlideProgress(currentSlideIndex);
          if (!isTransitioning) navigateToSlide((currentSlideIndex + 1) % total);
        }
      }, PROGRESS_UPDATE_INTERVAL);
    };
    const safeStartTimer = (delay = 0) => {
      stopAutoSlideTimer();
      if (!autoplay || !texturesLoaded || held) return;
      if (delay > 0) autoSlideTimer = setTimeout(startAutoSlideTimer, delay);
      else startAutoSlideTimer();
    };

    const setText = (idx: number) => {
      const titleEl = titleRef.current;
      const descEl = descRef.current;
      if (!titleEl || !descEl) return;
      titleEl.innerHTML = splitText(slides[idx].title);
      descEl.textContent = slides[idx].description;
    };

    const updateContent = (idx: number) => {
      const titleEl = titleRef.current;
      const descEl = descRef.current;
      if (!titleEl || !descEl) return;
      if (!gsap || !motionAllowed) {
        setText(idx);
        for (const c of Array.from(titleEl.children) as HTMLElement[]) c.style.opacity = "1";
        descEl.style.opacity = "1";
        return;
      }
      const g = gsap;
      g.to(titleEl.children, { y: -20, opacity: 0, duration: 0.5, stagger: 0.02, ease: "power2.in" });
      g.to(descEl, { y: -10, opacity: 0, duration: 0.4, ease: "power2.in" });
      if (contentTimer) clearTimeout(contentTimer);
      contentTimer = setTimeout(() => {
        if (disposed) return;
        setText(idx);
        g.set(titleEl.children, { opacity: 0 });
        g.set(descEl, { y: 20, opacity: 0 });
        const children = titleEl.children;
        switch (idx % 6) {
          case 0: // Stagger up
            g.set(children, { y: 20 });
            g.to(children, { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "power3.out" });
            g.to(descEl, { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" });
            break;
          case 1: // Stagger down
            g.set(children, { y: -20 });
            g.to(children, { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "back.out(1.7)" });
            g.to(descEl, { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" });
            break;
          case 2: // Blur reveal
            g.set(children, { filter: "blur(10px)", scale: 1.5, y: 0 });
            g.to(children, { filter: "blur(0px)", scale: 1, opacity: 1, duration: 1, stagger: { amount: 0.5, from: "random" }, ease: "power2.out" });
            g.to(descEl, { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power2.out" });
            break;
          case 3: // Scale in
            g.set(children, { scale: 0, y: 0 });
            g.to(children, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.05, ease: "back.out(1.5)" });
            g.to(descEl, { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" });
            break;
          case 4: // Rotate X
            g.set(children, { rotationX: 90, y: 0, transformOrigin: "50% 50%" });
            g.to(children, { rotationX: 0, opacity: 1, duration: 0.8, stagger: 0.04, ease: "power2.out" });
            g.to(descEl, { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power2.out" });
            break;
          default: // Side reveal
            g.set(children, { x: 30, y: 0 });
            g.to(children, { x: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "power3.out" });
            g.to(descEl, { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" });
        }
      }, 500);
    };

    const navigateToSlide = (targetIndex: number) => {
      if (isTransitioning || targetIndex === currentSlideIndex || disposed) return;
      stopAutoSlideTimer();
      quickResetProgress(currentSlideIndex);
      updateContent(targetIndex);
      setCurrent(targetIndex);

      const currentTexture = slideTextures[currentSlideIndex];
      const targetTexture = slideTextures[targetIndex];
      currentSlideIndex = targetIndex;
      if (!shaderMaterial || !currentTexture || !targetTexture) return;
      const u = shaderMaterial.uniforms;
      u.uTexture1.value = currentTexture;
      u.uTexture2.value = targetTexture;
      u.uTexture1Size.value = currentTexture.userData.size;
      u.uTexture2Size.value = targetTexture.userData.size;

      const finish = () => {
        u.uProgress.value = 0;
        u.uTexture1.value = targetTexture;
        u.uTexture1Size.value = targetTexture.userData.size;
        isTransitioning = false;
        safeStartTimer(100);
      };
      if (!gsap || !motionAllowed) { finish(); return; }
      isTransitioning = true;
      gsap.fromTo(u.uProgress, { value: 0 }, { value: 1, duration: SETTINGS.transitionDuration, ease: "power2.inOut", onComplete: finish });
    };

    goRef.current = (i: number) => {
      if (!isTransitioning && i !== currentSlideIndex) {
        stopAutoSlideTimer();
        quickResetProgress(currentSlideIndex);
        navigateToSlide(i);
      }
    };
    holdRef.current = (h: boolean) => {
      held = h;
      if (h) { stopAutoSlideTimer(); quickResetProgress(currentSlideIndex); }
      else if (!isTransitioning) safeStartTimer(300);
    };

    const size = () => ({ w: Math.max(1, wrapper.clientWidth), h: Math.max(1, wrapper.clientHeight) });
    const onResize = () => {
      if (!renderer || !shaderMaterial) return;
      const { w, h } = size();
      renderer.setSize(w, h, false);
      shaderMaterial.uniforms.uResolution.value.set(w, h);
    };
    const ro = new ResizeObserver(onResize);
    const onVisibility = () => (document.hidden ? stopAutoSlideTimer() : !isTransitioning && safeStartTimer());

    // Text for the first slide straight away.
    setText(currentSlideIndex);

    (async () => {
      try {
        const [gsapModule, threeModule] = await Promise.all([import("gsap"), import("three")]);
        if (disposed) return;
        gsap = gsapModule.gsap;
        THREE = threeModule;
      } catch {
        // Without the libraries the slider stays as plain images with working buttons.
      }

      const titleEl = titleRef.current;
      const descEl = descRef.current;
      if (gsap && motionAllowed && titleEl && descEl) {
        gsap.fromTo(titleEl.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.03, ease: "power3.out", delay: 0.5 });
        gsap.fromTo(descEl, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.8 });
      } else if (titleEl && descEl) {
        for (const c of Array.from(titleEl.children) as HTMLElement[]) c.style.opacity = "1";
        descEl.style.opacity = "1";
      }

      if (!THREE) return;
      try {
        const { w, h } = size();
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(w, h, false);
        shaderMaterial = new THREE.ShaderMaterial({
          uniforms: {
            uTexture1: { value: null },
            uTexture2: { value: null },
            uProgress: { value: 0 },
            uResolution: { value: new THREE.Vector2(w, h) },
            uTexture1Size: { value: new THREE.Vector2(1, 1) },
            uTexture2Size: { value: new THREE.Vector2(1, 1) },
            uGlobalIntensity: { value: SETTINGS.globalIntensity },
            uSpeedMultiplier: { value: SETTINGS.speedMultiplier },
            uDistortionStrength: { value: SETTINGS.distortionStrength },
            uGlassRefractionStrength: { value: SETTINGS.glassRefractionStrength },
            uGlassChromaticAberration: { value: SETTINGS.glassChromaticAberration },
            uGlassBubbleClarity: { value: SETTINGS.glassBubbleClarity },
            uGlassEdgeGlow: { value: SETTINGS.glassEdgeGlow },
            uGlassLiquidFlow: { value: SETTINGS.glassLiquidFlow },
          },
          vertexShader,
          fragmentShader,
        });
        scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shaderMaterial));

        const loader = new THREE.TextureLoader();
        for (const s of slides) {
          try {
            const t = await loader.loadAsync(s.media);
            if (disposed) return;
            t.minFilter = t.magFilter = THREE.LinearFilter;
            const img = t.image as HTMLImageElement;
            t.userData = { size: new THREE.Vector2(img.width, img.height) };
            slideTextures.push(t);
          } catch {
            console.warn("Failed texture");
          }
        }
        if (disposed || slideTextures.length < 1) return;
        const u = shaderMaterial.uniforms;
        const first = slideTextures[Math.min(currentSlideIndex, slideTextures.length - 1)];
        u.uTexture1.value = first;
        u.uTexture2.value = slideTextures[1] ?? first;
        u.uTexture1Size.value = first.userData.size;
        u.uTexture2Size.value = (slideTextures[1] ?? first).userData.size;
        texturesLoaded = slideTextures.length === total;
        setLoaded(true);
        ro.observe(wrapper);
        safeStartTimer(500);

        const render = () => {
          if (disposed || !renderer || !scene || !camera) return;
          raf = requestAnimationFrame(render);
          renderer.render(scene, camera);
        };
        render();
      } catch {
        // No WebGL: keep the plain image.
      }
    })();

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      disposed = true;
      stopAutoSlideTimer();
      if (contentTimer) clearTimeout(contentTimer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (gsap) {
        if (titleNode) gsap.killTweensOf(titleNode.children);
        if (descNode) gsap.killTweensOf(descNode);
        if (shaderMaterial) gsap.killTweensOf(shaderMaterial.uniforms.uProgress);
      }
      slideTextures.forEach((t) => t.dispose());
      shaderMaterial?.dispose();
      renderer?.dispose();
      goRef.current = () => {};
      holdRef.current = () => {};
    };
    // Slides come from static content; re-initialise only if the motion setting changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motionAllowed, total]);

  const hold = useCallback((h: boolean) => holdRef.current(h), []);

  if (total === 0) return null;
  const slide = slides[current];

  return (
    <section
      ref={wrapperRef}
      aria-roledescription="carousel"
      aria-label={label}
      className={`slider-wrapper ${display.variable}${loaded ? " loaded" : ""}`}
      onMouseEnter={() => hold(true)}
      onMouseLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && hold(false)}
    >
      {/* Plain image until WebGL is ready (and if it never is). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="slider-fallback" src={slide.media} alt="" aria-hidden="true" />
      <canvas ref={canvasRef} className="webgl-canvas" aria-hidden="true" />
      <span className="slide-number" aria-hidden="true">{String(current + 1).padStart(2, "0")}</span>
      <span className="slide-total" aria-hidden="true">{String(total).padStart(2, "0")}</span>

      <div className="slide-content" aria-live="polite" aria-atomic="true">
        <p className="sr-only">
          Slide {current + 1} of {total}: {slide.title}
        </p>
        <h2 ref={titleRef} className="slide-title" aria-hidden="true" />
        <p ref={descRef} className="slide-description" />
        {slide.href ? (
          <a className="slide-link" href={slide.href}>
            {slide.linkLabel ?? "View the project"}
            <span className="sr-only">: {slide.title}</span>
          </a>
        ) : null}
      </div>

      <div ref={navRef} className="slides-navigation" role="group" aria-label="Choose a slide">
        {slides.map((s, i) => (
          <button
            key={s.title + i}
            type="button"
            className={`slide-nav-item${i === current ? " active" : ""}`}
            aria-current={i === current ? "true" : undefined}
            onClick={() => goRef.current(i)}
          >
            <span className="slide-progress-line">
              <span className="slide-progress-fill" />
            </span>
            <span className="slide-nav-title">{s.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
