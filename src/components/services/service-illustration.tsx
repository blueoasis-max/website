type Area = "strategy" | "content" | "ads" | "funnels" | "advisory";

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
 * One line-drawn illustration (Oasis Blue on white, as the build document
 * specifies) that changes state with the selected retainer area. Decorative:
 * the tab panel next to it carries the information.
 */
export function ServiceIllustration({ area, label }: { area: Area; label: string }) {
  return (
    <div className="rounded-brand border border-line bg-white p-6 text-primary sm:p-8" aria-hidden="true" data-label={label}>
      <svg viewBox="0 0 400 300" className="h-auto w-full">
        {/* Constant frame and the ring O */}
        <rect x="8" y="8" width="384" height="284" rx="16" {...STROKE} strokeWidth={2} opacity={0.35} />
        <circle cx="44" cy="44" r="14" {...STROKE} strokeWidth={6} />

        <Group area="strategy" active={area}>
          <circle cx="230" cy="150" r="84" {...STROKE} {...DRAW} />
          <circle cx="230" cy="150" r="54" {...STROKE} {...DRAW} />
          <circle cx="230" cy="150" r="22" {...STROKE} {...DRAW} />
          <path d="M60 260 C 110 250, 120 200, 160 190 S 210 170, 230 150" {...STROKE} {...DRAW} />
          <circle cx="160" cy="190" r="6" fill="currentColor" />
          <circle cx="230" cy="150" r="7" fill="currentColor" />
        </Group>

        <Group area="content" active={area}>
          {[0, 1, 2].map((c) =>
            [0, 1].map((r) => (
              <rect key={`${c}-${r}`} x={110 + c * 82} y={70 + r * 88} width="66" height="72" rx="8" {...STROKE} {...DRAW} />
            )),
          )}
          <path d="M268 182 L 290 196 L 268 210 Z" {...STROKE} {...DRAW} />
        </Group>

        <Group area="ads" active={area}>
          <path d="M100 250 H 330 M100 250 V 70" {...STROKE} {...DRAW} />
          {[60, 100, 140, 190].map((h, i) => (
            <rect key={h} x={130 + i * 48} y={250 - h} width="28" height={h} rx="4" {...STROKE} {...DRAW} />
          ))}
          <path d="M140 150 L 220 110 L 260 125 L 320 70 M300 70 H 320 V 90" {...STROKE} {...DRAW} />
        </Group>

        <Group area="funnels" active={area}>
          <path d="M110 70 H 330 L 245 170 V 240 L 195 260 V 170 Z" {...STROKE} {...DRAW} />
          {[140, 185, 230, 275].map((x) => (
            <circle key={x} cx={x} cy="50" r="7" {...STROKE} {...DRAW} />
          ))}
          <circle cx="220" cy="210" r="8" fill="currentColor" />
        </Group>

        <Group area="advisory" active={area}>
          <circle cx="220" cy="155" r="95" {...STROKE} {...DRAW} />
          <path d="M220 72 V 88 M220 222 V 238 M137 155 H 153 M287 155 H 303" {...STROKE} {...DRAW} />
          <path d="M220 95 L 240 155 L 220 215 L 200 155 Z" {...STROKE} {...DRAW} />
          <circle cx="220" cy="155" r="6" fill="currentColor" />
        </Group>
      </svg>
    </div>
  );
}
