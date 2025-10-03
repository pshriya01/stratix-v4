import type { Meta, StoryObj } from "@storybook/react";
import AuthTemplate from "./AuthTemplate";
import { Button } from "@/components/atoms";

const meta: Meta<typeof AuthTemplate> = {
  title: "Templates/AuthTemplate",
  component: AuthTemplate,
  parameters: { layout: "fullscreen" },
};

export default meta;

type Story = StoryObj<typeof AuthTemplate>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>Auth Template</h2>
        <p>This is a sample auth template with header and footer.</p>
        <Button label="Sample Button" />
      </div>
    ),
  },
};
