import type { Meta, StoryObj } from "@storybook/react-vite";
import type { HoverCardAlign, HoverCardExample, HoverCardSide } from "./HoverCards";
import {
  AvatarTriggerDemo,
  BasicDemo,
  HoverCardExampleView,
  LinkPreviewDemo,
  LongContentDemo,
  PositioningDemo,
  ProfileDemo,
  RichContentDemo,
  WithActionDemo,
} from "./HoverCards";

const EXAMPLES = {
  basic: "Basic",
  profile: "Profile Preview",
  avatar: "Avatar Trigger",
  "link-preview": "Link Preview",
  "rich-content": "Rich Content",
  "with-action": "With Action",
  "long-content": "Long Content",
} as const;

type PlaygroundArgs = {
  example: HoverCardExample;
  openDelay: number;
  side: HoverCardSide;
  align: HoverCardAlign;
};

const meta = {
  title: "Components/Hover Card",
  parameters: { layout: "centered" },
  args: {
    example: "profile",
    openDelay: 200,
    side: "bottom",
    align: "center",
  },
  argTypes: {
    example: {
      name: "Example",
      description: "Composition to preview. This is not a Hover Card prop.",
      options: Object.keys(EXAMPLES),
      control: { type: "select", labels: EXAMPLES },
      table: { category: "Preview" },
    },
    openDelay: {
      name: "Open delay",
      description: "Milliseconds before the card opens.",
      control: { type: "number", min: 0, max: 1000, step: 50 },
      table: { category: "Behaviour" },
    },
    side: {
      name: "Side",
      options: ["top", "right", "bottom", "left"],
      control: {
        type: "select",
        labels: { top: "Top", right: "Right", bottom: "Bottom", left: "Left" },
      },
      table: { category: "Placement" },
    },
    align: {
      name: "Align",
      options: ["start", "center", "end"],
      control: {
        type: "inline-radio",
        labels: { start: "Start", center: "Center", end: "End" },
      },
      table: { category: "Placement" },
    },
  },
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: ({ example, openDelay, side, align }) => (
    <HoverCardExampleView example={example} openDelay={openDelay} side={side} align={align} />
  ),
};

function fixed(example: HoverCardExample, name: string, render: Story["render"]): Story {
  return {
    name,
    args: { example },
    argTypes: { example: { control: false, table: { disable: true } } },
    render,
  };
}

export const Basic = fixed("basic", "Basic", () => <BasicDemo />);
export const ProfilePreview = fixed("profile", "Profile Preview", () => <ProfileDemo />);
export const AvatarTrigger = fixed("avatar", "Avatar Trigger", () => <AvatarTriggerDemo />);
export const LinkPreview = fixed("link-preview", "Link Preview", () => <LinkPreviewDemo />);
export const RichContent = fixed("rich-content", "Rich Content", () => <RichContentDemo />);
export const WithAction = fixed("with-action", "With Action", () => <WithActionDemo />);
export const LongContent = fixed("long-content", "Long Content", () => <LongContentDemo />);
export const Positioning = {
  name: "Positioning",
  argTypes: {
    example: { control: false, table: { disable: true } },
    openDelay: { control: false, table: { disable: true } },
    side: { control: false, table: { disable: true } },
    align: { control: false, table: { disable: true } },
  },
  render: () => <PositioningDemo />,
} satisfies Story;
