import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { CopyLinkButton } from "../../components/Social/TicketCard";
import { faClasses } from "../../consts/res";
import { BET_MODE, modeLabels, publicProfileUrl, publicTicketUrl } from "../../consts/social";
import { selectUser } from "../../redux/user";
import { getTickets } from "../../service";
import "../../components/Social/social.scss";
import { Segmented } from "../../components/ui/Segmented";
import "./index.scss";

type betStatus = "won" | "lost" | "ongoing";
interface Ticket {
  ticket_id: string;
  bolletta_status: string;
  max_win: number;
  bet_import: number;
  mode?: BET_MODE;
  context_id?: number;
  context_name?: string;
  tickets: {
    team_1: string;
    team_2: string;
    bet_status: betStatus;
    result: string;
    odd: number;
  }[];
}
export const UserTickets = () => {
  const [filtered, setFiltered] = useState<Ticket[]>();
  const [filter, setFilter] = useState<betStatus>("ongoing");
  const user = useSelector(selectUser);
  const filters: betStatus[] = ["ongoing", "won", "lost"];
  const filterLabels: Record<betStatus, string> = {
    ongoing: "Open",
    won: "Won",
    lost: "Lost",
  };

  const filterTickets = useCallback(async () => {
    const res = await getTickets();
    if (res.data)
      setFiltered(
        res.data.filter(
          ({ bolletta_status }: Ticket) => bolletta_status === filter
        )
      );
  }, [filter]);

  useEffect(() => {
    filterTickets();
  }, [filterTickets]);

  return (
    <section className="page">
      <header className="page__head">
        <div>
          <span className="eyebrow">{user.username}</span>
          <h1 className="page__title">My tickets</h1>
        </div>
        <div className="flex gap-2 items-center flex-wrap">
          <Link className="btn btn--sm" to={`/u/${user.username}`}>
            <i className="fas fa-user-circle" aria-hidden="true"></i> Public profile
          </Link>
          <CopyLinkButton url={publicProfileUrl(user.username)} label="Share profile" />
        </div>
      </header>
      <Segmented
        label="Ticket status"
        options={filters.map((f) => ({ value: f, label: filterLabels[f] }))}
        value={filter}
        onChange={setFilter}
        className="self-start"
      />
      {filtered === undefined ? null : filtered.length ? (
        <div className="tickets-grid">
          {filtered.map(
            ({
              ticket_id,
              bolletta_status,
              max_win,
              bet_import,
              tickets,
              mode,
              context_id,
              context_name,
            }) => (
              <article className="ticket-card" key={ticket_id}>
                <header className="ticket-card__head">
                  <span className="flex items-center gap-2 flex-wrap">
                    <span className={`social__tag social__tag--${bolletta_status}`}>
                      {bolletta_status}
                    </span>
                    {mode && mode !== BET_MODE.GLOBAL && (
                      <Link
                        className="social__tag social__tag--outline"
                        to={
                          mode === BET_MODE.LEAGUE
                            ? `/leagues/${context_id}`
                            : `/survivor/${context_id}`
                        }
                      >
                        {modeLabels[mode]}
                        {context_name ? ` · ${context_name}` : ""}
                      </Link>
                    )}
                    <small className="muted">#{ticket_id}</small>
                  </span>
                  <CopyLinkButton url={publicTicketUrl(ticket_id)} />
                </header>
                {tickets.map(({ team_1, team_2, bet_status, result, odd }, i) => (
                  <div className="ticket-card__row" key={i}>
                    <span className="ticket-card__teams">
                      <span>
                        {team_1} <span className="muted">v</span> {team_2}
                      </span>
                    </span>
                    <span className={`capitalize bet_item--${bet_status}`}>
                      {result} · {Number(odd).toFixed(2)}
                    </span>
                    <i
                      className={`${faClasses[bet_status]} bet_item--${bet_status}`}
                      aria-label={bet_status}
                    ></i>
                  </div>
                ))}
                <footer className="ticket-card__foot">
                  {mode === BET_MODE.SURVIVOR ? (
                    <>
                      <span>
                        <small>Mode</small>Survivor
                      </span>
                      <span>
                        <small>Stake</small>—
                      </span>
                      <span>
                        <small>Outcome</small>
                        {bolletta_status === "won"
                          ? "Survived"
                          : bolletta_status === "lost"
                          ? "Eliminated"
                          : "Pending"}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        <small>Picks</small>
                        {tickets.length}
                      </span>
                      <span>
                        <small>Stake</small>
                        {bet_import} $
                      </span>
                      <span>
                        <small>{bolletta_status === "won" ? "Won" : "Potential win"}</small>
                        {Number(max_win).toFixed(2)} $
                      </span>
                    </>
                  )}
                </footer>
              </article>
            )
          )}
        </div>
      ) : (
        <div className="empty-state">
          No {filterLabels[filter].toLowerCase()} tickets.{" "}
          <Link className="text-link" to="/play">
            Open the odds board
          </Link>
        </div>
      )}
    </section>
  );
};
