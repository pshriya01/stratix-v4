import type { Meta, StoryObj } from "@storybook/react";
import InfluencerCard from "./InfluencerCard";

const meta: Meta<typeof InfluencerCard> = {
  title: "Organisms/InfluencerCard",
  component: InfluencerCard,
  parameters: { layout: "centered" },
  args: {
    id: "1",
    name: "Sarah Johnson",
    profileImage: "https://via.placeholder.com/56",
    coverImage: "https://via.placeholder.com/360x272",
    tags: "Fashion, Lifestyle, Beauty",
    socialMedia: [
      { platform: "instagram", followers: "125K" },
      { platform: "youtube", followers: "45K" },
      { platform: "tiktok", followers: "200K" },
    ],
    isTopCreator: true,
    rating: 4.8,
  },
  argTypes: {
    onClick: { action: "card clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof InfluencerCard>;

export const Default: Story = {};

export const WithoutBadges: Story = {
  args: {
    isTopCreator: false,
    rating: undefined,
  },
};

export const TopCreator: Story = {
  args: {
    isTopCreator: true,
    rating: 4.9,
  },
};
