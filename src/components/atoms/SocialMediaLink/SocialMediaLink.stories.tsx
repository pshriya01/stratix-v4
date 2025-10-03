import type { Meta, StoryObj } from "@storybook/react";
import SocialMediaLink from "./SocialMediaLink";

const meta: Meta<typeof SocialMediaLink> = {
  title: "Atoms/SocialMediaLink",
  component: SocialMediaLink,
  parameters: { layout: "centered" },
  args: {
    platform: "Instagram",
  },
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof SocialMediaLink>;

export const Instagram: Story = {};

export const TikTok: Story = {
  args: {
    platform: "TikTok",
  },
};

export const Facebook: Story = {
  args: {
    platform: "Facebook",
  },
};

export const YouTube: Story = {
  args: {
    platform: "YouTube",
  },
};
