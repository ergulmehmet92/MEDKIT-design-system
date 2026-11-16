import type { ReactNode } from "react";
import "./footer.css";

export type FooterLink = { label: string; href: string };
export type FooterGroup = { title: string; links: FooterLink[] };

export type FooterProps = {
  /** The brand mark, at the header's size. Pass it still, as `<MedMark still />`: the footer doesn't animate. */
  mark?: ReactNode;
  /** The name, under the mark. */
  name: ReactNode;
  /** The slogan, opposite the name. */
  thesis?: ReactNode;
  /** The one action under the slogan, such as a Button to get in touch. */
  action?: ReactNode;
  groups: FooterGroup[];
  /** The small print, left to right: copyright, the kit's version, back to top. */
  smallPrint?: ReactNode[];
  /** Names the footer's link navigation. */
  navLabel?: string;
  className?: string;
};

/** The site footer: the mark and name, opposite the slogan and one action, then short link lists and the small print. */
export function Footer({
  mark,
  name,
  thesis,
  action,
  groups,
  smallPrint = [],
  navLabel = "Footer",
  className,
}: FooterProps) {
  return (
    <footer className={className ? `mk-footer ${className}` : "mk-footer"}>
      <div className="mk-footer-inner">
        <div className="mk-footer-sign">
          {mark ? <div className="mk-footer-mark">{mark}</div> : null}
          <p className="mk-footer-name">{name}</p>
        </div>
        {thesis || action ? (
          <div className="mk-footer-statement">
            {thesis ? <p className="mk-footer-thesis">{thesis}</p> : null}
            {action ? <div className="mk-footer-action">{action}</div> : null}
          </div>
        ) : null}
        <nav className="mk-footer-nav" aria-label={navLabel}>
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mk-footer-title">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        {smallPrint.length ? (
          <div className="mk-footer-small">
            {smallPrint.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        ) : null}
      </div>
    </footer>
  );
}
