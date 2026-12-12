import React, { useCallback, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { hideModal, selectModal } from "../../redux/modals";
import { logOut } from "../../redux/user";
import { useAppDispatch } from "../../store";
import "./index.scss";

const Modal = () => {
  const modal = useSelector(selectModal);
  const dispatch = useAppDispatch();
  const navigation = useNavigate();
  const ref = useRef<HTMLDialogElement>(null);
  const {
    error,
    status,
    show,
    title,
    maxWin,
    ticket_id,
    account_sum,
    context_label,
    balance,
    mode,
  } = modal;

  const isError = !!error;
  const isSession = status === 401;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (show && !dialog.open) dialog.showModal();
    if (!show && dialog.open) dialog.close();
  }, [show]);

  const closeModal = useCallback(() => {
    if (isSession) {
      navigation("/login");
      dispatch(logOut());
    }
    dispatch(hideModal());
  }, [isSession, navigation, dispatch]);

  const rows: [string, React.ReactNode][] = [];
  if (context_label)
    rows.push([mode === "SURVIVOR" ? "Survivor" : "League", context_label]);
  if (maxWin && mode !== "SURVIVOR") rows.push(["Potential win", `${maxWin} $`]);
  if (balance != null && mode === "LEAGUE") rows.push(["League balance", `${balance} $`]);
  if (account_sum) rows.push(["Your balance", `${account_sum} $`]);
  if (ticket_id) rows.push(["Ticket", `#${ticket_id}`]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={() => show && closeModal()}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dialog__panel">
        <span
          className={`dialog__icon${isError ? " dialog__icon--error" : ""}`}
          aria-hidden="true"
        >
          <i
            className={`fas fa-${
              isSession ? "lock" : isError ? "exclamation" : "check"
            }`}
          ></i>
        </span>
        <h2 id="dialog-title" className="dialog__title">
          {title || "Ticket placed"}
        </h2>
        {error && (
          <p className="dialog__text">
            {error}
            {status && !isSession ? (
              <span className="muted"> · Error {status}</span>
            ) : null}
          </p>
        )}
        {rows.length ? (
          <dl className="dialog__rows">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <button
          type="button"
          className={`btn btn--block ${isError ? "btn--dark" : "btn--primary"}`}
          onClick={closeModal}
          autoFocus
        >
          {isSession ? "Log in again" : isError ? "Close" : "Done"}
        </button>
      </div>
    </dialog>
  );
};
export default Modal;
