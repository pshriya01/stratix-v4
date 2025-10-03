import type { Meta, StoryObj } from "@storybook/react";
import Input from "./Input";

const meta: Meta<typeof Input> = {
  title: "Atoms/Input",
  component: Input,
  parameters: { layout: "centered" },
  args: {
    label: "Input Label",
    placeholder: "Enter text here",
  },
  argTypes: {
    onChange: { action: "changed" },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {};
export const WithValue: Story = { args: { value: "Sample text" } };
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = {
  args: { error: true, helperText: "This field has an error" },
};
