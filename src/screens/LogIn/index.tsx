import "./index.scss";
import React, { useEffect } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Link, useLocation } from "react-router-dom";
import { logInUser, selectUser } from "../../redux/user";
import { useAppDispatch } from "../../store";

export const LogIn = () => {
  const { register, handleSubmit } = useForm();
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { search } = useLocation();

  useEffect(() => {
    const redirect = search?.split("redirect=")?.[1];
    if (user.id) navigate(redirect ?? "/play");
  }, [search, user, navigate]);
  const onSubmit = async ({ emailOrUsername, password }: FieldValues) => {
    dispatch(logInUser({ emailOrUsername, password }));
  };
  return (
    <section className="auth">
      <div className="auth__intro">
        <span className="eyebrow">Welcome back</span>
        <h1 className="page__title">Log in to Bollette</h1>
        <p className="page__lede">
          Pick up your tickets, leagues and survivor runs where you left them.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="card form-card auth__form">
        <div className="field">
          <label htmlFor="emailOrUsername" className="field__label">
            Email or username
          </label>
          <input
            id="emailOrUsername"
            className="input"
            autoComplete="username"
            required
            {...register("emailOrUsername", { required: true })}
          />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="input"
            type="password"
            autoComplete="current-password"
            required
            {...register("password", { required: true })}
          />
        </div>
        <button className="btn btn--primary btn--lg btn--block" type="submit">
          Log in
        </button>
        <p className="auth__switch muted">
          New here?{" "}
          <Link className="text-link" to="/register">
            Create an account
          </Link>
        </p>
      </form>
    </section>
  );
};
