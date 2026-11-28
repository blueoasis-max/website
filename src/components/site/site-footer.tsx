"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { BookCallButton } from "@/components/booking/book-call-button";
import { FullLogo } from "@/components/brand/logo";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";
import { PauseToggle } from "@/components/motion/pause-toggle";
import { ButtonLink } from "@/components/ui/button-link";
import { CONTACT, FOOTER_CTA, LEGAL_NAV, NAV, POSITIONING_LINE, SOCIALS } from "@/content/site";
import { useMotionPreference } from "@/lib/motion";
import { LagosStatus } from "./lagos-status";
import {
  rfArrival,
  rfCrestAt,
  rfEase,
  rfHex,
  rfLayerSpec,
  rfMistBand,
  rfNoiseTable,
  rfPaintLayer,
  rfRng,
  rfSmooth,
  type RfPaintOptions,
} from "./ridge-scene";

/**
 * The site footer, with the closing call to action set over a range of soft
 * ridges (build document, section 6, motion moment 5; adapted from the
 * "Meadow Rise Footer" in cta.md, recoloured in the brand blues).
 *
 * When the footer comes into view, the ridges rise back to front out of a pale
 * haze and the headline rises word by word. Afterwards mist drifts slowly
 * between the ridges and the light leans toward the pointer. In the dark theme
 * the sky turns to night, with stars and a moon. With reduced motion or the
 * Pause control, everything is shown still. Without JavaScript the text is
 * simply visible over the Deep Navy ground.
 */

type RidgePalette = {
  /** Sky at the top and at the horizon. */
  sky: [string, string];
  haze: string;
  glow: string;
  /** Ridges from farthest to nearest, each [lit, shadow]. */
  hills: [string, string][];
  /** The footer ground the nearest ridge darkens into. */
  ground: string;
  /** Headline colour, for the pencil horizon line. */
  ink: string;
  night: boolean;
};

const DAY: RidgePalette = {
  sky: ["#f6f9fd", "#e8f0fa"],
  haze: "#dce7f5",
  glow: "#ffffff",
  hills: [
    ["#c9d8ee", "#b4c7e3"],
    ["#a3bde2", "#87a3cf"],
    ["#7399d2", "#587fbc"],
    ["#4675c2", "#2f5ca6"],
    ["#1f55aa", "#13418b"],
    ["#0f3678", "#0a2756"],
  ],
  ground: "#0b1f3f",
  ink: "#0b1f3f",
  night: false,
};

const NIGHT: RidgePalette = {
  sky: ["#081428", "#14305a"],
  haze: "#1b3762",
  glow: "#c9daff",
  hills: [
    ["#2c4775", "#213a66"],
    ["#233e6a", "#19315a"],
    ["#1c355d", "#142a4e"],
    ["#162c50", "#102342"],
    ["#112443", "#0c1c36"],
    ["#0d1c36", "#091428"],
  ],
  ground: "#081428",
  ink: "#ffffff",
  night: true,
};

const SEED = 11;
const MIST = 0.5;
const DRIFT = 1;

const CSS = `
.rf-root { position: relative; isolation: isolate; overflow: hidden; background: var(--rf-ground); }
.rf-scene { position: absolute; inset: 0 0 auto 0; height: var(--rf-hero); z-index: 0; pointer-events: none; }
.rf-scene canvas { display: block; width: 100%; height: 100%; max-width: none; }
.rf-hero {
  position: relative; z-index: 2; min-height: var(--rf-hero);
  transform: translate3d(0, calc((1 - var(--rf-k, 1)) * 48px), 0);
}
.rf-w { display: inline-block; overflow: hidden; padding: 0.04em 0.06em 0.16em; margin: -0.04em -0.06em -0.16em; vertical-align: top; }
.rf-wi { display: inline-block; transform-origin: 0 100%; transition: transform 1150ms cubic-bezier(.16, 1, .3, 1); transition-delay: calc(var(--d, 0) * 1ms); }
.rf-acc .rf-wi { transition: clip-path 1400ms cubic-bezier(.65, 0, .25, 1), transform 1600ms cubic-bezier(.16, 1, .3, 1), filter 1100ms ease, opacity 900ms ease; transition-delay: calc(var(--d, 0) * 1ms); }
.rf-r { transition: opacity 900ms ease, transform 1100ms cubic-bezier(.16, 1, .3, 1), filter 900ms ease; transition-delay: calc(var(--d, 0) * 1ms); }
.rf-rule { transform-origin: 0 50%; transition: transform 1800ms cubic-bezier(.65, 0, .25, 1) 1500ms; }
html[data-family="dark"] .rf-acc { color: #8fd9e3; }

/* Hidden only once the script is ready (and motion is allowed), so the text is never lost. */
.rf-armed .rf-wi { transform: translate3d(0, 108%, 0) rotate(4deg); }
.rf-armed .rf-acc .rf-wi { transform: translate3d(-0.08em, 0, 0); clip-path: inset(-20% 100% -30% -5%); filter: blur(6px); opacity: 0.2; }
.rf-armed .rf-r { opacity: 0; transform: translate3d(0, 14px, 0); filter: blur(4px); }
.rf-armed .rf-rule { transform: scaleX(0); }
.rf-armed.rf-in .rf-wi, .rf-armed:focus-within .rf-wi { transform: none; }
.rf-armed.rf-in .rf-acc .rf-wi, .rf-armed:focus-within .rf-acc .rf-wi { clip-path: inset(-20% -10% -30% -5%); filter: blur(0); opacity: 1; }
.rf-armed.rf-in .rf-r, .rf-armed:focus-within .rf-r { opacity: 1; transform: none; filter: blur(0); }
.rf-armed.rf-in .rf-rule, .rf-armed:focus-within .rf-rule { transform: none; }

@media (prefers-reduced-motion: reduce) {
  .rf-hero { transform: none; }
  .rf-wi, .rf-acc .rf-wi, .rf-r, .rf-rule { transition: none !important; }
}
html[data-motion="paused"] .rf-hero { transform: none; }
html[data-motion="paused"] .rf-wi, html[data-motion="paused"] .rf-r, html[data-motion="paused"] .rf-rule { transition: none !important; }
`;

const linkClass = "rounded-[4px] text-mist underline-offset-4 hover:text-white hover:underline";

function useDarkFamily() {
  return React.useSyncExternalStore(
    (onChange) => {
      const mo = new MutationObserver(onChange);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-family"] });
      return () => mo.disconnect();
    },
    () => document.documentElement.dataset.family === "dark",
    () => false,
  );
}

/** Analytics source for the footer's booking button, e.g. "pricing-final". */
function sourceFor(pathname: string) {
  const page = pathname.split("/").filter(Boolean)[0] ?? "home";
  return `${page}-final`;
}

export function SiteFooter() {
  const pathname = usePathname();
  const dark = useDarkFamily();
  const { motionAllowed } = useMotionPreference();
  const colors = dark ? NIGHT : DAY;
  const socials = SOCIALS.filter((s): s is { label: string; href: string } => Boolean(s.href));

  const rootRef = React.useRef<HTMLElement>(null);
  const heroRef = React.useRef<HTMLDivElement>(null);
  const sceneRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  // When the reveal began; shared by the CSS and the canvas so a re-layout or
  // theme change never replays it.
  const revealAt = React.useRef<number | null>(null);
  const [inView, setInView] = React.useState(false);
  // The text is hidden for its entrance only in the browser and only while motion is
  // allowed; the server's HTML (and a visitor without JavaScript) always shows it.
  const onClient = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const armed = onClient && motionAllowed;

  const key = [dark ? "night" : "day", motionAllowed ? "move" : "still"].join("|");

  React.useEffect(() => {
    const root = rootRef.current;
    const hero = heroRef.current;
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!root || !hero || !scene || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still = !motionAllowed;

    const rgb = (c: string) => rfHex(c) ?? [0, 0, 0];
    const sky0 = rgb(colors.sky[0]);
    const sky1 = rgb(colors.sky[1]);
    const hazeC = rgb(colors.haze);
    const glowC = rgb(colors.glow);
    const groundC = rgb(colors.ground);
    const inkC = rgb(colors.ink);
    const css = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    const hillC = colors.hills.map((h) => [rgb(h[0]), rgb(h[1])]);
    const night = colors.night;
    const n = hillC.length;
    const noise = rfNoiseTable(SEED);
    const specs = hillC.map((_, i) => rfLayerSpec(i, n, SEED));
    const MX = 40;

    let W = 1;
    let H = 1;
    let SH = 1;
    let overlap = 1;
    let cs = 1;
    type Layer = { c: HTMLCanvasElement; top: number; w: number; h: number };
    const layers: (Layer | null)[] = specs.map(() => null);
    let building = n;
    let builtFor = "";
    let mistC: HTMLCanvasElement | null = null;
    let stars = new Float32Array(0);
    let rebuildTimer = 0;

    // Pointer and arrival, each eased toward its target.
    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    let kT = 1;
    let k = 1;
    let kSet = -1;
    let visible = true;
    let seenAt: number | null = null;
    let raf = 0;
    let last = 0;

    type Job = { i: number; c: HTMLCanvasElement; g: CanvasRenderingContext2D; img: ImageData; o: RfPaintOptions; w: number; h: number; col: number };
    let job: Job | null = null;

    const makeMist = () => {
      const w = 320;
      const h = 64;
      const a = rfMistBand(noise, w, h);
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const g = c.getContext("2d");
      if (!g) return;
      const img = g.createImageData(w, h);
      for (let i = 0; i < a.length; i++) {
        img.data[i * 4] = hazeC[0];
        img.data[i * 4 + 1] = hazeC[1];
        img.data[i * 4 + 2] = hazeC[2];
        img.data[i * 4 + 3] = a[i] * 255;
      }
      g.putImageData(img, 0, 0);
      mistC = c;
    };

    const makeStars = () => {
      if (!night) return;
      const rnd = rfRng(SEED + 404);
      const count = Math.round((W * H) / 5200);
      stars = new Float32Array(count * 4);
      for (let i = 0; i < count; i++) {
        stars[i * 4] = rnd() * W;
        stars[i * 4 + 1] = Math.pow(rnd(), 1.4) * H * 0.55;
        stars[i * 4 + 2] = 0.5 + rnd() * rnd() * 1.3;
        stars[i * 4 + 3] = rnd() * 6.28;
      }
    };

    const measure = () => {
      W = Math.max(1, scene.clientWidth);
      H = Math.max(1, hero.offsetHeight);
      const bodyH = Math.max(0, root.offsetHeight - H);
      overlap = Math.round(Math.min(340, Math.max(160, bodyH * 0.6)));
      SH = H + overlap;
      scene.style.height = `${SH}px`;
      cs = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(W * cs);
      const ch = Math.round(SH * cs);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const sig = `${W}x${H}x${SH}`;
      if (sig !== builtFor) {
        // Keep drawing the old ridges until the new ones are painted, so a resize never blinks.
        window.clearTimeout(rebuildTimer);
        const first = builtFor === "";
        builtFor = sig;
        const go = () => {
          building = 0;
          job = null;
          makeMist();
          makeStars();
          wake();
        };
        if (first) go();
        else rebuildTimer = window.setTimeout(go, 140);
      }
    };

    // Ridges paint a slice of columns at a time inside a per-frame budget, so the page never stalls.
    const startJob = (i: number): Job | null => {
      const spec = specs[i];
      let minC = Infinity;
      for (let x = -MX; x <= W + MX; x += 3) minC = Math.min(minC, rfCrestAt(spec, x, W, H));
      const top = Math.floor(minC - 4);
      // Far, hazy ridges carry no fine detail, so they paint at a lower density.
      const s = Math.min(window.devicePixelRatio || 1, spec.q > 0.5 ? 1.25 : 1);
      const w = Math.ceil((W + MX * 2) * s);
      const h = Math.ceil((SH - top) * s);
      const c = document.createElement("canvas");
      const g = h > 0 ? c.getContext("2d") : null;
      if (!g) {
        layers[i] = null;
        return null;
      }
      c.width = w;
      c.height = h;
      let detailTo = H + overlap * 0.8;
      if (i + 1 < n) {
        let maxC = -Infinity;
        for (let x = -MX; x <= W + MX; x += 3) maxC = Math.max(maxC, rfCrestAt(specs[i + 1], x, W, H));
        detailTo = Math.min(detailTo, maxC + 70);
      }
      const o: RfPaintOptions = { s, mx: MX, top, W, H, spec, lit: hillC[i][0], shadow: hillC[i][1], haze: hazeC, noise, detailTo };
      return { i, c, g, img: g.createImageData(w, h), o, w, h, col: 0 };
    };
    const work = (budget: number) => {
      const t0 = performance.now();
      while (building < n && performance.now() - t0 < budget) {
        if (!job) job = startJob(building);
        if (!job) {
          building++;
          continue;
        }
        const next = Math.min(job.w, job.col + 40);
        rfPaintLayer(job.img.data, job.w, job.h, job.o, job.col, next);
        job.col = next;
        if (job.col >= job.w) {
          job.g.putImageData(job.img, 0, 0);
          layers[job.i] = { c: job.c, top: job.o.top, w: job.w / job.o.s, h: job.h / job.o.s };
          job = null;
          building++;
        }
      }
    };
    const progress = () => (building >= n ? 1 : (building + (job ? job.col / job.w : 0)) / n);

    const draw = (now: number) => {
      const dt = revealAt.current === null ? -1 : now - revealAt.current;
      ctx.setTransform(cs, 0, 0, cs, 0, 0);

      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.8);
      sky.addColorStop(0, css(sky0, 1));
      sky.addColorStop(1, css(sky1, 1));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, SH);

      // The light: a soft sun (or a moon) that leans toward the pointer.
      const ox = W * ((night ? 0.84 : 0.72) + px * 0.3);
      const oy = H * (night ? 0.1 : 0.14) + py * H * 0.08;
      const dawn = dt < 0 ? 0 : rfSmooth(0, 1600, dt);
      if (night) {
        for (let i = 0; i < stars.length; i += 4) {
          const tw = still ? 0.8 : 0.55 + 0.45 * Math.sin(now * 0.0013 + stars[i + 3]);
          ctx.fillStyle = css([236, 240, 255], 0.75 * tw * dawn);
          const r = stars[i + 2];
          ctx.fillRect(stars[i] - r / 2 + px * 6, stars[i + 1] - r / 2, r, r);
        }
      }
      const R = Math.max(W, H) * 0.62;
      const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, R);
      glow.addColorStop(0, css(glowC, (night ? 0.24 : 0.85) * dawn));
      glow.addColorStop(0.35, css(glowC, (night ? 0.08 : 0.32) * dawn));
      glow.addColorStop(1, css(glowC, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, SH);
      if (night) {
        ctx.fillStyle = css([244, 246, 255], 0.92 * dawn);
        ctx.beginPath();
        ctx.arc(ox, oy, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = css(sky0, 0.2 * dawn);
        ctx.beginPath();
        ctx.arc(ox - 4, oy - 3, 4, 0, Math.PI * 2);
        ctx.arc(ox + 5, oy + 4, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // A pencil horizon draws out from the centre while the ridges paint, then they rise through it.
      if (dt < 1400 && (dt >= 0 || seenAt !== null)) {
        const p = dt >= 0 ? 1 : Math.min(progress(), rfEase((now - (seenAt ?? now)) / 900));
        const lw = rfEase(p) * W * 0.78;
        const la = (1 - (dt < 0 ? 0 : rfSmooth(150, 1100, dt))) * 0.42;
        if (la > 0 && lw > 0.5) {
          const y = Math.round(H * specs[0].base);
          const lg = ctx.createLinearGradient(W / 2 - lw / 2, 0, W / 2 + lw / 2, 0);
          lg.addColorStop(0, css(inkC, 0));
          lg.addColorStop(0.5, css(inkC, la));
          lg.addColorStop(1, css(inkC, 0));
          ctx.fillStyle = lg;
          ctx.fillRect(W / 2 - lw / 2, y, lw, 1);
        }
      }

      const par = still ? 0 : 1 - k;
      for (let i = 0; i < (dt < 0 ? 0 : n); i++) {
        const L = layers[i];
        if (!L) continue;
        const e = dt < 0 ? 0 : rfEase((dt - 150 - i * 120) / 1700);
        const rise = (1 - e) * H * (0.2 + 0.07 * i);
        const sy = par * (10 + i * 22);
        const lx = -px * (2 + i * 5);
        const ly = -py * (1 + i * 2);
        ctx.drawImage(L.c, -MX + lx, L.top + rise + sy + ly, L.w, L.h);
        if (mistC && (i === 1 || i === 3) && i + 1 < n) {
          const bw = W * 1.7;
          const bh = H * (i === 1 ? 0.26 : 0.2);
          const speed = (i === 1 ? 7 : 11) * DRIFT;
          const off = still ? 0 : ((now * speed) / 1000) % bw;
          const y = H * specs[i + 1].base - bh * 0.62 + rise * 0.6 + sy;
          ctx.globalAlpha = MIST * (i === 1 ? 0.9 : 0.65) * (dt < 0 ? 0 : rfSmooth(900, 2600, dt));
          ctx.drawImage(mistC, -off + lx * 1.4, y, bw, bh);
          ctx.drawImage(mistC, bw - off + lx * 1.4, y, bw, bh);
          ctx.globalAlpha = 1;
        }
      }

      // Light pooling on the ridges where the sun sits.
      ctx.globalCompositeOperation = "soft-light";
      const pool = ctx.createRadialGradient(ox, H * 0.7, 0, ox, H * 0.7, W * 0.5);
      pool.addColorStop(0, css(glowC, (night ? 0.3 : 0.45) * dawn));
      pool.addColorStop(1, css(glowC, 0));
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, W, SH);
      ctx.globalCompositeOperation = "source-over";

      // The haze everything rises out of.
      const fog = dt < 0 ? 1 : 1 - rfSmooth(100, 2100, dt);
      if (fog > 0) {
        const f = ctx.createLinearGradient(0, 0, 0, SH);
        f.addColorStop(0, css(sky0, fog));
        f.addColorStop(1, css(sky1, fog));
        ctx.fillStyle = f;
        ctx.fillRect(0, 0, W, SH);
      }

      // The nearest ridge darkens into the footer ground.
      const g = ctx.createLinearGradient(0, H - overlap * 0.05, 0, SH);
      g.addColorStop(0, css(groundC, 0));
      g.addColorStop(0.55, css(groundC, 0.72));
      g.addColorStop(1, css(groundC, 1));
      ctx.fillStyle = g;
      ctx.fillRect(0, H - overlap * 0.05, W, SH - H + overlap * 0.05 + 1);
    };

    const tick = (now: number) => {
      raf = 0;
      // Painting carries on off-screen, so the footer is ready by the time it is reached.
      const busy = building < n;
      if (busy) work(revealAt.current === null ? 14 : visible ? 8 : 6);
      if (revealAt.current === null && seenAt !== null && building >= n && (still || now - seenAt > 650)) {
        revealAt.current = still ? -1e9 : now;
        setInView(true);
      }
      if (!visible) {
        if (busy) raf = requestAnimationFrame(tick);
        return;
      }
      if (!still) {
        const r = root.getBoundingClientRect();
        kT = rfArrival(r.top, r.height, window.innerHeight);
      } else kT = 1;
      px += ((still ? 0 : tx) - px) * 0.06;
      py += ((still ? 0 : ty) - py) * 0.06;
      k += (kT - k) * 0.1;
      if (Math.abs(k - kSet) > 0.0008) {
        kSet = k;
        root.style.setProperty("--rf-k", k.toFixed(4));
      }
      const easing =
        Math.abs((still ? 0 : tx) - px) > 0.001 || Math.abs((still ? 0 : ty) - py) > 0.001 || Math.abs(kT - k) > 0.001;
      const intro = (revealAt.current === null && seenAt !== null) || (revealAt.current !== null && now - revealAt.current < 3000);
      const ambient = !still;
      if (busy || intro || easing || now - last > 33) {
        draw(now);
        last = now;
      }
      if (busy || intro || easing || ambient) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && (visible || building < n)) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      tx = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / Math.max(1, r.width) - 0.5));
      ty = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / Math.max(1, r.height) - 0.5));
      wake();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      wake();
    };
    const onScroll = () => wake();

    measure();
    draw(performance.now());

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(() => {
      measure();
      draw(performance.now());
      wake();
    });
    ro.observe(root);
    ro.observe(hero);
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e) return;
        visible = e.isIntersecting;
        if (e.isIntersecting && e.intersectionRatio >= 0.12 && seenAt === null) seenAt = performance.now();
        if (visible) wake();
      },
      { threshold: [0, 0.12, 0.3] },
    );
    io.observe(root);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(rebuildTimer);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // The palette and motion setting are captured in `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  let wordIndex = 0;

  return (
    <footer
      ref={rootRef}
      className={`rf-root text-mist [--focus-ring:#fff] ${armed ? "rf-armed" : ""} ${inView ? "rf-in" : ""}`}
      style={{ "--rf-ground": colors.ground, "--rf-hero": "clamp(500px, 62svh, 640px)" } as React.CSSProperties}
    >
      <style>{CSS}</style>
      <div ref={sceneRef} className="rf-scene" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div ref={heroRef} className="rf-hero flex flex-col items-center px-4 pt-20 text-center sm:px-8 sm:pt-28">
        <h2 className="max-w-[16ch] text-balance font-heading text-[2.25rem] leading-[1.08] font-bold text-ink sm:text-5xl lg:text-[3.75rem]">
          {FOOTER_CTA.headingLines.map((line, li) => {
            const accent = li === FOOTER_CTA.accentLine;
            return (
              <span key={line} className={`block ${accent ? "rf-acc text-heading" : ""}`}>
                {line.split(" ").map((word, wi) => {
                  const d = (accent ? 900 : 520) + wordIndex++ * 75;
                  return (
                    <React.Fragment key={wi}>
                      {wi > 0 ? " " : null}
                      <span className="rf-w">
                        <span className="rf-wi" style={{ "--d": d } as React.CSSProperties}>
                          {word}
                        </span>
                      </span>
                    </React.Fragment>
                  );
                })}
              </span>
            );
          })}
        </h2>
        <p className="rf-r mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl" style={{ "--d": 1150 } as React.CSSProperties}>
          {FOOTER_CTA.body}
        </p>
        <div className="rf-r mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ "--d": 1300 } as React.CSSProperties}>
          <BookCallButton source={sourceFor(pathname)} />
          <ButtonLink href="/pricing" variant="secondary" data-cta="final-see-pricing" className="bg-bg/70">
            {FOOTER_CTA.secondary}
          </ButtonLink>
        </div>
      </div>

      <div className="relative z-10">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-16 pb-12 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="rf-r space-y-5" style={{ "--d": 1250 } as React.CSSProperties}>
            <Link href="/" aria-label="Blue Oasis home" className="inline-block rounded-brand p-1">
              <FullLogo title={null} className="h-auto w-[190px] text-white" />
            </Link>
            <p className="max-w-sm text-lg leading-relaxed text-white">{POSITIONING_LINE}</p>
            <LagosStatus className="text-sm" />
          </div>

          <nav aria-label="Footer" className="rf-r" style={{ "--d": 1350 } as React.CSSProperties}>
            <h2 className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-white">Explore</h2>
            <ul className="mt-4 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rf-r" style={{ "--d": 1450 } as React.CSSProperties}>
            <h2 className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-white">Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                  {CONTACT.email}
                </a>
              </li>
              <li>{CONTACT.location}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative">
          <span aria-hidden="true" className="rf-rule absolute inset-x-0 top-0 h-px bg-white/15" />
          <div
            className="rf-r mx-auto flex max-w-6xl flex-col gap-3 px-4 pt-6 pb-24 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:pb-6"
            style={{ "--d": 1700 } as React.CSSProperties}
          >
            <p>© Blue Oasis</p>
            <PauseToggle className="-ml-3 self-start text-mist hover:bg-white/10 hover:text-white sm:ml-0 sm:self-auto" />
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LEGAL_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={`${linkClass} cursor-pointer`} />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
