import React from "react";

interface Props {
  label: string;
  odd?: number;
  isSelected: boolean;
  onToggle: () => void;
}

export const BetButton = ({ label, odd, isSelected, onToggle }: Props) => (
  <td className="odds-table__cell">
    <button
      type="button"
      className="odd"
      aria-pressed={isSelected}
      aria-label={odd ? `${label} at ${odd}` : `${label}, not available`}
      disabled={!odd}
      onClick={onToggle}
    >
      {odd ? Number(odd).toFixed(2) : "—"}
    </button>
  </td>
);
