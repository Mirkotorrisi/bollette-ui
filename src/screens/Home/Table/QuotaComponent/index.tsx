import React from "react";
import { MARKETS, outcomes } from "../../../../consts/enums";
import { Match } from "../../../../service";
import { useParseDate } from "../hooks/useParseDate";
import { usePlaceBet } from "../hooks/usePlaceBet";
import { outcomeLabels } from "../TableHead";
import { BetButton } from "./BetButton";

interface Props {
  market: MARKETS;
  match: Match;
}

export const QuotaComponent = ({ market, match }: Props) => {
  const signs = outcomes[market];
  const { submitOrRemoveBet, isSelected } = usePlaceBet(match);
  const { date, time, isLive } = useParseDate(match.start);
  const kickoff = isLive ? (
    <span className="chip chip--live chip--dot">
      Live{/^\d+$/.test(time) ? ` ${time}'` : ` · ${time}`}
    </span>
  ) : (
    <span className="odds-table__when">
      <span>{date}</span>
      <span className="muted">{time}</span>
    </span>
  );
  return (
    <tr>
      <th scope="row" className="odds-table__match">
        <span className="odds-table__teams">
          <span>{match.teams[0]}</span>
          <span>{match.teams[1]}</span>
        </span>
        <span className="odds-table__meta">{kickoff}</span>
      </th>
      <td className="odds-table__kickoff">{kickoff}</td>
      {signs.map((sign) => (
        <BetButton
          key={sign}
          label={`${match.teams[0]} v ${match.teams[1]}: ${outcomeLabels[sign] ?? sign}`}
          odd={match.odds[sign]}
          isSelected={isSelected(sign)}
          onToggle={() => submitOrRemoveBet(sign)}
        />
      ))}
    </tr>
  );
};
