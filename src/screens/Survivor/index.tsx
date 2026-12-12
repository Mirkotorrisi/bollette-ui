import moment from "moment";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { SurvivorTournament } from "../../consts/social";
import { selectUser } from "../../redux/user";
import { createSurvivor, getSurvivorList, joinSurvivor } from "../../service/social";
import "../../components/Social/social.scss";

type RoundInput = { starts_at: string; ends_at: string };

const nextSaturdayNoon = () => {
  const d = moment().day(6).hour(12).minute(0).second(0);
  return d.isBefore() ? d.add(7, "days") : d;
};

const defaultRounds = (): RoundInput[] => {
  const sat = nextSaturdayNoon();
  return [
    {
      starts_at: sat.format("YYYY-MM-DDTHH:mm"),
      ends_at: sat.clone().endOf("day").format("YYYY-MM-DDTHH:mm"),
    },
    {
      starts_at: sat.clone().add(1, "day").format("YYYY-MM-DDTHH:mm"),
      ends_at: sat.clone().add(1, "day").endOf("day").format("YYYY-MM-DDTHH:mm"),
    },
  ];
};

export const statusTag = (s: SurvivorTournament["status"]) =>
  s === "open"
    ? "social__tag--active"
    : s === "running"
    ? ""
    : s === "finished"
    ? "social__tag--ongoing"
    : "social__tag--lost";

export const Survivor = () => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const [list, setList] = useState<SurvivorTournament[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [minOdd, setMinOdd] = useState(1.5);
  const [rounds, setRounds] = useState<RoundInput[]>(defaultRounds());

  const load = useCallback(async () => {
    try {
      setList(await getSurvivorList());
    } catch {
      setList([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await createSurvivor({
      name,
      min_odd: minOdd,
      rounds: rounds.map((r) => ({
        starts_at: new Date(r.starts_at).toISOString(),
        ends_at: new Date(r.ends_at).toISOString(),
      })),
    });
    navigate(`/survivor/${created.tournament.id}`);
  };

  const onJoin = async (id: number) => {
    await joinSurvivor(id);
    load();
  };

  const updateRound = (i: number, key: keyof RoundInput, value: string) =>
    setRounds(rounds.map((r, idx) => (idx === i ? { ...r, [key]: value } : r)));

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-6 w-full">
      <h1 className="social__title">Survivor</h1>
      <p className="social__muted text-center max-w-xl">
        One pick per round, minimum odd required. Win and you move on; lose or skip a
        round and you're out. Last one standing takes the trophy.
      </p>

      {user.id ? (
        <button className="social__button" onClick={() => setShowCreate(!showCreate)}>
          <i className="fas fa-plus"></i> Create tournament
        </button>
      ) : (
        <Link className="social__link" to="/login?redirect=/survivor">
          Log in to join or create a tournament
        </Link>
      )}

      {showCreate && (
        <form className="form flex flex-col p-8 gap-3 w-full max-w-lg" onSubmit={onCreate}>
          <label className="form__label" htmlFor="sv-name">Tournament name</label>
          <input
            id="sv-name"
            className="form__input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={3}
            placeholder="Survivor del weekend"
          />
          <label className="form__label" htmlFor="sv-odd">Minimum total odd per pick</label>
          <input
            id="sv-odd"
            className="form__input"
            type="number"
            step="0.05"
            min={1.01}
            value={minOdd}
            onChange={(e) => setMinOdd(Number(e.target.value))}
          />
          <span className="form__label">Rounds</span>
          <p className="social__muted text-sm">
            Deadline = last moment to lock the pick; matches must kick off between the
            deadline and the end of the round.
          </p>
          {rounds.map((r, i) => (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center" key={i}>
              <span className="form__label">Round {i + 1}</span>
              <input
                className="form__input md:col-span-2"
                type="datetime-local"
                aria-label={`Round ${i + 1} deadline`}
                value={r.starts_at}
                onChange={(e) => updateRound(i, "starts_at", e.target.value)}
                required
              />
              <input
                className="form__input md:col-span-2"
                type="datetime-local"
                aria-label={`Round ${i + 1} end`}
                value={r.ends_at}
                onChange={(e) => updateRound(i, "ends_at", e.target.value)}
                required
              />
            </div>
          ))}
          <div className="flex gap-2">
            <button
              type="button"
              className="social__button social__button--ghost"
              onClick={() => {
                const last = rounds[rounds.length - 1];
                const start = moment(last.ends_at).add(6, "days").hour(12).minute(0);
                setRounds([
                  ...rounds,
                  {
                    starts_at: start.format("YYYY-MM-DDTHH:mm"),
                    ends_at: start.clone().endOf("day").format("YYYY-MM-DDTHH:mm"),
                  },
                ]);
              }}
            >
              + Add round
            </button>
            {rounds.length > 1 && (
              <button
                type="button"
                className="social__button social__button--ghost"
                onClick={() => setRounds(rounds.slice(0, -1))}
              >
                − Remove last
              </button>
            )}
          </div>
          <button className="btn btn--primary btn--block mt-2" type="submit">
            Create
          </button>
        </form>
      )}

      <div className="w-full max-w-4xl grid gap-4 md:grid-cols-2">
        {list.map((t) => (
          <article className="social__card p-4 flex flex-col gap-2" key={t.id}>
            <header className="flex justify-between items-start gap-2">
              <Link className="social__subtitle social__link" to={`/survivor/${t.id}`}>
                {t.name}
              </Link>
              <span className={`social__tag ${statusTag(t.status)}`}>{t.status}</span>
            </header>
            <p className="social__muted text-sm">
              {t.rounds_count} round{t.rounds_count === 1 ? "" : "s"} · min odd{" "}
              {t.min_odd.toFixed(2)} · {t.participants_count} player
              {t.participants_count === 1 ? "" : "s"}
              {t.status === "running" ? ` · ${t.active_count} still alive` : ""}
            </p>
            <p className="text-sm">
              {t.status === "open"
                ? `Registrations close ${moment(t.first_round_starts_at).fromNow()} (${moment(
                    t.first_round_starts_at
                  ).format("DD/MM HH:mm")})`
                : t.status === "finished"
                ? t.winner_username
                  ? `Winner: ${t.winner_username}`
                  : "Finished without a winner"
                : t.status === "cancelled"
                ? "Cancelled (not enough players)"
                : "In progress"}
            </p>
            <div className="flex gap-2 items-center flex-wrap">
              {t.is_participant ? (
                <span
                  className={`social__tag social__tag--${t.my_status ?? "ongoing"}`}
                >
                  you: {t.my_status}
                </span>
              ) : t.registration_open && t.status === "open" && user.id ? (
                <button className="social__button" onClick={() => onJoin(t.id)}>
                  Join
                </button>
              ) : null}
              <Link className="social__link text-sm" to={`/survivor/${t.id}`}>
                Details
              </Link>
            </div>
          </article>
        ))}
        {!list.length && (
          <p className="social__muted md:col-span-2 text-center">
            No tournaments yet. Be the first to create one!
          </p>
        )}
      </div>
    </section>
  );
};
