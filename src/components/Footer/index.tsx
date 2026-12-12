import React from "react";
import { Link } from "react-router-dom";
import { Mark } from "../Mark";
import "./index.scss";

export const Footer = () => (
  <footer className="site-footer" id="footer">
    <div className="site-footer__inner">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <Link className="site-logo" to="/play">
            <Mark />
            Bollette
          </Link>
          <p className="site-footer__lede">
            Football betting, paid in credits only.
          </p>
        </div>

        <div className="site-footer__col">
          <h3>Play</h3>
          <ul>
            <li>
              <Link to="/play">Odds board</Link>
            </li>
            <li>
              <Link to="/tickets">Your tickets</Link>
            </li>
            <li>
              <Link to="/leaderboard">Leaderboard</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h3>Leagues</h3>
          <ul>
            <li>
              <Link to="/leagues">Private leagues</Link>
            </li>
            <li>
              <Link to="/survivor">Survivor</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h3>More</h3>
          <ul>
            <li>
              <Link to="/slot">Slot</Link>
            </li>
            <li>
              <Link to="/poker">Poker</Link>
            </li>
            <li>
              <Link to="/credits">Credits</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h3>About</h3>
          <ul>
            <li>
              <Link to="/aboutme">About me</Link>
            </li>
            <li>
              <a href="https://github.com/Mirkotorrisi" rel="noopener">
                Source on GitHub
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/mirko-torrisi/" rel="noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:mirko.torrisi92@gmail.com">Email</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__legal">
        <span>
          &copy; {new Date().getFullYear()} Bollette &nbsp;&middot;&nbsp; Not a real
          betting site: credits are never paid out.
        </span>
        <span>Logos are their owners&rsquo; trademarks.</span>
      </div>
    </div>
  </footer>
);
