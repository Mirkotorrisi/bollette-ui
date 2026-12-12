import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LeaderboardRow } from "../../consts/social";
import { getLeaderboard } from "../../service/social";
import "../../components/Social/social.scss";
import { Segmented } from "../../components/ui/Segmented";

type Metric = "profit" | "yield";
type Period = "weekly" | "monthly" | "all";

const signed = (n: number, suffix = "") =>
  `${n > 0 ? "+" : ""}${n.toFixed(2)}${suffix}`;

export const Leaderboard = () => {
  const [metric, setMetric] = useState<Metric>("profit");
  const [period, setPeriod] = useState<Period>("all");
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    getLeaderboard({ metric, period })
      .then((data) => alive && setRows(data))
      .catch(() => alive && setRows([]))
      .finally(() => alive && setLoaded(true));
    return () => {
      alive = false;
    };
  }, [metric, period]);

  return (
    <section className="page page--narrow">
      <header className="page__head">
        <div>
          <span className="eyebrow">Tipsters</span>
          <h1 className="page__title">Leaderboard</h1>
          <p className="page__lede">
            Ranked on settled tickets played with the global balance. Players need at
            least 3 settled tickets to be listed.
          </p>
        </div>
      </header>
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <Segmented
          label="Rank by"
          options={[
            { value: "profit" as Metric, label: "Net profit" },
            { value: "yield" as Metric, label: "Yield" },
          ]}
          value={metric}
          onChange={setMetric}
        />
        <Segmented
          label="Period"
          options={[
            { value: "weekly" as Period, label: "This week" },
            { value: "monthly" as Period, label: "This month" },
            { value: "all" as Period, label: "All time" },
          ]}
          value={period}
          onChange={setPeriod}
        />
      </div>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Leaderboard">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Tipster</th>
              <th scope="col" className="num">{metric === "profit" ? "Net profit" : "Yield"}</th>
              <th scope="col" className="num">{metric === "profit" ? "Yield" : "Net profit"}</th>
              <th scope="col" className="num">Win rate</th>
              <th scope="col" className="num">Tickets</th>
              <th scope="col" className="num">Staked</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.user_id}>
                <td>
                  <span className={`rank${r.rank === 1 ? " rank--1" : ""}`}>{r.rank}</span>
                </td>
                <th scope="row">
                  <Link className="social__link" to={`/u/${r.username}`}>
                    {r.username}
                  </Link>
                </th>
                <td className={`num ${r[metric] >= 0 ? "pos" : "neg"}`}>
                  {metric === "profit" ? signed(r.profit, " $") : signed(r.yield, "%")}
                </td>
                <td className="num">
                  {metric === "profit" ? signed(r.yield, "%") : signed(r.profit, " $")}
                </td>
                <td className="num">{r.win_rate.toFixed(1)}%</td>
                <td className="num">
                  {r.total} <small className="muted">({r.won} won)</small>
                </td>
                <td className="num">{r.staked} $</td>
              </tr>
            ))}
            {loaded && !rows.length && (
              <tr>
                <td colSpan={7} className="empty">
                  Nobody qualifies for this period yet. Play some tickets!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
