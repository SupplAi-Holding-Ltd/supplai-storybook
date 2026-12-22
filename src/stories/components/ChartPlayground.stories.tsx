import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ChartPalette, ChartTheme } from "./Charts";
import type { ChartType } from "./ChartExamples";
import { CHART_TYPES, ChartExample } from "./ChartExamples";

type PlaygroundArgs = {
  type: ChartType;
  theme: ChartTheme;
  palette: ChartPalette;
  showGrid: boolean;
  showLegend: boolean;
  showTooltip: boolean;
  showAxisLabels: boolean;
  height: number;
};

const meta = {
  title: "Components/Chart",
  parameters: { layout: "padded" },
  args: {
    type: "line",
    theme: "light",
    palette: "categorical",
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    showAxisLabels: false,
    height: 280,
  },
  argTypes: {
    type: {
      name: "Chart",
      description: "Chart component and sample dataset to preview. This is not a chart prop.",
      options: Object.keys(CHART_TYPES),
      control: { type: "select", labels: CHART_TYPES },
      table: { category: "Preview" },
    },
    theme: {
      name: "Theme",
      options: ["light", "dark"],
      control: { type: "inline-radio", labels: { light: "Light", dark: "Dark" } },
      table: { category: "Appearance" },
    },
    palette: {
      name: "Palette",
      options: ["categorical", "brand", "semantic"],
      control: {
        type: "inline-radio",
        labels: { categorical: "Categorical", brand: "Brand", semantic: "Semantic" },
      },
      table: { category: "Appearance" },
    },
    height: {
      name: "Height",
      description: "Plot height in px. Width always fills the container.",
      control: { type: "range", min: 160, max: 480, step: 20 },
      table: { category: "Appearance" },
    },
    showGrid: { name: "Grid", control: "boolean", table: { category: "Elements" } },
    showLegend: { name: "Legend", control: "boolean", table: { category: "Elements" } },
    showTooltip: { name: "Tooltip", control: "boolean", table: { category: "Elements" } },
    showAxisLabels: {
      name: "Axis labels",
      description: "Sets xLabel / yLabel on cartesian charts.",
      control: "boolean",
      table: { category: "Elements" },
    },
  },
  render: (args) => (
    <div style={{ width: "100%", maxWidth: 720, margin: "0 auto" }}>
      <ChartExample key={args.type} {...args} />
    </div>
  ),
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function fixed(type: ChartType): Story {
  return {
    name: CHART_TYPES[type],
    args: { type },
    argTypes: { type: { control: false, table: { disable: true } } },
  };
}

export const Line = fixed("line");
export const Area = fixed("area");
export const Bar = fixed("bar");
export const StackedBar = fixed("stacked-bar");
export const Pie = fixed("pie");
export const Donut = fixed("donut");
export const Composed = fixed("composed");
export const Radar = fixed("radar");
