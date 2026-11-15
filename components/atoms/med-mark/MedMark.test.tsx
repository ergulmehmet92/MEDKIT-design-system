import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { MedMark } from "./MedMark";

afterEach(cleanup);

const css = readFileSync("components/atoms/med-mark/med-mark.css", "utf8");

describe("MedMark", () => {
  it("is an image named for Mehmet, and the name can change", () => {
    render(<MedMark />);
    expect(screen.getByRole("img", { name: "Mehmet Ergul" })).toBeTruthy();
    cleanup();
    render(<MedMark label="Home" />);
    expect(screen.getByRole("img", { name: "Home" })).toBeTruthy();
  });

  it("draws eight sticks: three upright for the M, five across for E and D, in stagger order", () => {
    const { container } = render(<MedMark />);
    const sticks = [...container.querySelectorAll(".mk-med-mark-stick")];

    expect(sticks).toHaveLength(8);
    expect(sticks.filter((s) => s.getAttribute("data-axis") === "v")).toHaveLength(3);
    const order = sticks.map((s) => Number((s as SVGElement).style.getPropertyValue("--mk-med-mark-order")));
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("takes the text colour and moves on the motion tokens", () => {
    expect(css).toContain("fill: currentColor");
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).toContain("var(--mk-motion-duration-mark-loop)");
    expect(css).toContain("var(--mk-motion-delay-stagger)");
    expect(css).toContain("var(--mk-motion-easing-exit)");
    expect(css).not.toMatch(/\d+m?s\b/);
    const loop = JSON.parse(readFileSync("dist/tokens/motion.json", "utf8")).duration["mark-loop"];
    expect(loop).toBe(10000);
  });

  it("has a still version, on demand and under reduced motion", () => {
    const { container } = render(<MedMark still />);
    expect(container.querySelector(".mk-med-mark")?.hasAttribute("data-still")).toBe(true);
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain("[data-still]");
  });

  it("passes axe, inside a link home", async () => {
    const { container } = render(
      <a href="/">
        <MedMark />
      </a>,
    );
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
