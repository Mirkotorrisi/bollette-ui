import React from "react";
import "./index.scss";

export const Loader = ({
  className = "",
  isSmall,
}: {
  className?: string;
  isSmall?: boolean;
}) =>
  isSmall ? (
    <span role="status" className={`spinner spinner--sm ${className}`}>
      <span className="sr-only">Loading…</span>
    </span>
  ) : (
    <div role="status" className={`loader ${className}`}>
      <span className="spinner" aria-hidden="true"></span>
      <span className="sr-only">Loading…</span>
    </div>
  );
