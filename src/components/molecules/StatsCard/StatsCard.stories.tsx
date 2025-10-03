import type { Meta, StoryObj } from "@storybook/react";
import StatsCard from "./StatsCard";

const meta: Meta<typeof StatsCard> = {
  title: "Molecules/StatsCard",
  component: StatsCard,
  parameters: { layout: "centered" },
  args: {
    title: "Total Influencers",
    value: "1,234",
    borderColor: "#783C91",
  },
};

export default meta;

type Story = StoryObj<typeof StatsCard>;

export const Default: Story = {};

export const WithDifferentColors: Story = {
  args: {
    title: "Active Campaigns",
    value: "56",
    borderColor: "#DB9400",
  },
};

export const LargeNumber: Story = {
  args: {
    title: "Total Reach",
    value: "2.5M",
    borderColor: "#F0C469",
  },
};
