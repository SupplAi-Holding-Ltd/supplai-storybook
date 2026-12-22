import React, { useState } from "react";
import { Map } from "@meistericons/react";
import { Avatar } from "./Avatars.mdx";
import { Badge } from "./Badges.mdx";
import { LivePlayground } from "./LivePlayground";
import type { HoverCardAlign, HoverCardSide } from "./HoverCard";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./HoverCard";

export {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  type HoverCardAlign,
  type HoverCardContentProps,
  type HoverCardProps,
  type HoverCardSide,
} from "./HoverCard";

/* ── Shared bits ──────────────────────────────────────────────────────── */

export const HOVER_CARD_CODE = `// Hover Card · supplai Design System
import { HoverCard, HoverCardTrigger, HoverCardContent } from './HoverCard';

<HoverCard openDelay={200} closeDelay={200}>
  <HoverCardTrigger asChild>
    <a href="#profile" className="hc-link">@alex</a>
  </HoverCardTrigger>
  <HoverCardContent side="bottom" align="center">
    <p className="hc-title">Alex Morgan</p>
    <p className="hc-desc">Product designer · Auckland</p>
  </HoverCardContent>
</HoverCard>

// Built on @radix-ui/react-hover-card · openDelay / closeDelay / side / align / open
`;

function DemoShell({
  children,
  tall,
  note,
}: {
  children: React.ReactNode;
  tall?: boolean;
  note?: string;
}) {
  return (
    <div className={`hc-demo${tall ? " hc-demo--tall" : ""}`}>
      {children}
      {note ? <p className="hc-note">{note}</p> : null}
    </div>
  );
}

/* ── Demos ────────────────────────────────────────────────────────────── */

export type HoverCardExample =
  | "basic"
  | "profile"
  | "avatar"
  | "link-preview"
  | "rich-content"
  | "with-action"
  | "long-content";

const HOVER_EXAMPLES: { id: HoverCardExample; label: string }[] = [
  { id: "basic", label: "Basic" },
  { id: "profile", label: "Profile Preview" },
  { id: "avatar", label: "Avatar Trigger" },
  { id: "link-preview", label: "Link Preview" },
  { id: "rich-content", label: "Rich Content" },
  { id: "with-action", label: "With Action" },
  { id: "long-content", label: "Long Content" },
];

type ExampleOpts = {
  side?: HoverCardSide;
  align?: HoverCardAlign;
  openDelay?: number;
  closeDelay?: number;
};

export function HoverCardPlayground() {
  const [example, setExample] = useState<HoverCardExample>("profile");
  const [side, setSide] = useState<HoverCardSide>("bottom");
  const [align, setAlign] = useState<HoverCardAlign>("center");
  const [openDelay, setOpenDelay] = useState(200);
  const opts = { side, align, openDelay, closeDelay: 200 };

  return (
    <LivePlayground
      groups={[
        {
          label: "Example",
          value: example,
          options: HOVER_EXAMPLES,
          onChange: (id) => setExample(id as HoverCardExample),
        },
        {
          label: "Side",
          value: side,
          options: [
            { id: "top", label: "Top" },
            { id: "right", label: "Right" },
            { id: "bottom", label: "Bottom" },
            { id: "left", label: "Left" },
          ],
          onChange: (id) => setSide(id as HoverCardSide),
        },
        {
          label: "Align",
          value: align,
          options: [
            { id: "start", label: "Start" },
            { id: "center", label: "Center" },
            { id: "end", label: "End" },
          ],
          onChange: (id) => setAlign(id as HoverCardAlign),
        },
        {
          label: "Open delay",
          value: String(openDelay),
          options: [0, 200, 500, 700].map((delay) => ({ id: String(delay), label: `${delay} ms` })),
          onChange: (id) => setOpenDelay(Number(id)),
        },
      ]}
    >
      <HoverCardExampleView example={example} {...opts} />
    </LivePlayground>
  );
}

export function HoverCardExampleView({
  example,
  ...opts
}: ExampleOpts & { example: HoverCardExample }) {
  if (example === "basic") return <BasicDemo {...opts} />;
  if (example === "avatar") return <AvatarTriggerDemo {...opts} />;
  if (example === "link-preview") return <LinkPreviewDemo {...opts} />;
  if (example === "rich-content") return <RichContentDemo {...opts} />;
  if (example === "with-action") return <WithActionDemo {...opts} />;
  if (example === "long-content") return <LongContentDemo {...opts} />;
  return <ProfileDemo {...opts} />;
}

function timing(opts?: ExampleOpts) {
  return {
    side: opts?.side ?? "bottom",
    align: opts?.align ?? "center",
    openDelay: opts?.openDelay ?? 200,
    closeDelay: opts?.closeDelay ?? 200,
  };
}

export function BasicDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell note="Hover or focus the link. The card is extra context, not the only way to understand the trigger.">
      <HoverCard openDelay={place.openDelay} closeDelay={place.closeDelay}>
        <HoverCardTrigger asChild>
          <a href="#basic" className="hc-link" onClick={(e) => e.preventDefault()}>
            Hover me
          </a>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align}>
          <p className="hc-title">Additional context</p>
          <p className="hc-desc">Additional contextual information.</p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function DefaultDemo(opts?: ExampleOpts) {
  return <BasicDemo {...opts} />;
}

export function ProfileDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell tall>
      <HoverCard openDelay={place.openDelay} closeDelay={place.closeDelay}>
        <HoverCardTrigger asChild>
          <a href="#maya" className="hc-link" onClick={(e) => e.preventDefault()}>
            Maya Chen
          </a>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align} width={300}>
          <div className="hc-profile">
            <Avatar size={48} fallback="MC" alt="Maya Chen" bg="#4169E1" />
            <div className="hc-profile-body">
              <p className="hc-profile-name">Maya Chen</p>
              <p className="hc-profile-handle">Product Designer</p>
            </div>
          </div>
          <p className="hc-profile-bio">
            Designing tools that make complex workflows easier.
          </p>
          <p className="hc-place">
            <Map size={14} />
            Auckland, New Zealand
          </p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function AvatarTriggerDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell>
      <HoverCard openDelay={place.openDelay} closeDelay={place.closeDelay}>
        <HoverCardTrigger asChild>
          <button type="button" className="hc-avatar-trigger" aria-label="Maya Chen">
            <Avatar size={40} fallback="MC" alt="" bg="#4169E1" />
          </button>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align} width={260}>
          <div className="hc-profile">
            <Avatar size={40} fallback="MC" alt="" bg="#4169E1" />
            <div className="hc-profile-body">
              <p className="hc-profile-name">Maya Chen</p>
              <p className="hc-profile-handle">@mayachen</p>
              <p className="hc-profile-bio">Product Designer</p>
              <p className="hc-meta">1.2k followers</p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function LinkPreviewDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell tall>
      <HoverCard openDelay={place.openDelay} closeDelay={place.closeDelay}>
        <HoverCardTrigger asChild>
          <a href="https://design.company.com/guidelines" className="hc-link">
            Design System Guidelines
          </a>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align} width={300}>
          <p className="hc-title">Design System Guidelines</p>
          <p className="hc-desc">
            Standards and principles for building consistent product interfaces.
          </p>
          <p className="hc-meta">design.company.com</p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function RichContentDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell tall>
      <HoverCard openDelay={place.openDelay} closeDelay={place.closeDelay}>
        <HoverCardTrigger asChild>
          <a href="#atlas" className="hc-link" onClick={(e) => e.preventDefault()}>
            Project Atlas
          </a>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align} width={300}>
          <div className="hc-row">
            <p className="hc-title">Project Atlas</p>
            <Badge variant="soft" color="success" size={20}>Active</Badge>
          </div>
          <p className="hc-desc">Product redesign initiative</p>
          <div className="hc-faces" aria-hidden="true">
            <Avatar size={28} fallback="MC" alt="" bg="#4169E1" />
            <Avatar size={28} fallback="NW" alt="" bg="#4CA1AC" />
            <Avatar size={28} fallback="AL" alt="" bg="#519E8A" />
          </div>
          <p className="hc-meta">8 team members</p>
          <p className="hc-meta">Updated 12 minutes ago</p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function WithActionDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell tall note="One link only. Use a Popover when the card needs several controls.">
      <HoverCard openDelay={place.openDelay} closeDelay={Math.max(place.closeDelay, 300)}>
        <HoverCardTrigger asChild>
          <a href="#maya" className="hc-link" onClick={(e) => e.preventDefault()}>
            Maya Chen
          </a>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align} width={280}>
          <div className="hc-profile">
            <Avatar size={40} fallback="MC" alt="" bg="#4169E1" />
            <div className="hc-profile-body">
              <p className="hc-profile-name">Maya Chen</p>
              <p className="hc-profile-handle">Product Designer</p>
            </div>
          </div>
          <p className="hc-desc">maya@company.com</p>
          <p className="hc-actions">
            <a className="hc-link" href="#profile">
              View profile →
            </a>
          </p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function LongContentDemo(opts?: ExampleOpts) {
  const place = timing(opts);
  return (
    <DemoShell tall note="Width stays capped. Text wraps instead of stretching the panel.">
      <HoverCard openDelay={place.openDelay} closeDelay={place.closeDelay}>
        <HoverCardTrigger asChild>
          <a href="#notes" className="hc-link" onClick={(e) => e.preventDefault()}>
            Release notes
          </a>
        </HoverCardTrigger>
        <HoverCardContent side={place.side} align={place.align} width={320}>
          <p className="hc-title">What changed this week</p>
          <p className="hc-desc">
            Shipment exceptions now group by lane, customs holds show the document that is missing,
            and the workspace search includes people, pages, and recent commands in one list. Long
            names wrap inside the panel instead of widening it past the viewport.
          </p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function PositioningDemo() {
  return (
    <DemoShell tall note="Triggers sit on the edges. The card flips or shifts when there is no room.">
      <div className="hc-edges">
        <span className="hc-edge hc-edge--top">
          <EdgeCard side="top" label="Top edge" />
        </span>
        <span className="hc-edge hc-edge--right">
          <EdgeCard side="right" label="Right edge" />
        </span>
        <span className="hc-edge hc-edge--bottom">
          <EdgeCard side="bottom" label="Bottom edge" />
        </span>
        <span className="hc-edge hc-edge--left">
          <EdgeCard side="left" label="Left edge" />
        </span>
      </div>
    </DemoShell>
  );
}

function EdgeCard({ side, label }: { side: HoverCardSide; label: string }) {
  return (
    <HoverCard openDelay={100} closeDelay={150}>
      <HoverCardTrigger asChild>
        <button type="button" className="hc-link">{label}</button>
      </HoverCardTrigger>
      <HoverCardContent side={side}>
        <p className="hc-title">{label}</p>
        <p className="hc-desc">Preferred side is {side}. Collision padding keeps it on screen.</p>
      </HoverCardContent>
    </HoverCard>
  );
}

export function ClickableLinksDemo() {
  return (
    <DemoShell
      tall
      note="Move into the card and activate a link — closeDelay keeps it open. Prefer Popover for forms or persistent UI."
    >
      <HoverCard closeDelay={400}>
        <HoverCardTrigger asChild>
          <button type="button" className="hc-link">
            Related resources
          </button>
        </HoverCardTrigger>
        <HoverCardContent width={280}>
          <p className="hc-title">Related resources</p>
          <p className="hc-desc">Links stay reachable while the pointer is over the card.</p>
          <div className="hc-actions">
            <a
              className="hc-btn hc-btn--primary"
              href="https://example.com/api"
              target="_blank"
              rel="noreferrer"
            >
              API docs
            </a>
            <a
              className="hc-btn"
              href="https://example.com/changelog"
              target="_blank"
              rel="noreferrer"
            >
              Changelog
            </a>
          </div>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function PlacementDemo() {
  const sides: HoverCardSide[] = ["top", "right", "bottom", "left"];
  return (
    <DemoShell tall>
      {sides.map((side) => (
        <HoverCard key={side}>
          <HoverCardTrigger asChild>
            <button type="button" className="hc-link">
              {side}
            </button>
          </HoverCardTrigger>
          <HoverCardContent side={side}>
            <p className="hc-title">Side: {side}</p>
            <p className="hc-desc">Collision handling flips when space runs out.</p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </DemoShell>
  );
}

export function AlignmentDemo() {
  const aligns: HoverCardAlign[] = ["start", "center", "end"];
  return (
    <DemoShell tall>
      {aligns.map((align) => (
        <HoverCard key={align}>
          <HoverCardTrigger asChild>
            <button type="button" className="hc-link">
              align {align}
            </button>
          </HoverCardTrigger>
          <HoverCardContent side="bottom" align={align} width={220}>
            <p className="hc-title">Align {align}</p>
            <p className="hc-desc">Relative to the trigger edge.</p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </DemoShell>
  );
}

export function OpenDelayDemo() {
  return (
    <DemoShell note="Compare timing — rapid sweeps should not flash every card.">
      {[
        { d: 0, label: "Immediate (0ms)" },
        { d: 200, label: "Short (200ms)" },
        { d: 700, label: "Long (700ms)" },
      ].map(({ d, label }) => (
        <HoverCard key={d} openDelay={d} closeDelay={100}>
          <HoverCardTrigger asChild>
            <button type="button" className="hc-link">
              {label}
            </button>
          </HoverCardTrigger>
          <HoverCardContent>
            <p className="hc-title">openDelay={d}</p>
            <p className="hc-desc">Real delay from Radix Hover Card.</p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </DemoShell>
  );
}

export function CloseDelayDemo() {
  return (
    <DemoShell note="Higher closeDelay makes it easier to reach the card from the trigger.">
      {[
        { d: 0, label: "Close 0ms" },
        { d: 200, label: "Close 200ms" },
        { d: 500, label: "Close 500ms" },
      ].map(({ d, label }) => (
        <HoverCard key={d} openDelay={100} closeDelay={d}>
          <HoverCardTrigger asChild>
            <button type="button" className="hc-link">
              {label}
            </button>
          </HoverCardTrigger>
          <HoverCardContent>
            <p className="hc-title">closeDelay={d}</p>
            <p className="hc-desc">Move into this card before it disappears.</p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </DemoShell>
  );
}

export function CustomWidthDemo() {
  return (
    <DemoShell>
      <HoverCard>
        <HoverCardTrigger asChild>
          <button type="button" className="hc-link">
            Narrow (240px)
          </button>
        </HoverCardTrigger>
        <HoverCardContent width={240}>
          <p className="hc-title">Narrow card</p>
          <p className="hc-desc">Uses --hc-width with max-width clamp for small viewports.</p>
        </HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger asChild>
          <button type="button" className="hc-link">
            Wide (360px)
          </button>
        </HoverCardTrigger>
        <HoverCardContent width={360}>
          <p className="hc-title">Wide card</p>
          <p className="hc-desc">
            More room for metadata, avatars, and short paragraphs without feeling like a dialog.
          </p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function ControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
    <DemoShell>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <HoverCard open={open} onOpenChange={setOpen} openDelay={0} closeDelay={100}>
          <HoverCardTrigger asChild>
            <button type="button" className="hc-link">
              Controlled trigger
            </button>
          </HoverCardTrigger>
          <HoverCardContent>
            <p className="hc-title">Controlled</p>
            <p className="hc-desc">Parent owns open / onOpenChange.</p>
          </HoverCardContent>
        </HoverCard>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button type="button" className="hc-btn" onClick={() => setOpen(true)}>
            Open
          </button>
          <button type="button" className="hc-btn" onClick={() => setOpen(false)}>
            Close
          </button>
          <span className="hc-state">open: {String(open)}</span>
        </div>
      </div>
    </DemoShell>
  );
}

export function DisabledDemo() {
  return (
    <DemoShell note="Disabled trigger is not wrapped in HoverCardTrigger — it cannot open.">
      <span className="hc-link hc-link--disabled" aria-disabled="true">
        Unavailable profile
      </span>
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#ok" className="hc-link" onClick={(e) => e.preventDefault()}>
            Available profile
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <p className="hc-title">Available</p>
          <p className="hc-desc">This one opens normally.</p>
        </HoverCardContent>
      </HoverCard>
    </DemoShell>
  );
}

export function ScrollContainerDemo() {
  return (
    <div className="hc-demo hc-demo--scroll">
      <div className="hc-scroll-inner">
        <HoverCard>
          <HoverCardTrigger asChild>
            <button type="button" className="hc-link">
              Hover inside scroll area
            </button>
          </HoverCardTrigger>
          <HoverCardContent>
            <p className="hc-title">Portaled content</p>
            <p className="hc-desc">
              Rendered in a portal so it is not clipped by overflow:auto. Scroll the box and
              reopen near edges to see collision handling.
            </p>
          </HoverCardContent>
        </HoverCard>
      </div>
    </div>
  );
}

export function CombinedDemo() {
  return <HoverCardPlayground />;
}

export function CompareDemo() {
  return (
    <div className="hc-compare">
      <div className="hc-compare-card">
        <h3>Tooltip</h3>
        <p>Brief label or hint — no interactive content. Keep under ~60 characters.</p>
      </div>
      <div className="hc-compare-card">
        <h3>Hover Card</h3>
        <p>Richer previews (profiles, links). Pointer can move into the card; not for forms.</p>
      </div>
      <div className="hc-compare-card">
        <h3>Popover</h3>
        <p>Click-activated, persistent UI — menus, filters, short forms.</p>
      </div>
    </div>
  );
}

export function SpecsDemo() {
  return (
    <div className="hc-specs-grid">
      <div className="hc-spec-card">
        <span className="hc-spec-label">Surface</span>
        <span className="hc-spec-value">#FFFFFF · 12px</span>
      </div>
      <div className="hc-spec-card">
        <span className="hc-spec-label">Shadow</span>
        <span className="hc-spec-value">Floating menu elevation</span>
      </div>
      <div className="hc-spec-card">
        <span className="hc-spec-label">Default width</span>
        <span className="hc-spec-value">280px</span>
      </div>
      <div className="hc-spec-card">
        <span className="hc-spec-label">Offset</span>
        <span className="hc-spec-value">8px</span>
      </div>
      <div className="hc-spec-card">
        <span className="hc-spec-label">Delays</span>
        <span className="hc-spec-value">open/close 200ms</span>
      </div>
      <div className="hc-spec-card">
        <span className="hc-spec-label">Engine</span>
        <span className="hc-spec-value">Radix Hover Card</span>
      </div>
    </div>
  );
}
