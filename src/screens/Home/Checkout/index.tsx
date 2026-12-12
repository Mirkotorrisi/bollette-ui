import React, { useEffect } from "react";
import { useSelector } from "react-redux";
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

  if (!ticket?.length) return null;

  return (
    <section
      className={`checkout__container fixed lg:static flex-col col-span-3 ${
        showTotalContainer ? "top-20" : "-bottom-1/2"
      } `}
    >
      <p className="mb-4 checkout__title hidden lg:block">Your ticket</p>
      <div className="checkout w-screen lg:w-auto p-8">
        <button
          className="flex justify-between mb-4 w-full lg:hidden checkout__show-btn"
          onClick={() => setShowTotalContainer(!showTotalContainer)}
          style={{
            animation: `superglow ${ticket.length}s`,
          }}
        >
          Checkout
          <i
            className={`fas fa-${showTotalContainer ? "times" : "chevron-up"}`}
          ></i>
        </button>
        {ticket?.map((bet, index) => (
          <CheckoutItem bet={bet} index={index} key={bet.id} />
        ))}
        <div className="flex flex-col">
          {ticket.length ? (
            <button
              className="checkout__footer__empty mb-4 mt-2"
              onClick={() => dispatch(clearTicket())}
            >
              Empty your ticket
            </button>
          ) : (
            <p>You have placed no bets yet!</p>
          )}
          {oddsChanged ? (
            <div className="odds_changed p-2">
              <p>Some odds are changed! </p>
              <p>Check your ticket and submit it again</p>
            </div>
          ) : null}

          {user.id && contexts.length > 1 ? (
            <label className="checkout__context mt-4 flex flex-col gap-1">
              <span className="checkout__context__label">Play in</span>
              <select
                className="checkout__context__select p-2"
                value={`${context.mode}:${context.contextId ?? ""}`}
                onChange={(e) => {
                  const [mode, id] = e.target.value.split(":");
                  const next = contexts.find(
                    (c) =>
                      c.mode === mode &&
                      String(c.contextId ?? "") === id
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
            </label>
          ) : null}

          {isSurvivor ? (
            <p className={`checkout__survivor-hint mt-2 ${belowMinOdd ? "odds_changed p-2" : ""}`}>
              Survivor pick: one ticket for this round, min total odd{" "}
              <b>{context.minOdd}</b>. No credits are staked.
            </p>
          ) : null}

          <div className={`flex mt-4 ${isSurvivor ? "hidden" : ""}`}>
            {BET_IMPORTS.map((number) => (
              <button
                className={`mr-2 px-2 table__header__button${
                  sum === number ? "--focused" : ""
                }`}
                onClick={() => setSum(number)}
                key={number}
              >
                {number} $
              </button>
            ))}
          </div>
          <span className="flex">
            {!isSurvivor && (
              <input
                className="checkout__footer__input  p-4 mt-2"
                type="number"
                min="2"
                value={sum}
                onChange={(e) => setSum(+e.target.value)}
              />
            )}
            <button
              className={`checkout__footer__submit flex-grow p-4 mt-2 ${
                isSurvivor ? "checkout__footer__submit--full" : ""
              }`}
              onClick={() => handleSubmit()}
              disabled={belowMinOdd}
            >
              {isSurvivor ? "Lock pick" : "Submit"}
            </button>
          </span>

          {multiplier ? (
            <>
              <p className="checkout__multiplier mt-8 flex justify-between">
                Multiplier <span>{multiplier.toFixed(2) || 0}</span>
              </p>
              {!isSurvivor && (
                <p className="checkout__max_win flex justify-between">
                  Max win <span>{(sum * multiplier).toFixed(2)} $</span>
                </p>
              )}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
};
