import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { SectionHead } from "./SectionHead";

afterEach(cleanup);

const css = readFileSync("components/molecules/section-head/section-head.css", "utf8");

describe("SectionHead", () => {
  it("is a heading at the level asked for, named by its title alone", () => {
    render(<SectionHead index="01" title="Product Design" titleId="pd" level={3} lead="One line." action={<a href="/pd">All</a>} />);

    const heading = screen.getByRole("heading", { level: 3, name: "Product Design" });
    expect(heading.id).toBe("pd");
    expect(screen.getByText("01").getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("One line.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "All" })).toBeTruthy();
  });

  it("leaves out the parts it isn't given", () => {
    const { container } = render(<SectionHead title="Thoughts" />);

    expect(container.querySelector(".mk-section-head-index")).toBeNull();
    expect(container.querySelector(".mk-section-head-lead")).toBeNull();
    expect(container.querySelector(".mk-section-head-action")).toBeNull();
  });

  it("sets the numeral small, in the numeral face, and everything to the start edge", () => {
    expect(css).toContain("font-family: var(--mk-font-family-numeral)");
    expect(css).toContain("font-size: var(--mk-font-size-label)");
    expect(css).toContain("justify-items: start");
    expect(css).not.toMatch(/font-family-mono|#[0-9a-f]{3,8}\b/i);
  });

  it("passes axe", async () => {
    const { container } = render(
      <section aria-labelledby="t">
        <SectionHead index="02" title="Design Engineering" titleId="t" lead="Systems, in code." action={<a href="/de">All</a>} />
      </section>,
    );

    expect((await axe.run(container)).violations).toEqual([]);
  });
});
