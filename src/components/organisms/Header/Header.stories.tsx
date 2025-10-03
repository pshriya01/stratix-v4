import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";

const meta: Meta<typeof Header> = {
  title: "Organisms/Header",
  component: Header,
  parameters: { layout: "fullscreen" },
  args: {
    searchValue: "",
    hasNotifications: true,
    profileImage: "",
  },
  argTypes: {
    onLogoClick: { action: "logo clicked" },
    onSearchChange: { action: "search changed" },
    onFindWorkClick: { action: "find work clicked" },
    onMessagesClick: { action: "messages clicked" },
    onNotificationsClick: { action: "notifications clicked" },
    onProfileClick: { action: "profile clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {};

export const WithSearchValue: Story = {
  args: {
    searchValue: "fashion influencer",
  },
};

export const NoNotifications: Story = {
  args: {
    hasNotifications: false,
  },
};

export const WithProfileImage: Story = {
  args: {
    profileImage: "https://via.placeholder.com/40",
  },
};
