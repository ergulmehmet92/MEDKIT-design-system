import type { Meta, StoryObj } from "@storybook/react-vite";
import { LivingLight } from "../../atoms/living-light";
import { Dropdown, DropdownItem } from "./Dropdown";

const rows = [
  ["Field notes", "2025"],
  ["Signal index", "2024"],
  ["Open studio", "2021"],
];

const meta = {
  title: "Molecules/Dropdown",
  component: Dropdown,
  decorators: [
    (Story, { globals }) => (
      <div style={{ position: "relative", isolation: "isolate", padding: "var(--mk-inset-lg)", minBlockSize: 420 }}>
        <LivingLight theme={globals.theme === "paper" ? "paper" : "forest"} />
        <p style={{ position: "absolute", insetBlockStart: 96, margin: 0, fontSize: "var(--mk-font-size-heading)", lineHeight: 1 }}>
          Text under the glass
        </p>
        <Story />
      </div>
    ),
  ],
  args: {
    trigger: <a href="#product-design">Product Design</a>,
    label: "Product Design pages",
    footer: <a href="#product-design">All product design</a>,
    children: rows.map(([title, year]) => (
      <DropdownItem key={title} meta={<time>{year}</time>}>
        <a href={`#${title}`}>{title}</a>
      </DropdownItem>
    )),
  },
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Hover with a mouse, or use the chevron button. The panel is glass over whatever it covers. */
export const Default: Story = {};

/** The last link in a row lines its panel up with its end edge, so it stays on screen. */
export const AlignEnd: Story = {
  args: { align: "end" },
  decorators: [(Story) => <div style={{ display: "flex", justifyContent: "flex-end" }}><Story /></div>],
};

/** Rows without dates, and no footer. */
export const Plain: Story = {
  args: {
    footer: undefined,
    children: ["Experience", "Publications & patents", "Awards"].map((title) => (
      <DropdownItem key={title}>
        <a href={`#${title}`}>{title}</a>
      </DropdownItem>
    )),
  },
};
