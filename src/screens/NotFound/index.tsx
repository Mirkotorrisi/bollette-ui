import React from "react";
import { Link } from "react-router-dom";

export const NotFound = () => (
  <section className="page page--narrow">
    <div className="empty-state">
      <span className="eyebrow">Error 404</span>
      <h1 className="page__title">This page is off the board</h1>
      <p className="page__lede">The link may be old or mistyped.</p>
      <Link className="btn btn--primary" to="/play">
        Back to the odds board
      </Link>
    </div>
  </section>
);
