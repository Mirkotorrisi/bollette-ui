import React, { useState } from "react";
import { ChioceObj } from "../../types";
import "./index.scss";

interface Props {
  choice: ChioceObj;
  pot: number;
  minimum: number;
  maximum: number;
}

const chips = [
  { label: "½ pot", value: 0.5 },
  { label: "¾ pot", value: 0.75 },
  { label: "Pot", value: 1 },
  { label: "2× pot", value: 2 },
];
const BetInput = ({ choice, pot, minimum, maximum }: Props) => {
  const [amount, setAmount] = useState(minimum);
  return (
    <div className="flex bet-input">
      <button
        type="button"
        className="poker-action"
        onClick={() => choice.action(amount)}
      >
        {choice.label}
      </button>
      <div className="flex lg:flex-col gap-2">
        <div className="gap-1 flex justify-between">
          {chips.map((c) => (
            <button
              type="button"
              className="amount_chip"
              onClick={() => setAmount(Math.floor(c.value * pot))}
              key={c.value}
            >
              {c.label}
            </button>
          ))}
          <button
            type="button"
            className="amount_chip"
            onClick={() => setAmount(maximum)}
          >
            All in
          </button>
        </div>
        <input
          type="number"
          className="amount_input"
          aria-label="Amount"
          min={minimum}
          max={maximum}
          onChange={(e) => setAmount(+e.target.value)}
          value={Math.floor(amount)}
        />
      </div>
    </div>
  );
};

export default BetInput;
