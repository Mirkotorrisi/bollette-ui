import moment from "moment";
import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CopyLinkButton, TicketCard } from "../../components/Social/TicketCard";
import { LeagueDetail as Detail, leagueJoinUrl } from "../../consts/social";
import { getLeagueDetail } from "../../service/social";
import "../../components/Social/social.scss";

export const LeagueDetail = () => {
  const { id = "" } = useParams();
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      setDetail(await getLeagueDetail(id));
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
        <h1 className="social__title">League not available</h1>
        <Link className="social__link" to="/leagues">
          Back to leagues
        </Link>
      </section>
    );
  if (!detail) return null;
  const { league, ranking, feed } = detail;

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-6 w-full">
      <header className="flex flex-col items-center gap-2 text-center">
        <Link className="social__link text-sm" to="/leagues">
          <i className="fas fa-chevron-left"></i> Leagues
        </Link>
        <h1 className="social__title">{league.name}</h1>
        <p className="social__muted">
          {moment(league.starts_at).format("DD/MM/YY HH:mm")} →{" "}
          {moment(league.ends_at).format("DD/MM/YY HH:mm")} · budget{" "}
          {league.initial_budget} $
          {league.reset_rule !== "none" ? ` · reset ${league.reset_rule}` : ""}
        </p>
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span className="social__code">{league.code}</span>
          <CopyLinkButton url={leagueJoinUrl(league.code)} label="Invite link" />
          {league.is_active && (
            <Link className="social__button" to="/play">
              Place a league bet
            </Link>
          )}
        </div>
      </header>

      <div className="w-full max-w-5xl grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h2 className="social__subtitle">Standings</h2>
          <table className="social__table">
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th>Balance</th>
                <th>W/L</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((r) => (
                <tr
                  key={r.user_id}
                  className={`social__table__row ${r.is_me ? "social__table__me" : ""}`}
                >
                  <td>{r.rank}</td>
                  <td>
                    <Link className="social__link" to={`/u/${r.username}`}>
                      {r.username}
                    </Link>
                  </td>
                  <td>{r.balance.toFixed(2)} $</td>
                  <td>
                    {r.won}/{r.lost}
                    {r.ongoing ? (
                      <small className="social__muted"> (+{r.ongoing} open)</small>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h2 className="social__subtitle">League feed</h2>
          <p className="social__muted text-sm">
            Other members' tickets stay hidden until all their matches have kicked
            off.
          </p>
          {feed.length ? (
            feed.map((t) => <TicketCard ticket={t} key={t.ticket_id} showUser />)
          ) : (
            <p className="social__muted">No tickets played in this league yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};
