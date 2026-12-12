import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LeaderboardRow } from "../../consts/social";
import { getLeaderboard } from "../../service/social";
import "../../components/Social/social.scss";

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

  const Toggle = <T extends string>({
    options,
    value,
    onChange,
  }: {
    options: { key: T; label: string }[];
    value: T;
    onChange: (v: T) => void;
  }) => (
    <div className="flex gap-2 flex-wrap">
      {options.map((o) => (
        <button
          key={o.key}
          className={`px-2 table__header__button${value === o.key ? "--focused" : ""}`}
          onClick={() => onChange(o.key)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-6 w-full">
      <h1 className="social__title">Leaderboard</h1>
      <p className="social__muted text-center max-w-xl">
        Ranked on settled tickets played with the global balance. Only players with
        at least 3 settled tickets are listed.
      </p>
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <Toggle
          options={[
            { key: "profit", label: "Net profit" },
            { key: "yield", label: "Yield" },
          ]}
          value={metric}
          onChange={setMetric}
        />
        <Toggle
          options={[
            { key: "weekly", label: "This week" },
            { key: "monthly", label: "This month" },
            { key: "all", label: "All time" },
          ]}
          value={period}
          onChange={setPeriod}
        />
      </div>
      <div className="w-full max-w-4xl overflow-x-auto">
        <table className="social__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Tipster</th>
              <th>{metric === "profit" ? "Net profit" : "Yield"}</th>
              <th>{metric === "profit" ? "Yield" : "Net profit"}</th>
              <th>Win rate</th>
              <th>Tickets</th>
              <th>Staked</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr className="social__table__row" key={r.user_id}>
                <td>{r.rank}</td>
                <td>
                  <Link className="social__link" to={`/u/${r.username}`}>
                    {r.username}
                  </Link>
                </td>
                <td className={r[metric] >= 0 ? "bet_item--won" : "bet_item--lost"}>
                  {metric === "profit" ? signed(r.profit, " $") : signed(r.yield, "%")}
                </td>
                <td>
                  {metric === "profit" ? signed(r.yield, "%") : signed(r.profit, " $")}
                </td>
                <td>{r.win_rate.toFixed(1)}%</td>
                <td>
                  {r.total} <small className="social__muted">({r.won} won)</small>
                </td>
                <td>{r.staked} $</td>
              </tr>
            ))}
            {loaded && !rows.length && (
              <tr>
                <td colSpan={7} className="text-center py-4 social__muted">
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
