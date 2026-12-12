import React, { useId } from "react";

type Option<T extends string | number> = { value: T; label: React.ReactNode };

type Props<T extends string | number> = {
  /** accessible name of the group */
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  block?: boolean;
  className?: string;
};

/** 2–5 exclusive options as native radios in labels, styled as a segmented control. */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  block,
  className = "",
}: Props<T>) {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`seg${block ? " seg--block" : ""} ${className}`}
    >
      {options.map((o) => (
        <label className="seg__opt" key={String(o.value)}>
          <input
            className="seg__input"
            type="radio"
            name={name}
            value={String(o.value)}
            checked={o.value === value}
            onChange={() => onChange(o.value)}
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}
