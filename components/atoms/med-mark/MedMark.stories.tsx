import type { Meta, StoryObj } from "@storybook/react-vite";
import { MedMark } from "./MedMark";

const meta = { title: "Atoms/MedMark", component: MedMark } satisfies Meta<typeof MedMark>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The mark at stage size, drawing on its 10s loop. */
export const Drawn: Story = {
  render: (args) => (
    <div style={{ fontSize: 128, padding: "var(--mk-inset-lg) 0" }}>
      <MedMark {...args} />
    </div>
  ),
};

/** In a header, at the brand's size, as a link home. */
export const InAHeader: Story = {
  render: (args) => (
    <a href="/" style={{ display: "inline-flex", fontSize: "var(--mk-font-size-lead)", color: "inherit" }}>
      <MedMark {...args} />
    </a>
  ),
};

/** What reduced motion shows: the whole mark at rest. */
export const Still: Story = { ...Drawn, args: { still: true } };
