



hero section  - 1



* You are given a task to integrate an existing React component in the codebase
* 
* The codebase should support:
* \- shadcn project structure  
* \- Tailwind CSS
* \- Typescript
* 
* If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.
* 
* Determine the default path for components and styles. 
* If default path for components is not /components/ui, provide instructions on why it's important to create this folder
* Copy-paste this component to /components/ui folder:
* ```tsx
* image-stream-hero.tsx
* "use client";
* 
* import \* as React from "react";
* import { cn } from "@/lib/utils";
* 
* /\* ── the corridor ────────────────────────────────────────────────
* &#x20;\* Two rails of cards ride from far behind the screen toward the
* &#x20;\* viewer. Perspective alone does the work that looks like two
* &#x20;\* animations: as a card's z grows it gets bigger \*and\* its screen x
* &#x20;\* sweeps outward from the vanishing point, because the projection
* &#x20;\* scales position and size by the same factor.
* &#x20;\*
* &#x20;\* Three things shape it, and each one fixes a specific artefact:
* &#x20;\*
* &#x20;\* 1. Depth is authored as \*apparent size\*, geometrically — each card
* &#x20;\*    is a constant ratio bigger than the one behind it, all the way
* &#x20;\*    out. Spacing a straight z-range evenly instead makes the near
* &#x20;\*    cards tear apart from each other as the projection blows up.
* &#x20;\* 2. The rails open hard in the first stretch and then hold
* &#x20;\*    (`fan` > 1). That opening cancels the — still slow — growth back
* &#x20;\*    there, so the ribbon leaves the centre as a flat band, bends
* &#x20;\*    once, and only then runs out on the diagonal. Parallel rails
* &#x20;\*    project to a straight cone with no bend at all.
* &#x20;\* 3. Neither end of the loop is ever on screen. A card dies with its
* &#x20;\*    inner edge past 50cqw, clear of the container's edge. And it is
* &#x20;\*    born \*across\* the axis — `railBirth` is negative, so the newest
* &#x20;\*    card starts on the far side and sweeps back through the centre.
* &#x20;\*    That plugs the throat: the axis stays covered at every instant,
* &#x20;\*    and a newborn lands behind cards that already cover it, so it
* &#x20;\*    needs no fade in. Birthing on its own side instead leaves a hole
* &#x20;\*    at dead centre that blinks open once every cycle.
* &#x20;\*
* &#x20;\* Every length is in `cqw` — a percentage of the container's width —
* &#x20;\* so the whole corridor keeps its proportions at any size. The
* &#x20;\* defaults were fitted numerically against a reference recording's
* &#x20;\* card-height and edge-position profile, not eyeballed.
* &#x20;\* ─────────────────────────────────────────────────────────────── \*/
* 
* /\*\*
* &#x20;\* Geometry of the corridor. Every length is `cqw`, a percentage of the
* &#x20;\* container's width, so the shape is resolution-independent.
* &#x20;\*
* &#x20;\* These interact: the ribbon only stays solid while consecutive cards
* &#x20;\* overlap, which needs `exitHeight / birthHeight` spread over enough
* &#x20;\* `cards`. Raising `exitHeight`, dropping `cards`, or pulling `railExit`
* &#x20;\* in all push toward a visible tear near the frame edge.
* &#x20;\*/
* export type CorridorPath = {
* &#x20; /\*\* Strength of the projection. Lower is a wider-angle, more dramatic rush. @default 30 \*/
* &#x20; perspective?: number;
* &#x20; /\*\* Card width in world units. @default 18 \*/
* &#x20; cardWidth?: number;
* &#x20; /\*\* Card height in world units. @default 25 \*/
* &#x20; cardHeight?: number;
* &#x20; /\*\* Corner radius applied to each card. @default 0.4 \*/
* &#x20; cardRadius?: number;
* &#x20; /\*\* On-screen card height at the waist, where a card is born. @default 2.6 \*/
* &#x20; birthHeight?: number;
* &#x20; /\*\* On-screen card height as a card leaves the frame. @default 46 \*/
* &#x20; exitHeight?: number;
* &#x20; /\*\*
* &#x20;  \* Lateral offset at birth. Negative starts the card across the axis so the
* &#x20;  \* centre never opens up — see note 3 above. @default -11
* &#x20;  \*/
* &#x20; railBirth?: number;
* &#x20; /\*\* Lateral offset once the rails have finished opening. @default 44 \*/
* &#x20; railExit?: number;
* &#x20; /\*\* How front-loaded the opening is. >1 opens early then holds. @default 3.3 \*/
* &#x20; fan?: number;
* &#x20; /\*\* Y-rotation at birth, degrees. @default 6 \*/
* &#x20; turnBirth?: number;
* &#x20; /\*\* Y-rotation at exit, degrees. @default 28 \*/
* &#x20; turnExit?: number;
* &#x20; /\*\* Keyframe stops used to trace the curve. Raise only if motion looks faceted. @default 24 \*/
* &#x20; stops?: number;
* };
* 
* const PATH: Required<CorridorPath> = {
* &#x20; perspective: 30,
* &#x20; cardWidth: 18,
* &#x20; cardHeight: 25,
* &#x20; cardRadius: 0.4,
* &#x20; birthHeight: 2.6,
* &#x20; exitHeight: 46,
* &#x20; railBirth: -11,
* &#x20; railExit: 44,
* &#x20; fan: 3.3,
* &#x20; turnBirth: 6,
* &#x20; turnExit: 28,
* &#x20; stops: 24,
* };
* 
* /\*\* Sample the path once so the CSS keyframes trace the real curve. \*/
* function keyframes(dir: 1 | -1, name: string, p: Required<CorridorPath>) {
* &#x20; const steps: string\[] = \[];
* &#x20; for (let s = 0; s <= p.stops; s++) {
* &#x20;   const u = s / p.stops;
* &#x20;   // Geometric in apparent size, so consecutive cards keep a constant size
* &#x20;   // ratio and the ribbon stays solid at both ends.
* &#x20;   const scale =
* &#x20;     (p.birthHeight / p.cardHeight) \*
* &#x20;     Math.pow(p.exitHeight / p.birthHeight, u);
* &#x20;   const z = p.perspective \* (1 - 1 / scale);
* &#x20;   const rail =
* &#x20;     p.railExit - (p.railExit - p.railBirth) \* Math.pow(1 - u, p.fan);
* &#x20;   const turn = p.turnBirth + (p.turnExit - p.turnBirth) \* u;
* &#x20;   steps.push(
* &#x20;     `${(u \* 100).toFixed(2)}%{transform:translate3d(${(dir \* rail).toFixed(
* &#x20;       2,
* &#x20;     )}cqw,0,${z.toFixed(2)}cqw) rotateY(${(-dir \* turn).toFixed(2)}deg)}`,
* &#x20;   );
* &#x20; }
* &#x20; return `@keyframes ${name}{${steps.join("")}}`;
* }
* 
* export type StreamImage = {
* &#x20; src: string;
* &#x20; /\*\* Only used if you drop the decorative treatment; the corridor is aria-hidden. \*/
* &#x20; alt?: string;
* };
* 
* export type ImageStreamHeroProps = {
* &#x20; /\*\*
* &#x20;  \* Images cycled onto the rails. Both rails run the same sequence, so the
* &#x20;  \* corridor reads as one mirrored stream. Fewer than `cards` simply repeat.
* &#x20;  \*/
* &#x20; images: StreamImage\[];
* &#x20; /\*\*
* &#x20;  \* Cards on each rail at once. More cards means a denser corridor, not a
* &#x20;  \* faster one — spacing is derived from this and `speed`. Drop it far below
* &#x20;  \* the default and consecutive cards grow too fast to stay overlapped near
* &#x20;  \* the exit, which tears a gap in the ribbon.
* &#x20;  \* @default 9
* &#x20;  \*/
* &#x20; cards?: number;
* &#x20; /\*\*
* &#x20;  \* Seconds for one card to travel the whole corridor.
* &#x20;  \* @default 18
* &#x20;  \*/
* &#x20; speed?: number;
* &#x20; /\*\*
* &#x20;  \* Vertical placement of the corridor's axis, as a percentage of height.
* &#x20;  \* @default 55
* &#x20;  \*/
* &#x20; axis?: number;
* &#x20; /\*\* Override any part of the corridor geometry. Merged over the defaults. \*/
* &#x20; path?: CorridorPath;
* &#x20; /\*\* Content rendered above the corridor. \*/
* &#x20; children?: React.ReactNode;
* &#x20; className?: string;
* };
* 
* export function ImageStreamHero({
* &#x20; images,
* &#x20; cards = 9,
* &#x20; speed = 18,
* &#x20; axis = 55,
* &#x20; path,
* &#x20; children,
* &#x20; className,
* &#x20; ...props
* }: React.ComponentProps<"div"> \& ImageStreamHeroProps) {
* &#x20; const id = React.useId().replace(/\[^a-zA-Z0-9]/g, "");
* &#x20; const right = `ish-r-${id}`;
* &#x20; const left = `ish-l-${id}`;
* &#x20; const card = `ish-c-${id}`;
* 
* &#x20; const p = React.useMemo(() => ({ ...PATH, ...path }), \[path]);
* 
* &#x20; const css = React.useMemo(
* &#x20;   () =>
* &#x20;     `${keyframes(1, right, p)}${keyframes(-1, left, p)}` +
* &#x20;     // Pausing rather than disabling keeps the corridor whole: every card is
* &#x20;     // already dropped mid-flight by its negative delay, so it freezes as a
* &#x20;     // finished still instead of collapsing onto the axis.
* &#x20;     `@media(prefers-reduced-motion:reduce){.${card}{animation-play-state:paused}}`,
* &#x20;   \[right, left, card, p],
* &#x20; );
* 
* &#x20; return (
* &#x20;   <div
* &#x20;     className={cn("relative overflow-hidden", className)}
* &#x20;     {...props}
* &#x20;     style={{ containerType: "inline-size", ...props.style }}
* &#x20;   >
* &#x20;     <style>{css}</style>
* 
* &#x20;     <div
* &#x20;       aria-hidden
* &#x20;       className="pointer-events-none absolute inset-0"
* &#x20;       style={{
* &#x20;         perspective: `${p.perspective}cqw`,
* &#x20;         perspectiveOrigin: `50% ${axis}%`,
* &#x20;       }}
* &#x20;     >
* &#x20;       <div
* &#x20;         className="absolute inset-0"
* &#x20;         style={{ transformStyle: "preserve-3d" }}
* &#x20;       >
* &#x20;         {\[right, left].map((name) =>
* &#x20;           Array.from({ length: cards }, (\_, i) => {
* &#x20;             // Both rails walk the same sequence, so the left side mirrors
* &#x20;             // the right at every depth.
* &#x20;             const img = images\[i % Math.max(images.length, 1)];
* &#x20;             return (
* &#x20;               <div
* &#x20;                 key={`${name}-${i}`}
* &#x20;                 className={cn(card, "absolute overflow-hidden")}
* &#x20;                 style={{
* &#x20;                   left: "50%",
* &#x20;                   top: `${axis}%`,
* &#x20;                   width: `${p.cardWidth}cqw`,
* &#x20;                   height: `${p.cardHeight}cqw`,
* &#x20;                   marginLeft: `${-p.cardWidth / 2}cqw`,
* &#x20;                   marginTop: `${-p.cardHeight / 2}cqw`,
* &#x20;                   borderRadius: `${p.cardRadius}cqw`,
* &#x20;                   animation: `${name} ${speed}s linear infinite`,
* &#x20;                   // Negative delay drops each card mid-flight, so the
* &#x20;                   // corridor is already full on the first frame.
* &#x20;                   animationDelay: `${-(i \* speed) / cards}s`,
* &#x20;                   backfaceVisibility: "hidden",
* &#x20;                 }}
* &#x20;               >
* &#x20;                 {img ? (
* &#x20;                   <img
* &#x20;                     src={img.src}
* &#x20;                     alt={img.alt ?? ""}
* &#x20;                     loading="lazy"
* &#x20;                     decoding="async"
* &#x20;                     className="h-full w-full object-cover"
* &#x20;                     draggable={false}
* &#x20;                   />
* &#x20;                 ) : null}
* &#x20;               </div>
* &#x20;             );
* &#x20;           }),
* &#x20;         )}
* &#x20;       </div>
* &#x20;     </div>
* 
* &#x20;     {children}
* &#x20;   </div>
* &#x20; );
* }
* 
* export default ImageStreamHero;
* 
* 
* demo.tsx
* // This is a file with a demo for your component
* // That's what users will see in the preview
* // Create new files in this directory to add more demos
* 
* import { ImageStreamHero } from "@/components/ui/image-stream-hero";
* 
* const CDN = "https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev";
* &#x20;
* const IMAGES = \[
* &#x20; {
* &#x20;   src: `${CDN}/stock-images/767d99bb371a54d0d36751e8cecae43c.jpg`,
* &#x20;   alt: "Diver silhouetted inside a sunset seascape shaped like a profile",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/hero\_gradient/hero-gradients-01.png`,
* &#x20;   alt: "Soft multi-tone gradient wash",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/stock-images/821d815affa6496c39cbdeeec7a84603.jpg`,
* &#x20;   alt: "Double-exposure portrait blended with a city skyline at dusk",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/crimson\_aura/crimson-aura-02.png`,
* &#x20;   alt: "Crimson aura gradient",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/stock-images/937438c560ada1c83317f2c11b3454b0.jpg`,
* &#x20;   alt: "Motion-blurred side-profile portrait against a deep orange backdrop",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/hue-flow/hue-flow-01.png`,
* &#x20;   alt: "Flowing hue gradient",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/stock-images/98f89cb9994f5c382ab964062c4039db.jpg`,
* &#x20;   alt: "Figure holding a racket that dissolves into a swirling colourful cloud",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/moon/moon-grade-03.png`,
* &#x20;   alt: "Moon-toned gradient",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/stock-images/ddcbee38be8b7274e19e132d7ab35b53.jpg`,
* &#x20;   alt: "Hand gesture with a colourful cutout of a bird flying through the fingers",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/hero\_gradient/hero-gradients-03.png`,
* &#x20;   alt: "Layered hero gradient",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/hue-flow/hue-flow-02.png`,
* &#x20;   alt: "Second flowing hue gradient",
* &#x20; },
* &#x20; {
* &#x20;   src: `${CDN}/gradients/moon/moon-grade-05.png`,
* &#x20;   alt: "Deep moon-toned gradient",
* &#x20; },
* ];
* 
* // ONLY DEFAULT EXPORT WILL BE TREATED AS A DEMO
* export default function DemoOne() {
* &#x20; return (
* &#x20;   <ImageStreamHero
* &#x20;     images={IMAGES}
* &#x20;     className="h-\[560px] w-full rounded-lg border border-border bg-background"
* &#x20;   >
* &#x20;     <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 text-center">
* &#x20;       <div className="px-6">
* &#x20;         <h1 className="text-balance text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
* &#x20;           Your work,
* &#x20;           <br />
* &#x20;           front and centre.
* &#x20;         </h1>
* &#x20;       </div>
* &#x20;       <p className="max-w-md text-balance px-6 text-sm text-muted-foreground">
* &#x20;         A hero that leads with the images instead of describing them. Swap in
* &#x20;         your own and the corridor rebuilds around them.
* &#x20;       </p>
* &#x20;     </div>
* &#x20;   </ImageStreamHero>
* &#x20; );
* }
* 
* ```
* 
* Implementation Guidelines
* &#x20;1. Analyze the component structure and identify all required dependencies
* &#x20;2. Review the component's argumens and state
* &#x20;3. Identify any required context providers or hooks and install them
* &#x20;4. Questions to Ask
* &#x20;- What data/props will be passed to this component?
* &#x20;- Are there any specific state management requirements?
* &#x20;- Are there any required assets (images, icons, etc.)?
* &#x20;- What is the expected responsive behavior?
* &#x20;- What is the best place to use this component in the app?
* 
* Steps to integrate
* &#x20;0. Copy paste all the code above in the correct directories
* &#x20;1. Install external dependencies
* &#x20;2. Fill image assets with Unsplash stock images you know exist
* &#x20;3. Use lucide-react icons for svgs or logos if component requires them
* 

