"use client";

import { useEffect, useRef, type RefObject } from "react";
import { RIPPLE_GLINT, WATER_HIGHLIGHT, type Palette } from "@/lib/lagos-time";

const MAX_RIPPLES = 8;
const RIPPLE_LIFE_S = 7;

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uBase;
uniform vec3 uLight;
uniform vec3 uWarm;
uniform float uWarmAmt;
uniform float uGlow;
uniform vec4 uRipples[${MAX_RIPPLES}];

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}
float fbm(vec2 p){float v=0.0;float a=0.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=0.5;}return v;}

void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float aspect=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*aspect,uv.y);
  float t=uTime*0.035;

  float rip=0.0;
  for(int i=0;i<${MAX_RIPPLES};i++){
    vec4 r=uRipples[i];
    if(r.w<=0.0) continue;
    float age=uTime-r.z;
    if(age<0.0||age>${RIPPLE_LIFE_S.toFixed(1)}) continue;
    float d=distance(p,vec2(r.x*aspect,r.y));
    float band=d-age*0.13;
    float env=exp(-band*band*70.0)*exp(-age*0.62)*r.w;
    rip+=sin(band*48.0)*env;
  }

  vec2 q=vec2(fbm(p*1.6+vec2(t,-t*0.7)),fbm(p*1.6+vec2(-t*0.8,t*0.5)+5.2));
  float h=fbm(p*1.3+q*1.4+vec2(t*0.5,0.0)+rip*0.05);

  vec3 col=mix(uDeep,uBase,smoothstep(0.28,0.72,h));
  col+=uLight*smoothstep(0.58,0.95,h)*${WATER_HIGHLIGHT.toFixed(3)}*uGlow;
  col+=uLight*rip*${RIPPLE_GLINT.toFixed(3)}*uGlow;
  col=mix(col,uWarm,uWarmAmt*smoothstep(0.45,0.9,h));
  gl_FragColor=vec4(col,1.0);
}`;

type Ripple = { x: number; y: number; start: number; strength: number };

type Props = {
  palette: Palette;
  animate: boolean;
  /** Element that listens for pointer movement and taps (usually the hero section). */
  hostRef: RefObject<HTMLElement | null>;
  /** Element whose centre emits a gentle ripple every `sourceEvery` seconds. */
  sourceRef?: RefObject<HTMLElement | null>;
  sourceEvery?: number;
  className?: string;
};

type Controller = { sync: () => void };

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn("Ripple shader failed to compile:", gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

/**
 * Calm water behind the hero. Pointer movement and taps send slow rings across
 * it. Renders a single still frame instead of animating when motion is off.
 */
export function RippleField({ palette, animate, hostRef, sourceRef, sourceEvery = 0, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paletteRef = useRef(palette);
  const animateRef = useRef(animate);
  const controller = useRef<Controller | null>(null);

  useEffect(() => {
    paletteRef.current = palette;
    animateRef.current = animate;
    controller.current?.sync();
  }, [palette, animate]);

  useEffect(() => {
    // Start WebGL once the browser is idle after hydration (shader compiling is
    // main-thread work); the CSS background shows until the first frame.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    let teardown: (() => void) | undefined;
    const handle = idle(() => {
      teardown = setup();
    }, { timeout: 1500 });
    return () => {
      cancelIdle(handle);
      teardown?.();
    };

    function setup(): (() => void) | undefined {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const loc = {
      res: u("uRes"),
      time: u("uTime"),
      deep: u("uDeep"),
      base: u("uBase"),
      light: u("uLight"),
      warm: u("uWarm"),
      warmAmt: u("uWarmAmt"),
      glow: u("uGlow"),
      ripples: u("uRipples"),
    };

    const coarse = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    const minFrameMs = coarse ? 1000 / 30 : 0;
    const renderScale = 0.5;

    let ripples: Ripple[] = [];
    const rippleData = new Float32Array(MAX_RIPPLES * 4);
    let clock = 0;
    let lastFrame = 0;
    let lastSource = 0;
    let raf = 0;
    let inView = true;
    let lost = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr * renderScale));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr * renderScale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const addRipple = (x: number, y: number, strength: number) => {
      ripples = [...ripples.filter((r) => clock - r.start < RIPPLE_LIFE_S), { x, y, start: clock, strength }].slice(-MAX_RIPPLES);
    };

    const toField = (clientX: number, clientY: number) => {
      const r = canvas.getBoundingClientRect();
      return { x: (clientX - r.left) / r.width, y: 1 - (clientY - r.top) / r.height };
    };

    const draw = () => {
      if (lost) return;
      resize();
      const p = paletteRef.current;
      const c = (x: readonly number[]) => [x[0] / 255, x[1] / 255, x[2] / 255] as const;
      rippleData.fill(0);
      ripples.forEach((r, i) => rippleData.set([r.x, r.y, r.start, r.strength], i * 4));
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, clock + 40);
      gl.uniform3fv(loc.deep, c(p.deep));
      gl.uniform3fv(loc.base, c(p.base));
      gl.uniform3fv(loc.light, c(p.light));
      gl.uniform3fv(loc.warm, c(p.warm));
      gl.uniform1f(loc.warmAmt, p.warmAmt);
      gl.uniform1f(loc.glow, p.glow);
      gl.uniform4fv(loc.ripples, rippleData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    };

    const running = () => animateRef.current && inView && !document.hidden && !lost;

    const frame = (now: number) => {
      raf = 0;
      if (!running()) return;
      raf = requestAnimationFrame(frame);
      if (lastFrame && now - lastFrame < minFrameMs) return;
      const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.1) : 0;
      lastFrame = now;
      clock += dt;
      const src = sourceRef?.current;
      if (src && sourceEvery > 0 && clock - lastSource >= sourceEvery) {
        lastSource = clock;
        const b = src.getBoundingClientRect();
        const f = toField(b.left + b.width / 2, b.top + b.height / 2);
        addRipple(f.x, f.y, 0.55);
      }
      draw();
    };

    const sync = () => {
      if (running()) {
        if (!raf) {
          lastFrame = 0;
          raf = requestAnimationFrame(frame);
        }
      } else {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        draw();
      }
    };
    controller.current = { sync };

    let lastMove = 0;
    const onMove = (e: PointerEvent) => {
      if (!running() || e.pointerType === "touch") return;
      const now = performance.now();
      if (now - lastMove < 140) return;
      lastMove = now;
      const f = toField(e.clientX, e.clientY);
      addRipple(f.x, f.y, 0.32);
    };
    const onDown = (e: PointerEvent) => {
      if (!running()) return;
      const f = toField(e.clientX, e.clientY);
      addRipple(f.x, f.y, 0.85);
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", onDown, { passive: true });

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => (running() ? undefined : draw()));
    ro.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      delete canvas.dataset.ready;
    };
    canvas.addEventListener("webglcontextlost", onLost);

    sync();

    return () => {
      controller.current = null;
      if (raf) cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", onLost);
      io.disconnect();
      ro.disconnect();
    };
    }
  }, [hostRef, sourceRef, sourceEvery]);

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100 motion-reduce:transition-none"
      />
    </div>
  );
}
