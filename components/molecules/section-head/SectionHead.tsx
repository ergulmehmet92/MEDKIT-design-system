import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Heading } from "../../atoms/heading";
import "./section-head.css";

export type SectionHeadProps = Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  /** The section's number, such as "01". Shown small in the numeral face; screen readers skip it. */
  index?: string;
  title: ReactNode;
  /** The heading's id, for the section's `aria-labelledby`. */
  titleId?: string;
  level?: 2 | 3 | 4;
  /** One line on what the section holds. */
  lead?: ReactNode;
  /** The way into the section's own page: a Button or a link. */
  action?: ReactNode;
};

/** A section's opening, left aligned: a small numeral, the heading, one line, then the way in. */
export function SectionHead({ index, title, titleId, level = 2, lead, action, className, ...rest }: SectionHeadProps) {
  return (
    <div className={className ? `mk-section-head ${className}` : "mk-section-head"} {...rest}>
      {index ? (
        <span className="mk-section-head-index" aria-hidden="true">
          {index}
        </span>
      ) : null}
      <Heading id={titleId} level={level} size="heading">
        {title}
      </Heading>
      {lead ? <p className="mk-section-head-lead">{lead}</p> : null}
      {action ? <div className="mk-section-head-action">{action}</div> : null}
    </div>
  );
}
