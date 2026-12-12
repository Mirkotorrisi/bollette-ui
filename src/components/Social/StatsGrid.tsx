import React from "react";
import { Badge, badgeIcons, UserStats } from "../../consts/social";
import "./social.scss";

const signed = (n: number, suffix = "") =>
  `${n > 0 ? "+" : ""}${n.toFixed(2)}${suffix}`;

const valueClass = (n: number) =>
  `social__stat__value ${
    n > 0
      ? "social__stat__value--positive"
      : n < 0
      ? "social__stat__value--negative"
      : ""
  }`;

export const StatsGrid = ({ stats }: { stats: UserStats }) => (
  <div className="social__grid w-full">
    <div className="social__stat">
      <div className="social__stat__label">Net profit</div>
      <div className={valueClass(stats.profit)}>{signed(stats.profit, " $")}</div>
    </div>
    <div className="social__stat">
      <div className="social__stat__label">Yield</div>
      <div className={valueClass(stats.yield)}>{signed(stats.yield, "%")}</div>
    </div>
    <div className="social__stat">
      <div className="social__stat__label">Win rate</div>
      <div className="social__stat__value">{stats.win_rate.toFixed(1)}%</div>
    </div>
    <div className="social__stat">
      <div className="social__stat__label">Tickets</div>
      <div className="social__stat__value">
        {stats.total}{" "}
        <small className="social__muted">
          ({stats.won}W / {stats.lost}L)
        </small>
      </div>
    </div>
    <div className="social__stat">
      <div className="social__stat__label">Avg won odd</div>
      <div className="social__stat__value">{stats.avg_won_odd.toFixed(2)}</div>
    </div>
    <div className="social__stat">
      <div className="social__stat__label">Streak</div>
      <div
        className={
          stats.streak.type === "won"
            ? "social__stat__value social__stat__value--positive"
            : stats.streak.type === "lost"
            ? "social__stat__value social__stat__value--negative"
            : "social__stat__value"
        }
      >
        {stats.streak.length
          ? `${stats.streak.length} ${stats.streak.type === "won" ? "W" : "L"}`
          : "—"}
      </div>
    </div>
  </div>
);

export const Badges = ({ badges }: { badges: Badge[] }) =>
  badges.length ? (
    <div className="flex flex-wrap gap-2">
      {badges.map((b) => (
        <span className="social__badge" key={b.key} title={b.description}>
          <i className={badgeIcons[b.key] ?? "fas fa-star"}></i> {b.label}
        </span>
      ))}
    </div>
  ) : (
    <p className="social__muted">No badges yet</p>
  );
