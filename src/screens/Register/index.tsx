import React, { useEffect } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import { registerUser, selectUser } from "../../redux/user";
import { useAppDispatch } from "../../store";
import {
  emailDomain,
  password,
  repeatPassword,
  username,
} from "../../utils/fieldValidators";
import "../LogIn/index.scss";

export const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const dispatch = useAppDispatch();
  const user = useSelector(selectUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (user.id) navigate("/play");
  }, [user, navigate]);

  const onSubmit = async ({ username, email, password }: FieldValues) => {
    dispatch(registerUser({ username, email, password }));
  };

  const error = (name: string) => {
    const message = errors?.[name]?.message as string | undefined;
    return message ? (
      <span className="field__error" id={`${name}-error`}>
        {message}
      </span>
    ) : null;
  };
  const invalid = (name: string) =>
    errors?.[name]
      ? { "aria-invalid": true, "aria-describedby": `${name}-error` }
      : {};

  return (
    <section className="auth">
      <div className="auth__intro">
        <span className="eyebrow">Free to play</span>
        <h1 className="page__title">Create your account</h1>
        <p className="page__lede">
          You start with 100 credits of play money. No card, no real stakes.
        </p>
      </div>
      <form className="card form-card auth__form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="reg-username">
            Username
          </label>
          <input
            id="reg-username"
            className="input"
            autoComplete="username"
            {...invalid("username")}
            {...register("username", { required: "Choose a username", ...username() })}
          />
          {error("username") ?? (
            <span className="field__hint">At least 8 letters or numbers</span>
          )}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="reg-email">
            Email
          </label>
          <input
            id="reg-email"
            className="input"
            type="email"
            autoComplete="email"
            {...invalid("email")}
            {...register("email", { required: "Enter your email", ...emailDomain() })}
          />
          {error("email")}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="reg-password">
            Password
          </label>
          <input
            id="reg-password"
            className="input"
            type="password"
            autoComplete="new-password"
            {...invalid("password")}
            {...register("password", { required: "Choose a password", ...password() })}
          />
          {error("password") ?? (
            <span className="field__hint">
              8+ characters with an uppercase letter, a lowercase letter and a number
            </span>
          )}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="reg-repeat">
            Repeat password
          </label>
          <input
            id="reg-repeat"
            className="input"
            type="password"
            autoComplete="new-password"
            {...invalid("repeatPassword")}
            {...register("repeatPassword", {
              required: "Repeat the password",
              ...repeatPassword(watch("password")),
            })}
          />
          {error("repeatPassword")}
        </div>
        <button type="submit" className="btn btn--primary btn--lg btn--block">
          Create account
        </button>
        <p className="auth__switch muted">
          Already playing?{" "}
          <Link className="text-link" to="/login">
            Log in
          </Link>
        </p>
      </form>
    </section>
  );
};
