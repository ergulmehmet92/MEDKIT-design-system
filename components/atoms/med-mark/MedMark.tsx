import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import "./med-mark.css";

export type MedMarkProps = Omit<ComponentPropsWithoutRef<"svg">, "children"> & {
  /** What screen readers announce in place of the mark. */
  label?: string;
  /** The reduced-motion version on demand: the whole mark, at rest. */
  still?: boolean;
};

// The eight sticks in drawing order. `order` counts motion.delay.stagger steps: the M rises bar by bar, a beat,
// then each row of E and D is drawn left to right, the long middle bar running through both letters.
const STICKS = [
  { axis: "v", order: 0, d: "M0 184C0 175.163 7.16344 168 16 168H51V332H0V184Z" },
  { axis: "v", order: 1, d: "M57 168H108V332H57Z" },
  { axis: "v", order: 2, d: "M114 168H164V332H114Z" },
  { axis: "h", order: 4, d: "M172 168H332V218H172Z" },
  { axis: "h", order: 5, d: "M172 225H500V275H172Z" },
  { axis: "h", order: 6, d: "M172 282H332V332H172Z" },
  { axis: "h", order: 7, d: "M339 218L339 168L484 168C492.837 168 500 175.163 500 184L500 218L339 218Z" },
  { axis: "h", order: 9, d: "M339 332L339 282L500 282L500 316C500 324.837 492.837 332 484 332L339 332Z" },
] as const;

/**
 * The MED mark, Mehmet Ergul Design, drawn stroke by stroke on motion.duration.mark-loop: it draws, holds,
 * retracts the way it was drawn and draws again. It takes the text colour and is 1.1em tall.
 */
export function MedMark({ label = "Mehmet Ergul", still = false, className, ...rest }: MedMarkProps) {
  return (
    <svg
      className={className ? `mk-med-mark ${className}` : "mk-med-mark"}
      viewBox="0 168 500 164"
      role="img"
      aria-label={label}
      {...(still ? { "data-still": "" } : {})}
      {...rest}
    >
      {STICKS.map((stick) => (
        <path
          key={stick.d}
          className="mk-med-mark-stick"
          data-axis={stick.axis}
          style={{ "--mk-med-mark-order": stick.order } as CSSProperties}
          d={stick.d}
        />
      ))}
    </svg>
  );
}
