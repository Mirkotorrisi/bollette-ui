import React, { useLayoutEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { logOut, selectUser, updateAccountSum } from "../../redux/user";
import { useAppDispatch } from "../../store";
import { DAILY_BONUS_THRESHOLD } from "../../consts/social";
import { showModal } from "../../redux/modals";
import { claimDailyBonus } from "../../service/social";
import { Mark } from "../Mark";
import "./index.scss";

// The Popover API is Baseline newly available: load the polyfill only where the native attribute is missing.
if (
  typeof HTMLElement !== "undefined" &&
  !Object.hasOwn(HTMLElement.prototype, "popover")
) {
  import("@oddbird/popover-polyfill");
}

const MENU_ID = "site-menu";

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </svg>
);

const GiftIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M3.5 9.5h17v4h-17zM5 13.5v7h14v-7M12 9.5v11M8.2 9.5C6 9.5 5 8.3 5 7s1-2.5 2.4-2.5c2 0 3.2 2.3 4.6 5m3.8 0c2.2 0 3.2-1.2 3.2-2.5s-1-2.5-2.4-2.5c-2 0-3.2 2.3-4.6 5" />
  </svg>
);

export const NavBar = () => {
  const user = useSelector(selectUser);
  const dispatch = useAppDispatch();
  const { isLight, switchTheme } = useTheme();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  // The collapsed layout is the default; script switches to the inline row only when it fits.
  const [wide, setWide] = useState(false);

  const canClaimBonus =
    !!user.id && Number(user.account_sum) < DAILY_BONUS_THRESHOLD;

  const handleLogOut = () => {
    dispatch(logOut());
  };

  const handleBonus = async () => {
    try {
      const res = await claimDailyBonus();
      dispatch(updateAccountSum(res.account_sum));
      dispatch(showModal({ title: "Daily bonus", account_sum: res.account_sum }));
    } catch {
      // l'errore è già mostrato dall'interceptor axios
    }
  };

  useLayoutEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastWidth = 0;
    let frame = 0;

    // Measure the row with the inline layout applied, without animating the switch.
    const measure = () => {
      const hadWide = header.classList.contains("is-wide");
      header.classList.add("is-measuring", "is-wide");
      const fits = inner.scrollWidth <= inner.clientWidth;
      header.classList.toggle("is-wide", hadWide);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => header.classList.remove("is-measuring"));
      setWide(fits);
    };

    // Inline: remeasure on every notification. Collapsed: only when the header grew.
    const sync = () => {
      const width = header.clientWidth;
      if (header.classList.contains("is-wide") || width > lastWidth) measure();
      lastWidth = width;
    };

    const observer = new ResizeObserver(sync);
    observer.observe(header);
    observer.observe(menu);
    sync();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  // A choice inside the popover closes it; inline, the list is not a popover and nothing happens.
  const closeMenu = (event: React.MouseEvent<HTMLUListElement>) => {
    const menu = menuRef.current;
    const target = event.target as HTMLElement;
    if (!menu || !menu.hasAttribute("popover") || !target.closest("a, button")) return;
    if (menu.matches(":popover-open")) menu.hidePopover();
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${wide ? " is-wide" : ""}`}
    >
      <div ref={innerRef} className="site-header__inner">
        <Link className="site-logo" to="/play">
          <Mark />
          Bollette
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget={MENU_ID}
            popoverTargetAction="toggle"
            aria-controls={MENU_ID}
          >
            <MenuIcon />
            <span>Menu</span>
          </button>

          <ul
            id={MENU_ID}
            ref={menuRef}
            className="site-menu"
            popover={wide ? undefined : "auto"}
            onClick={closeMenu}
          >
            <li>
              <NavLink to="/play">Odds board</NavLink>
            </li>
            {user.id && (
              <li>
                <NavLink to="/tickets">Tickets</NavLink>
              </li>
            )}
            <li>
              <NavLink to="/leagues">Leagues</NavLink>
            </li>
            <li>
              <NavLink to="/survivor">Survivor</NavLink>
            </li>
            <li>
              <NavLink to="/leaderboard">Leaderboard</NavLink>
            </li>
            <li>
              <NavLink to="/slot">Slot</NavLink>
            </li>
            <li>
              <NavLink to="/poker">Poker</NavLink>
            </li>
            {canClaimBonus && (
              <li>
                <button
                  type="button"
                  className="site-menu__bonus"
                  onClick={handleBonus}
                  title="Low balance: claim your daily bonus"
                >
                  <GiftIcon />
                  Daily bonus
                </button>
              </li>
            )}
            {user.id ? (
              <li>
                <button type="button" onClick={handleLogOut}>
                  Log out
                </button>
              </li>
            ) : (
              <li>
                <NavLink to="/login">Sign in</NavLink>
              </li>
            )}
            <li>
              <button
                type="button"
                className="site-menu__theme"
                onClick={switchTheme}
                aria-pressed={!isLight}
                aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
                title={isLight ? "Dark theme" : "Light theme"}
              >
                {isLight ? <MoonIcon /> : <SunIcon />}
                <span className="site-menu__theme-text">
                  {isLight ? "Dark theme" : "Light theme"}
                </span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="site-actions">
          {user.id ? (
            <Link className="pill pill--tonal" to="/tickets">
              <span className="site-actions__name">{user.username}</span>
              <span className="site-actions__sum">{user.account_sum} credits</span>
            </Link>
          ) : (
            <Link className="pill" to="/register">
              Get 100 free credits
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
