import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../atoms/button";
import { SectionHead } from "./SectionHead";

const meta = {
  title: "Molecules/SectionHead",
  component: SectionHead,
  args: {
    index: "01",
    title: "Product Design",
    titleId: "product-design-title",
    lead: "Products shaped end to end: the problem, the bet, and the experience that shipped.",
    action: (
      <Button variant="quiet" href="#product-design">
        All product design
      </Button>
    ),
  },
} satisfies Meta<typeof SectionHead>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A landing section's opening: numeral, heading, lead, the way in. */
export const Default: Story = {};

/** Without a numeral or an action, as on an inner page. */
export const Plain: Story = { args: { index: undefined, action: undefined } };

/** A closing section, such as contact, where the lead finishes the heading's thought. */
export const Contact: Story = { args: { index: "06", title: "Let's talk.", lead: "I'd love to hear from you.", action: undefined } };
