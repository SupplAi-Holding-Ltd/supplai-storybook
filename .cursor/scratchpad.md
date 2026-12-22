# Scratchpad — Radian-inspired DS upgrades

## Background and Motivation
Light Storybook sidebar (Radian-like) with Hugeicons for Foundation + Introduction; keep search/settings.

**New (Executor):** Build Stepper + Storybook docs. Functional reference = Radian Stepper; visuals = supplai tokens. No Stepper/Wizard exists. Custom React context (no new primitive lib). Composable API. Reuse Progress, Spinner, Button patterns, local form fields. Meta: `Components/Stepper`.

**Prior (awaiting verify):** Spinner docs page.

**New (Executor):** Charts page (`Components/Chart`) on Recharts. Reference = chart types + doc structure only; visuals = supplai tokens. Supply-chain data. Only new dependency: `recharts`.

## High-level Task Breakdown — Charts
1. [x] Install `recharts`; `npm audit` (prod deps).
2. [x] Tests first: `Chart.stories.tsx` (`Components/Chart/Tests`) — each chart renders an svg, legend toggles a series (`aria-pressed`), dark theme surface, donut centre label.
3. [x] Primitives in `Charts.tsx` + `Charts.css`: `ChartFrame`, `ChartTooltip`, `ChartLegend`, palettes (categorical/brand/semantic), themes (light/dark from Colors page dark surfaces), `LineChart`, `AreaChart`, `BarChart` (`stacked`, `layout`), `PieChart` (`innerRadius` → donut, centre label), `ComposedChart` (series `type` + right axis), `RadarChart`.
4. [x] Demos `ChartDemos.tsx`: supply-chain data, demo per type inside `Card`, `ChartPlayground` (LivePlayground chips + generated code), Specs.
5. [x] `ChartPlayground.stories.tsx` (real Storybook controls) + `Chart.mdx` (Docs).
6. [x] Run tests, lint, build-storybook, visual check in browser — **complete** (confirmed by user, 22 Dec 2026: "mark as complete for now").

### Success criteria
- 8 chart types render with shared tooltip/legend/grid/axis styling; legend toggle + hover dim; responsive width; light/dark themes; tests pass; build succeeds.

## High-level Task Breakdown — Stepper
1. [x] Implement Stepper primitives + CSS (H/V, states, controlled/uncontrolled).
2. [x] Demos: default, complete, controls, title, description, icons, progress, vertical, linear, form, loading, disabled, mobile, completion.
3. [x] `Stepper.mdx` + Specs (Accordion format) + API/a11y/guidelines.
4. [x] Lint + build-storybook; user verify.

### Success criteria
- Interactive Stepper with inactive/active/completed/loading/disabled; Progress sync; form validation; a11y (`aria-current`, completed labels); build succeeds.

## Project Status Board
- [x] Tasks 1–4
- [x] Task 5 — Light sidebar + Hugeicons
- [x] Banner docs page
- [ ] Accordion docs page — *awaiting manual verify*
- [ ] Accordion Introduction card
- [ ] Alert docs page — *awaiting manual verify*
- [ ] Badge docs page — *awaiting manual verify*
- [ ] Breadcrumb docs page — *awaiting manual verify*
- [ ] Calendar docs page — *awaiting manual verify*
- [ ] Checkbox docs page — *awaiting manual verify*
- [ ] Collapsible docs page — *awaiting manual verify*
- [ ] Context Menu docs page — *awaiting manual verify*
- [ ] Currency Input docs page — *awaiting manual verify*
- [ ] Drawer docs page — *awaiting manual verify*
- [ ] File Upload docs page — *awaiting manual verify*
- [ ] Hover Card docs page — *awaiting manual verify*
- [ ] OTP Field docs page — *awaiting manual verify*
- [ ] Pagination docs page — *awaiting manual verify*
- [ ] Phone Input docs page — *awaiting manual verify*
- [ ] Popover docs page — *awaiting manual verify*
- [ ] Progress docs page — *awaiting manual verify*
- [ ] Radio Group docs page — *awaiting manual verify*
- [ ] Select docs page — *awaiting manual verify*
- [ ] Skeleton docs page — *awaiting manual verify*
- [ ] Slider docs page — *awaiting manual verify*
- [ ] Spinner docs page — *awaiting manual verify*
- [ ] **Stepper docs page** — *awaiting manual verify*
- [x] **Chart docs page** — complete 22 Dec 2026 (user-confirmed; 18/18 tests, build OK; recharts 3.11.3, prod audit 0 vulns)

## Current Status / Progress Tracking
Executor — Button audit (awaiting manual verify):
- Kept existing API: `variant` filled/outlined/tonal/ghost, `intent`, `size` xs–xl, `label`, `leadingIcon`, `trailingIcon`, `iconOnly`, `fullWidth`, `type="button"`.
- Added `loading` (Spinner, stable width, activation blocked), `href` (anchor, no new Slot dependency), `className`, `ButtonGroup`.
- Legacy `size="small"` still maps to `sm` (Header).
- Docs expanded on the existing Button page: loading, link, group, badge, input pair, form submit, long label, hierarchy, a11y, API.
- Skipped pill, glossy, smooth, elevated, social, and app-store variants — not part of this system. Compact is `size="xs"`.
- Storybook build succeeded.

Planner — Chart complete (22 Dec 2026):
- Cross-check: Charts breakdown steps 1–6 all [x]; success criteria met (8 chart types, shared tooltip/legend/grid/axes, legend toggle + hover dim, responsive, light/dark, 18/18 tests, build succeeds).
- User confirmed "mark as complete for now". No existing components modified; only new dep is `recharts`. Nothing committed/pushed.

## Executor's Feedback or Assistance Requests
Please manually verify **Components → Button**:
1. Existing filled / outlined / tonal / ghost and intents still look the same
2. Live configurator Loading chip — label becomes “Saving…”, width stays put, click does nothing
3. Button group borders and focus ring
4. Badge counts, sign-in form (invalid email blocks submit)
5. Link buttons are anchors (`href`)
Confirm when OK.
Executor — Stepper (awaiting manual verify):
- Custom React-context Stepper (no new deps); composable API matching functional reference.
- Files: `Steppers.tsx`, `Steppers.css`, `Stepper.mdx` under **Components → Stepper**.
- Examples: default, complete, controls, title/description/icon, Progress sync, vertical, controlled/uncontrolled, linear/non-linear, disabled, loading (Spinner), error composition, multi-step form + validation, completion, compact mobile, dynamic, forceMount.
- Reuses Progress + Spinner; Previous/Next are Button composition; form uses local fields (no RHF).
- Storybook build succeeded.

## Executor's Feedback or Assistance Requests
**[Resolved — Planner marked Chart complete 22 Dec 2026, see above.]** Please manually verify **Components → Chart → Docs**:
1. Playground chips (type / theme / palette / options) and the Code tab updating
2. Each chart type: tooltip on hover, legend hover-dim and click-to-hide
3. Dark theme section; Palettes; Responsive dashboard at a narrow window
4. **Components → Chart → Playground** Storybook Controls panel
Confirm when OK so Planner can mark complete.

Please manually verify **Components → Stepper**:
1. Default / complete / control buttons / title / description / icon / Progress / vertical
2. Linear lock vs non-linear click; disabled Verification step
3. Loading demo (Spinner in indicator + status text)
4. Multi-step form: invalid email blocks Next; values persist on Previous
5. Compact mobile header + completion Finish flow
Confirm when OK so Planner can mark complete.

## Lessons
- Storybook has no official per-item icon API; use `sidebar.renderLabel` + hide default SVG with `:has(.sb-nav-label)` / `svg:not(.sb-nav-icon)`.
- Demo `*-btn:hover` light fills must exclude `*-btn--primary`, and primary needs its own `:hover` (darker blue + white text). Otherwise white labels become invisible on the light hover background.
- Prefer dark manager theme with original `supplailogo.svg`; light wordmark only if sidebar is light.
- Double icons = default docs glyph still visible — hide every SVG except `.sb-nav-icon`.
- In SB 10, `data-nodetype` lives on the LeafNode `<a>`, while `.sidebar-item` is the outer `LeafNodeStyleWrapper` div — selectors must target `a[data-nodetype='document']`, not `.sidebar-item[data-nodetype='document'] > a`.
- Manual time picker: closed by default; opens only on clock icon click. Dropdown uses Brand Blue — never leave it always-expanded, never use native OS `type=time` picker.
- Extract interactive demos to `.tsx` + `.css` (not MDX) to avoid Storybook JSX scope / spread issues.
- Nested `<label>` is invalid — use span-only checkbox (or `decorative`) when wrapping in card/menu labels.
- Do not mention Radian UI in user-facing Storybook descriptions; keep inspiration internal only.
- Unify docs page title/desc via `.storybook/global.css` `[class$="-header"]` rules with !important.
- Currency Input: prefer `Intl` + custom separators over `react-currency-input-field` when the project has no currency dependency; keep unformatted decimal strings for form values; use `bare` for select/external chrome.
- Drawer: use `vaul` for snap points / swipe / a11y; style panels with Modal tokens; isolate `shouldScaleBackground` with `[data-vaul-drawer-wrapper]` inside the demo so Storybook chrome is untouched; portals in the docs iframe do not cover the manager sidebar.
- File Upload: no dropzone lib needed for Storybook DS — composable context + native input; simulate progress locally and label it as demo; revoke object URLs on remove; validate accept/size/count on both picker and drop.
- Hover Card: use `@radix-ui/react-hover-card` for delays/collision/focus; style as white floating panel (like Context Menu), not dark Tooltip; disabled = omit Trigger wrapper, not a non-interactive Trigger child.
- OTP Field: use `@radix-ui/react-one-time-password-field`; length = number of Input children; keep value as string; wrap onComplete with dedupe; visual groups via margin, not nested wrappers that break Input collection.
- Pagination: no lib needed — `getPageItems` for ellipsis; keep UI 1-based; page-size changes should re-clamp current page from the first visible index; hide optional middle items under 640px.
- Popover: use `@radix-ui/react-popover`; style like Hover Card (white panel); default `modal={false}`; nested dialog demos use `modal`; emoji demos stay dependency-free (no frimousse/emoji-mart) unless product later requires them.
- Progress: use `@radix-ui/react-progress` with `translateX` indicator; sizes sm/md/lg = 4/6/8px (File Upload track = sm); indeterminate = `value={null}`; keep timers only in demos.
- Radio Group: use `@radix-ui/react-radio-group`; size inherits from root; Radio Cards via composition + `:has([data-state=checked])`; menu radios use Context Menu primitives, not form RadioGroup.
- Select: use `@radix-ui/react-select` with popper + portal; trigger heights sm/md/lg = 32/36/40 like Text Input; `indicator={null}` means default check; rich items need `textValue` for typeahead; keep secondary/`description` **outside** `ItemText` so Radix does not portal it into the fixed-height trigger.
- Skeleton: keep a single CSS pulse primitive; compositions live in stories; announce on a region (`aria-busy`), hide individual blocks; respect `prefers-reduced-motion`.
- Slider: use `@radix-ui/react-slider`; sizes align Progress track (4/6/8) with larger thumbs + hit padding; stepper/input/tooltip are composition; Tooltip package not ready — tip bubble uses Tooltips.mdx tokens.
- Specs cards: Accordion is the reference — 3-col grid, 8px radius, label 11px/700/0.06em/#94A3B8 uppercase, value 13px/600/#0F172A. Enforced globally via `.storybook/global.css` `[class*="-spec-*"]` rules.
- Spinner: SVG/CSS only (no animation libs); `currentColor`; semantic sizes; overlays/loading state stay in compositions; `announce={false}` when visible text already says loading; reduced-motion uses opacity pulse, not silence.
- Stepper: custom React context (no new Radix/lib); `completed || step < activeStep` for completed; `loading` only when active; linear lock via `disabled` on future steps (app-level); Progress/Previous-Next are composition; do not install react-hook-form solely to mirror reference.
- Command: `cmdk` for filter and keyboard; Dialog from the Radix dialog `cmdk` already depends on. Do not put TypeScript types in MDX. `useCommandHotkey` is one capture listener. Pass `finalFocusRef` when a button opens the palette, because preventing the dialog's open-focus skips Radix's default restore. Keep `vimBindings` false so Ctrl K stays the palette shortcut.
- Divider: 1px `var(--color-grey-300)` only. No margin, colour, or text props. Decorative defaults to `role="none"`; `decorative={false}` is `role="separator"`, with `aria-orientation="vertical"` only when vertical. Do not restyle Context Menu's own separator.
- Storybook compositions (Card, Command) use a story-only `example` arg and `control: { type: "select", labels }`. Do not add a production `variant` prop for documentation. Attach the MDX page with `<Meta of={Stories} name="Docs" />`, then `<Canvas of={Stories.Playground} />` and `<Controls of={Stories.Playground} />`. Hide the example control on the fixed stories. Divider only exposes the real `orientation` prop as an inline-radio.
- The overview people actually use is the in-preview chip bar (Button `bc-chip`, Alert `alp-chip`), not the Storybook Controls panel. Card, Command, and Divider overviews use `LivePlayground` inside `CodePanel`. Keep the later doc sections.
- Responsiveness/zoom: this repo has no SupplAI website, only the Storybook docs (user chose to apply it there). Browser zoom = smaller CSS viewport (1920/zoom). Audit with playwright-core against `iframe.html?id=<docs-id>&viewMode=docs`, subtracting ~300px for the manager sidebar. Wrappers with `overflow: hidden` around fixed-column grids/tables clip; use `overflow-x: auto; overflow-y: hidden`. Ignore `sr-only` and deliberate ellipsis/line-clamp demos as false positives.
- Playground chip bars are unified in `.storybook/global.css` (Alert reference: preview on top, hairline, rows of 11px uppercase #94A3B8 label at 88px + 12px pill chips). Page CSS lost to Storybook docs typography (labels rendered 16px), so the shared block uses `.sbdocs-content` + `!important`. A new playground must add its wrap/preview/controls/row/label/chip classes to those selector lists, or just use `LivePlayground`.
- Storybook docs typography (`.sbdocs p/dl/dt/dd/span`) leaks into MDX demos: extra p margins, italic dt, 16px text, oversized buttons. Wrap demo stages in `className="sb-unstyled ..."` (Storybook's built-in opt-out) instead of fighting with `!important`. Card page uses it on every `crd-stage` and the playground card.
- Charts: `recharts@3` (only new dep). Primitives in `Charts.tsx` (no `.mdx` imports, safe for Vitest + Controls stories); sample data + `ChartExample` + code strings in `ChartExamples.tsx`; Card/Badge demos in `ChartDemos.tsx`. Legend is our own HTML buttons (`aria-pressed`, hover dims others to 20%, last series can't be hidden) — not Recharts `Legend`. Theme colours go through a JS object (SVG presentation attrs don't reliably take `var()`); HTML parts (tooltip/legend/centre) use CSS vars on `.cht[data-theme]`. Use `yDomain`/`yRightDomain` for percentages or they look flat from 0. Horizontal bar category axis needs an explicit width (`width="auto"` clipped "Christchurch"). XAxis `interval="preserveStartEnd"` keeps the first category in narrow cards.
- MDX: text that starts on a new line inside `<p>` gets wrapped in another `<p>` (nested-p hydration error). Start the text on the same line as the opening tag.
- Hover Card examples are compositions (Example chips), not a production variant. Keep primitives in `HoverCard.tsx` so tests do not import `Avatars.mdx` (vitest drops that named export). Inline `type` inside a value import can make the CSF indexer skip the file and break `index.json` when MDX uses `of={}`. Use a separate `import type`.


