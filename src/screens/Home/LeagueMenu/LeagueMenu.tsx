import React from "react";
import bundesliga from "../../../assets/flags/bundesliga.png";
import championsLeague from "../../../assets/flags/champions_league.png";
import europaLeague from "../../../assets/flags/europa_league.png";
import laLiga from "../../../assets/flags/la_liga.png";
import ligaMax from "../../../assets/flags/liga_max.svg";
import premierLeague from "../../../assets/flags/premier_league.png";
import primeiraLiga from "../../../assets/flags/primeira_liga.png";
import serieB from "../../../assets/flags/seerie_b.png";
import serieA from "../../../assets/flags/serie_a.png";
import { CHAMPIONSHIPS } from "../../../consts/enums";

export const leagueFlags: Record<string, string> = {
  premierLeague,
  serieA,
  serieB,
  ligaMax,
  bundesliga,
  laLiga,
  primeiraLiga,
  championsLeague,
  europaLeague,
};

type Props = {
  leagues: {
    key: CHAMPIONSHIPS;
    label: string;
    flag: string;
  }[];
  setChampionship: React.Dispatch<React.SetStateAction<CHAMPIONSHIPS>>;
  championship: string;
};

const LeagueMenu = ({ leagues, setChampionship, championship }: Props) => (
  <nav className="leagues" aria-label="Football leagues">
    <h2 className="eyebrow leagues__title">Leagues</h2>
    <ul className="leagues__list">
      {leagues.map(({ key, label, flag }) => (
        <li key={key}>
          <button
            type="button"
            className="leagues__item"
            aria-current={key === championship ? "true" : undefined}
            onClick={() => setChampionship(key)}
          >
            <img
              className="leagues__flag"
              src={leagueFlags[flag]}
              alt=""
              width={20}
              height={20}
              loading="lazy"
            />
            <span>{label}</span>
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

export default LeagueMenu;
