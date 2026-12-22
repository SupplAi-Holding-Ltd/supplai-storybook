import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./HoverCard";

const meta = {
  title: "Components/Hover Card/Tests",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const HoverOpens: Story = {
  render: () => (
    <HoverCard openDelay={0} closeDelay={0}>
      <HoverCardTrigger asChild>
        <a href="#basic" className="hc-link">
          Hover me
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="hc-desc">Additional contextual information.</p>
      </HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument;
    const trigger = doc.body.querySelector<HTMLAnchorElement>('a[href="#basic"]');
    expect(trigger).toBeTruthy();
    await userEvent.hover(trigger!);
    await waitFor(() => {
      expect(doc.body.textContent).toContain("Additional contextual information.");
    });
    await userEvent.unhover(trigger!);
    await waitFor(() => {
      expect(doc.body.textContent).not.toContain("Additional contextual information.");
    });
  },
};

export const FocusOpens: Story = {
  render: () => (
    <HoverCard openDelay={0} closeDelay={0}>
      <HoverCardTrigger asChild>
        <a href="#maya" className="hc-link">
          Maya Chen
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="hc-profile-handle">Product Designer</p>
      </HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument;
    const trigger = doc.body.querySelector<HTMLAnchorElement>('a[href="#maya"]');
    trigger?.focus();
    await waitFor(() => {
      expect(doc.body.textContent).toContain("Product Designer");
    });
  },
};

export const ActionIsALink: Story = {
  render: () => (
    <HoverCard openDelay={0} closeDelay={400}>
      <HoverCardTrigger asChild>
        <a href="#maya" className="hc-link">
          Maya Chen
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="hc-desc">maya@company.com</p>
        <a className="hc-link" href="#profile">
          View profile →
        </a>
      </HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument;
    const trigger = doc.body.querySelector<HTMLAnchorElement>('a[href="#maya"]');
    await userEvent.hover(trigger!);
    const action = await waitFor(() => {
      const link = doc.body.querySelector<HTMLAnchorElement>('a[href="#profile"]');
      expect(link).toBeTruthy();
      return link!;
    });
    expect(action.textContent).toContain("View profile");
    await userEvent.hover(action);
    expect(doc.body.textContent).toContain("maya@company.com");
  },
};
