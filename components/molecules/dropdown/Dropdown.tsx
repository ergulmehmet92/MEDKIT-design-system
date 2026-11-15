"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import "./dropdown.css";

export type DropdownProps = {
  /** The link the dropdown belongs to, such as a section's landing page. It stays a link. */
  trigger: ReactNode;
  /** Names the button that shows the rows, such as "Product design pages". */
  label: string;
  /** DropdownItem rows. */
  children: ReactNode;
  /** One link set apart under the rows, such as "All projects". */
  footer?: ReactNode;
  /** The edge the panel prefers to line up with. It takes the other edge when it wouldn't fit on screen. */
  align?: "start" | "end";
  className?: string;
};

export type DropdownItemProps = {
  /** One link. Plain anchors and framework links both work; the whole row is its target. */
  children: ReactNode;
  /** A short fact at the row's end, such as a date. */
  meta?: ReactNode;
};

// How long the panel waits after the pointer leaves, so a diagonal move to it doesn't close it.
const HOVER_GRACE = 240;

/**
 * A link with a glass panel of related links: the disclosure pattern, so the link still navigates and a
 * separate button shows the panel. A mouse also opens it by hovering. Closed, the panel is out of the tab
 * order, so tabbing along a row of dropdowns stops at each link and button only.
 */
export function Dropdown({ trigger, label, children, footer, align = "start", className }: DropdownProps) {
  // Who opened it: hover closes when the pointer leaves, the button keeps it open until asked.
  const [open, setOpen] = useState<false | "hover" | "button">(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();
  const [side, setSide] = useState(align);

  // Opens on the preferred edge, or the other one when the panel would run off the screen there.
  useLayoutEffect(() => {
    const node = root.current;
    const panel = node?.querySelector<HTMLElement>(".mk-dropdown-panel");
    if (!open || !node || !panel) return;
    const fits = (edge: "start" | "end") => {
      node.dataset.align = edge;
      const { left, right } = panel.getBoundingClientRect();
      return left >= 0 && right <= document.documentElement.clientWidth;
    };
    const other = align === "start" ? "end" : "start";
    const chosen = fits(align) || !fits(other) ? align : other;
    node.dataset.align = chosen;
    setSide(chosen);
  }, [open, align]);

  useEffect(() => {
    if (!open) return;
    const away = (event: globalThis.PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const enter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    setOpen((state) => state || "hover");
  };
  const leave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    timer.current = setTimeout(() => setOpen((state) => (state === "hover" ? false : state)), HOVER_GRACE);
  };
  const escape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    setOpen(false);
    button.current?.focus();
  };
  const blur = (event: FocusEvent) => {
    if (!root.current?.contains(event.relatedTarget as Node)) setOpen(false);
  };

  const classes = className ? `mk-dropdown ${className}` : "mk-dropdown";
  return (
    <div
      ref={root}
      className={classes}
      data-align={side}
      data-open={open ? "" : undefined}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onKeyDown={escape}
      onBlur={blur}
    >
      {trigger}
      <button
        ref={button}
        type="button"
        className="mk-dropdown-toggle"
        aria-label={label}
        aria-expanded={Boolean(open)}
        aria-controls={id}
        onClick={() => setOpen((state) => (state === "button" ? false : "button"))}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M2 3.5l3 3 3-3" />
        </svg>
      </button>
      <div id={id} className="mk-dropdown-panel">
        <ul className="mk-dropdown-list">{children}</ul>
        {footer ? <div className="mk-dropdown-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

/** One row of a Dropdown: a link, with an optional fact such as a date at its end. */
export function DropdownItem({ children, meta }: DropdownItemProps) {
  return (
    <li className="mk-dropdown-item">
      {children}
      {meta ? <span className="mk-dropdown-meta">{meta}</span> : null}
    </li>
  );
}
