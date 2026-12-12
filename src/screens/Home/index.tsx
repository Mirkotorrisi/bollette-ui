import React, { useState } from "react";
import { leagues } from "../../consts/entities";
import { CHAMPIONSHIPS } from "../../consts/enums";
import BetAssistant from "./BetAssistant/BetAssistant";
import { Checkout } from "./Checkout";
import "./index.scss";
import LeagueMenu from "./LeagueMenu/LeagueMenu";
import { Ranking } from "./Ranking";
import { Table } from "./Table";

export const Home = () => {
  const [championship, setChampionship] = useState(
    CHAMPIONSHIPS.PREMIER_LEAGUE
  );

  return (
    <div className="board">
      <aside className="board__side">
        <LeagueMenu
          leagues={leagues}
          setChampionship={setChampionship}
          championship={championship}
        />
        <Ranking />
      </aside>
      <div className="board__main">
        <BetAssistant />
        <Table championship={championship} />
      </div>
      <Checkout />
    </div>
  );
};
