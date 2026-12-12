import React, { useState } from "react";
import { leagues, markets } from "../../../consts/entities";
import { CHAMPIONSHIPS, MARKETS } from "../../../consts/enums";
import { Segmented } from "../../../components/ui/Segmented";
import { Match } from "../../../service";
import { leagueFlags } from "../LeagueMenu/LeagueMenu";
import { QuotaComponent } from "./QuotaComponent";
import { TableHead } from "./TableHead";
import { useQueryBetList } from "./hooks/useQueryBetList";
import "./index.scss";

interface Props {
  championship: CHAMPIONSHIPS;
}
export const Table = ({ championship }: Props) => {
  const [market, setMarket] = useState<MARKETS>(MARKETS.H2H);

  const list = useQueryBetList({ championship, delay: 600000 });

  const selectedMarket = markets.find((m) => m.key === market);
  const league = leagues.find((l) => l.key === championship);

  return (
    <section className="odds" aria-labelledby="odds-title">
      <header className="odds__head">
        <div className="odds__league">
          {league && (
            <img
              src={leagueFlags[league.flag]}
              alt=""
              width={32}
              height={32}
              className="odds__flag"
            />
          )}
          <div>
            <span className="eyebrow">Football</span>
            <h1 id="odds-title" className="odds__title">
              {league?.label ?? championship}
            </h1>
          </div>
        </div>
        <Segmented
          label="Market"
          options={markets.map(({ key, label }) => ({ value: key, label }))}
          value={market}
          onChange={setMarket}
        />
      </header>
      {list === undefined ? (
        <div className="empty-state">Loading odds…</div>
      ) : list.length ? (
        <div
          className="table-wrap"
          tabIndex={0}
          role="region"
          aria-labelledby="odds-title"
        >
          <table className="data-table odds-table">
            <TableHead market={selectedMarket!} />
            <tbody>
              {list.map((match: Match, index: number) => (
                <QuotaComponent
                  key={championship + market + index}
                  match={match}
                  market={market}
                />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <i className="fas fa-calendar-times" aria-hidden="true"></i>
          No odds for this league right now. Try another one.
        </div>
      )}
    </section>
  );
};
