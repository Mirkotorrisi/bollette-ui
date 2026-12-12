import React from "react";
import { Bet, removeBetFromTicket } from "../../../../redux/tickets";
import { useAppDispatch } from "../../../../store";
import { parseDate } from "../../../../utils/betStartParser";
import { outcomeLabels } from "../../Table/TableHead";

type Props = {
  bet: Bet;
};
const CheckoutItem = ({ bet }: Props) => {
  const { matchId, teams, start, result, odd, prevOdd } = bet;
  const dispatch = useAppDispatch();
  const moved = prevOdd != null && prevOdd !== odd;
  return (
    <li className="slip__item">
      <div className="slip__match">
        <span className="slip__teams">
          {teams[0]} <span className="muted">v</span> {teams[1]}
        </span>
        <span className="slip__when">{parseDate(start)}</span>
      </div>
      <div className="slip__pick">
        <span className="chip chip--outline">{outcomeLabels[result] ?? result}</span>
        <span className="slip__odd">
          {moved && <s className="muted">{Number(prevOdd).toFixed(2)}</s>}
          <span className={moved ? (prevOdd! > odd ? "neg" : "pos") : undefined}>
            {Number(odd).toFixed(2)}
          </span>
        </span>
      </div>
      <button
        type="button"
        className="btn btn--ghost btn--icon slip__remove"
        aria-label={`Remove ${teams[0]} v ${teams[1]}`}
        onClick={() => dispatch(removeBetFromTicket({ matchId }))}
      >
        <i className="fas fa-times" aria-hidden="true"></i>
      </button>
    </li>
  );
};

export default CheckoutItem;
