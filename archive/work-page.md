# Work page — archive

The **Work page** (`/work`) and the **client pages** (`/work/<client>`) were taken off the website on
**2 December 2026** at the founders' request. Everything needed to rebuild them exactly is kept here.

- **Last live version:** commit `9e4817e` (`git show 9e4817e:src/app/work/page.tsx` etc. also gives every file).
- **Still on the site:** the moving "Brands we've worked with" logo strip on Home (now plain logos and name
  tiles, no links), the client data (`src/content/clients.json` and `src/content/clients.ts`, unchanged,
  including the Work-only exports such as `PROJECTS`, `WORK_PAGES`, `LOGO_CLIENTS`, `WORK_FILTERS` and
  `WORK_COPY`), the logos in `public/clients/case-files/<client>/`, and `src/components/work/client-logo.tsx`.
- **Moved here:** the Work slider's images and the project galleries, in `archive/work-page/public/…`, so they
  are no longer published at public addresses.
- **Meanwhile:** `/work`, `/work/<client>` and `/case-studies` redirect to Home (temporary redirects in
  `next.config.ts`), so the pages can return at the same addresses.

## What the page was

- **Work (`/work`):** the heading "Our work" and the intro "The brands we've worked with, and a selection of our
  projects."; **Clients** — the founders' Lumina interactive slider (`client component.md`) showing only the
  client logo files (one slide per logo, built by `scripts/make-logo-slides.mjs`), a "View our work" link for
  clients with a write-up, then the moving logo strip; **Projects** — project cards with service filters
  (All, Brand identity, Company profiles & decks, Websites, Social media, Campaigns, Motion & video).
- **Client pages (`/work/<client>`):** one per client or project with a write-up (`hasSnapshot`): about, the
  problem, what we did, what we delivered, what we achieved, confirmed results and approved quotes only, and a
  gallery that opens larger. Founders' notes ("[[TBD]]", "(Confirm …)") never show. Unknown ids return a real
  404 through `src/proxy.ts` and the `__none__` placeholder.
- **Home logo strip:** a tile for a client with a write-up was a button that opened its snapshot in a drawer
  (from the right on wide screens, a bottom sheet on phones), with "Book a free strategy call" and "Open the
  project page".
- **Navigation:** "Work" sat between Services and Pricing. The sitemap listed `/work` and every client page.
  Ask Oasis gave each client's page address.

## How to restore it

**Quickest:** revert the commit "Archive the Work page" (`git revert <that commit>`). Then check the
items below still fit the site as it is by then.

**By hand, from this file:**

1. Re-create every file in **Removed files** below at its path, exactly as shown.
2. Move the images back:
   - `git mv archive/work-page/public/clients/case-files/astra-energy/gallery public/clients/case-files/astra-energy/gallery`
   - `git mv archive/work-page/public/clients/case-files/blue-crimson/gallery public/clients/case-files/blue-crimson/gallery`
   - `git mv archive/work-page/public/clients/case-files/doxnplay/gallery public/clients/case-files/doxnplay/gallery`
   - `git mv archive/work-page/public/clients/case-files/nexus-global-shelters/gallery public/clients/case-files/nexus-global-shelters/gallery`
   - `git mv archive/work-page/public/clients/case-files/prince7-ydi/gallery public/clients/case-files/prince7-ydi/gallery`
   - `git mv archive/work-page/public/clients/case-files/thinkers-hub-africa/gallery public/clients/case-files/thinkers-hub-africa/gallery`
   - `git mv archive/work-page/public/clients/slides public/clients/slides`
3. Reverse the edits to the shared files: save the **Edits to shared files** diff below as `work.diff` and run
   `git apply -R work.diff`. It brings back the Work menu link, the sitemap entries, the `/case-studies` →
   `/work` redirect (and removes the temporary redirects to Home), Ask Oasis's page addresses, the clickable
   logo strip with its drawer, the slider and drawer CSS, and the Work-related tests.
4. Run `npm run typecheck`, `npm run lint`, `npm run build` and `npx playwright test`. After changing a logo,
   rebuild the slider images with `node scripts/make-logo-slides.mjs`.
5. Before publishing client work again, confirm each client's permission (see `TODO.md`).

## Removed files

### `scripts/make-logo-slides.mjs`

````js
// Builds the Work page slider images from the client logo files (founders, 1 December 2026: the slider
// shows only the logos). Each slide is the logo on a white plate, centred on Deep Navy, sized for the
// full-width slider. The plate sits centre-top so it stays in view when phones crop the sides, and clear
// of the slide title at the bottom.
//
// Run after changing a logo:  node scripts/make-logo-slides.mjs
// Reads every client in src/content/clients.json that has a `logo`; writes public/clients/slides/<id>.jpg.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/clients/slides");
const W = 1920;
const H = 1080;
const PLATE = { w: 560, h: 320, r: 28 };
const PLATE_TOP = 230;
const PAD = 56;

const clients = JSON.parse(fs.readFileSync(path.join(ROOT, "src/content/clients.json"), "utf8"));
fs.mkdirSync(OUT, { recursive: true });

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="50%" cy="36%" r="60%">
      <stop offset="0" stop-color="#1b4f8f"/>
      <stop offset="1" stop-color="#071226"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="${(W - PLATE.w) / 2}" y="${PLATE_TOP}" width="${PLATE.w}" height="${PLATE.h}" rx="${PLATE.r}" fill="#ffffff"/>
</svg>`);

for (const c of clients.filter((x) => x.logo)) {
  const logoPath = path.join(ROOT, "public", c.logo);
  const logo = await sharp(logoPath)
    .resize(PLATE.w - PAD * 2, PLATE.h - PAD * 2, { fit: "inside", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .toBuffer({ resolveWithObject: true });
  const left = Math.round((W - logo.info.width) / 2);
  const top = Math.round(PLATE_TOP + (PLATE.h - logo.info.height) / 2);
  const file = path.join(OUT, `${c.id}.jpg`);
  await sharp(background)
    .composite([{ input: logo.data, left, top }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(file);
  console.log(`${c.id}.jpg  (logo ${logo.info.width}x${logo.info.height})`);
}
````

### `src/app/work/[id]/page.tsx`

````tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientPage } from "@/components/work/client-page";
import { WORK_PAGES } from "@/content/clients";

// A prerendered placeholder that always returns a real 404. src/proxy.ts rewrites unknown ids to it; an id
// that isn't prerendered would render "not found" with a 200 status under Cache Components.
const PLACEHOLDER = "__none__";

export function generateStaticParams() {
  return [...WORK_PAGES.map((c) => ({ id: c.id })), { id: PLACEHOLDER }];
}

const find = (id: string) => WORK_PAGES.find((c) => c.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const client = find((await params).id);
  if (!client) return { robots: { index: false, follow: false } };
  return {
    title: client.name,
    description: client.about,
    alternates: { canonical: `/work/${client.id}` },
  };
}

export default async function WorkClientPage({ params }: { params: Promise<{ id: string }> }) {
  const client = find((await params).id);
  if (!client) notFound();
  return <ClientPage client={client} />;
}
````

### `src/app/work/page.tsx`

````tsx
import type { Metadata } from "next";
import { WorkView } from "@/components/work/work-view";
import { CLIENTS, PROJECTS, WORK_COPY } from "@/content/clients";

// Replaces /case-studies (which redirects here).
export const metadata: Metadata = {
  title: WORK_COPY.title,
  description: WORK_COPY.intro,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkView clients={CLIENTS} projects={PROJECTS} />;
}
````

### `src/components/ui/lumina-interactive-list.tsx`

````tsx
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
````

### `src/components/work/client-gallery.tsx`

````tsx
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ClientImage } from "@/content/clients";

/** A client's gallery: thumbnails that open a larger view (a native dialog: Esc and focus return work). */
export function ClientGallery({ images, clientName }: { images: ClientImage[]; clientName: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<ClientImage | null>(null);
  if (!images.length) return null;

  const show = (img: ClientImage) => {
    setOpen(img);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="grid grid-cols-2 gap-3">
        {images.map((img) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => show(img)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-brand border border-line bg-alt"
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 280px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              <span className="sr-only">: open larger</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        aria-label={open ? open.alt : `${clientName} image`}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(72rem,calc(100vw-2rem))] max-w-none rounded-brand bg-transparent p-0 backdrop:bg-navy/85"
      >
        {open ? (
          <figure className="relative">
            <Image src={open.src} alt={open.alt} width={1600} height={1000} sizes="(min-width: 1152px) 1152px, 100vw" className="h-auto max-h-[85svh] w-full rounded-brand bg-white object-contain" />
            <figcaption className="mt-2 text-center text-sm text-white">{open.alt}</figcaption>
          </figure>
        ) : null}
        <button
          type="button"
          onClick={close}
          className="absolute top-2 right-2 inline-flex min-h-11 items-center rounded-brand bg-white px-4 font-semibold text-[#0b1f3f] shadow"
        >
          Close
        </button>
      </dialog>
    </>
  );
}
````

### `src/components/work/client-page.tsx`

````tsx
import Link from "next/link";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { WORK_COPY, type Client } from "@/content/clients";
import { ClientLogo } from "./client-logo";
import { ClientSnapshot } from "./client-snapshot";

/** A client's or project's own page (/work/<id>). */
export function ClientPage({ client }: { client: Client }) {
  return (
    <main id="main">
      <article aria-labelledby="client-title" className="bg-bg pt-12 pb-20 sm:pt-16 sm:pb-24">
        <Container className="max-w-3xl">
          <Link href="/work" className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
            ← {WORK_COPY.title}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <ClientLogo client={client} />
            <div>
              <Eyebrow>{client.industry}</Eyebrow>
              <h1 id="client-title" className="mt-2 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-4xl">
                {client.name}
              </h1>
              <p className="mt-2 text-muted">{client.location}</p>
            </div>
          </div>
          <div className="mt-8">
            <ClientSnapshot client={client} level={2} />
          </div>
          <div className="mt-12 border-t border-line pt-8">
            <BookCallButton source={`client-page-${client.id}`} />
          </div>
        </Container>
      </article>
    </main>
  );
}
````

### `src/components/work/client-snapshot.tsx`

````tsx
import { Badge } from "@/components/ui/layout";
import { approvedTestimonial, confirmedResults, publicLines, WORK_COPY, type Client } from "@/content/clients";
import { ClientGallery } from "./client-gallery";

const copy = WORK_COPY.snapshot;

function Block({ title, level, children }: { title: string; level: 2 | 3; children: React.ReactNode }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <section className="mt-8">
      <H className={`font-heading font-semibold text-heading ${level === 2 ? "text-2xl" : "text-lg"}`}>{title}</H>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  const lines = publicLines(items);
  if (!lines.length) return null;
  return (
    <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-heading">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  );
}

/**
 * A client's project snapshot: About → The problem → What we did → What we delivered → What we achieved →
 * Results (only confirmed ones) → Testimonial (only an approved quote) → Gallery. Used in the drawer and on
 * the client's own page; `level` sets the heading level of the blocks (3 in the drawer, 2 on the page).
 */
export function ClientSnapshot({ client, level }: { client: Client; level: 2 | 3 }) {
  const results = confirmedResults(client);
  const quote = approvedTestimonial(client);
  const services = publicLines(client.services);
  return (
    <div>
      {services.length ? (
        <ul className="flex flex-wrap gap-2" aria-label="Services">
          {services.map((s) => (
            <li key={s}>
              <Badge>{s}</Badge>
            </li>
          ))}
        </ul>
      ) : null}

      <Block title={copy.about} level={level}>
        <p className="leading-relaxed">{client.about}</p>
      </Block>
      {publicLines(client.problem).length ? (
        <Block title={copy.problem} level={level}>
          <Bullets items={client.problem} />
        </Block>
      ) : null}
      {publicLines(client.whatWeDid).length ? (
        <Block title={copy.whatWeDid} level={level}>
          <Bullets items={client.whatWeDid} />
        </Block>
      ) : null}
      {publicLines(client.delivered).length ? (
        <Block title={copy.delivered} level={level}>
          <Bullets items={client.delivered} />
        </Block>
      ) : null}
      {publicLines(client.achieved).length ? (
        <Block title={copy.achieved} level={level}>
          <Bullets items={client.achieved} />
        </Block>
      ) : null}

      {results.length ? (
        <Block title={copy.results} level={level}>
          <dl className="divide-y divide-line border-y border-line">
            {results.map((r) => (
              <div key={r.metric} className="grid gap-1 py-3 sm:grid-cols-[1fr_auto]">
                <dt className="font-semibold">{r.metric}</dt>
                <dd>
                  {r.before ? `${r.before} → ` : ""}
                  <strong>{r.after}</strong>
                  {r.period ? ` (${r.period})` : ""}
                  <span className="block text-sm text-muted">Source: {r.source}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Block>
      ) : null}

      {quote ? (
        <Block title={copy.testimonial} level={level}>
          <figure className="border-l-4 border-btn pl-5">
            <blockquote className="text-lg leading-relaxed">“{quote.quote}”</blockquote>
            <figcaption className="mt-2 text-sm text-muted">
              {quote.name}, {quote.role}, {client.name}
            </figcaption>
          </figure>
        </Block>
      ) : null}

      {client.gallery.length ? (
        <Block title={copy.gallery} level={level}>
          <ClientGallery images={client.gallery} clientName={client.name} />
        </Block>
      ) : null}
    </div>
  );
}
````

### `src/components/work/testimonials.tsx`

````tsx
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui/layout";
import { SHOW_TESTIMONIALS, TESTIMONIALS, WORK_COPY } from "@/content/clients";
import { ClientLogo } from "./client-logo";

/**
 * "What clients say". Hidden until at least three real quotes are approved (approved: true in
 * clients.json, on clients that are shown). Never filled with placeholder quotes.
 */
export function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null;
  return (
    <section aria-labelledby="testimonials-title" className="bg-alt py-16 sm:py-24">
      <Container>
        <Eyebrow id="testimonials-title">{WORK_COPY.testimonialsTitle}</Eyebrow>
        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.client.id}>
              <figure className="flex h-full flex-col rounded-brand border border-line bg-surface p-6">
                <blockquote className="flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <ClientLogo client={t.client} className="!h-12 !w-24" />
                  <span className="text-sm">
                    <span className="block font-semibold text-heading">{t.name}</span>
                    {t.role}, {t.client.name}
                    <Link href={`/work/${t.client.id}`} className="mt-1 block font-semibold text-link underline underline-offset-4">
                      See the work<span className="sr-only"> for {t.client.name}</span>
                    </Link>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
````

### `src/components/work/work-grid.tsx`

````tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { matchesFilter, publicLines, WORK_FILTERS, type Client, type WorkFilterId } from "@/content/clients";
import { ClientLogo } from "./client-logo";

/** Project cards with service filters. Filters with no matching project are left out. */
export function WorkGrid({ projects }: { projects: readonly Client[] }) {
  const [filter, setFilter] = useState<WorkFilterId>("all");
  const filters = WORK_FILTERS.filter((f) => f.id === "all" || projects.some((c) => matchesFilter(c, f.id)));
  const visible = projects.filter((c) => matchesFilter(c, filter));

  return (
    <div>
      {filters.length > 2 ? (
        <div role="group" aria-label="Filter by service" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                filter === f.id ? "border-heading bg-heading text-bg" : "border-line text-heading hover:bg-alt"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => {
          const cover = c.gallery[0];
          return (
            <li key={c.id}>
              <Link
                href={`/work/${c.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-brand border border-line bg-surface transition-shadow hover:shadow-lg"
              >
                <span className="relative block aspect-[4/3] bg-alt">
                  {cover ? (
                    <Image src={cover.src} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <ClientLogo client={c} />
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-heading text-lg font-semibold text-heading group-hover:underline">{c.name}</span>
                  <span className="mt-1 text-sm text-muted">{c.industry}</span>
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    {publicLines(c.services).slice(0, 3).map((s) => (
                      <span key={s} className="rounded-[6px] border border-line px-2 py-0.5 text-xs font-semibold text-heading">
                        {s}
                      </span>
                    ))}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
````

### `src/components/work/work-view.tsx`

````tsx
import { BookCallButton } from "@/components/booking/book-call-button";
import { Component as LuminaInteractiveList, type LuminaSlide } from "@/components/ui/lumina-interactive-list";
import { Container, Eyebrow, Lead } from "@/components/ui/layout";
import { hasSnapshot, LOGO_CLIENTS, logoSlide, WORK_COPY, type Client } from "@/content/clients";
import { LogoLoop } from "./logo-loop";
import { Testimonials } from "./testimonials";
import { WorkGrid } from "./work-grid";

/**
 * The Work page: heading; "Brands we've worked with" (the founders' Lumina slider showing only the client
 * logo files, then the moving strip with every client); Projects (filterable cards); testimonials last
 * (hidden until three are approved).
 */
export function WorkView({ clients, projects }: { clients: readonly Client[]; projects: readonly Client[] }) {
  const slides: LuminaSlide[] = LOGO_CLIENTS.map((c) => ({
    title: c.name,
    description: c.about,
    media: logoSlide(c),
    ...(hasSnapshot(c) ? { href: `/work/${c.id}`, linkLabel: "View our work" } : {}),
  }));

  return (
    <main id="main">
      <section aria-labelledby="work-title" className="bg-bg pt-16 sm:pt-20">
        <Container>
          <Eyebrow>{WORK_COPY.eyebrow}</Eyebrow>
          <h1 id="work-title" className="mt-4 font-heading text-[2rem] leading-[1.1] font-bold text-heading sm:text-5xl">
            {WORK_COPY.title}
          </h1>
          <Lead className="mt-5 max-w-2xl">{WORK_COPY.intro}</Lead>
        </Container>
      </section>

      <section aria-labelledby="clients-title" className="bg-bg pt-14 pb-16 sm:pt-16 sm:pb-20">
        <Container>
          <h2 id="clients-title" className="font-heading text-2xl leading-tight font-semibold text-heading sm:text-3xl">
            {WORK_COPY.clientsTitle}
          </h2>
        </Container>
        {slides.length ? (
          <div className="mt-8">
            <LuminaInteractiveList slides={slides} label="Client logos" />
          </div>
        ) : null}
        <div className="mt-10">
          <LogoLoop clients={clients} framed={false} />
        </div>
      </section>

      <section aria-labelledby="projects-title" className="border-t border-line bg-bg pt-14 pb-20 sm:pt-16 sm:pb-24">
        <Container>
          <h2 id="projects-title" className="font-heading text-2xl leading-tight font-semibold text-heading sm:text-3xl">
            {WORK_COPY.projectsTitle}
          </h2>
          <div className="mt-8">
            <WorkGrid projects={projects} />
          </div>
          <div className="mt-14">
            <BookCallButton source="work" />
          </div>
        </Container>
      </section>

      <Testimonials />
    </main>
  );
}
````

### `src/proxy.ts`

````ts
import { NextResponse, type NextRequest } from "next/server";
import { WORK_PAGES } from "@/content/clients";

const PAGES = new Set(WORK_PAGES.map((c) => c.id));
/** Prerendered placeholder that returns a real 404 (see src/app/work/[id]/page.tsx). */
const NOT_FOUND = "/work/__none__";

// /work/<id> for an id without a page would otherwise render "Page not found" with a 200 status (Cache
// Components renders unknown params at request time, and `dynamicParams` isn't available). Send those to
// the placeholder, which returns a real 404.
export function proxy(request: NextRequest) {
  const id = request.nextUrl.pathname.split("/")[2];
  if (id && id !== "__none__" && !PAGES.has(id)) {
    return NextResponse.rewrite(new URL(NOT_FOUND, request.url));
  }
}

export const config = { matcher: ["/work/:id"] };
````

### `tests/work.spec.ts`

````ts
import fs from "node:fs";
import { ALL_CLIENTS, CLIENTS, hasSnapshot, LOGO_CLIENTS, logoSlide, PROJECTS, WORK_PAGES } from "../src/content/clients";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";
import { expect, test } from "./fixtures";

// Clients and projects (src/content/clients.json). Clients: the Lumina slider on the Work page (only the
// clients' logo files) and the moving logo strip on Home and Work (logos, or names as the logo). Projects:
// work with pictures, in the project cards. A brand can be both; The Blue Crimson is a project only.

const isFirefox = (page: import("@playwright/test").Page) => page.context().browser()?.browserType().name() === "firefox";

test.describe("clients and projects", () => {
  test("the data: Blue Crimson is a project, not a client; every logo in the strip is a real file", () => {
    expect(CLIENTS.map((c) => c.id)).not.toContain("blue-crimson");
    expect(PROJECTS.map((c) => c.id)).toContain("blue-crimson");
    expect(CLIENTS.map((c) => c.id)).toContain("astra-energy");
    expect(PROJECTS.map((c) => c.id)).toContain("astra-energy");
    for (const c of CLIENTS) if (c.logo) expect(c.logo).toMatch(/^\/clients\/case-files\/.+\.png$/);
    // Every logo has its slider image (scripts/make-logo-slides.mjs).
    for (const c of LOGO_CLIENTS) expect(fs.existsSync(`public${logoSlide(c)}`), c.id).toBe(true);
  });

  test("home: the client strip lists every client once; clients with a write-up open their snapshot", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    const strip = page.locator(".bo-loop-set:not([aria-hidden])").first();
    await expect(strip.locator("li")).toHaveCount(CLIENTS.length);
    // Colour without hovering: logos in their own colours (no grey filter) with a gradient bar; name tiles
    // filled with a gradient.
    expect(await strip.locator("img").first().evaluate((img) => getComputedStyle(img).filter)).toBe("none");
    await expect(strip.locator(".bo-grad-bottom")).toHaveCount(CLIENTS.filter((c) => c.logo).length);
    await expect(strip.locator(".bo-grad-fill")).toHaveCount(CLIENTS.filter((c) => !c.logo).length);
    await expect(strip.locator(".bo-grad-fill").first()).toContainText("Gift Card Home");
    await expect(page.getByRole("button", { name: /^View our work with/ })).toHaveCount(CLIENTS.filter(hasSnapshot).length);
    // Name tiles for clients without a logo file; never the project-only Blue Crimson.
    await expect(strip.getByRole("img", { name: "Eddyliz Printz Xpress Ltd" })).toBeAttached();
    await expect(strip).toContainText("Gift Card Home");
    await expect(page.locator("body")).not.toContainText("The Blue Crimson");
    // The duplicate set for the seamless loop is hidden from screen readers and the keyboard.
    await expect(page.locator(".bo-loop-set[aria-hidden=true]").first()).toHaveAttribute("inert", "");
    await expectNoHorizontalScroll(page);
    expect(errors).toEqual([]);
  });

  test("a logo opens the project drawer by keyboard; Esc closes it and focus returns", async ({ page }) => {
    await page.goto("/");
    const logo = page.getByRole("button", { name: "View our work with Astra Energy Nig Ltd" });
    await logo.focus();
    await page.keyboard.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Astra Energy Nig Ltd" });
    await expect(drawer).toBeVisible();
    for (const heading of ["About", "The problem", "What we did", "What we delivered", "What we achieved", "Gallery"]) {
      await expect(drawer.getByRole("heading", { name: heading, exact: true })).toBeVisible();
    }
    // No results or testimonial blocks without confirmed entries.
    await expect(drawer.getByRole("heading", { name: "Results" })).toHaveCount(0);
    await expect(drawer.getByRole("heading", { name: "What they said" })).toHaveCount(0);
    await expectNoSeriousA11yViolations(page);
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(logo).toBeFocused();
  });

  test("the drawer's Book button opens booking", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "View our work with Nexus Global Shelters Ltd" }).focus();
    await page.keyboard.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Nexus Global Shelters Ltd" });
    await drawer.getByRole("link", { name: "Book a free strategy call" }).click();
    await expect(drawer).toBeHidden();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  });

  test("Work page: heading, clients (logo slider and strip), then project cards", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/work");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Our work");
    await expect(page.getByRole("heading", { level: 2, name: "Brands we've worked with" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeVisible();
    await expect(page.locator(".bo-loop-set:not([aria-hidden]) li")).toHaveCount(CLIENTS.length);
    await expect(page.locator("#main ul.grid > li")).toHaveCount(PROJECTS.length);
    await expect(page.locator("#main ul.grid")).toContainText("The Blue Crimson");
    await expectNoHorizontalScroll(page);
    if (!isFirefox(page)) await expectNoSeriousA11yViolations(page);
    expect(errors).toEqual([]);
  });

  test("slider: only the logo files, a button per logo, and choosing one shows it", async ({ page }) => {
    await page.goto("/work");
    const slider = page.getByRole("region", { name: "Client logos" });
    await expect(slider.locator(".slide-nav-item")).toHaveCount(LOGO_CLIENTS.length);
    await expect(slider).not.toContainText("The Blue Crimson");
    await expect(slider).not.toContainText("Gift Card Home");
    const third = LOGO_CLIENTS[2];
    await slider.getByRole("button", { name: third.name }).click();
    await expect(slider.locator(".slide-nav-item").nth(2)).toHaveAttribute("aria-current", "true");
    await expect(slider.getByText(`Slide 3 of ${LOGO_CLIENTS.length}: ${third.name}`)).toBeAttached();
    await expect(slider.getByRole("link", { name: /^View our work/ })).toHaveAttribute("href", `/work/${third.id}`);
  });

  test("service filters narrow the project cards", async ({ page }) => {
    await page.goto("/work");
    const cards = page.locator("#main ul.grid > li");
    await page.getByRole("button", { name: "Brand identity", exact: true }).click();
    await expect(page.getByRole("button", { name: "Brand identity", exact: true })).toHaveAttribute("aria-pressed", "true");
    const brand = ["Brand identity", "Brand naming", "Brand messaging", "Print and stationery", "Vehicle livery"];
    await expect(cards).toHaveCount(PROJECTS.filter((c) => c.services.some((s) => brand.includes(s))).length);
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(cards).toHaveCount(PROJECTS.length);
  });

  test("every write-up has its own page; anything else returns 404", async ({ request }) => {
    for (const c of WORK_PAGES) expect((await request.get(`/work/${c.id}`)).status(), c.id).toBe(200);
    for (const c of ALL_CLIENTS.filter((x) => !hasSnapshot(x))) expect((await request.get(`/work/${c.id}`)).status(), c.id).toBe(404);
    for (const path of ["/work/not-a-client", "/lab/clients"]) expect((await request.get(path)).status(), path).toBe(404);
  });

  test("a project page: one h1, gallery opens larger, and founders' notes never show", async ({ page }) => {
    await page.goto("/work/doxnplay");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("DoxnPlay");
    for (const note of ["[[TBD", "(Confirm", "(if produced)"]) await expect(page.locator("body")).not.toContainText(note);
    await expect(page.getByRole("link", { name: /Our work/ })).toHaveAttribute("href", "/work");
    await page.getByRole("button", { name: /DoxnPlay explainer ad proposal cover/ }).click();
    const big = page.getByRole("dialog", { name: "DoxnPlay explainer ad proposal cover" });
    await expect(big).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(big).toBeHidden();
    await expectNoSeriousA11yViolations(page);
  });

  test("a client without pictures (proposal work) has a page with its write-up and a name tile", async ({ page }) => {
    await page.goto("/work/gift-card-home");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gift Card Home");
    await expect(page.getByRole("heading", { name: "What we did" })).toBeVisible();
    await expect(page.locator("body")).not.toContainText("(Confirm");
  });
});
````

## CSS (for reference; included in the diff below)

The Lumina slider's styles and the snapshot drawer's styles were removed from `src/app/globals.css`
(the slider block sat just before "Client logo loop", the drawer block at the end of the file), with the logo
tiles' hover lift (the tiles are no longer links).

````css
/* ---------------------------------------------------------------------------------------------
   Lumina interactive list (the founders' supplied slider, client component.md): its own dark look
   and fonts, as supplied. The supplied file only had the variables, so the layout is written here.
   PP Neue Montreal and PPSupplyMono are commercial fonts not in the project: Inter and the system
   monospace stand in. Cormorant Garamond is loaded with the slider (--font-lumina-display).
   --------------------------------------------------------------------------------------------- */
.slider-wrapper {
  --lumina-bg: #0a0a0a;
  --lumina-text: #ffffff;
  --lumina-muted: rgba(255, 255, 255, 0.7);
  --lumina-light: rgba(255, 255, 255, 0.5);
  --lumina-accent: #d4af37;
  --lumina-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --lumina-display: var(--font-lumina-display), Georgia, serif;
  --lumina-mono-size: clamp(10px, 1.2vw, 12px);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  height: min(88svh, 52rem);
  min-height: 34rem;
  background: var(--lumina-bg);
  color: var(--lumina-text);
  font-family: var(--font-sans);
}
.slider-wrapper .slider-fallback,
.slider-wrapper .webgl-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.slider-wrapper .slider-fallback { object-fit: cover; }
.slider-wrapper .webgl-canvas { opacity: 0; transition: opacity 1s ease; }
.slider-wrapper.loaded .webgl-canvas { opacity: 1; }
/* A soft shade so white text stays readable on any image. */
.slider-wrapper::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    linear-gradient(to top, rgb(10 10 10 / 0.9) 0%, rgb(10 10 10 / 0.6) 40%, rgb(10 10 10 / 0.1) 72%),
    linear-gradient(to bottom, rgb(10 10 10 / 0.55), transparent 22%);
}
.slider-wrapper .slide-number,
.slider-wrapper .slide-total {
  position: absolute;
  z-index: 2;
  top: 1.5rem;
  font-family: var(--lumina-mono);
  font-size: var(--lumina-mono-size);
  letter-spacing: 0.1em;
  color: var(--lumina-muted);
}
.slider-wrapper .slide-number { left: 1.5rem; color: var(--lumina-text); }
.slider-wrapper .slide-total { right: 1.5rem; }
.slider-wrapper .slide-content {
  position: absolute;
  z-index: 2;
  left: 1.5rem;
  right: 1.5rem;
  bottom: 7.5rem;
  max-width: 46rem;
}
.slider-wrapper .slide-title {
  font-family: var(--lumina-display);
  font-weight: 500;
  font-size: clamp(2.5rem, 7vw, 5.5rem);
  line-height: 0.95;
  letter-spacing: -0.01em;
  perspective: 600px;
}
.slider-wrapper .slide-description {
  margin-top: 1rem;
  max-width: 34rem;
  font-size: clamp(1rem, 1.6vw, 1.125rem);
  line-height: 1.55;
  color: var(--lumina-muted);
}
.slider-wrapper .slide-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 1rem;
  font-family: var(--lumina-mono);
  font-size: var(--lumina-mono-size);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lumina-text);
  text-decoration: underline;
  text-underline-offset: 6px;
}
.slider-wrapper .slides-navigation {
  position: absolute;
  z-index: 2;
  left: 1.5rem;
  right: 1.5rem;
  bottom: 1.5rem;
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scrollbar-width: none;
}
.slider-wrapper .slide-nav-item {
  flex: 1 1 0;
  min-width: 7.5rem;
  min-height: 44px;
  padding-top: 0.5rem;
  text-align: left;
  color: var(--lumina-light);
  transition: color 0.3s ease;
}
.slider-wrapper .slide-nav-item:hover,
.slider-wrapper .slide-nav-item.active { color: var(--lumina-text); }
.slider-wrapper .slide-progress-line {
  position: relative;
  display: block;
  height: 2px;
  overflow: hidden;
  background: rgb(255 255 255 / 0.25);
}
.slider-wrapper .slide-progress-fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: 0;
  background: var(--lumina-text);
  transition: width 0.1s ease, opacity 0.3s ease;
}
.slider-wrapper .slide-nav-item.active .slide-progress-line { background: rgb(255 255 255 / 0.45); }
.slider-wrapper .slide-nav-title {
  display: block;
  margin-top: 0.6rem;
  font-family: var(--lumina-mono);
  font-size: var(--lumina-mono-size);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.slider-wrapper :focus-visible { outline: 2px solid var(--lumina-text); outline-offset: 4px; }
@media (min-width: 768px) {
  .slider-wrapper .slide-number { top: 2.5rem; left: 2.5rem; }
  .slider-wrapper .slide-total { top: 2.5rem; right: 2.5rem; }
  .slider-wrapper .slide-content { left: 2.5rem; bottom: 8.5rem; }
  .slider-wrapper .slides-navigation { left: 2.5rem; right: 2.5rem; bottom: 2.5rem; gap: 1.5rem; }
}

/* Project snapshot drawer: from the right on wide screens, a bottom sheet on phones. */
.bo-drawer {
  margin: auto 0 0 0;
  width: 100%;
  max-width: 100%;
  max-height: 92svh;
  border-radius: var(--radius-brand) var(--radius-brand) 0 0;
}
@media (min-width: 768px) {
  .bo-drawer { margin: 0 0 0 auto; height: 100svh; max-height: 100svh; width: min(36rem, 100vw); border-radius: 0; }
}
.bo-drawer[open] { animation: bo-drawer-up 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
@media (min-width: 768px) { .bo-drawer[open] { animation-name: bo-drawer-in; } }
@keyframes bo-drawer-up { from { transform: translateY(24px); opacity: 0; } }
@keyframes bo-drawer-in { from { transform: translateX(32px); opacity: 0; } }
html[data-motion="paused"] .bo-drawer[open] { animation: none; }
@media (prefers-reduced-motion: reduce) { .bo-drawer[open] { animation: none; } }

/* Inside the "Client logo loop" block: */
.bo-logo-tile { transition: transform 0.3s ease; }
.bo-logo-tile:hover, .bo-logo-tile:focus-visible { transform: translateY(-2px); }
/* …and inside its prefers-reduced-motion block: */
  .bo-logo-tile { transition: none; }
  .bo-logo-tile:hover, .bo-logo-tile:focus-visible { transform: none; }
````

## Edits to shared files

Apply in reverse to restore (`git apply -R work.diff`).

````diff
diff --git a/next.config.ts b/next.config.ts
index b50c47d..0ae9be5 100644
--- a/next.config.ts
+++ b/next.config.ts
@@ -12,9 +12,14 @@ const nextConfig: NextConfig = {
   // Lets the test suite build a second copy (with Ask Oasis switched on) next to the normal one.
   distDir: process.env.NEXT_DIST_DIR || ".next",
   poweredByHeader: false,
-  // The hidden case studies page became /work (client pack, 29 Nov).
+  // The Work page and client pages were archived (founders, 2 December 2026; archive/work-page.md). Their old
+  // addresses go to Home, temporarily, so the pages can come back at the same addresses.
   async redirects() {
-    return [{ source: "/case-studies", destination: "/work", permanent: true }];
+    return [
+      { source: "/work", destination: "/", permanent: false },
+      { source: "/work/:id", destination: "/", permanent: false },
+      { source: "/case-studies", destination: "/", permanent: false },
+    ];
   },
   async headers() {
     return [
diff --git a/src/app/globals.css b/src/app/globals.css
index db9722f..36d0425 100644
--- a/src/app/globals.css
+++ b/src/app/globals.css
@@ -634,156 +634,6 @@ html[data-motion="paused"] .bo-fancy-arrow {
   }
 }
 
-/* ---------------------------------------------------------------------------------------------
-   Lumina interactive list (the founders' supplied slider, client component.md): its own dark look
-   and fonts, as supplied. The supplied file only had the variables, so the layout is written here.
-   PP Neue Montreal and PPSupplyMono are commercial fonts not in the project: Inter and the system
-   monospace stand in. Cormorant Garamond is loaded with the slider (--font-lumina-display).
-   --------------------------------------------------------------------------------------------- */
-.slider-wrapper {
-  --lumina-bg: #0a0a0a;
-  --lumina-text: #ffffff;
-  --lumina-muted: rgba(255, 255, 255, 0.7);
-  --lumina-light: rgba(255, 255, 255, 0.5);
-  --lumina-accent: #d4af37;
-  --lumina-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
-  --lumina-display: var(--font-lumina-display), Georgia, serif;
-  --lumina-mono-size: clamp(10px, 1.2vw, 12px);
-  position: relative;
-  isolation: isolate;
-  overflow: hidden;
-  width: 100%;
-  height: min(88svh, 52rem);
-  min-height: 34rem;
-  background: var(--lumina-bg);
-  color: var(--lumina-text);
-  font-family: var(--font-sans);
-}
-.slider-wrapper .slider-fallback,
-.slider-wrapper .webgl-canvas {
-  position: absolute;
-  inset: 0;
-  width: 100%;
-  height: 100%;
-}
-.slider-wrapper .slider-fallback { object-fit: cover; }
-.slider-wrapper .webgl-canvas { opacity: 0; transition: opacity 1s ease; }
-.slider-wrapper.loaded .webgl-canvas { opacity: 1; }
-/* A soft shade so white text stays readable on any image. */
-.slider-wrapper::after {
-  content: "";
-  position: absolute;
-  inset: 0;
-  z-index: 1;
-  pointer-events: none;
-  background:
-    linear-gradient(to top, rgb(10 10 10 / 0.9) 0%, rgb(10 10 10 / 0.6) 40%, rgb(10 10 10 / 0.1) 72%),
-    linear-gradient(to bottom, rgb(10 10 10 / 0.55), transparent 22%);
-}
-.slider-wrapper .slide-number,
-.slider-wrapper .slide-total {
-  position: absolute;
-  z-index: 2;
-  top: 1.5rem;
-  font-family: var(--lumina-mono);
-  font-size: var(--lumina-mono-size);
-  letter-spacing: 0.1em;
-  color: var(--lumina-muted);
-}
-.slider-wrapper .slide-number { left: 1.5rem; color: var(--lumina-text); }
-.slider-wrapper .slide-total { right: 1.5rem; }
-.slider-wrapper .slide-content {
-  position: absolute;
-  z-index: 2;
-  left: 1.5rem;
-  right: 1.5rem;
-  bottom: 7.5rem;
-  max-width: 46rem;
-}
-.slider-wrapper .slide-title {
-  font-family: var(--lumina-display);
-  font-weight: 500;
-  font-size: clamp(2.5rem, 7vw, 5.5rem);
-  line-height: 0.95;
-  letter-spacing: -0.01em;
-  perspective: 600px;
-}
-.slider-wrapper .slide-description {
-  margin-top: 1rem;
-  max-width: 34rem;
-  font-size: clamp(1rem, 1.6vw, 1.125rem);
-  line-height: 1.55;
-  color: var(--lumina-muted);
-}
-.slider-wrapper .slide-link {
-  display: inline-flex;
-  align-items: center;
-  min-height: 44px;
-  margin-top: 1rem;
-  font-family: var(--lumina-mono);
-  font-size: var(--lumina-mono-size);
-  letter-spacing: 0.12em;
-  text-transform: uppercase;
-  color: var(--lumina-text);
-  text-decoration: underline;
-  text-underline-offset: 6px;
-}
-.slider-wrapper .slides-navigation {
-  position: absolute;
-  z-index: 2;
-  left: 1.5rem;
-  right: 1.5rem;
-  bottom: 1.5rem;
-  display: flex;
-  gap: 1rem;
-  overflow-x: auto;
-  scrollbar-width: none;
-}
-.slider-wrapper .slide-nav-item {
-  flex: 1 1 0;
-  min-width: 7.5rem;
-  min-height: 44px;
-  padding-top: 0.5rem;
-  text-align: left;
-  color: var(--lumina-light);
-  transition: color 0.3s ease;
-}
-.slider-wrapper .slide-nav-item:hover,
-.slider-wrapper .slide-nav-item.active { color: var(--lumina-text); }
-.slider-wrapper .slide-progress-line {
-  position: relative;
-  display: block;
-  height: 2px;
-  overflow: hidden;
-  background: rgb(255 255 255 / 0.25);
-}
-.slider-wrapper .slide-progress-fill {
-  position: absolute;
-  inset: 0 auto 0 0;
-  width: 0;
-  background: var(--lumina-text);
-  transition: width 0.1s ease, opacity 0.3s ease;
-}
-.slider-wrapper .slide-nav-item.active .slide-progress-line { background: rgb(255 255 255 / 0.45); }
-.slider-wrapper .slide-nav-title {
-  display: block;
-  margin-top: 0.6rem;
-  font-family: var(--lumina-mono);
-  font-size: var(--lumina-mono-size);
-  letter-spacing: 0.08em;
-  text-transform: uppercase;
-  white-space: nowrap;
-  overflow: hidden;
-  text-overflow: ellipsis;
-}
-.slider-wrapper :focus-visible { outline: 2px solid var(--lumina-text); outline-offset: 4px; }
-@media (min-width: 768px) {
-  .slider-wrapper .slide-number { top: 2.5rem; left: 2.5rem; }
-  .slider-wrapper .slide-total { top: 2.5rem; right: 2.5rem; }
-  .slider-wrapper .slide-content { left: 2.5rem; bottom: 8.5rem; }
-  .slider-wrapper .slides-navigation { left: 2.5rem; right: 2.5rem; bottom: 2.5rem; gap: 1.5rem; }
-}
-
 /* ---------------------------------------------------------------------------------------------
    Client logo loop ("Brands we've worked with"): slow, pauses on hover and focus, and
    becomes a still, wrapping row for reduced motion and the Pause control. Logos always show in
@@ -808,8 +658,6 @@ html[data-motion="paused"] .bo-fancy-arrow {
 .bo-loop:focus-within .bo-loop-track { animation-play-state: paused; }
 .bo-loop-set { display: flex; gap: 1.5rem; padding: 0.5rem 1.5rem 0.5rem 0; }
 @keyframes bo-loop { to { transform: translateX(-50%); } }
-.bo-logo-tile { transition: transform 0.3s ease; }
-.bo-logo-tile:hover, .bo-logo-tile:focus-visible { transform: translateY(-2px); }
 html[data-motion="paused"] .bo-loop { mask-image: none; }
 html[data-motion="paused"] .bo-loop-track { animation: none; width: auto; }
 html[data-motion="paused"] .bo-loop-set { flex-wrap: wrap; justify-content: center; padding-right: 0; }
@@ -819,24 +667,4 @@ html[data-motion="paused"] .bo-loop-set[aria-hidden="true"] { display: none; }
   .bo-loop-track { animation: none; width: auto; }
   .bo-loop-set { flex-wrap: wrap; justify-content: center; padding-right: 0; }
   .bo-loop-set[aria-hidden="true"] { display: none; }
-  .bo-logo-tile { transition: none; }
-  .bo-logo-tile:hover, .bo-logo-tile:focus-visible { transform: none; }
-}
-
-/* Project snapshot drawer: from the right on wide screens, a bottom sheet on phones. */
-.bo-drawer {
-  margin: auto 0 0 0;
-  width: 100%;
-  max-width: 100%;
-  max-height: 92svh;
-  border-radius: var(--radius-brand) var(--radius-brand) 0 0;
-}
-@media (min-width: 768px) {
-  .bo-drawer { margin: 0 0 0 auto; height: 100svh; max-height: 100svh; width: min(36rem, 100vw); border-radius: 0; }
-}
-.bo-drawer[open] { animation: bo-drawer-up 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
-@media (min-width: 768px) { .bo-drawer[open] { animation-name: bo-drawer-in; } }
-@keyframes bo-drawer-up { from { transform: translateY(24px); opacity: 0; } }
-@keyframes bo-drawer-in { from { transform: translateX(32px); opacity: 0; } }
-html[data-motion="paused"] .bo-drawer[open] { animation: none; }
-@media (prefers-reduced-motion: reduce) { .bo-drawer[open] { animation: none; } }
+}
diff --git a/src/app/sitemap.ts b/src/app/sitemap.ts
index 08174a5..78024d2 100644
--- a/src/app/sitemap.ts
+++ b/src/app/sitemap.ts
@@ -1,5 +1,4 @@
 import type { MetadataRoute } from "next";
-import { WORK_PAGES } from "@/content/clients";
 import { POSTS } from "@/content/insights";
 import { readLegalDoc } from "@/lib/legal-doc";
 
@@ -11,7 +10,6 @@ const SITE = "https://blueoasis.me";
  */
 export default function sitemap(): MetadataRoute.Sitemap {
   const pages = ["", "/services", "/pricing", "/about", "/contact"];
-  pages.push("/work", ...WORK_PAGES.map((c) => `/work/${c.id}`));
   if (!readLegalDoc("privacy-policy.md").hasTbd) pages.push("/privacy");
   if (!readLegalDoc("terms.md").hasTbd) pages.push("/terms");
   return [
diff --git a/src/components/work/logo-loop.tsx b/src/components/work/logo-loop.tsx
index 5ce9d89..e1325c7 100644
--- a/src/components/work/logo-loop.tsx
+++ b/src/components/work/logo-loop.tsx
@@ -1,127 +1,46 @@
-"use client";
-
-import Link from "next/link";
-import { useRef, useState } from "react";
-import { BookCallButton } from "@/components/booking/book-call-button";
 import { Container, Eyebrow } from "@/components/ui/layout";
-import { hasSnapshot, WORK_COPY, type Client } from "@/content/clients";
+import { WORK_COPY, type Client } from "@/content/clients";
 import { ClientLogo } from "./client-logo";
-import { ClientSnapshot } from "./client-snapshot";
 
 /** Seconds per logo at about 40 px/s (160 px tile + 24 px gap). */
 const SECONDS_PER_LOGO = 4.6;
 
 /**
- * "Brands we've worked with": a slow, endless row of client logos (or name tiles). A client with a
- * write-up is a button that opens its snapshot in a drawer. Pauses on hover and keyboard focus; still and
- * wrapping for reduced motion and the Pause control (CSS in globals.css).
+ * "Brands we've worked with" on Home: a slow, endless row of client logos (or name tiles). Pauses on hover
+ * and keyboard focus; still and wrapping for reduced motion and the Pause control (CSS in globals.css).
+ * Since the Work page was archived (founders, 2 December 2026; archive/work-page.md), the tiles are not
+ * links; the archive has the version that opened each client's snapshot.
  */
-export function LogoLoop({
-  clients,
-  framed = true,
-}: {
-  clients: readonly Client[];
-  /** Wrap in its own titled band (Home); false when the page already has a heading (Work). */
-  framed?: boolean;
-}) {
-  const shown = clients;
-  const dialogRef = useRef<HTMLDialogElement>(null);
-  const [active, setActive] = useState<Client | null>(null);
-  if (!shown.length) return null;
-
-  const open = (c: Client) => {
-    setActive(c);
-    dialogRef.current?.showModal();
-  };
-  const close = () => dialogRef.current?.close();
+export function LogoLoop({ clients }: { clients: readonly Client[] }) {
+  if (!clients.length) return null;
 
   const set = (hidden: boolean) => (
     <ul className="bo-loop-set" aria-hidden={hidden || undefined} inert={hidden || undefined}>
-      {shown.map((c, i) => (
+      {clients.map((c, i) => (
         <li key={c.id}>
-          {hasSnapshot(c) ? (
-            <button
-              type="button"
-              className="bo-logo-tile block rounded-brand"
-              aria-label={`View our work with ${c.name}`}
-              onClick={() => open(c)}
-              tabIndex={hidden ? -1 : undefined}
-            >
-              <ClientLogo client={c} tone={i % 5} />
-            </button>
-          ) : (
-            <span className="bo-logo-tile block rounded-brand" role="img" aria-label={c.name}>
-              <ClientLogo client={c} tone={i % 5} />
-            </span>
-          )}
+          <span className="bo-logo-tile block rounded-brand" role="img" aria-label={c.name}>
+            <ClientLogo client={c} tone={i % 5} />
+          </span>
         </li>
       ))}
     </ul>
   );
 
-  const loop = (
-    <div className="bo-loop" style={{ ["--loop-duration" as string]: `${Math.max(20, shown.length * SECONDS_PER_LOGO)}s` }}>
-      <div className="bo-loop-track">
-        {set(false)}
-        {set(true)}
-      </div>
-    </div>
-  );
-
   return (
-    <>
-      {framed ? (
-        <section aria-labelledby="logo-loop-title" className="border-y border-line bg-bg py-10 sm:py-12">
-          <Container>
-            <Eyebrow id="logo-loop-title" className="text-center">
-              {WORK_COPY.loopLabel}
-            </Eyebrow>
-          </Container>
-          <div className="mt-6">{loop}</div>
-        </section>
-      ) : (
-        loop
-      )}
-
-      <dialog
-        ref={dialogRef}
-        aria-labelledby="snapshot-title"
-        onClose={() => setActive(null)}
-        onClick={(e) => e.target === e.currentTarget && close()}
-        className="bo-drawer overflow-y-auto border border-line bg-bg p-0 text-ink backdrop:bg-navy/70"
-      >
-        {active ? (
-          <div className="p-6 sm:p-8">
-            <div className="flex items-start justify-between gap-4">
-              <div className="flex items-center gap-4">
-                <ClientLogo client={active} className="!h-14 !w-28 max-sm:!hidden" />
-                <div>
-                  <h2 id="snapshot-title" className="font-heading text-xl leading-tight font-semibold text-heading">
-                    {active.name}
-                  </h2>
-                  <p className="mt-1 text-sm text-muted">
-                    {active.industry} · {active.location}
-                  </p>
-                </div>
-              </div>
-              <button type="button" onClick={close} className="inline-flex min-h-11 shrink-0 items-center rounded-brand px-3 font-semibold text-link underline underline-offset-4">
-                {WORK_COPY.snapshot.close}
-              </button>
-            </div>
-
-            <div className="mt-6">
-              <ClientSnapshot client={active} level={3} />
-            </div>
-
-            <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
-              <BookCallButton source={`client-snapshot-${active.id}`} onOpen={close} />
-              <Link href={`/work/${active.id}`} className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
-                {WORK_COPY.snapshot.open}
-              </Link>
-            </div>
+    <section aria-labelledby="logo-loop-title" className="border-y border-line bg-bg py-10 sm:py-12">
+      <Container>
+        <Eyebrow id="logo-loop-title" className="text-center">
+          {WORK_COPY.loopLabel}
+        </Eyebrow>
+      </Container>
+      <div className="mt-6">
+        <div className="bo-loop" style={{ ["--loop-duration" as string]: `${Math.max(20, clients.length * SECONDS_PER_LOGO)}s` }}>
+          <div className="bo-loop-track">
+            {set(false)}
+            {set(true)}
           </div>
-        ) : null}
-      </dialog>
-    </>
+        </div>
+      </div>
+    </section>
   );
 }
diff --git a/src/content/site.ts b/src/content/site.ts
index a6361da..5198b63 100644
--- a/src/content/site.ts
+++ b/src/content/site.ts
@@ -4,7 +4,6 @@ export const NAV: readonly { href: string; label: string }[] = [
   { href: "/", label: "Home" },
   { href: "/about", label: "About" },
   { href: "/services", label: "Services" },
-  { href: "/work", label: "Work" },
   { href: "/pricing", label: "Pricing" },
   { href: "/insights", label: "Insights" },
   { href: "/contact", label: "Contact" },
diff --git a/src/lib/ask-oasis/knowledge.ts b/src/lib/ask-oasis/knowledge.ts
index 37bd015..7abe917 100644
--- a/src/lib/ask-oasis/knowledge.ts
+++ b/src/lib/ask-oasis/knowledge.ts
@@ -43,7 +43,7 @@ function clientsKnowledge() {
     const results = confirmedResults(c).map((r) => `${r.metric}: ${r.before ? `${r.before} → ` : ""}${r.after}${r.period ? ` (${r.period})` : ""}, source: ${r.source}`);
     const quote = approvedTestimonial(c);
     return [
-      `  - ${c.name} (${c.industry}, ${c.location}). Services: ${publicLines(c.services).join(", ")}. Page: https://blueoasis.me/work/${c.id}`,
+      `  - ${c.name} (${c.industry}, ${c.location}). Services: ${publicLines(c.services).join(", ")}`,
       results.length ? `    Confirmed results: ${results.join("; ")}` : "    No published results.",
       quote ? `    Approved quote: "${quote.quote}" (${quote.name}, ${quote.role})` : null,
     ]
diff --git a/tests/pages-content.spec.ts b/tests/pages-content.spec.ts
index a92b9b9..9b7c39f 100644
--- a/tests/pages-content.spec.ts
+++ b/tests/pages-content.spec.ts
@@ -83,13 +83,13 @@ test.describe("about, insights and case studies", () => {
     await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
   });
 
-  test("work is in the navigation and search; /case-studies moved to /work", async ({ page }) => {
-    const res = await page.goto("/case-studies");
-    expect(res?.status()).toBe(200);
-    await expect(page).toHaveURL(/\/work$/);
-    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
-    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Our work");
-    await expect(page.locator('a[href="/work"]').first()).toBeAttached();
-    await expect(page.locator(".slider-wrapper")).toHaveCount(1);
+  test("the Work page is archived: its addresses go to Home and nothing links to it", async ({ page }) => {
+    for (const path of ["/work", "/work/astra-energy", "/case-studies"]) {
+      const res = await page.goto(path);
+      expect(res?.status(), path).toBe(200);
+      await expect(page, path).toHaveURL(/\/$/);
+    }
+    await expect(page.locator('a[href^="/work"]')).toHaveCount(0);
+    await expect(page.getByRole("navigation").first().getByRole("link", { name: "Work", exact: true })).toHaveCount(0);
   });
 });
diff --git a/tests/seo.spec.ts b/tests/seo.spec.ts
index 683524d..1ec25a0 100644
--- a/tests/seo.spec.ts
+++ b/tests/seo.spec.ts
@@ -1,4 +1,3 @@
-import { ALL_CLIENTS, WORK_PAGES } from "../src/content/clients";
 import { expect, test } from "./fixtures";
 
 test.describe("SEO", () => {
@@ -6,12 +5,10 @@ test.describe("SEO", () => {
 
   test("sitemap lists only indexable pages", async ({ request }) => {
     const xml = await (await request.get("/sitemap.xml")).text();
-    const shown = WORK_PAGES.map((c) => `/work/${c.id}`);
-    for (const path of ["", "/services", "/pricing", "/about", "/contact", "/work", ...shown]) {
+    for (const path of ["", "/services", "/pricing", "/about", "/contact"]) {
       expect(xml).toContain(`<loc>https://blueoasis.me${path}</loc>`);
     }
-    const noPage = ALL_CLIENTS.filter((c) => !WORK_PAGES.includes(c)).map((c) => `/work/${c.id}`);
-    for (const hidden of ["/case-studies", "/privacy", "/terms", "/lab", "/insights", ...noPage]) {
+    for (const hidden of ["/case-studies", "/work", "/privacy", "/terms", "/lab", "/insights"]) {
       expect(xml).not.toContain(`blueoasis.me${hidden}<`);
     }
   });
@@ -41,7 +38,7 @@ test.describe("SEO", () => {
 
   test("indexable pages have unique titles, descriptions, canonicals and sharing tags", async ({ page }) => {
     const seen = new Set<string>();
-    for (const path of ["/", "/services", "/pricing", "/about", "/contact", "/work", `/work/${WORK_PAGES[0].id}`]) {
+    for (const path of ["/", "/services", "/pricing", "/about", "/contact"]) {
       await page.goto(path);
       const title = await page.title();
       const description = await page.locator('meta[name="description"]').getAttribute("content");
diff --git a/tests/shell.spec.ts b/tests/shell.spec.ts
index c643acd..f71cdb9 100644
--- a/tests/shell.spec.ts
+++ b/tests/shell.spec.ts
@@ -1,7 +1,7 @@
 import { expect, test } from "./fixtures";
 import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";
 
-const ROUTES = ["/", "/about", "/services", "/pricing", "/insights", "/contact", "/privacy", "/terms", "/work"];
+const ROUTES = ["/", "/about", "/services", "/pricing", "/insights", "/contact", "/privacy", "/terms"];
 
 for (const path of ROUTES) {
   test(`${path} has header, footer, one h1 and no accessibility or console errors`, async ({ page }) => {
````

## Moved images

- `public/clients/case-files/astra-energy/gallery/astra-energy-01-hero.jpg` → `archive/work-page/public/clients/case-files/astra-energy/gallery/astra-energy-01-hero.jpg`
- `public/clients/case-files/astra-energy/gallery/astra-energy-02-logo-colours.jpg` → `archive/work-page/public/clients/case-files/astra-energy/gallery/astra-energy-02-logo-colours.jpg`
- `public/clients/case-files/astra-energy/gallery/astra-energy-03-stationery.jpg` → `archive/work-page/public/clients/case-files/astra-energy/gallery/astra-energy-03-stationery.jpg`
- `public/clients/case-files/astra-energy/gallery/astra-energy-04-business-cards.jpg` → `archive/work-page/public/clients/case-files/astra-energy/gallery/astra-energy-04-business-cards.jpg`
- `public/clients/case-files/astra-energy/gallery/astra-energy-05-fleet.jpg` → `archive/work-page/public/clients/case-files/astra-energy/gallery/astra-energy-05-fleet.jpg`
- `public/clients/case-files/astra-energy/gallery/astra-energy-06-mockups.jpg` → `archive/work-page/public/clients/case-files/astra-energy/gallery/astra-energy-06-mockups.jpg`
- `public/clients/case-files/blue-crimson/gallery/blue-crimson-01.jpg` → `archive/work-page/public/clients/case-files/blue-crimson/gallery/blue-crimson-01.jpg`
- `public/clients/case-files/doxnplay/gallery/doxnplay-01.jpg` → `archive/work-page/public/clients/case-files/doxnplay/gallery/doxnplay-01.jpg`
- `public/clients/case-files/doxnplay/gallery/doxnplay-02.jpg` → `archive/work-page/public/clients/case-files/doxnplay/gallery/doxnplay-02.jpg`
- `public/clients/case-files/nexus-global-shelters/gallery/nexus-global-shelters-1.jpg` → `archive/work-page/public/clients/case-files/nexus-global-shelters/gallery/nexus-global-shelters-1.jpg`
- `public/clients/case-files/nexus-global-shelters/gallery/nexus-global-shelters-2.jpg` → `archive/work-page/public/clients/case-files/nexus-global-shelters/gallery/nexus-global-shelters-2.jpg`
- `public/clients/case-files/prince7-ydi/gallery/prince7-ydi-01.jpg` → `archive/work-page/public/clients/case-files/prince7-ydi/gallery/prince7-ydi-01.jpg`
- `public/clients/case-files/thinkers-hub-africa/gallery/thinkers-hub-africa-01.jpg` → `archive/work-page/public/clients/case-files/thinkers-hub-africa/gallery/thinkers-hub-africa-01.jpg`
- `public/clients/slides/astra-energy.jpg` → `archive/work-page/public/clients/slides/astra-energy.jpg`
- `public/clients/slides/doxnplay.jpg` → `archive/work-page/public/clients/slides/doxnplay.jpg`
- `public/clients/slides/eddyliz-printz-xpress.jpg` → `archive/work-page/public/clients/slides/eddyliz-printz-xpress.jpg`
- `public/clients/slides/nexus-global-shelters.jpg` → `archive/work-page/public/clients/slides/nexus-global-shelters.jpg`
- `public/clients/slides/prince7-ydi.jpg` → `archive/work-page/public/clients/slides/prince7-ydi.jpg`
- `public/clients/slides/thinkers-hub-africa.jpg` → `archive/work-page/public/clients/slides/thinkers-hub-africa.jpg`
