import moment from "moment";
import React, { useCallback, useEffect, useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { CopyLinkButton } from "../../components/Social/TicketCard";
import { League, leagueJoinUrl } from "../../consts/social";
import { createLeague, getMyLeagues, joinLeague } from "../../service/social";
import "../../components/Social/social.scss";

const toIso = (local: string) => new Date(local).toISOString();
const defaultStart = moment().format("YYYY-MM-DDTHH:mm");
const defaultEnd = moment().add(1, "month").format("YYYY-MM-DDTHH:mm");

export const Leagues = () => {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const { register, handleSubmit, reset } = useForm();

  const load = useCallback(async () => {
    try {
      setLeagues(await getMyLeagues());
    } catch {
      setLeagues([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onCreate = async ({
    name,
    initial_budget,
    starts_at,
    ends_at,
    reset_rule,
  }: FieldValues) => {
    await createLeague({
      name,
      initial_budget: Number(initial_budget),
      starts_at: toIso(starts_at),
      ends_at: toIso(ends_at),
      reset_rule,
    });
    reset();
    setShowCreate(false);
    load();
  };

  const onJoin = async () => {
    if (!joinCode.trim()) return;
    await joinLeague(joinCode.trim());
    setJoinCode("");
    load();
  };

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-6 w-full">
      <h1 className="social__title">Private leagues</h1>
      <p className="social__muted text-center max-w-xl">
        Challenge your friends with a separate budget. Everyone starts with the same
        credits; the league balance never touches your global one.
      </p>

      <div className="flex flex-col md:flex-row gap-3 items-center">
        <button className="social__button" onClick={() => setShowCreate(!showCreate)}>
          <i className="fas fa-plus"></i> Create league
        </button>
        <span className="flex gap-2">
          <input
            className="social__input uppercase"
            aria-label="Invite code"
            placeholder="Invite code"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
          />
          <button className="social__button social__button--ghost" onClick={onJoin}>
            Join
          </button>
        </span>
      </div>

      {showCreate && (
        <form
          className="form flex flex-col p-8 gap-3 w-full max-w-md"
          onSubmit={handleSubmit(onCreate)}
        >
          <label className="form__label" htmlFor="lg-name">League name</label>
          <input
            id="lg-name"
            className="form__input"
            placeholder="Amici del bar"
            {...register("name", { required: true, minLength: 3 })}
          />
          <label className="form__label" htmlFor="lg-budget">Initial budget (credits for everyone)</label>
          <input
            id="lg-budget"
            className="form__input"
            type="number"
            min={10}
            defaultValue={1000}
            {...register("initial_budget", { required: true, min: 10 })}
          />
          <label className="form__label" htmlFor="lg-start">Bets allowed from</label>
          <input
            id="lg-start"
            className="form__input"
            type="datetime-local"
            defaultValue={defaultStart}
            {...register("starts_at", { required: true })}
          />
          <label className="form__label" htmlFor="lg-end">Until</label>
          <input
            id="lg-end"
            className="form__input"
            type="datetime-local"
            defaultValue={defaultEnd}
            {...register("ends_at", { required: true })}
          />
          <label className="form__label">Budget reset</label>
          <select className="form__input" {...register("reset_rule")}>
            <option value="none">Never (single competition)</option>
            <option value="daily">Every day</option>
            <option value="weekly">Every week (matchday mode)</option>
            <option value="monthly">Every month</option>
          </select>
          <button className="btn btn--primary btn--block mt-2" type="submit">
            Create
          </button>
        </form>
      )}

      <div className="w-full max-w-4xl grid gap-4 md:grid-cols-2">
        {leagues.map((l) => (
          <article className="social__card p-4 flex flex-col gap-2" key={l.id}>
            <header className="flex justify-between items-start gap-2">
              <Link className="social__subtitle social__link" to={`/leagues/${l.id}`}>
                {l.name}
              </Link>
              <span
                className={`social__tag ${
                  l.is_active ? "social__tag--active" : "social__tag--ongoing"
                }`}
              >
                {l.is_active
                  ? "active"
                  : moment(l.ends_at).isBefore()
                  ? "over"
                  : "not started"}
              </span>
            </header>
            <p className="social__muted text-sm">
              {moment(l.starts_at).format("DD/MM/YY")} →{" "}
              {moment(l.ends_at).format("DD/MM/YY")} · {l.members_count} member
              {l.members_count === 1 ? "" : "s"} · budget {l.initial_budget} $
              {l.reset_rule !== "none" ? ` · reset ${l.reset_rule}` : ""}
            </p>
            <p>
              Your balance: <b className="bet_item--won">{l.my_balance} $</b>
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="social__code">{l.code}</span>
              <CopyLinkButton url={leagueJoinUrl(l.code)} label="Invite link" />
            </div>
          </article>
        ))}
        {!leagues.length && (
          <p className="social__muted md:col-span-2 text-center">
            You are not in any league yet. Create one or paste an invite code.
          </p>
        )}
      </div>
    </section>
  );
};
