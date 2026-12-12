import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Segmented } from "../../../components/ui/Segmented";
import { selectUser } from "../../../redux/user";
import { getRankingBalance, getRankingWins } from "../../../service";

interface RankingRow {
  username: string;
  account_sum?: number;
  max_win?: number;
}
type RankType = "BALANCE" | "MAX_WIN";

export const Ranking = () => {
  const [ranking, setRanking] = useState<RankingRow[]>([]);
  const [rankType, setRankType] = useState<RankType>("BALANCE");
  const user = useSelector(selectUser);

  useEffect(() => {
    let alive = true;
    (rankType === "BALANCE" ? getRankingBalance() : getRankingWins())
      .then((res) => alive && setRanking(res?.data ?? []))
      .catch(() => alive && setRanking([]));
    return () => {
      alive = false;
    };
  }, [rankType]);

  return (
    <section className="card ranking" aria-labelledby="ranking-title">
      <header className="ranking__head">
        <h2 id="ranking-title" className="eyebrow">
          Top players
        </h2>
        <Segmented
          label="Rank by"
          block
          options={[
            { value: "BALANCE" as RankType, label: "Balance" },
            { value: "MAX_WIN" as RankType, label: "Best win" },
          ]}
          value={rankType}
          onChange={setRankType}
        />
      </header>
      <table className="data-table data-table--compact ranking__table">
        <colgroup>
          <col style={{ width: 44 }} />
          <col />
          <col style={{ width: 72 }} />
        </colgroup>
        <thead className="sr-only">
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">Player</th>
            <th scope="col">{rankType === "BALANCE" ? "Balance" : "Best win"}</th>
          </tr>
        </thead>
        <tbody>
          {ranking.map(({ username, account_sum, max_win }, index) => (
            <tr key={username + index} className={username === user.username ? "is-me" : undefined}>
              <td>
                <span className={`rank${index === 0 ? " rank--1" : ""}`}>{index + 1}</span>
              </td>
              <th scope="row">{username}</th>
              <td className="num">{Number(account_sum ?? max_win ?? 0).toFixed(0)} $</td>
            </tr>
          ))}
          {!ranking.length && (
            <tr>
              <td colSpan={3} className="empty">
                No players yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
};
