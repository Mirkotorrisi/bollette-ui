import React from "react";
import { Link } from "react-router-dom";
import { Loader } from "../../../components/Loader";
import useBetAssistant from "../../../hooks/useBetAssistant";

const BetAssistant = () => {
  const { handleChange, handleSubmit, message, input, isLoading } =
    useBetAssistant();
  return (
    <section className="card assistant" aria-labelledby="assistant-title">
      <div className="assistant__copy">
        <span className="chip chip--accent">
          <i className="fas fa-robot" aria-hidden="true"></i> AI assistant
        </span>
        <h2 id="assistant-title" className="assistant__title">
          Build a ticket by chatting
        </h2>
        <p className="muted assistant__text">
          Ask for picks the way you would ask a bookmaker, then tell it to check
          out. It runs on a real model, so replies take a few seconds and can be
          wrong. <Link to="/credits#bet-assistant" className="text-link">How it works</Link>
        </p>
      </div>
      <form
        className="assistant__form"
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) handleSubmit();
        }}
      >
        <label htmlFor="assistant-input" className="sr-only">
          Your request
        </label>
        <input
          id="assistant-input"
          type="text"
          className="input"
          placeholder="e.g. Arsenal to win and over 2.5 in Chelsea game"
          value={input}
          onChange={handleChange}
          autoComplete="off"
        />
        <button type="submit" className="btn btn--dark" disabled={isLoading}>
          {isLoading ? <Loader isSmall /> : <i className="fas fa-arrow-up" aria-hidden="true"></i>}
          Send
        </button>
      </form>
      {message ? (
        <p className="notice assistant__reply" role="status">
          <i className="fas fa-robot" aria-hidden="true"></i>
          <span>{message}</span>
        </p>
      ) : null}
    </section>
  );
};

export default BetAssistant;
