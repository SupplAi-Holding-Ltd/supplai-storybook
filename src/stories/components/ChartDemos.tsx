import { useState } from "react";
import type { ReactNode } from "react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardHeading, CardTitle } from "./Cards";
import { Badge } from "./Badges.mdx";
import { CodePanel } from "./CodePanel";
import { LivePlayground } from "./LivePlayground";
import { AreaChart, BarChart, CHART_PALETTES, LineChart, PieChart } from "./Charts";
import type { ChartPalette, ChartTheme } from "./Charts";
import {
  CARRIER_DATA,
  CARRIER_SERIES,
  CATEGORY_DATA,
  CHART_TYPES,
  ChartExample,
  DOCK_DATA,
  DOCK_SERIES,
  FREIGHT_MODE_DATA,
  INVENTORY_DATA,
  INVENTORY_SERIES,
  OTIF_DATA,
  OTIF_SERIES,
  STATUS_DATA,
  STATUS_SERIES,
  chartCode,
  compact,
  currencyK,
  hours,
  percent,
} from "./ChartExamples";
import type { ChartType } from "./ChartExamples";

/* ── Layout helpers ───────────────────────────────────────────────────── */

type Delta = { value: string; tone: "success" | "warning" | "error" | "neutral" };

function ChartCard({
  title,
  description,
  delta,
  theme = "light",
  children,
}: {
  title: string;
  description: string;
  delta?: Delta;
  theme?: ChartTheme;
  children: ReactNode;
}) {
  return (
    <Card className={theme === "dark" ? "cht-card cht-card--dark" : "cht-card"}>
      <CardHeader>
        <CardHeading>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeading>
        {delta ? (
          <CardAction>
            <Badge size={20} color={delta.tone}>{delta.value}</Badge>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function Stage({ children, grid = false }: { children: ReactNode; grid?: boolean }) {
  return <div className={grid ? "sb-unstyled cht-stage cht-stage--grid" : "sb-unstyled cht-stage"}>{children}</div>;
}

function Example({ type, title, description, delta }: { type: ChartType; title: string; description: string; delta?: Delta }) {
  return (
    <CodePanel code={chartCode(type)} filename={`${CHART_TYPES[type].replace(" ", "")}Chart.tsx`} language="tsx">
      <Stage>
        <ChartCard title={title} description={description} delta={delta}>
          <ChartExample type={type} />
        </ChartCard>
      </Stage>
    </CodePanel>
  );
}

/* ── Playground ───────────────────────────────────────────────────────── */

const TYPE_IDS = Object.keys(CHART_TYPES) as ChartType[];

export function ChartPlayground() {
  const [type, setType] = useState<ChartType>("line");
  const [theme, setTheme] = useState<ChartTheme>("light");
  const [palette, setPalette] = useState<ChartPalette>("categorical");
  const [options, setOptions] = useState<string[]>(["grid", "legend", "tooltip"]);
  const has = (id: string) => options.includes(id);
  const toggle = (id: string) =>
    setOptions((prev) => (prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]));

  const settings = {
    theme,
    palette,
    showGrid: has("grid"),
    showLegend: has("legend"),
    showTooltip: has("tooltip"),
    showAxisLabels: has("labels"),
  };

  return (
    <CodePanel code={chartCode(type, settings)} filename="Chart.tsx" language="tsx">
      <LivePlayground
        groups={[
          {
            label: "Chart",
            value: type,
            options: TYPE_IDS.map((id) => ({ id, label: CHART_TYPES[id] })),
            onChange: (id) => setType(id as ChartType),
          },
          {
            label: "Theme",
            value: theme,
            options: [
              { id: "light", label: "Light" },
              { id: "dark", label: "Dark" },
            ],
            onChange: (id) => setTheme(id as ChartTheme),
          },
          {
            label: "Palette",
            value: palette,
            options: [
              { id: "categorical", label: "Categorical" },
              { id: "brand", label: "Brand" },
              { id: "semantic", label: "Semantic" },
            ],
            onChange: (id) => setPalette(id as ChartPalette),
          },
          {
            label: "Options",
            mode: "multi",
            value: options,
            options: [
              { id: "grid", label: "Grid" },
              { id: "legend", label: "Legend" },
              { id: "tooltip", label: "Tooltip" },
              { id: "labels", label: "Axis labels" },
            ],
            onChange: toggle,
          },
        ]}
      >
        <div className="sb-unstyled cht-play">
          <ChartExample key={type} type={type} {...settings} />
        </div>
      </LivePlayground>
    </CodePanel>
  );
}

/* ── Chart type sections ──────────────────────────────────────────────── */

export function LineDemo() {
  return (
    <Example
      type="line"
      title="OTIF performance"
      description="On-time and in-full delivery against the 95% service target."
      delta={{ value: "+1.9 pts", tone: "success" }}
    />
  );
}

export function AreaDemo() {
  return (
    <Example
      type="area"
      title="Inventory on hand"
      description="Units across distribution centres, last 12 weeks."
      delta={{ value: "34.4k units", tone: "neutral" }}
    />
  );
}

export function BarDemo() {
  return (
    <Example
      type="bar"
      title="Shipments by carrier"
      description="Quarter-on-quarter volume for contracted carriers."
      delta={{ value: "+9.8%", tone: "success" }}
    />
  );
}

export function StackedBarDemo() {
  return (
    <Example
      type="stacked-bar"
      title="Shipment status"
      description="Weekly outbound shipments by delivery status."
      delta={{ value: "12 exceptions", tone: "error" }}
    />
  );
}

export function PieDemo() {
  return (
    <Example
      type="pie"
      title="Freight spend by mode"
      description="Year-to-date spend across road, sea, air, and rail."
      delta={{ value: "$920k YTD", tone: "neutral" }}
    />
  );
}

export function DonutDemo() {
  return (
    <Example
      type="donut"
      title="SKUs by storage category"
      description="Active SKUs grouped by temperature and handling class."
    />
  );
}

export function ComposedDemo() {
  return (
    <Example
      type="composed"
      title="Demand vs fill rate"
      description="Orders against forecast, with fill rate on the right axis."
      delta={{ value: "Peak season", tone: "warning" }}
    />
  );
}

export function RadarDemo() {
  return (
    <Example
      type="radar"
      title="Supplier scorecard"
      description="Quarterly scores out of 100 across six criteria."
    />
  );
}

/* ── Variations ───────────────────────────────────────────────────────── */

export function HorizontalBarDemo() {
  return (
    <CodePanel
      filename="DockToStock.tsx"
      language="tsx"
      code={`<BarChart
  data={dockToStock}
  xKey="site"
  series={[{ key: "hours", label: "Dock-to-stock", format: (v) => \`\${v}h\` }]}
  valueFormatter={(v) => \`\${v}h\`}
  reference={{ y: 10 }}
  horizontal
  showLegend={false}
/>`}
    >
      <Stage>
        <ChartCard
          title="Dock-to-stock time"
          description="Average hours from trailer arrival to pickable stock."
          delta={{ value: "2 sites over SLA", tone: "warning" }}
        >
          <BarChart
            ariaLabel="Average dock-to-stock hours by site"
            data={DOCK_DATA}
            xKey="site"
            series={DOCK_SERIES}
            valueFormatter={hours}
            horizontal
            showLegend={false}
            height={240}
          />
        </ChartCard>
      </Stage>
    </CodePanel>
  );
}

export function InteractiveDemo() {
  return (
    <Stage>
      <ChartCard title="Inventory on hand" description="Hover a legend item to focus it. Click to hide or show it.">
        <AreaChart
          ariaLabel="Inventory on hand by distribution centre"
          data={INVENTORY_DATA}
          xKey="week"
          series={INVENTORY_SERIES}
          valueFormatter={compact}
        />
      </ChartCard>
    </Stage>
  );
}

export function DarkThemeDemo() {
  return (
    <CodePanel
      filename="DarkChart.tsx"
      language="tsx"
      code={`<BarChart data={shipmentStatus} xKey="week" series={statusSeries} stacked theme="dark" />`}
    >
      <Stage grid>
        <BarChart
          theme="dark"
          ariaLabel="Shipment status by week, dark theme"
          data={STATUS_DATA}
          xKey="week"
          series={STATUS_SERIES}
          stacked
          height={240}
        />
        <PieChart
          theme="dark"
          ariaLabel="Active SKUs by storage category, dark theme"
          data={CATEGORY_DATA}
          nameKey="category"
          valueKey="skus"
          innerRadius="58%"
          centerLabel="Active SKUs"
          height={240}
        />
      </Stage>
    </CodePanel>
  );
}

export function PalettesDemo() {
  const palettes: ChartPalette[] = ["categorical", "brand", "semantic"];
  return (
    <Stage grid>
      {palettes.map((palette) => (
        <ChartCard key={palette} title={palette[0].toUpperCase() + palette.slice(1)} description={paletteNote[palette]}>
          <div className="cht-swatches" aria-hidden="true">
            {CHART_PALETTES[palette].map((hex) => (
              <span key={hex} style={{ background: hex }} title={hex} />
            ))}
          </div>
          <BarChart
            ariaLabel={`Shipments by carrier, ${palette} palette`}
            palette={palette}
            data={CARRIER_DATA.slice(0, 4)}
            xKey="carrier"
            series={CARRIER_SERIES}
            valueFormatter={compact}
            showLegend={false}
            height={180}
          />
        </ChartCard>
      ))}
    </Stage>
  );
}

const paletteNote: Record<ChartPalette, string> = {
  categorical: "Default. Distinct hues for unrelated series.",
  brand: "Blue scale for ordered or related series.",
  semantic: "Success, brand, warning, error, neutral.",
};

export function DashboardDemo() {
  return (
    <Stage grid>
      <ChartCard title="OTIF" description="Last 12 months" delta={{ value: "96.8%", tone: "success" }}>
        <LineChart
          ariaLabel="On-time delivery trend"
          data={OTIF_DATA}
          xKey="month"
          series={OTIF_SERIES.slice(0, 1)}
          yDomain={[85, 100]}
          valueFormatter={percent}
          showLegend={false}
          height={160}
        />
      </ChartCard>
      <ChartCard title="Freight spend" description="Year to date" delta={{ value: "$920k", tone: "neutral" }}>
        <PieChart
          ariaLabel="Freight spend by transport mode"
          data={FREIGHT_MODE_DATA}
          nameKey="mode"
          valueKey="spend"
          innerRadius="62%"
          centerValue="$920k"
          valueFormatter={currencyK}
          height={160}
        />
      </ChartCard>
      <ChartCard title="Shipment status" description="Last 6 weeks" delta={{ value: "12 exceptions", tone: "error" }}>
        <BarChart
          ariaLabel="Shipment status by week"
          data={STATUS_DATA}
          xKey="week"
          series={STATUS_SERIES}
          stacked
          showLegend={false}
          height={160}
        />
      </ChartCard>
    </Stage>
  );
}

/* ── Specs ────────────────────────────────────────────────────────────── */

export function SpecsDemo() {
  const rows = [
    ["Axis ticks", "12px Manrope · #64748B"],
    ["Gridlines", "1px dashed 3 3 · #E2E8F0"],
    ["Line stroke", "2px · active dot 5px"],
    ["Bar radius", "4px top · max 28px wide"],
    ["Legend", "12px / 600 · 8px swatch"],
    ["Tooltip", "8px radius · 1px #E2E8F0"],
    ["Default height", "280px · width fills parent"],
    ["Dark surface", "#1C2136 · tooltip #0D0F13"],
    ["Hover focus", "Others dim to 20%"],
  ];
  return (
    <div className="cht-specs">
      {rows.map(([label, value]) => (
        <div key={label} className="cht-spec-card">
          <span className="cht-spec-label">{label}</span>
          <span className="cht-spec-value">{value}</span>
        </div>
      ))}
    </div>
  );
}
