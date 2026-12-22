import React from "react";
import * as RadixHoverCard from "@radix-ui/react-hover-card";
import "./HoverCards.css";

export type HoverCardSide = "top" | "right" | "bottom" | "left";
export type HoverCardAlign = "start" | "center" | "end";

export type HoverCardProps = {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  openDelay?: number;
  closeDelay?: number;
};

export type HoverCardContentProps = React.ComponentPropsWithoutRef<
  typeof RadixHoverCard.Content
> & {
  width?: number | string;
  showArrow?: boolean;
};

export function HoverCard({
  children,
  open,
  defaultOpen,
  onOpenChange,
  openDelay = 200,
  closeDelay = 200,
}: HoverCardProps) {
  return (
    <RadixHoverCard.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      openDelay={openDelay}
      closeDelay={closeDelay}
    >
      {children}
    </RadixHoverCard.Root>
  );
}

export function HoverCardTrigger({
  children,
  asChild = true,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixHoverCard.Trigger> & {
  asChild?: boolean;
}) {
  return (
    <RadixHoverCard.Trigger asChild={asChild} className={className} {...props}>
      {children}
    </RadixHoverCard.Trigger>
  );
}

export function HoverCardContent({
  children,
  className,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  collisionPadding = 8,
  width,
  showArrow = true,
  style,
  ...props
}: HoverCardContentProps) {
  return (
    <RadixHoverCard.Portal>
      <RadixHoverCard.Content
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={`hc-content ${className ?? ""}`}
        style={{
          ...(width !== undefined
            ? ({ ["--hc-width" as string]: typeof width === "number" ? `${width}px` : width } as React.CSSProperties)
            : null),
          ...style,
        }}
        {...props}
      >
        {children}
        {showArrow ? <RadixHoverCard.Arrow className="hc-arrow" width={12} height={6} /> : null}
      </RadixHoverCard.Content>
    </RadixHoverCard.Portal>
  );
}
