export type Area = "automation" | "content" | "video" | "youtube" | "web" | "custom";

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** pathLength=1 lets CSS draw any line in by animating its dash offset from 1 to 0. */
const DRAW = { pathLength: 1 } as const;

function Group({ area, active, children }: { area: Area; active: Area; children: React.ReactNode }) {
  return (
    <g className="bo-ill" data-area={area} data-active={area === active ? "true" : undefined}>
      {children}
    </g>
  );
}

/**
 * One line-drawn illustration (Oasis Blue on white, as the build document specifies) that changes state
 * with the selected service. Decorative: the tab panel next to it carries the information.
 */
export function ServiceIllustration({ area, label }: { area: Area; label: string }) {
  return (
    <div className="rounded-brand border border-line bg-white p-6 text-primary sm:p-8" aria-hidden="true" data-label={label}>
      <svg viewBox="0 0 400 300" className="h-auto w-full">
        {/* Constant frame and the ring O */}
        <rect x="8" y="8" width="384" height="284" rx="16" {...STROKE} strokeWidth={2} opacity={0.35} />
        <circle cx="44" cy="44" r="14" {...STROKE} strokeWidth={6} />

        {/* AI automation: a message comes in, flows through connected steps, and is handed to a person. */}
        <Group area="automation" active={area}>
          <path d="M80 110 H 150 A 10 10 0 0 1 160 120 V 150 A 10 10 0 0 1 150 160 H 100 L 86 174 V 160 H 80 A 10 10 0 0 1 70 150 V 120 A 10 10 0 0 1 80 110 Z" {...STROKE} {...DRAW} />
          <path d="M160 135 H 200 M240 135 H 260 M290 165 V 200" {...STROKE} {...DRAW} />
          <circle cx="220" cy="135" r="20" {...STROKE} {...DRAW} />
          <rect x="260" y="115" width="60" height="44" rx="10" {...STROKE} {...DRAW} />
          <circle cx="290" cy="222" r="14" {...STROKE} {...DRAW} />
          <path d="M268 262 C 268 244, 312 244, 312 262" {...STROKE} {...DRAW} />
          <circle cx="220" cy="135" r="6" fill="currentColor" />
        </Group>

        {/* Content & social: a grid of posts, one of them a video. */}
        <Group area="content" active={area}>
          {[0, 1, 2].map((c) =>
            [0, 1].map((r) => (
              <rect key={`${c}-${r}`} x={110 + c * 82} y={70 + r * 88} width="66" height="72" rx="8" {...STROKE} {...DRAW} />
            )),
          )}
          <path d="M268 182 L 290 196 L 268 210 Z" {...STROKE} {...DRAW} />
        </Group>

        {/* Video: a frame with a play button over an editing timeline. */}
        <Group area="video" active={area}>
          <rect x="100" y="60" width="220" height="130" rx="12" {...STROKE} {...DRAW} />
          <path d="M198 102 L 230 125 L 198 148 Z" {...STROKE} {...DRAW} />
          <path d="M100 230 H 320" {...STROKE} {...DRAW} />
          {[110, 165, 230, 280].map((x, i) => (
            <rect key={x} x={x} y="215" width={[45, 55, 40, 30][i]} height="30" rx="5" {...STROKE} {...DRAW} />
          ))}
          <path d="M205 205 V 255" {...STROKE} strokeWidth={4} {...DRAW} />
        </Group>

        {/* YouTube: a channel screen with a large play button and a row of thumbnails. */}
        <Group area="youtube" active={area}>
          <rect x="90" y="55" width="240" height="140" rx="14" {...STROKE} {...DRAW} />
          <rect x="180" y="100" width="60" height="44" rx="14" {...STROKE} {...DRAW} />
          <path d="M203 112 L 222 122 L 203 132 Z" fill="currentColor" />
          {[90, 175, 260].map((x) => (
            <rect key={x} x={x} y="215" width="70" height="42" rx="6" {...STROKE} {...DRAW} />
          ))}
        </Group>

        {/* Web: a browser window with a page layout and a call-to-action button. */}
        <Group area="web" active={area}>
          <rect x="80" y="55" width="260" height="200" rx="12" {...STROKE} {...DRAW} />
          <path d="M80 85 H 340" {...STROKE} {...DRAW} />
          <circle cx="100" cy="70" r="4" fill="currentColor" />
          <circle cx="114" cy="70" r="4" fill="currentColor" />
          <path d="M105 115 H 230 M105 135 H 200" {...STROKE} {...DRAW} />
          <rect x="105" y="155" width="70" height="26" rx="13" {...STROKE} {...DRAW} />
          <rect x="250" y="105" width="65" height="80" rx="8" {...STROKE} {...DRAW} />
          <path d="M105 215 H 315" {...STROKE} opacity={0.5} {...DRAW} />
        </Group>

        {/* Custom: building blocks fitting together, around a target. */}
        <Group area="custom" active={area}>
          <rect x="110" y="170" width="70" height="70" rx="8" {...STROKE} {...DRAW} />
          <rect x="190" y="170" width="70" height="70" rx="8" {...STROKE} {...DRAW} />
          <rect x="150" y="90" width="70" height="70" rx="8" {...STROKE} {...DRAW} />
          <circle cx="290" cy="100" r="34" {...STROKE} {...DRAW} />
          <circle cx="290" cy="100" r="16" {...STROKE} {...DRAW} />
          <circle cx="290" cy="100" r="5" fill="currentColor" />
          <path d="M220 125 L 266 108" {...STROKE} {...DRAW} />
        </Group>
      </svg>
    </div>
  );
}
