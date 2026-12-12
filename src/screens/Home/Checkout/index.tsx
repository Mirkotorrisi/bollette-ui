import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Segmented } from "../../../components/ui/Segmented";
import { BET_MODE } from "../../../consts/social";
import { useBetContexts } from "../../../hooks/useBetContexts";
import useCheckout from "../../../hooks/useCheckout";
import { clearTicket, GLOBAL_CONTEXT, setBetContext } from "../../../redux/tickets";
import { selectUser } from "../../../redux/user";
import { useAppDispatch } from "../../../store";
import CheckoutItem from "./CheckoutItem/CheckoutItem";
import "./index.scss";

const BET_IMPORTS = [2, 5, 10, 20];

export const Checkout = () => {
  const dispatch = useAppDispatch();
  const {
    oddsChanged,
    sum,
    setSum,
    ticket,
    showTotalContainer,
    handleSubmit,
    multiplier,
    setShowTotalContainer,
    context,
  } = useCheckout();
  const user = useSelector(selectUser);
  const { contexts } = useBetContexts();
  const isSurvivor = context.mode === BET_MODE.SURVIVOR;
  const belowMinOdd =
    isSurvivor && !!context.minOdd && !!multiplier && multiplier < context.minOdd;

  // se il contesto selezionato non è più disponibile (es. logout) torna al saldo globale
  useEffect(() => {
    const stillThere = contexts.some(
      (c) => c.mode === context.mode && c.contextId === context.contextId
    );
    if (!stillThere) dispatch(setBetContext(GLOBAL_CONTEXT));
  }, [contexts, context, dispatch]);

  const count = ticket?.length ?? 0;
  const potential = multiplier ? (sum * multiplier).toFixed(2) : "0.00";

  return (
    <aside
      className={`slip card${count ? "" : " slip--empty"}${
        showTotalContainer ? " is-open" : ""
      }`}
      aria-labelledby="slip-title"
    >
      <header className="slip__head">
        <h2 id="slip-title" className="section-title">
          Your ticket
        </h2>
        <span className="chip chip--accent">
          {count} {count === 1 ? "pick" : "picks"}
        </span>
        <button
          type="button"
          className="slip__toggle"
          aria-expanded={showTotalContainer}
          aria-controls="slip-body"
          onClick={() => setShowTotalContainer(!showTotalContainer)}
        >
          <span>{multiplier ? `${multiplier.toFixed(2)} odds` : "Open"}</span>
          <i
            className={`fas fa-chevron-${showTotalContainer ? "down" : "up"}`}
            aria-hidden="true"
          ></i>
          <span className="sr-only">{showTotalContainer ? "Hide ticket" : "Show ticket"}</span>
        </button>
      </header>

      <div className="slip__body" id="slip-body">
        {count ? (
          <ul className="slip__list">
            {ticket.map((bet) => (
              <CheckoutItem bet={bet} key={bet.id} />
            ))}
          </ul>
        ) : (
          <p className="slip__empty muted">
            Pick an odd on the board to start a ticket.
          </p>
        )}

        {count ? (
          <div className="slip__form">
            {oddsChanged ? (
              <p className="notice notice--warn" role="alert">
                <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                <span>Some odds changed. Check your picks and place the ticket again.</span>
              </p>
            ) : null}

            {user.id && contexts.length > 1 ? (
              <div className="field">
                <label className="field__label" htmlFor="slip-context">
                  Play in
                </label>
                <select
                  id="slip-context"
                  className="input"
                  value={`${context.mode}:${context.contextId ?? ""}`}
                  onChange={(e) => {
                    const [mode, id] = e.target.value.split(":");
                    const next = contexts.find(
                      (c) => c.mode === mode && String(c.contextId ?? "") === id
                    );
                    dispatch(setBetContext(next ?? GLOBAL_CONTEXT));
                  }}
                >
                  {contexts.map((c) => (
                    <option
                      key={`${c.mode}:${c.contextId ?? ""}`}
                      value={`${c.mode}:${c.contextId ?? ""}`}
                    >
                      {c.mode === BET_MODE.GLOBAL
                        ? c.label
                        : `${c.mode === BET_MODE.LEAGUE ? "League" : "Survivor"}: ${c.label}`}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {isSurvivor ? (
              <p className={`notice${belowMinOdd ? " notice--warn" : ""}`}>
                <i className="fas fa-shield-alt" aria-hidden="true"></i>
                <span>
                  Survivor pick: one ticket this round, total odds at least{" "}
                  <b>{context.minOdd}</b>. No credits staked.
                </span>
              </p>
            ) : (
              <div className="field">
                <span className="field__label" id="slip-stake-label">
                  Stake
                </span>
                <div className="slip__stake">
                  <Segmented
                    label="Quick stake"
                    options={BET_IMPORTS.map((n) => ({ value: n, label: `${n}` }))}
                    value={sum}
                    onChange={setSum}
                  />
                  <input
                    className="input slip__amount"
                    type="number"
                    inputMode="decimal"
                    min="2"
                    aria-labelledby="slip-stake-label"
                    value={sum}
                    onChange={(e) => setSum(+e.target.value)}
                  />
                </div>
              </div>
            )}

            <dl className="slip__totals">
              <div>
                <dt>Total odds</dt>
                <dd>{multiplier ? multiplier.toFixed(2) : "—"}</dd>
              </div>
              {!isSurvivor && (
                <div className="slip__win">
                  <dt>Potential win</dt>
                  <dd>{potential} $</dd>
                </div>
              )}
            </dl>

            <button
              type="button"
              className="btn btn--primary btn--lg btn--block"
              onClick={() => handleSubmit()}
              disabled={belowMinOdd}
            >
              {isSurvivor ? "Lock survivor pick" : `Place ticket · ${sum} $`}
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm slip__clear"
              onClick={() => dispatch(clearTicket())}
            >
              Clear ticket
            </button>
          </div>
        ) : null}
      </div>
    </aside>
  );
};
