import { useId } from "react";
import type { VoiceState } from "@/store/events";

/**
 * The centre of the Sage Assistant orb (Sage Programmers): an Aztec-gold core
 * inside an electric-blue ring. Colours come from the theme tokens
 * (`--gold`, `--accent`) with literal fallbacks, so the light theme, which
 * defines no `--gold`, still draws a correct orb.
 *
 * It is deliberately static apart from the "thinking" arc. The motion lives in
 * JarvisOrb: framer's breathing loop plus the `--orb-level` light that DeckOrb
 * writes from the real microphone / speech level. That keeps this component
 * cheap and means it honours `prefers-reduced-motion` without extra code
 * (the arc below is turned off by the global reduced-motion rule in index.css
 * because it is a CSS animation, and by `motion-reduce:` here as a belt).
 */
export function SageOrbCore({
  size,
  voiceState,
}: {
  size: number;
  voiceState: VoiceState;
}) {
  const uid = useId().replace(/:/g, "");
  const gold = "hsl(var(--gold, 43 80% 46%))";
  const blue = "hsl(var(--accent, 199 100% 50%))";
  const thinking = voiceState === "thinking" || voiceState === "connecting";
  const dim = voiceState === "paused" || voiceState === "error";
  const core = size * 0.34;

  return (
    <svg
      data-testid="sage-orb-core"
      role="img"
      aria-label="Sage Assistant"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="overflow-visible"
      style={{ opacity: dim ? 0.7 : 1 }}
    >
      <defs>
        <radialGradient id={`${uid}-core`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="45%" stopColor={gold} />
          <stop offset="100%" stopColor="#6b4e08" />
        </radialGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor={blue} stopOpacity="0.38" />
          <stop offset="100%" stopColor={blue} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill={`url(#${uid}-halo)`} />
      <circle cx="50" cy="50" r={core * 0.2 + 22} fill="none" stroke={blue} strokeOpacity="0.55" strokeWidth="1" />
      <circle cx="50" cy="50" r={core * 0.2 + 28} fill="none" stroke={blue} strokeOpacity="0.28" strokeWidth="0.8" />
      {thinking ? (
        <g className="origin-center animate-spin motion-reduce:animate-none" style={{ transformOrigin: "50px 50px", animationDuration: "1.6s" }}>
          <path
            d={`M 50 ${50 - (core * 0.2 + 34)} A ${core * 0.2 + 34} ${core * 0.2 + 34} 0 0 1 ${50 + (core * 0.2 + 34) * 0.95} ${50 - (core * 0.2 + 34) * 0.3}`}
            fill="none"
            stroke={gold}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      ) : null}
      <circle cx="50" cy="50" r={core * 0.2 + 18} fill={`url(#${uid}-core)`} stroke={blue} strokeWidth="1.4" />
    </svg>
  );
}
