import type { Meta, StoryObj } from "@storybook/react";
import Footer from "./Footer";

const meta: Meta<typeof Footer> = {
  title: "Organisms/Footer",
  component: Footer,
  parameters: { layout: "fullscreen" },
  argTypes: {
    onLinkClick: { action: "link clicked" },
    onSocialClick: { action: "social clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
