import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  AreaChart,
  BarChart,
  ComposedChart,
  LineChart,
  PieChart,
  RadarChart,
} from "./Charts";

const meta = {
  title: "Components/Chart/Tests",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const MONTHS = [
  { month: "Jan", inbound: 420, outbound: 380, fillRate: 94 },
  { month: "Feb", inbound: 460, outbound: 410, fillRate: 96 },
  { month: "Mar", inbound: 510, outbound: 470, fillRate: 92 },
];

const SERIES = [
  { key: "inbound", label: "Inbound" },
  { key: "outbound", label: "Outbound" },
];

const MODES = [
  { mode: "Road", spend: 48 },
  { mode: "Sea", spend: 32 },
  { mode: "Air", spend: 20 },
];

async function waitForSvg(canvasElement: HTMLElement) {
  await waitFor(() => {
    expect(canvasElement.querySelector(".cht svg.recharts-surface")).toBeTruthy();
  });
}

export const LineRenders: Story = {
  render: () => <LineChart data={MONTHS} xKey="month" series={SERIES} ariaLabel="Shipments" />,
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-line").length).toBe(2);
    });
    expect(canvasElement.querySelector(".cht")).toHaveAttribute("role", "figure");
    expect(canvasElement.querySelector(".cht")).toHaveAttribute("aria-label", "Shipments");
  },
};

export const LegendTogglesSeries: Story = {
  render: () => <LineChart data={MONTHS} xKey="month" series={SERIES} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitForSvg(canvasElement);
    const inbound = canvas.getByRole("button", { name: "Inbound" });
    expect(inbound).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(inbound);
    expect(inbound).toHaveAttribute("aria-pressed", "false");
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-line").length).toBe(1);
    });
    await userEvent.click(inbound);
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-line").length).toBe(2);
    });
  },
};

export const HideLegend: Story = {
  render: () => <LineChart data={MONTHS} xKey="month" series={SERIES} showLegend={false} />,
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    expect(canvasElement.querySelector(".cht-legend")).toBeNull();
  },
};

export const AreaRenders: Story = {
  render: () => <AreaChart data={MONTHS} xKey="month" series={SERIES} stacked />,
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-area").length).toBe(2);
    });
  },
};

export const StackedBarRenders: Story = {
  render: () => <BarChart data={MONTHS} xKey="month" series={SERIES} stacked />,
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-bar").length).toBe(2);
    });
  },
};

export const ComposedRenders: Story = {
  render: () => (
    <ComposedChart
      data={MONTHS}
      xKey="month"
      series={[
        { key: "outbound", label: "Orders", type: "bar" },
        { key: "fillRate", label: "Fill rate", type: "line", axis: "right" },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-bar").length).toBe(1);
      expect(canvasElement.querySelectorAll(".recharts-line").length).toBe(1);
      expect(canvasElement.querySelectorAll(".recharts-yAxis").length).toBe(2);
    });
  },
};

export const DonutCentreLabel: Story = {
  render: () => (
    <PieChart data={MODES} nameKey="mode" valueKey="spend" innerRadius={64} centerLabel="Total spend" />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitForSvg(canvasElement);
    expect(canvas.getByText("Total spend")).toBeInTheDocument();
    expect(canvas.getByText("100")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Air" }));
    await waitFor(() => {
      expect(canvas.getByText("80")).toBeInTheDocument();
    });
  },
};

export const RadarRenders: Story = {
  render: () => (
    <RadarChart
      data={[
        { metric: "Quality", a: 90, b: 70 },
        { metric: "Delivery", a: 80, b: 85 },
        { metric: "Cost", a: 70, b: 90 },
      ]}
      angleKey="metric"
      series={[
        { key: "a", label: "Supplier A" },
        { key: "b", label: "Supplier B" },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    await waitFor(() => {
      expect(canvasElement.querySelectorAll(".recharts-radar").length).toBe(2);
    });
  },
};

export const DarkTheme: Story = {
  render: () => <BarChart data={MONTHS} xKey="month" series={SERIES} theme="dark" />,
  play: async ({ canvasElement }) => {
    await waitForSvg(canvasElement);
    const frame = canvasElement.querySelector<HTMLElement>(".cht")!;
    expect(frame).toHaveAttribute("data-theme", "dark");
    expect(getComputedStyle(frame).backgroundColor).toBe("rgb(28, 33, 54)");
  },
};
