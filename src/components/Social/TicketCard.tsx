import moment from "moment";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { faClasses } from "../../consts/res";
import {
  BET_MODE,
  modeLabels,
  publicTicketUrl,
  SocialTicket,
} from "../../consts/social";
import "./social.scss";

type Props = {
  ticket: SocialTicket;
  /** mostra il nome del giocatore (feed di lega / survivor / schedina pubblica) */
  showUser?: boolean;
  /** mostra il pulsante "copia link" */
  shareable?: boolean;
  /** etichetta contesto (nome lega / torneo) */
  contextName?: string;
};

export const CopyLinkButton = ({
  url,
  label = "Share",
}: {
  url: string;
  label?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link", url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className="social__button social__button--ghost" onClick={copy}>
      <i className={`fas fa-${copied ? "check" : "share-alt"}`}></i>{" "}
      {copied ? "Copied!" : label}
    </button>
  );
};

/** Schedina con le sue giocate; se hidden mostra solo il conteggio (privacy pre-match). */
export const TicketCard = ({
  ticket,
  showUser,
  shareable,
  contextName,
}: Props) => {
  const isSurvivor = ticket.mode === BET_MODE.SURVIVOR;
  return (
    <article className="ticket-card">
      <header className="ticket-card__head">
        <span className="flex items-center gap-2 flex-wrap">
          {showUser && ticket.username && (
            <Link className="social__link" to={`/u/${ticket.username}`}>
              {ticket.username}
            </Link>
          )}
          <span className={`social__tag social__tag--${ticket.status}`}>
            {ticket.status}
          </span>
          {ticket.mode && ticket.mode !== BET_MODE.GLOBAL && (
            <span className="social__tag social__tag--outline">
              {modeLabels[ticket.mode]}
              {contextName ? ` · ${contextName}` : ""}
            </span>
          )}
          {ticket.round_number != null && (
            <span className="social__tag social__tag--outline">
              Round {ticket.round_number}
            </span>
          )}
        </span>
        <span className="flex items-center gap-2">
          <small className="social__muted">
            #{ticket.ticket_id} · {moment(ticket.insert_time).format("DD/MM HH:mm")}
          </small>
          {shareable && !ticket.hidden && (
            <CopyLinkButton url={publicTicketUrl(ticket.ticket_id)} />
          )}
        </span>
      </header>

      {ticket.hidden ? (
        <p className="px-4 py-3 social__hidden">
          <i className="fas fa-lock"></i> {ticket.bets_count} selection
          {ticket.bets_count === 1 ? "" : "s"} hidden until kick-off
        </p>
      ) : (
        ticket.bets?.map((b, i) => (
          <div className="ticket-card__row" key={i}>
            <div className="ticket-card__teams">
              <span>
                {b.team_1} - {b.team_2}
              </span>
              <small>{moment(b.commence_time).format("ddd DD/MM HH:mm")}</small>
            </div>
            <span className={`capitalize bet_item--${b.status}`}>
              {b.result} <i>[{Number(b.odd).toFixed(2)}]</i>
            </span>
            <i className={`${faClasses[b.status]} bet_item--${b.status}`}></i>
          </div>
        ))
      )}

      <footer className="ticket-card__foot">
        <span>
          <small>Multiplier</small>
          {ticket.multiplier != null ? ticket.multiplier.toFixed(2) : "—"}
        </span>
        {isSurvivor ? (
          <span>
            <small>Stake</small>—
          </span>
        ) : (
          <span>
            <small>Stake</small>
            {ticket.import} $
          </span>
        )}
        {isSurvivor ? (
          <span>
            <small>Outcome</small>
            {ticket.status === "won"
              ? "Survived"
              : ticket.status === "lost"
              ? "Eliminated"
              : "Pending"}
          </span>
        ) : (
          <span>
            <small>{ticket.status === "won" ? "Won" : "Potential win"}</small>
            {ticket.max_win != null ? Number(ticket.max_win).toFixed(2) : "—"} $
          </span>
        )}
      </footer>
    </article>
  );
};
