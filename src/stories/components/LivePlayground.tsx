import type { ReactNode } from "react";
import "./LivePlayground.css";

export type PlayOption = {
  id: string;
  label: string;
};

export type PlayGroup = {
  label: string;
  /** Single choice, or several options that can be on together. */
  mode?: "single" | "multi";
  value: string | string[];
  options: PlayOption[];
  onChange: (id: string) => void;
};

/** Preview plus the chip rows used on Button and Alert. Not a component prop. */
export function LivePlayground({
  children,
  groups,
}: {
  children: ReactNode;
  groups: PlayGroup[];
}) {
  return (
    <div className="lp-wrap">
      <div className="lp-preview">{children}</div>
      <div className="lp-controls">
        {groups.map((group) => {
          const multi = group.mode === "multi";
          return (
            <div
              key={group.label}
              className="lp-control-group"
              role={multi ? "group" : "radiogroup"}
              aria-label={group.label}
            >
              <span className="lp-ctrl-label">{group.label}</span>
              <div className="lp-chips">
                {group.options.map((option) => {
                  const on = multi
                    ? (group.value as string[]).includes(option.id)
                    : option.id === group.value;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role={multi ? "checkbox" : "radio"}
                      aria-checked={on}
                      className={on ? "lp-chip lp-chip--on" : "lp-chip"}
                      onClick={() => group.onChange(option.id)}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
