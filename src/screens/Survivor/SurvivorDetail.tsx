import moment from "moment";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { TicketCard } from "../../components/Social/TicketCard";
import { SurvivorDetail as Detail } from "../../consts/social";
import { selectUser } from "../../redux/user";
import { getSurvivorDetail, joinSurvivor } from "../../service/social";
import { statusTag } from "./index";
import "../../components/Social/social.scss";

export const SurvivorDetail = () => {
  const { id = "" } = useParams();
  const user = useSelector(selectUser);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      setDetail(await getSurvivorDetail(id));
    } catch {
      setError(true);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (error)
    return (
      <section className="flex-1 flex flex-col items-center justify-center gap-4">
        <h1 className="social__title">Tournament not found</h1>
        <Link className="social__link" to="/survivor">
          Back to survivor
        </Link>
      </section>
    );
  if (!detail) return null;
  const { tournament, rounds, current_round, my_current_pick, participants, picks } =
    detail;

  const tournamentOver = ["finished", "cancelled"].includes(tournament.status);
  const canPick =
    tournament.is_participant &&
    tournament.my_status === "active" &&
    ["open", "running"].includes(tournament.status) &&
    current_round?.picks_open &&
    !my_current_pick;

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-6 w-full">
      <header className="flex flex-col items-center gap-2 text-center">
        <Link className="social__link text-sm" to="/survivor">
          <i className="fas fa-chevron-left"></i> Survivor
        </Link>
        <h1 className="social__title">{tournament.name}</h1>
        <span className={`social__tag ${statusTag(tournament.status)}`}>
          {tournament.status}
        </span>
        <p className="social__muted">
          min odd {tournament.min_odd.toFixed(2)} · {tournament.participants_count}{" "}
          players · {tournament.active_count} alive
        </p>
        {tournament.status === "finished" && (
          <p className="social__subtitle">
            <i className="fas fa-trophy"></i>{" "}
            {tournament.winner_username
              ? `Winner: ${tournament.winner_username}`
              : "No winner"}
          </p>
        )}
        {!tournament.is_participant &&
          tournament.registration_open &&
          tournament.status === "open" &&
          (user.id ? (
            <button
              className="social__button"
              onClick={async () => {
                await joinSurvivor(tournament.id);
                load();
              }}
            >
              Join tournament
            </button>
          ) : (
            <Link className="social__link" to={`/login?redirect=/survivor/${id}`}>
              Log in to join
            </Link>
          ))}
        {canPick && (
          <Link className="social__button" to="/play">
            Lock your round {current_round?.round_number} pick
          </Link>
        )}
        {tournament.is_participant && tournament.my_status === "eliminated" && (
          <p className="bet_item--lost">You have been eliminated.</p>
        )}
      </header>

      <div className="w-full max-w-5xl grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="social__subtitle">Rounds</h2>
            <ul className="social__card p-4 flex flex-col gap-2">
              {rounds.map((r) => (
                <li
                  key={r.id}
                  className={`flex justify-between gap-2 ${
                    current_round?.id === r.id ? "" : "social__muted"
                  }`}
                >
                  <span>
                    <b>Round {r.round_number}</b>
                    <br />
                    <small>
                      deadline {moment(r.starts_at).format("DD/MM HH:mm")} · ends{" "}
                      {moment(r.ends_at).format("DD/MM HH:mm")}
                    </small>
                  </span>
                  <span
                    className={`social__tag ${
                      r.status === "closed" || tournamentOver
                        ? "social__tag--ongoing"
                        : r.picks_open
                        ? "social__tag--active"
                        : ""
                    }`}
                  >
                    {r.status === "closed"
                      ? "closed"
                      : tournamentOver
                      ? "not played"
                      : r.picks_open
                      ? "picks open"
                      : r.is_over
                      ? "settling"
                      : "in play"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="social__subtitle">Players</h2>
            <table className="social__table">
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Status</th>
                  <th>Rounds</th>
                  <th>Avg odd</th>
                </tr>
              </thead>
              <tbody>
                {participants.map((p) => (
                  <tr
                    key={p.user_id}
                    className={`social__table__row ${p.is_me ? "social__table__me" : ""}`}
                  >
                    <td>
                      {p.is_winner && <i className="fas fa-trophy"></i>}{" "}
                      <Link className="social__link" to={`/u/${p.username}`}>
                        {p.username}
                      </Link>
                    </td>
                    <td>
                      <span className={`social__tag social__tag--${p.status}`}>
                        {p.status === "eliminated"
                          ? `out R${p.eliminated_round}`
                          : "alive"}
                      </span>
                    </td>
                    <td>{p.rounds_passed}</td>
                    <td>{p.avg_odd ? p.avg_odd.toFixed(2) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h2 className="social__subtitle">Picks</h2>
          <p className="social__muted text-sm">
            Other players' picks stay hidden until their matches have kicked off.
          </p>
          {picks.length ? (
            picks.map((t) => <TicketCard ticket={t} key={t.ticket_id} showUser />)
          ) : (
            <p className="social__muted">No picks yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};
