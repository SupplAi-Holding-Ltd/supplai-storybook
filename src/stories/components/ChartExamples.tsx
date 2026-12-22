/* eslint-disable react-refresh/only-export-components -- sample data + example renderer */
import {
  AreaChart,
  BarChart,
  ComposedChart,
  LineChart,
  PieChart,
  RadarChart,
} from "./Charts";
import type { ChartPalette, ChartSeries, ChartTheme, ValueFormatter } from "./Charts";

/* ── Formatters ───────────────────────────────────────────────────────── */

export const percent: ValueFormatter = (v) => `${v}%`;
export const compact: ValueFormatter = (v) =>
  Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : String(v);
export const currencyK: ValueFormatter = (v) => `$${(v / 1000).toLocaleString("en-NZ")}k`;
export const hours: ValueFormatter = (v) => `${v}h`;

/* ── Supply chain sample data ─────────────────────────────────────────── */

export const OTIF_DATA = [
  { month: "Jan", onTime: 91.2, inFull: 94.8 },
  { month: "Feb", onTime: 92.6, inFull: 95.1 },
  { month: "Mar", onTime: 89.4, inFull: 93.7 },
  { month: "Apr", onTime: 93.1, inFull: 95.9 },
  { month: "May", onTime: 94.5, inFull: 96.2 },
  { month: "Jun", onTime: 92.8, inFull: 95.4 },
  { month: "Jul", onTime: 90.3, inFull: 94.1 },
  { month: "Aug", onTime: 93.9, inFull: 96.6 },
  { month: "Sep", onTime: 95.2, inFull: 97.0 },
  { month: "Oct", onTime: 96.1, inFull: 97.4 },
  { month: "Nov", onTime: 94.7, inFull: 96.8 },
  { month: "Dec", onTime: 96.8, inFull: 97.9 },
];

export const OTIF_SERIES: ChartSeries[] = [
  { key: "onTime", label: "On time" },
  { key: "inFull", label: "In full" },
];

export const INVENTORY_DATA = [
  { week: "W1", auckland: 12400, christchurch: 6800, sydney: 9200 },
  { week: "W2", auckland: 11800, christchurch: 7100, sydney: 9600 },
  { week: "W3", auckland: 13100, christchurch: 6900, sydney: 10100 },
  { week: "W4", auckland: 12600, christchurch: 7400, sydney: 9800 },
  { week: "W5", auckland: 14200, christchurch: 7800, sydney: 10600 },
  { week: "W6", auckland: 13700, christchurch: 7200, sydney: 11200 },
  { week: "W7", auckland: 12900, christchurch: 6600, sydney: 10900 },
  { week: "W8", auckland: 13800, christchurch: 7000, sydney: 11800 },
  { week: "W9", auckland: 14900, christchurch: 7600, sydney: 12300 },
  { week: "W10", auckland: 15400, christchurch: 8100, sydney: 12000 },
  { week: "W11", auckland: 14600, christchurch: 7900, sydney: 12700 },
  { week: "W12", auckland: 15800, christchurch: 8400, sydney: 13200 },
];

export const INVENTORY_SERIES: ChartSeries[] = [
  { key: "auckland", label: "Auckland DC" },
  { key: "christchurch", label: "Christchurch DC" },
  { key: "sydney", label: "Sydney DC" },
];

export const CARRIER_DATA = [
  { carrier: "Mainfreight", q3: 4820, q4: 5310 },
  { carrier: "NZ Post", q3: 3940, q4: 4480 },
  { carrier: "Toll", q3: 3120, q4: 2960 },
  { carrier: "DHL", q3: 2210, q4: 2640 },
  { carrier: "Freightways", q3: 1870, q4: 2050 },
];

export const CARRIER_SERIES: ChartSeries[] = [
  { key: "q3", label: "Q3 shipments" },
  { key: "q4", label: "Q4 shipments" },
];

export const DOCK_DATA = [
  { site: "Wiri DC", hours: 6.4 },
  { site: "Hamilton", hours: 8.1 },
  { site: "Christchurch", hours: 9.6 },
  { site: "Wellington", hours: 11.2 },
  { site: "Sydney", hours: 13.8 },
];

export const DOCK_SERIES: ChartSeries[] = [{ key: "hours", label: "Dock-to-stock", format: hours }];

export const STATUS_DATA = [
  { week: "W1", delivered: 812, inTransit: 164, delayed: 38, exception: 11 },
  { week: "W2", delivered: 846, inTransit: 172, delayed: 29, exception: 8 },
  { week: "W3", delivered: 790, inTransit: 188, delayed: 54, exception: 17 },
  { week: "W4", delivered: 884, inTransit: 156, delayed: 31, exception: 9 },
  { week: "W5", delivered: 902, inTransit: 149, delayed: 26, exception: 6 },
  { week: "W6", delivered: 871, inTransit: 177, delayed: 42, exception: 12 },
];

/** Status colours are fixed: success / brand / warning / error regardless of palette. */
export const STATUS_SERIES: ChartSeries[] = [
  { key: "delivered", label: "Delivered", color: "#519E8A" },
  { key: "inTransit", label: "In transit", color: "#4169E1" },
  { key: "delayed", label: "Delayed", color: "#FF9F05" },
  { key: "exception", label: "Exception", color: "#D13145" },
];

export const FREIGHT_MODE_DATA = [
  { mode: "Road", spend: 412000 },
  { mode: "Sea", spend: 286000 },
  { mode: "Air", spend: 158000 },
  { mode: "Rail", spend: 64000 },
];

export const CATEGORY_DATA = [
  { category: "Ambient", skus: 4820 },
  { category: "Chilled", skus: 2140 },
  { category: "Frozen", skus: 1260 },
  { category: "Hazardous", skus: 380 },
];

export const DEMAND_DATA = [
  { month: "Jul", orders: 18200, forecast: 17800, fillRate: 95.1 },
  { month: "Aug", orders: 19400, forecast: 19000, fillRate: 96.3 },
  { month: "Sep", orders: 21100, forecast: 20400, fillRate: 94.2 },
  { month: "Oct", orders: 22800, forecast: 22100, fillRate: 93.6 },
  { month: "Nov", orders: 26400, forecast: 25200, fillRate: 91.8 },
  { month: "Dec", orders: 29700, forecast: 28600, fillRate: 92.4 },
];

export const DEMAND_SERIES: ChartSeries[] = [
  { key: "orders", label: "Orders", type: "bar" },
  { key: "forecast", label: "Forecast", type: "line", dashed: true, color: "#94A3B8" },
  { key: "fillRate", label: "Fill rate", type: "line", axis: "right", color: "#519E8A", format: percent },
];

export const SUPPLIER_DATA = [
  { metric: "Quality", pacific: 94, southern: 82, harbour: 88 },
  { metric: "On-time", pacific: 88, southern: 93, harbour: 79 },
  { metric: "Cost", pacific: 72, southern: 85, harbour: 91 },
  { metric: "Lead time", pacific: 81, southern: 76, harbour: 68 },
  { metric: "Responsiveness", pacific: 90, southern: 71, harbour: 84 },
  { metric: "Compliance", pacific: 97, southern: 89, harbour: 92 },
];

export const SUPPLIER_SERIES: ChartSeries[] = [
  { key: "pacific", label: "Pacific Packaging" },
  { key: "southern", label: "Southern Steel" },
  { key: "harbour", label: "Harbour Plastics" },
];

/* ── Example renderer (playground + Controls) ─────────────────────────── */

export type ChartType = "line" | "area" | "bar" | "stacked-bar" | "pie" | "donut" | "composed" | "radar";

export const CHART_TYPES: Record<ChartType, string> = {
  line: "Line",
  area: "Area",
  bar: "Bar",
  "stacked-bar": "Stacked bar",
  pie: "Pie",
  donut: "Donut",
  composed: "Composed",
  radar: "Radar",
};

export type ChartExampleOptions = {
  type: ChartType;
  theme?: ChartTheme;
  palette?: ChartPalette;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  showAxisLabels?: boolean;
  height?: number;
};

export function ChartExample({
  type,
  theme = "light",
  palette = "categorical",
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  showAxisLabels = false,
  height = 280,
}: ChartExampleOptions) {
  const common = { theme, palette, showLegend, showTooltip, height };
  const cartesian = { ...common, showGrid };
  const labels = (x: string, y: string) => (showAxisLabels ? { xLabel: x, yLabel: y } : {});

  switch (type) {
    case "line":
      return (
        <LineChart
          {...cartesian}
          {...labels("Month", "OTIF (%)")}
          ariaLabel="On-time and in-full delivery by month"
          data={OTIF_DATA}
          xKey="month"
          series={OTIF_SERIES}
          yDomain={[85, 100]}
          valueFormatter={percent}
          reference={{ y: 95, label: "Target 95%" }}
          showDots
        />
      );
    case "area":
      return (
        <AreaChart
          {...cartesian}
          {...labels("Week", "Units on hand")}
          ariaLabel="Inventory on hand by distribution centre"
          data={INVENTORY_DATA}
          xKey="week"
          series={INVENTORY_SERIES}
          valueFormatter={compact}
          stacked
        />
      );
    case "bar":
      return (
        <BarChart
          {...cartesian}
          {...labels("Carrier", "Shipments")}
          ariaLabel="Shipments by carrier, Q3 and Q4"
          data={CARRIER_DATA}
          xKey="carrier"
          series={CARRIER_SERIES}
          valueFormatter={compact}
        />
      );
    case "stacked-bar":
      return (
        <BarChart
          {...cartesian}
          {...labels("Week", "Shipments")}
          ariaLabel="Shipment status by week"
          data={STATUS_DATA}
          xKey="week"
          series={STATUS_SERIES}
          stacked
        />
      );
    case "pie":
      return (
        <PieChart
          {...common}
          ariaLabel="Freight spend by transport mode"
          data={FREIGHT_MODE_DATA}
          nameKey="mode"
          valueKey="spend"
          valueFormatter={currencyK}
        />
      );
    case "donut":
      return (
        <PieChart
          {...common}
          ariaLabel="Active SKUs by storage category"
          data={CATEGORY_DATA}
          nameKey="category"
          valueKey="skus"
          innerRadius="58%"
          centerLabel="Active SKUs"
        />
      );
    case "composed":
      return (
        <ComposedChart
          {...cartesian}
          {...labels("Month", "Orders")}
          yRightLabel={showAxisLabels ? "Fill rate (%)" : undefined}
          yRightDomain={[80, 100]}
          ariaLabel="Orders, forecast, and fill rate by month"
          data={DEMAND_DATA}
          xKey="month"
          series={DEMAND_SERIES}
          valueFormatter={compact}
        />
      );
    case "radar":
      return (
        <RadarChart
          {...common}
          showGrid={showGrid}
          ariaLabel="Supplier scorecard"
          data={SUPPLIER_DATA}
          angleKey="metric"
          series={SUPPLIER_SERIES}
        />
      );
  }
}

/* ── Code snippets ────────────────────────────────────────────────────── */

const IMPORTS: Record<ChartType, string> = {
  line: "LineChart",
  area: "AreaChart",
  bar: "BarChart",
  "stacked-bar": "BarChart",
  pie: "PieChart",
  donut: "PieChart",
  composed: "ComposedChart",
  radar: "RadarChart",
};

const BODIES: Record<ChartType, string> = {
  line: `<LineChart
  data={otif}
  xKey="month"
  series={[
    { key: "onTime", label: "On time" },
    { key: "inFull", label: "In full" },
  ]}
  yDomain={[85, 100]}
  valueFormatter={(v) => \`\${v}%\`}
  reference={{ y: 95, label: "Target 95%" }}
  showDots`,
  area: `<AreaChart
  data={inventory}
  xKey="week"
  series={[
    { key: "auckland", label: "Auckland DC" },
    { key: "christchurch", label: "Christchurch DC" },
    { key: "sydney", label: "Sydney DC" },
  ]}
  stacked`,
  bar: `<BarChart
  data={carriers}
  xKey="carrier"
  series={[
    { key: "q3", label: "Q3 shipments" },
    { key: "q4", label: "Q4 shipments" },
  ]}`,
  "stacked-bar": `<BarChart
  data={shipmentStatus}
  xKey="week"
  series={[
    { key: "delivered", label: "Delivered", color: "#519E8A" },
    { key: "inTransit", label: "In transit", color: "#4169E1" },
    { key: "delayed", label: "Delayed", color: "#FF9F05" },
    { key: "exception", label: "Exception", color: "#D13145" },
  ]}
  stacked`,
  pie: `<PieChart
  data={freightSpend}
  nameKey="mode"
  valueKey="spend"
  valueFormatter={(v) => \`$\${v / 1000}k\`}`,
  donut: `<PieChart
  data={skusByCategory}
  nameKey="category"
  valueKey="skus"
  innerRadius="58%"
  centerLabel="Active SKUs"`,
  composed: `<ComposedChart
  data={demand}
  xKey="month"
  series={[
    { key: "orders", label: "Orders", type: "bar" },
    { key: "forecast", label: "Forecast", type: "line", dashed: true },
    { key: "fillRate", label: "Fill rate", type: "line", axis: "right" },
  ]}
  yRightDomain={[80, 100]}`,
  radar: `<RadarChart
  data={scorecard}
  angleKey="metric"
  series={[
    { key: "pacific", label: "Pacific Packaging" },
    { key: "southern", label: "Southern Steel" },
    { key: "harbour", label: "Harbour Plastics" },
  ]}`,
};

export function chartCode(type: ChartType, options: Omit<ChartExampleOptions, "type"> = {}) {
  const extra: string[] = [];
  if (options.theme === "dark") extra.push(`  theme="dark"`);
  if (options.palette && options.palette !== "categorical") extra.push(`  palette="${options.palette}"`);
  if (options.showGrid === false && type !== "pie" && type !== "donut") extra.push("  showGrid={false}");
  if (options.showLegend === false) extra.push("  showLegend={false}");
  if (options.showTooltip === false) extra.push("  showTooltip={false}");
  if (options.showAxisLabels && !["pie", "donut", "radar"].includes(type)) {
    extra.push(`  xLabel="…"`, `  yLabel="…"`);
  }
  return `// Chart · supplai Design System
import { ${IMPORTS[type]} } from "./Charts";

${BODIES[type]}${extra.length ? `\n${extra.join("\n")}` : ""}
/>
`;
}
