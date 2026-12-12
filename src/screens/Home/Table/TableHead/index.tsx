import React from "react";
import { markets } from "../../../../consts/entities";

interface Props {
  market: (typeof markets)[number];
}

export const outcomeLabels: Record<string, string> = {
  home: "1",
  draw: "X",
  away: "2",
  over: "Over",
  under: "Under",
  gg: "Yes",
  ng: "No",
};

export const TableHead = ({ market }: Props) => (
  <thead>
    <tr>
      <th scope="col">Match</th>
      <th scope="col" className="odds-table__kickoff">
        Kick-off
      </th>
      {market.outcomes.map((outcome) => (
        <th scope="col" className="center odds-table__outcome" key={outcome}>
          {outcomeLabels[outcome] ?? outcome}
        </th>
      ))}
    </tr>
  </thead>
);
