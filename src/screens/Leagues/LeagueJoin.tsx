import moment from "moment";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { League } from "../../consts/social";
import { joinLeague, previewLeague } from "../../service/social";
import "../../components/Social/social.scss";

export const LeagueJoin = () => {
  const { code = "" } = useParams();
  const navigate = useNavigate();
  const [league, setLeague] = useState<League | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    previewLeague(code)
      .then(setLeague)
      .catch(() => setError(true));
  }, [code]);

  const onJoin = async () => {
    const joined = await joinLeague(code);
    navigate(`/leagues/${joined.id}`);
  };

  if (error)
    return (
      <section className="flex-1 flex flex-col items-center justify-center gap-4">
        <h1 className="social__title">Invalid invite</h1>
        <Link className="social__link" to="/leagues">
          Go to your leagues
        </Link>
      </section>
    );
  if (!league) return null;

  return (
    <section className="flex-1 flex flex-col items-center justify-center py-16 px-4 gap-4">
      <p className="social__muted">You have been invited to</p>
      <h1 className="social__title text-center">{league.name}</h1>
      <p className="social__muted text-center">
        {league.members_count} member{league.members_count === 1 ? "" : "s"} · budget{" "}
        {league.initial_budget} $ · {moment(league.starts_at).format("DD/MM/YY")} →{" "}
        {moment(league.ends_at).format("DD/MM/YY")}
      </p>
      {league.is_member ? (
        <Link className="social__button" to={`/leagues/${league.id}`}>
          You're in! Open the league
        </Link>
      ) : league.is_over ? (
        <p className="bet_item--lost">This league is over.</p>
      ) : (
        <button className="social__button" onClick={onJoin}>
          Join with {league.initial_budget} $ budget
        </button>
      )}
    </section>
  );
};
