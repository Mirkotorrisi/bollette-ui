import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Badges, StatsGrid } from "../../components/Social/StatsGrid";
import { CopyLinkButton, TicketCard } from "../../components/Social/TicketCard";
import { PublicProfile as Profile, publicProfileUrl } from "../../consts/social";
import { selectUser } from "../../redux/user";
import { getPublicProfile } from "../../service/social";
import "../../components/Social/social.scss";

export const PublicProfile = () => {
  const { username = "" } = useParams();
  const user = useSelector(selectUser);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let alive = true;
    setProfile(null);
    setNotFound(false);
    getPublicProfile(username)
      .then((p) => alive && setProfile(p))
      .catch(() => alive && setNotFound(true));
    return () => {
      alive = false;
    };
  }, [username]);

  if (notFound)
    return (
      <section className="flex-1 flex flex-col items-center justify-center">
        <h1 className="social__title">Tipster not found</h1>
      </section>
    );
  if (!profile) return null;

  const isMe = user.username === profile.username;

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-8 w-full">
      <header className="flex flex-col items-center gap-2 text-center">
        <h1 className="social__title">
          <i className="fas fa-user-circle"></i> {profile.username}
        </h1>
        <p className="social__muted">
          {isMe ? "This is your public tipster profile" : "Tipster profile"}
          {" · "}balance {profile.account_sum} $
        </p>
        <CopyLinkButton
          url={publicProfileUrl(profile.username)}
          label="Share profile"
        />
      </header>

      <div className="w-full max-w-4xl flex flex-col gap-6">
        <StatsGrid stats={profile.stats} />

        <div className="social__card p-4 flex flex-col gap-3">
          <h2 className="social__subtitle">Badges</h2>
          <Badges badges={profile.badges} />
          {profile.trophies.length ? (
            <ul className="social__muted text-sm">
              {profile.trophies.map((t) => (
                <li key={`${t.context_id}`}>
                  <i className="fas fa-trophy"></i> Won survivor{" "}
                  <b>{t.tournament_name ?? `#${t.context_id}`}</b>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="social__subtitle">Last settled tickets</h2>
          <p className="social__muted text-sm">
            Open tickets are not shown on public profiles.
          </p>
          {profile.recent_tickets.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {profile.recent_tickets.map((t) => (
                <TicketCard ticket={t} key={t.ticket_id} shareable={isMe} />
              ))}
            </div>
          ) : (
            <p className="social__muted">No settled tickets yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};
