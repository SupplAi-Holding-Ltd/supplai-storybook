/* eslint-disable react-refresh/only-export-components -- chart primitives + tokens */
import { useId, useState, useSyncExternalStore } from "react";
import type { ReactElement, ReactNode } from "react";
import {
  Area,
  AreaChart as RAreaChart,
  Bar,
  BarChart as RBarChart,
  CartesianGrid,
  Cell,
  ComposedChart as RComposedChart,
  Line,
  LineChart as RLineChart,
  Pie,
  PieChart as RPieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RRadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AxisDomain } from "recharts";
import "./Charts.css";

/* ── Tokens ───────────────────────────────────────────────────────────── */

export type ChartTheme = "light" | "dark";
export type ChartPalette = "categorical" | "brand" | "semantic";
export type ChartCurve = "monotone" | "linear" | "step";
export type ChartDatum = Record<string, string | number>;
export type ValueFormatter = (value: number) => string;

export type ChartSeries = {
  key: string;
  label: string;
  /** Overrides the palette colour for this series. */
  color?: string;
  /** Composed charts only. */
  type?: "bar" | "line" | "area";
  /** Composed charts only — plots against the right-hand axis. */
  axis?: "left" | "right";
  /** Dashed stroke, e.g. a target or forecast line. */
  dashed?: boolean;
  /** Formats this series in the tooltip (and the right axis when `axis="right"`). */
  format?: ValueFormatter;
};

export const CHART_PALETTES: Record<ChartPalette, string[]> = {
  categorical: ["#4169E1", "#519E8A", "#FF9F05", "#4CA1AC", "#D13145", "#8DA5ED", "#475569"],
  brand: ["#203AA2", "#4169E1", "#6787E7", "#8DA5ED", "#B3C3F3", "#D9E1F9"],
  semantic: ["#519E8A", "#4169E1", "#FF9F05", "#D13145", "#64748B"],
};

export const CHART_THEMES = {
  light: {
    surface: "#FFFFFF",
    muted: "#64748B",
    grid: "#E2E8F0",
    axis: "#CBD5E1",
    cursor: "#F1F5F9",
  },
  dark: {
    surface: "#1C2136",
    muted: "#94A3B8",
    grid: "rgba(148, 163, 184, 0.16)",
    axis: "#334155",
    cursor: "rgba(65, 105, 225, 0.14)",
  },
} as const;

export const formatNumber: ValueFormatter = (value) => value.toLocaleString("en-NZ");

const AXIS_FONT = { fontSize: 12, fontFamily: "Manrope, system-ui, sans-serif" };

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/* ── Series state (legend toggle + hover focus) ───────────────────────── */

type LegendItem = { key: string; label: string; color: string };

function useSeriesState<T extends { key: string; label: string; color?: string }>(
  series: T[],
  palette: ChartPalette,
) {
  const [hidden, setHidden] = useState<Set<string>>(() => new Set());
  const [active, setActive] = useState<string | null>(null);
  const colors = CHART_PALETTES[palette];
  const items = series.map((s, i) => ({ ...s, color: s.color ?? colors[i % colors.length] }));

  const toggle = (key: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else if (next.size < items.length - 1) next.add(key);
      return next;
    });

  const opacity = (key: string) => (active && active !== key ? 0.2 : 1);
  const visible = items.filter((item) => !hidden.has(item.key));

  return { items, visible, hidden, active, setActive, toggle, opacity };
}

/* ── Frame, legend, tooltip ───────────────────────────────────────────── */

export function ChartLegend({
  items,
  hidden,
  onToggle,
  onHover,
}: {
  items: LegendItem[];
  hidden: Set<string>;
  onToggle: (key: string) => void;
  onHover: (key: string | null) => void;
}) {
  return (
    <ul className="cht-legend">
      {items.map((item) => {
        const on = !hidden.has(item.key);
        return (
          <li key={item.key}>
            <button
              type="button"
              className="cht-legend-item"
              aria-pressed={on}
              onClick={() => onToggle(item.key)}
              onMouseEnter={() => onHover(on ? item.key : null)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(on ? item.key : null)}
              onBlur={() => onHover(null)}
            >
              <span className="cht-swatch" style={{ background: item.color }} aria-hidden="true" />
              {item.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

type TooltipEntry = {
  name?: unknown;
  value?: unknown;
  color?: string;
  dataKey?: unknown;
};

export function ChartTooltipContent({
  active,
  payload,
  label,
  items,
  formatter = formatNumber,
  total,
}: {
  active?: boolean;
  payload?: ReadonlyArray<TooltipEntry>;
  label?: unknown;
  items: Array<LegendItem & { format?: ValueFormatter }>;
  formatter?: ValueFormatter;
  /** Adds a share-of-total percentage (pie and donut). */
  total?: number;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="cht-tooltip">
      {label !== undefined && label !== null && label !== "" ? (
        <p className="cht-tooltip-label">{String(label)}</p>
      ) : null}
      <ul className="cht-tooltip-list">
        {payload.map((entry, index) => {
          const item = items.find((i) => i.key === entry.dataKey || i.label === entry.name);
          const value = Number(entry.value);
          const format = item?.format ?? formatter;
          return (
            <li key={`${String(entry.dataKey ?? entry.name)}-${index}`} className="cht-tooltip-row">
              <span className="cht-swatch" style={{ background: item?.color ?? entry.color }} aria-hidden="true" />
              <span className="cht-tooltip-name">{item?.label ?? String(entry.name ?? "")}</span>
              <span className="cht-tooltip-value">
                {format(value)}
                {total ? <span className="cht-tooltip-share"> · {Math.round((value / total) * 100)}%</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ChartFrame({
  theme = "light",
  height = 280,
  ariaLabel,
  className,
  legend,
  overlay,
  children,
}: {
  theme?: ChartTheme;
  height?: number;
  ariaLabel?: string;
  className?: string;
  legend?: ReactNode;
  overlay?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={cx("cht", className)} data-theme={theme} role="figure" aria-label={ariaLabel}>
      <div className="cht-plot" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children as ReactElement}
        </ResponsiveContainer>
        {overlay}
      </div>
      {legend}
    </div>
  );
}

/* ── Shared props ─────────────────────────────────────────────────────── */

type BaseProps = {
  /** Plot height in px. Width always fills the container. */
  height?: number;
  theme?: ChartTheme;
  palette?: ChartPalette;
  showLegend?: boolean;
  showTooltip?: boolean;
  /** Formats axis ticks and tooltip values. */
  valueFormatter?: ValueFormatter;
  /** Accessible name for the figure. */
  ariaLabel?: string;
  className?: string;
};

type CartesianProps = BaseProps & {
  data: ChartDatum[];
  /** Category key for the x axis. */
  xKey: string;
  series: ChartSeries[];
  showGrid?: boolean;
  xLabel?: string;
  yLabel?: string;
  /** Value axis range, e.g. [80, 100] for a percentage that never drops near 0. */
  yDomain?: AxisDomain;
  /** Dashed horizontal guide, e.g. a service-level target. */
  reference?: { y: number; label?: string };
};

function axisLabel(value: string | undefined, theme: ChartTheme, side: "x" | "y" | "right") {
  if (!value) return undefined;
  const fill = CHART_THEMES[theme].muted;
  if (side === "x") return { value, position: "insideBottom" as const, offset: -14, fill, ...AXIS_FONT };
  return {
    value,
    angle: side === "y" ? -90 : 90,
    position: side === "y" ? ("insideLeft" as const) : ("insideRight" as const),
    style: { textAnchor: "middle" as const },
    fill,
    ...AXIS_FONT,
  };
}

function cartesianChrome({
  theme,
  xKey,
  showGrid,
  xLabel,
  yLabel,
  valueFormatter,
  horizontal = false,
  rightSeries,
  rightLabel,
  reference,
  showTooltip,
  tooltipItems,
  cursor,
  yDomain,
  rightDomain,
  categoryWidth,
}: {
  theme: ChartTheme;
  rightDomain?: AxisDomain;
  categoryWidth?: number;
  xKey: string;
  showGrid: boolean;
  xLabel?: string;
  yLabel?: string;
  yDomain?: AxisDomain;
  valueFormatter: ValueFormatter;
  horizontal?: boolean;
  rightSeries?: ChartSeries;
  rightLabel?: string;
  reference?: { y: number; label?: string };
  showTooltip: boolean;
  tooltipItems: Array<LegendItem & { format?: ValueFormatter }>;
  cursor: "line" | "band";
}) {
  const t = CHART_THEMES[theme];
  const tick = { fill: t.muted, ...AXIS_FONT };
  const nodes: ReactNode[] = [];

  if (showGrid) {
    nodes.push(
      <CartesianGrid
        key="grid"
        stroke={t.grid}
        strokeDasharray="3 3"
        vertical={horizontal}
        horizontal={!horizontal}
      />,
    );
  }

  if (horizontal) {
    nodes.push(
      <XAxis
        key="x"
        type="number"
        domain={yDomain}
        tick={tick}
        tickLine={false}
        axisLine={false}
        tickFormatter={valueFormatter}
        label={axisLabel(xLabel, theme, "x")}
      />,
      <YAxis
        key="y"
        yAxisId="left"
        type="category"
        dataKey={xKey}
        width={categoryWidth}
        tick={tick}
        tickLine={false}
        axisLine={{ stroke: t.axis }}
        label={axisLabel(yLabel, theme, "y")}
      />,
    );
  } else {
    nodes.push(
      <XAxis
        key="x"
        dataKey={xKey}
        interval="preserveStartEnd"
        tick={tick}
        tickLine={false}
        axisLine={{ stroke: t.axis }}
        tickMargin={8}
        label={axisLabel(xLabel, theme, "x")}
      />,
      <YAxis
        key="y"
        yAxisId="left"
        width="auto"
        domain={yDomain}
        tick={tick}
        tickLine={false}
        axisLine={false}
        tickFormatter={valueFormatter}
        label={axisLabel(yLabel, theme, "y")}
      />,
    );
    if (rightSeries) {
      nodes.push(
        <YAxis
          key="y-right"
          yAxisId="right"
          orientation="right"
          width="auto"
          domain={rightDomain}
          tick={tick}
          tickLine={false}
          axisLine={false}
          tickFormatter={rightSeries.format ?? valueFormatter}
          label={axisLabel(rightLabel, theme, "right")}
        />,
      );
    }
  }

  if (reference) {
    nodes.push(
      <ReferenceLine
        key="ref"
        yAxisId="left"
        y={reference.y}
        stroke={t.muted}
        strokeDasharray="4 4"
        label={
          reference.label
            ? { value: reference.label, position: "insideTopRight", fill: t.muted, ...AXIS_FONT }
            : undefined
        }
      />,
    );
  }

  if (showTooltip) {
    nodes.push(
      <Tooltip
        key="tooltip"
        isAnimationActive={false}
        cursor={cursor === "band" ? { fill: t.cursor } : { stroke: t.axis, strokeDasharray: "4 4" }}
        content={(props) => (
          <ChartTooltipContent
            active={props.active}
            payload={props.payload}
            label={props.label}
            items={tooltipItems}
            formatter={valueFormatter}
          />
        )}
      />,
    );
  }

  return nodes;
}

function chartMargin(xLabel?: string, yLabel?: string, rightLabel?: string) {
  return { top: 12, right: rightLabel ? 16 : 8, bottom: xLabel ? 20 : 4, left: yLabel ? 12 : 0 };
}

/* ── Line ─────────────────────────────────────────────────────────────── */

export type LineChartProps = CartesianProps & {
  curve?: ChartCurve;
  showDots?: boolean;
};

export function LineChart({
  data,
  xKey,
  series,
  height,
  theme = "light",
  palette = "categorical",
  curve = "monotone",
  showDots = false,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  valueFormatter = formatNumber,
  xLabel,
  yLabel,
  yDomain,
  reference,
  ariaLabel,
  className,
}: LineChartProps) {
  const state = useSeriesState(series, palette);
  const reduced = useReducedMotion();
  const t = CHART_THEMES[theme];
  return (
    <ChartFrame
      theme={theme}
      height={height}
      ariaLabel={ariaLabel}
      className={className}
      legend={showLegend ? <ChartLegend items={state.items} hidden={state.hidden} onToggle={state.toggle} onHover={state.setActive} /> : null}
    >
      <RLineChart data={data} margin={chartMargin(xLabel, yLabel)}>
        {cartesianChrome({ theme, xKey, showGrid, xLabel, yLabel, yDomain, valueFormatter, reference, showTooltip, tooltipItems: state.items, cursor: "line" })}
        {state.visible.map((s) => (
          <Line
            key={s.key}
            yAxisId="left"
            type={curve}
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={2}
            strokeOpacity={state.opacity(s.key)}
            strokeDasharray={s.dashed ? "5 5" : undefined}
            dot={showDots ? { r: 3, strokeWidth: 2, fill: t.surface, stroke: s.color } : false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: t.surface, fill: s.color }}
            isAnimationActive={!reduced}
          />
        ))}
      </RLineChart>
    </ChartFrame>
  );
}

/* ── Area ─────────────────────────────────────────────────────────────── */

export type AreaChartProps = CartesianProps & {
  curve?: ChartCurve;
  stacked?: boolean;
};

export function AreaChart({
  data,
  xKey,
  series,
  height,
  theme = "light",
  palette = "categorical",
  curve = "monotone",
  stacked = false,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  valueFormatter = formatNumber,
  xLabel,
  yLabel,
  yDomain,
  reference,
  ariaLabel,
  className,
}: AreaChartProps) {
  const state = useSeriesState(series, palette);
  const reduced = useReducedMotion();
  const gradientId = useId().replace(/:/g, "");
  const t = CHART_THEMES[theme];
  return (
    <ChartFrame
      theme={theme}
      height={height}
      ariaLabel={ariaLabel}
      className={className}
      legend={showLegend ? <ChartLegend items={state.items} hidden={state.hidden} onToggle={state.toggle} onHover={state.setActive} /> : null}
    >
      <RAreaChart data={data} margin={chartMargin(xLabel, yLabel)}>
        <defs>
          {state.items.map((s) => (
            <linearGradient key={s.key} id={`${gradientId}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={stacked ? 0.55 : 0.28} />
              <stop offset="100%" stopColor={s.color} stopOpacity={stacked ? 0.2 : 0.02} />
            </linearGradient>
          ))}
        </defs>
        {cartesianChrome({ theme, xKey, showGrid, xLabel, yLabel, yDomain, valueFormatter, reference, showTooltip, tooltipItems: state.items, cursor: "line" })}
        {state.visible.map((s) => (
          <Area
            key={s.key}
            yAxisId="left"
            type={curve}
            dataKey={s.key}
            name={s.label}
            stackId={stacked ? "stack" : undefined}
            stroke={s.color}
            strokeWidth={2}
            strokeOpacity={state.opacity(s.key)}
            fill={`url(#${gradientId}-${s.key})`}
            fillOpacity={state.opacity(s.key)}
            activeDot={{ r: 5, strokeWidth: 2, stroke: t.surface, fill: s.color }}
            isAnimationActive={!reduced}
          />
        ))}
      </RAreaChart>
    </ChartFrame>
  );
}

/* ── Bar ──────────────────────────────────────────────────────────────── */

export type BarChartProps = CartesianProps & {
  stacked?: boolean;
  /** Bars grow left-to-right; categories sit on the y axis. */
  horizontal?: boolean;
};

function barRadius(horizontal: boolean, rounded: boolean): [number, number, number, number] {
  if (!rounded) return [0, 0, 0, 0];
  return horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0];
}

export function BarChart({
  data,
  xKey,
  series,
  height,
  theme = "light",
  palette = "categorical",
  stacked = false,
  horizontal = false,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  valueFormatter = formatNumber,
  xLabel,
  yLabel,
  yDomain,
  reference,
  ariaLabel,
  className,
}: BarChartProps) {
  const state = useSeriesState(series, palette);
  const reduced = useReducedMotion();
  const last = state.visible[state.visible.length - 1]?.key;
  const longest = Math.max(...data.map((row) => String(row[xKey]).length));
  const categoryWidth = horizontal ? Math.min(160, longest * 7 + 16) : undefined;
  return (
    <ChartFrame
      theme={theme}
      height={height}
      ariaLabel={ariaLabel}
      className={className}
      legend={showLegend ? <ChartLegend items={state.items} hidden={state.hidden} onToggle={state.toggle} onHover={state.setActive} /> : null}
    >
      <RBarChart
        data={data}
        layout={horizontal ? "vertical" : "horizontal"}
        margin={chartMargin(xLabel, yLabel)}
        barGap={4}
        barCategoryGap="24%"
      >
        {cartesianChrome({ theme, xKey, showGrid, xLabel, yLabel, yDomain, valueFormatter, horizontal, categoryWidth, reference, showTooltip, tooltipItems: state.items, cursor: "band" })}
        {state.visible.map((s) => (
          <Bar
            key={s.key}
            yAxisId="left"
            dataKey={s.key}
            name={s.label}
            stackId={stacked ? "stack" : undefined}
            fill={s.color}
            fillOpacity={state.opacity(s.key)}
            radius={barRadius(horizontal, !stacked || s.key === last)}
            maxBarSize={stacked ? 40 : 28}
            isAnimationActive={!reduced}
          />
        ))}
      </RBarChart>
    </ChartFrame>
  );
}

/* ── Composed ─────────────────────────────────────────────────────────── */

export type ComposedChartProps = CartesianProps & {
  curve?: ChartCurve;
  /** Label for the right-hand axis when any series uses `axis="right"`. */
  yRightLabel?: string;
  /** Right-hand axis range. */
  yRightDomain?: AxisDomain;
};

export function ComposedChart({
  data,
  xKey,
  series,
  height,
  theme = "light",
  palette = "categorical",
  curve = "monotone",
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  valueFormatter = formatNumber,
  xLabel,
  yLabel,
  yDomain,
  yRightLabel,
  yRightDomain,
  reference,
  ariaLabel,
  className,
}: ComposedChartProps) {
  const state = useSeriesState(series, palette);
  const reduced = useReducedMotion();
  const gradientId = useId().replace(/:/g, "");
  const t = CHART_THEMES[theme];
  const rightSeries = series.find((s) => s.axis === "right");
  return (
    <ChartFrame
      theme={theme}
      height={height}
      ariaLabel={ariaLabel}
      className={className}
      legend={showLegend ? <ChartLegend items={state.items} hidden={state.hidden} onToggle={state.toggle} onHover={state.setActive} /> : null}
    >
      <RComposedChart data={data} margin={chartMargin(xLabel, yLabel, yRightLabel)} barCategoryGap="28%">
        <defs>
          {state.items.map((s) => (
            <linearGradient key={s.key} id={`${gradientId}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        {cartesianChrome({
          theme,
          xKey,
          showGrid,
          xLabel,
          yLabel,
          yDomain,
          valueFormatter,
          rightSeries,
          rightLabel: yRightLabel,
          rightDomain: yRightDomain,
          reference,
          showTooltip,
          tooltipItems: state.items,
          cursor: "band",
        })}
        {state.visible.map((s) => {
          const axisId = s.axis === "right" ? "right" : "left";
          const common = { yAxisId: axisId, dataKey: s.key, name: s.label, isAnimationActive: !reduced };
          if (s.type === "line") {
            return (
              <Line
                key={s.key}
                {...common}
                type={curve}
                stroke={s.color}
                strokeWidth={2}
                strokeOpacity={state.opacity(s.key)}
                strokeDasharray={s.dashed ? "5 5" : undefined}
                dot={{ r: 3, strokeWidth: 2, fill: t.surface, stroke: s.color }}
                activeDot={{ r: 5, strokeWidth: 2, stroke: t.surface, fill: s.color }}
              />
            );
          }
          if (s.type === "area") {
            return (
              <Area
                key={s.key}
                {...common}
                type={curve}
                stroke={s.color}
                strokeWidth={2}
                strokeOpacity={state.opacity(s.key)}
                fill={`url(#${gradientId}-${s.key})`}
                fillOpacity={state.opacity(s.key)}
              />
            );
          }
          return (
            <Bar
              key={s.key}
              {...common}
              fill={s.color}
              fillOpacity={state.opacity(s.key)}
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          );
        })}
      </RComposedChart>
    </ChartFrame>
  );
}

/* ── Pie / Donut ──────────────────────────────────────────────────────── */

export type PieChartProps = BaseProps & {
  data: ChartDatum[];
  nameKey: string;
  valueKey: string;
  /** Set above 0 for a donut. Number (px) or percentage string. */
  innerRadius?: number | string;
  outerRadius?: number | string;
  /** Donut only — caption under the centre value. */
  centerLabel?: string;
  /** Donut only — overrides the computed total. */
  centerValue?: string;
};

export function PieChart({
  data,
  nameKey,
  valueKey,
  height,
  theme = "light",
  palette = "categorical",
  innerRadius = 0,
  outerRadius = "82%",
  centerLabel,
  centerValue,
  showLegend = true,
  showTooltip = true,
  valueFormatter = formatNumber,
  ariaLabel,
  className,
}: PieChartProps) {
  const slices = data.map((row) => ({ key: String(row[nameKey]), label: String(row[nameKey]) }));
  const state = useSeriesState(slices, palette);
  const reduced = useReducedMotion();
  const t = CHART_THEMES[theme];
  const rows = data.filter((row) => !state.hidden.has(String(row[nameKey])));
  const total = rows.reduce((sum, row) => sum + Number(row[valueKey]), 0);
  const donut = innerRadius !== 0;

  return (
    <ChartFrame
      theme={theme}
      height={height}
      ariaLabel={ariaLabel}
      className={className}
      legend={showLegend ? <ChartLegend items={state.items} hidden={state.hidden} onToggle={state.toggle} onHover={state.setActive} /> : null}
      overlay={
        donut ? (
          <div className="cht-center" aria-hidden={centerLabel ? undefined : true}>
            <span className="cht-center-value">{centerValue ?? valueFormatter(total)}</span>
            {centerLabel ? <span className="cht-center-label">{centerLabel}</span> : null}
          </div>
        ) : null
      }
    >
      <RPieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
        {showTooltip ? (
          <Tooltip
            isAnimationActive={false}
            content={(props) => (
              <ChartTooltipContent
                active={props.active}
                payload={props.payload}
                items={state.items}
                formatter={valueFormatter}
                total={total}
              />
            )}
          />
        ) : null}
        <Pie
          data={rows}
          dataKey={valueKey}
          nameKey={nameKey}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={donut ? 2 : 0}
          stroke={t.surface}
          strokeWidth={2}
          isAnimationActive={!reduced}
          onMouseLeave={() => state.setActive(null)}
        >
          {rows.map((row) => {
            const key = String(row[nameKey]);
            const color = state.items.find((item) => item.key === key)?.color;
            return (
              <Cell
                key={key}
                fill={color}
                fillOpacity={state.opacity(key)}
                onMouseEnter={() => state.setActive(key)}
              />
            );
          })}
        </Pie>
      </RPieChart>
    </ChartFrame>
  );
}

/* ── Radar ────────────────────────────────────────────────────────────── */

export type RadarChartProps = BaseProps & {
  data: ChartDatum[];
  /** Key for each spoke label. */
  angleKey: string;
  series: ChartSeries[];
  showGrid?: boolean;
  /** Fixed scale for every spoke, e.g. [0, 100] for scores. */
  domain?: [number, number];
};

export function RadarChart({
  data,
  angleKey,
  series,
  height,
  theme = "light",
  palette = "categorical",
  domain = [0, 100],
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  valueFormatter = formatNumber,
  ariaLabel,
  className,
}: RadarChartProps) {
  const state = useSeriesState(series, palette);
  const reduced = useReducedMotion();
  const t = CHART_THEMES[theme];
  return (
    <ChartFrame
      theme={theme}
      height={height}
      ariaLabel={ariaLabel}
      className={className}
      legend={showLegend ? <ChartLegend items={state.items} hidden={state.hidden} onToggle={state.toggle} onHover={state.setActive} /> : null}
    >
      <RRadarChart data={data} outerRadius="72%" margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
        {showGrid ? <PolarGrid stroke={t.grid} /> : null}
        <PolarAngleAxis dataKey={angleKey} tick={{ fill: t.muted, ...AXIS_FONT }} />
        <PolarRadiusAxis domain={domain} tick={false} axisLine={false} />
        {showTooltip ? (
          <Tooltip
            isAnimationActive={false}
            content={(props) => (
              <ChartTooltipContent
                active={props.active}
                payload={props.payload}
                label={props.label}
                items={state.items}
                formatter={valueFormatter}
              />
            )}
          />
        ) : null}
        {state.visible.map((s) => (
          <Radar
            key={s.key}
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={2}
            strokeOpacity={state.opacity(s.key)}
            fill={s.color}
            fillOpacity={state.active && state.active !== s.key ? 0.04 : 0.16}
            dot={{ r: 3, fill: s.color, strokeWidth: 0 }}
            isAnimationActive={!reduced}
          />
        ))}
      </RRadarChart>
    </ChartFrame>
  );
}
