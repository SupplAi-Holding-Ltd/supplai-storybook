/* eslint-disable react-refresh/only-export-components -- story module exports primitives + demos */
import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArchiveIcon,
  ArrowDownRight01Icon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  Copy01Icon,
  Delete02Icon,
  File01Icon,
  MoreHorizontalIcon,
  PencilEdit01Icon,
  Rocket01Icon,
  SparklesIcon,
  Upload01Icon,
  UserAdd01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { Button } from "../Button";
import { Progress } from "./Progress";
import { Skeleton } from "./Skeletons";
import { Popover, PopoverContent, PopoverTrigger } from "./Popovers";
import { Avatar } from "./Avatars.mdx";
import { Badge } from "./Badges.mdx";
import { Toggle } from "./Toggles.mdx";
import { LivePlayground } from "./LivePlayground";
import "./Cards.css";

/* ── Primitives ───────────────────────────────────────────────────────── */

type As = "div" | "section" | "article" | "a";

export type CardVariant = "soft" | "strong" | "outline" | "soft-outline";
export type CardColor = "primary" | "neutral" | "success" | "warning" | "error" | "info";

export type CardProps = React.HTMLAttributes<HTMLElement> & {
  as?: As;
  href?: string;
  variant?: CardVariant;
  color?: CardColor;
};

export function Card({ as = "div", className, href, variant, color, children, ...props }: CardProps) {
  const classes = ["crd", className ?? ""].filter(Boolean).join(" ");
  if (as === "a") {
    return (
      <a className={classes} href={href} data-variant={variant} data-color={color} {...props}>
        {children}
      </a>
    );
  }
  const Tag = as;
  return (
    <Tag className={classes} data-variant={variant} data-color={color} {...props}>
      {children}
    </Tag>
  );
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <div className={["crd-top", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}

export function CardHeading({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["crd-heading", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}

type TitleTag = "h2" | "h3" | "h4" | "p";

export function CardTitle({
  as = "h3",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & { as?: TitleTag }) {
  const Tag = as;
  return (
    <Tag className={["crd-title", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </Tag>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={["crd-description", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </p>
  );
}

export function CardAction({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["crd-action", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["crd-content", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <div className={["crd-footer", className ?? ""].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}

/* ── Bits ─────────────────────────────────────────────────────────────── */

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.66-.22-2.45H12v4.63h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.8z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4.01-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.96 11.96 0 0 0 12 0 12 12 0 0 0 1.28 6.61l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

export const CARD_CODE = `// Card · supplai Design System
<Card>
  <CardHeader>
    <CardHeading>
      <CardTitle>Card title</CardTitle>
      <CardDescription>Supporting description</CardDescription>
    </CardHeading>
    <CardAction>
      <Button variant="outlined" intent="neutral" size="sm" label="Action" />
    </CardAction>
  </CardHeader>
  <CardContent>Main content</CardContent>
  <CardFooter>
    <Button variant="filled" intent="primary" size="sm" label="Continue" />
  </CardFooter>
</Card>
`;

/* ── Demos ────────────────────────────────────────────────────────────── */

export function DefaultDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Card title</CardTitle>
              <CardDescription>Supporting description for this group of content.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <p>Main card content sits here. The card itself only supplies the surface.</p>
          </CardContent>
          <CardFooter>
            <span />
            <Button variant="filled" intent="primary" size="sm" label="Action" />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function AnatomyDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-mid">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle as="h2">CardTitle</CardTitle>
              <CardDescription>CardDescription</CardDescription>
            </CardHeading>
            <CardAction>
              <Button variant="ghost" intent="primary" size="sm" label="CardAction" />
            </CardAction>
          </CardHeader>
          <CardContent>CardContent</CardContent>
          <CardFooter>
            <span className="crd-meta">CardFooter</span>
          </CardFooter>
        </Card>
        <p className="crd-note">
          CardHeader, CardTitle, CardDescription, CardAction, CardContent, and CardFooter are layout slots. Labels above are documentation only.
        </p>
      </div>
    </div>
  );
}

export function FeatureDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardContent>
            <span className="crd-icon-badge" aria-hidden="true">
              <HugeiconsIcon icon={SparklesIcon} size={18} strokeWidth={1.75} />
            </span>
            <CardTitle as="h2">Real-time collaboration</CardTitle>
            <CardDescription>
              Work with your team in real time across projects and reviews.
            </CardDescription>
            <p style={{ margin: "16px 0 0" }}>
              <a className="crd-link" href="#collaboration">
                Learn more <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
              </a>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function BillingDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Active subscription</CardTitle>
              <CardDescription>7 days remaining in this cycle.</CardDescription>
            </CardHeading>
            <CardAction>
              <Button variant="outlined" intent="neutral" size="sm" label="Manage" />
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="crd-kicker">Included credits</p>
            <p className="crd-stat" style={{ fontSize: 22 }}>$42.00 <span style={{ fontSize: 14, color: "#64748B", fontWeight: 600 }}>/ $50.00</span></p>
            <div style={{ margin: "12px 0 16px" }}>
              <Progress value={84} size="sm" aria-label="Credits used" />
            </div>
            <dl className="crd-rows">
              <div className="crd-row"><dt>API requests</dt><dd>$38.12</dd></div>
              <div className="crd-row"><dt>Compute time</dt><dd>$3.88</dd></div>
            </dl>
          </CardContent>
          <CardFooter>
            <Button variant="filled" intent="primary" size="sm" label="Add credits" />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function PromoDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card className="crd-promo">
          <CardContent>
            <span className="crd-icon-badge" aria-hidden="true">
              <HugeiconsIcon icon={Rocket01Icon} size={18} strokeWidth={1.75} />
            </span>
            <CardTitle as="h2">Build faster</CardTitle>
            <CardDescription>
              A clearer way to group work, status, and the next action on one surface.
            </CardDescription>
            <div style={{ marginTop: 16 }}>
              <Button variant="filled" intent="primary" size="sm" label="Explore" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function HeaderFooterDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-mid">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Project settings</CardTitle>
              <CardDescription>Manage access and workspace preferences.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <p>Project name, members, and visibility live in the body. The footer holds the actions.</p>
          </CardContent>
          <CardFooter>
            <span />
            <div className="crd-footer-actions">
              <Button variant="outlined" intent="neutral" size="sm" label="Cancel" />
              <Button variant="filled" intent="primary" size="sm" label="Save" />
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function ImageDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <div className="crd-media">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=960&h=540&q=80"
              alt="Ridge above a green valley"
            />
          </div>
          <CardHeader>
            <CardHeading>
              <CardTitle>Coastal ridge</CardTitle>
              <CardDescription>A quiet overlook used in the sample library.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardFooter>
            <Button href="#ridge" variant="ghost" intent="primary" size="sm" label="View details" />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function InfoDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Design tokens</CardTitle>
              <CardDescription>Shared colour, type, and spacing for product UI.</CardDescription>
            </CardHeading>
            <CardAction>
              <Badge size={20} variant="outline" color="neutral">v2.1.21</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <dl className="crd-rows">
              <div className="crd-row"><dt>Package</dt><dd>@supplai/tokens</dd></div>
              <div className="crd-row"><dt>Updated</dt><dd>Today</dd></div>
            </dl>
          </CardContent>
          <CardFooter>
            <a className="crd-link" href="#docs">Docs</a>
            <Button variant="outlined" intent="neutral" size="sm" label="Changelog" />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function DashboardDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Monthly revenue</CardTitle>
              <CardDescription>Compared with the previous month.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <p className="crd-stat">$48,250</p>
            <span className="crd-delta">
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
              +12.4% from last month
            </span>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function MetricsDemo() {
  const items = [
    { title: "Revenue", value: "$48.2k", delta: "+12%", down: false },
    { title: "Customers", value: "12,842", delta: "+4.2%", down: false },
    { title: "Conversion", value: "8.4%", delta: "−1.1%", down: true },
  ];
  return (
    <div className="sb-unstyled crd-stage crd-stage--grid">
      {items.map((item) => (
        <Card key={item.title}>
          <CardContent>
            <p className="crd-kicker">{item.title}</p>
            <p className="crd-stat">{item.value}</p>
            <span className={item.down ? "crd-delta crd-delta--down" : "crd-delta"}>
              <HugeiconsIcon icon={item.down ? ArrowDownRight01Icon : ArrowUpRight01Icon} size={13} strokeWidth={2} />
              {item.delta}
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function FormDemo() {
  const [email, setEmail] = useState("designer@example.com");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle as="h2">Sign in</CardTitle>
              <CardDescription>
                New here? <a className="crd-link" href="#signup">Create an account</a>
              </CardDescription>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!password) {
                  setMessage("Enter your password.");
                  return;
                }
                setMessage("Signed in locally. No request was sent.");
              }}
            >
              <div className="crd-fields">
                <div className="crd-field">
                  <label htmlFor="crd-email">Email</label>
                  <input id="crd-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="crd-field">
                  <div className="crd-field-row">
                    <label htmlFor="crd-password">Password</label>
                    <a className="crd-link crd-link--sm" href="#forgot">Forgot password?</a>
                  </div>
                  <input
                    id="crd-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              {message ? <p className="crd-note" role="status">{message}</p> : null}
              <div className="crd-form-submit">
                <Button type="submit" variant="filled" intent="primary" label="Sign in" fullWidth />
              </div>
              <div className="crd-or">or continue with</div>
              <div className="crd-social">
                <Button type="button" variant="outlined" intent="neutral" label="Google" leadingIcon={<GoogleIcon />} fullWidth />
                <Button type="button" variant="outlined" intent="neutral" label="GitHub" leadingIcon={<GitHubIcon />} fullWidth />
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function SettingsDemo() {
  const [email, setEmail] = useState(true);
  const [weekly, setWeekly] = useState(false);
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-mid">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose what reaches your inbox.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <div className="crd-setting">
              <div>
                <strong>Email notifications</strong>
                <span>Account activity and mentions.</span>
              </div>
              <Toggle checked={email} onChange={setEmail} />
            </div>
            <div className="crd-setting">
              <div>
                <strong>Weekly summary</strong>
                <span>A digest every Monday morning.</span>
              </div>
              <Toggle checked={weekly} onChange={setWeekly} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function ProfileDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardContent>
            <div className="crd-profile">
              <Avatar size={56} fallback="AM" alt="Anna Murreum" />
              <div className="crd-profile-text">
                <CardTitle as="h2">Anna Murreum</CardTitle>
                <CardDescription>Product designer · Auckland, New Zealand</CardDescription>
              </div>
              <Badge size={20} color="primary">Design</Badge>
              <dl className="crd-profile-stats">
                <div><dt>Projects</dt><dd>24</dd></div>
                <div><dt>Reviews</dt><dd>138</dd></div>
                <div><dt>Team</dt><dd>6</dd></div>
              </dl>
              <Button href="#profile" variant="outlined" intent="neutral" size="sm" label="View profile" fullWidth />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function BadgeDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Workspace</CardTitle>
              <CardDescription>Shared workspace for the design team.</CardDescription>
            </CardHeading>
            <CardAction>
              <Badge size={20} variant="strong" color="success">Active</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="crd-meta">12 members</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function MenuDemo() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("No action yet");
  const pick = (item: string) => {
    setChoice(item);
    setOpen(false);
  };
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Project Alpha</CardTitle>
              <CardDescription>Last updated 4 minutes ago.</CardDescription>
            </CardHeading>
            <CardAction>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                  asChild={false}
                  className="btn btn--ghost btn--sm btn--icon"
                  data-intent="neutral"
                  aria-label="Project actions"
                >
                  <HugeiconsIcon icon={MoreHorizontalIcon} size={16} strokeWidth={2} />
                </PopoverTrigger>
                <PopoverContent align="end" width={180} style={{ padding: 8 }}>
                  <div className="crd-menu-list" role="menu">
                    {[
                      { label: "Rename", icon: PencilEdit01Icon },
                      { label: "Duplicate", icon: Copy01Icon },
                      { label: "Archive", icon: ArchiveIcon },
                      { label: "Delete", icon: Delete02Icon },
                    ].map(({ label, icon }) => (
                      <button
                        key={label}
                        type="button"
                        role="menuitem"
                        className={label === "Delete" ? "crd-menu-item crd-menu-item--danger" : "crd-menu-item"}
                        onClick={() => pick(label)}
                      >
                        <HugeiconsIcon icon={icon} size={14} strokeWidth={1.75} />
                        {label}
                      </button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </CardAction>
          </CardHeader>
          <CardFooter>
            <span className="crd-meta" role="status">{choice}</span>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function LinkCardDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card as="a" href="#project-alpha" className="crd--interactive">
          <CardHeader>
            <CardHeading>
              <CardTitle as="h2">Project Alpha</CardTitle>
              <CardDescription>Opens the project. The whole card is a link, so it has no nested buttons.</CardDescription>
            </CardHeading>
            <CardAction>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={1.75} color="#64748B" />
            </CardAction>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export function ProgressDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Storage</CardTitle>
              <CardDescription>7.2 GB of 10 GB used</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <div className="crd-progress-row">
              <Progress value={72} aria-label="Storage used" />
              <span className="crd-meta">72%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function SkeletonDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card aria-busy="true" aria-label="Loading project">
          <CardContent>
            <div className="crd-skel">
              <Skeleton width={48} height={48} circle />
              <Skeleton width="60%" height={16} />
              <Skeleton width="90%" height={12} />
              <Skeleton width="75%" height={12} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function EmptyDemo() {
  return (
    <div className="sb-unstyled crd-stage">
      <div className="crd-narrow">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Team members</CardTitle>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <div className="crd-empty">
              <span className="crd-icon-badge" aria-hidden="true">
                <HugeiconsIcon icon={UserGroupIcon} size={18} strokeWidth={1.75} />
              </span>
              <strong>No members yet</strong>
              <p>Invite teammates to collaborate on this workspace.</p>
              <Button
                variant="filled"
                intent="primary"
                size="sm"
                label="Add member"
                leadingIcon={<HugeiconsIcon icon={UserAdd01Icon} size={14} strokeWidth={2} />}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function LogisticsDemo() {
  return (
    <div className="sb-unstyled crd-stage crd-stage--logistics">
      <Card>
        <CardHeader>
          <CardHeading>
            <p className="crd-kicker">Shipment SHP-20481</p>
            <CardTitle as="h2">Auckland → Sydney</CardTitle>
            <CardDescription>18 pallets · Northline · Departed depot</CardDescription>
          </CardHeading>
          <CardAction>
            <Badge size={20} variant="strong" color="primary">In transit</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Progress value={62} size="sm" aria-label="Route progress" />
          <dl className="crd-rows" style={{ marginTop: 12 }}>
            <div className="crd-row"><dt>Origin</dt><dd>Wiri DC, Auckland</dd></div>
            <div className="crd-row"><dt>Destination</dt><dd>Port Botany, Sydney</dd></div>
            <div className="crd-row"><dt>ETA</dt><dd>Thu 16:40</dd></div>
            <div className="crd-row"><dt>Next stop</dt><dd>Wellington ferry</dd></div>
          </dl>
        </CardContent>
        <CardFooter>
          <span className="crd-meta">Updated 12 min ago</span>
          <div className="crd-footer-actions">
            <Button
              variant="outlined"
              intent="neutral"
              size="sm"
              label="Documents"
              leadingIcon={<HugeiconsIcon icon={File01Icon} size={14} strokeWidth={1.75} />}
            />
            <Button variant="filled" intent="primary" size="sm" label="Track" />
          </div>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardHeading>
            <p className="crd-kicker">Exception EX-118</p>
            <CardTitle as="h2">Held at customs</CardTitle>
            <CardDescription>Container MSCU 442190 · Melbourne</CardDescription>
          </CardHeading>
          <CardAction>
            <Badge size={20} variant="strong" color="warning">Action needed</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <dl className="crd-rows">
            <div className="crd-row"><dt>Hold reason</dt><dd>Missing commercial invoice</dd></div>
            <div className="crd-row"><dt>Free time left</dt><dd>36 hours</dd></div>
            <div className="crd-row"><dt>Demurrage</dt><dd>$180 / day after</dd></div>
          </dl>
        </CardContent>
        <CardFooter>
          <div className="crd-footer-actions">
            <Button
              variant="outlined"
              intent="neutral"
              size="sm"
              label="Upload invoice"
              leadingIcon={<HugeiconsIcon icon={Upload01Icon} size={14} strokeWidth={1.75} />}
            />
            <Button variant="filled" intent="error" size="sm" label="Escalate" />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

const CARD_VARIANTS: CardVariant[] = ["soft", "strong", "outline", "soft-outline"];
const CARD_COLORS: CardColor[] = ["primary", "neutral", "success", "warning", "error", "info"];

export function CardPlayground() {
  const [variant, setVariant] = useState<CardVariant>("soft");
  const [color, setColor] = useState<CardColor>("primary");
  const [withIcon, setWithIcon] = useState(true);
  const [withAction, setWithAction] = useState(true);
  const [dismissible, setDismissible] = useState(true);
  const [visible, setVisible] = useState(true);
  const options = [
    withIcon ? "icon" : "",
    withAction ? "action" : "",
    dismissible ? "dismiss" : "",
  ].filter(Boolean);

  const toggle = (id: string) => {
    if (id === "icon") setWithIcon((value) => !value);
    if (id === "action") setWithAction((value) => !value);
    if (id === "dismiss") {
      setDismissible((value) => !value);
      setVisible(true);
    }
  };

  return (
    <LivePlayground
      groups={[
        {
          label: "Variant",
          value: variant,
          options: CARD_VARIANTS.map((id) => ({ id, label: id })),
          onChange: (id) => setVariant(id as CardVariant),
        },
        {
          label: "Color",
          value: color,
          options: CARD_COLORS.map((id) => ({ id, label: id })),
          onChange: (id) => setColor(id as CardColor),
        },
        {
          label: "Options",
          mode: "multi",
          value: options,
          options: [
            { id: "icon", label: "Icon" },
            { id: "action", label: "Action" },
            { id: "dismiss", label: "Dismiss" },
          ],
          onChange: toggle,
        },
      ]}
    >
      <div className="sb-unstyled crd-narrow">
        {visible ? (
          <Card variant={variant} color={color}>
            <CardHeader>
              <CardHeading>
                {withIcon ? (
                  <span className="crd-icon-badge" aria-hidden="true">
                    <HugeiconsIcon icon={SparklesIcon} size={18} strokeWidth={1.75} />
                  </span>
                ) : null}
                <CardTitle>Card title</CardTitle>
                <CardDescription>Supporting description for this group of content.</CardDescription>
              </CardHeading>
              {dismissible ? (
                <CardAction>
                  <button type="button" className="crd-play-close" aria-label="Dismiss" onClick={() => setVisible(false)}>
                    <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2} />
                  </button>
                </CardAction>
              ) : null}
            </CardHeader>
            <CardContent>Main card content sits here. The card itself only supplies the surface.</CardContent>
            {withAction ? (
              <CardFooter>
                <span />
                <button type="button" className="crd-play-btn">Action</button>
              </CardFooter>
            ) : null}
          </Card>
        ) : (
          <button type="button" className="crd-play-btn" onClick={() => setVisible(true)}>
            Show card again
          </button>
        )}
      </div>
    </LivePlayground>
  );
}

export function SpecsDemo() {
  const rows = [
    ["Surface", "White · 1px #E2E8F0"],
    ["Radius", "12px"],
    ["Elevation", "None — border only"],
    ["Title", "16px / 700"],
    ["Description", "13px / #64748B"],
    ["Padding", "20px header and footer"],
  ];
  return (
    <div className="crd-specs">
      {rows.map(([label, value]) => (
        <div key={label} className="crd-spec-card">
          <span className="crd-spec-label">{label}</span>
          <span className="crd-spec-value">{value}</span>
        </div>
      ))}
    </div>
  );
}
