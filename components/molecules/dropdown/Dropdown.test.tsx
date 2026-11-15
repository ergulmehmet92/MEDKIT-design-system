import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dropdown, DropdownItem } from "./Dropdown";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const css = () => readFileSync("components/molecules/dropdown/dropdown.css", "utf8");

const example = (
  <nav aria-label="Primary">
    <Dropdown trigger={<a href="/thoughts">Thoughts</a>} label="Thoughts pages" footer={<a href="/thoughts">All thoughts</a>}>
      <DropdownItem meta={<time dateTime="2026-07">07.2026</time>}>
        <a href="/thoughts/one">Systems over artifacts</a>
      </DropdownItem>
      <DropdownItem meta={<time dateTime="2026-03">03.2026</time>}>
        <a href="/thoughts/two">Designing with agents</a>
      </DropdownItem>
    </Dropdown>
    <a href="/about">About</a>
  </nav>
);

const root = () => document.querySelector(".mk-dropdown")!;

describe("Dropdown", () => {
  it("keeps the trigger a link and adds a named button that controls the panel", () => {
    render(example);
    const button = screen.getByRole("button", { name: "Thoughts pages" });

    expect(screen.getByRole("link", { name: "Thoughts" }).getAttribute("href")).toBe("/thoughts");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.getElementById(button.getAttribute("aria-controls")!)?.className).toBe("mk-dropdown-panel");
  });

  it("opens and closes from its button, and closes on Esc with focus back on the button", async () => {
    const user = userEvent.setup();
    render(example);
    const button = screen.getByRole("button", { name: "Thoughts pages" });

    await user.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(root().hasAttribute("data-open")).toBe(true);

    await user.tab();
    expect(document.activeElement?.textContent).toBe("Systems over artifacts");
    await user.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);

    await user.click(button);
    await user.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes when focus or a press lands outside it", async () => {
    const user = userEvent.setup();
    render(example);
    const button = screen.getByRole("button", { name: "Thoughts pages" });

    await user.click(button);
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    expect(document.activeElement?.textContent).toBe("About");
    expect(button.getAttribute("aria-expanded")).toBe("false");

    await user.click(button);
    await user.click(screen.getByRole("link", { name: "About" }));
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens on mouse hover and closes a moment after the pointer leaves", () => {
    vi.useFakeTimers();
    render(example);
    const button = screen.getByRole("button", { name: "Thoughts pages" });

    fireEvent.pointerEnter(root(), { pointerType: "mouse" });
    expect(button.getAttribute("aria-expanded")).toBe("true");
    fireEvent.pointerLeave(root(), { pointerType: "mouse" });
    expect(button.getAttribute("aria-expanded")).toBe("true");
    act(() => vi.advanceTimersByTime(300));
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("ignores touch hover, so a tap on the link just navigates", () => {
    render(example);
    fireEvent.pointerEnter(root(), { pointerType: "touch" });

    expect(screen.getByRole("button", { name: "Thoughts pages" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("stays open after a click, even when the pointer leaves", () => {
    vi.useFakeTimers();
    render(example);
    const button = screen.getByRole("button", { name: "Thoughts pages" });

    fireEvent.pointerEnter(root(), { pointerType: "mouse" });
    fireEvent.click(button);
    fireEvent.pointerLeave(root(), { pointerType: "mouse" });
    act(() => vi.advanceTimersByTime(300));
    expect(button.getAttribute("aria-expanded")).toBe("true");
  });

  it("lines up with its other edge when the panel would run off the screen", async () => {
    const user = userEvent.setup();
    // The panel sticks out past the right edge when it lines up with the start.
    const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      const start = this.closest<HTMLElement>(".mk-dropdown")?.dataset.align === "start";
      return { left: start ? 900 : 600, right: start ? 1300 : 1000 } as DOMRect;
    });
    Object.defineProperty(document.documentElement, "clientWidth", { configurable: true, value: 1024 });
    render(example);

    await user.click(screen.getByRole("button", { name: "Thoughts pages" }));
    expect(root().getAttribute("data-align")).toBe("end");
    rect.mockRestore();
  });

  it("keeps the meta out of the row link's name", () => {
    render(example);

    expect(screen.getByRole("link", { name: "Systems over artifacts" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("is glass from the material tokens, and hidden from the tab order while closed", () => {
    for (const role of ["--mk-glass-surface", "--mk-glass-backdrop", "--mk-glass-edge", "--mk-glass-shadow-raised"]) {
      expect(css()).toContain(`var(${role})`);
    }
    expect(css()).toContain("visibility: hidden");
    expect(css()).not.toMatch(/blur\(\d/);
  });

  it("passes axe, closed and open", async () => {
    const user = userEvent.setup();
    const { container } = render(example);

    expect((await axe.run(container)).violations).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Thoughts pages" }));
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
