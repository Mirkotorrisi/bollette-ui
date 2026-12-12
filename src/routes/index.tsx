import { AboutMe } from "../screens/AboutMe";
import { Credits } from "../screens/Credits";
import { Home } from "../screens/Home";
import { LogIn } from "../screens/LogIn";
import Poker from "../screens/Poker";
import { Register } from "../screens/Register";
import { Slot } from "../screens/Slot";
import { UserTickets } from "../screens/UserTickets";
import { Leaderboard } from "../screens/Leaderboard";
import { PublicProfile } from "../screens/PublicProfile";
import { PublicTicket } from "../screens/PublicTicket";
import { Leagues } from "../screens/Leagues";
import { LeagueDetail } from "../screens/Leagues/LeagueDetail";
import { LeagueJoin } from "../screens/Leagues/LeagueJoin";
import { Survivor } from "../screens/Survivor";
import { SurvivorDetail } from "../screens/Survivor/SurvivorDetail";

export const routes = [
  {
    path: "/play",
    component: Home,
  },
  {
    path: "/login",
    component: LogIn,
  },
  {
    path: "/register",
    component: Register,
  },

  {
    path: "/credits",
    component: Credits,
  },
  {
    path: "/aboutme",
    component: AboutMe,
  },
  {
    path: "/leaderboard",
    component: Leaderboard,
  },
  {
    path: "/u/:username",
    component: PublicProfile,
  },
  {
    path: "/t/:ticket_id",
    component: PublicTicket,
  },
  {
    path: "/survivor",
    component: Survivor,
  },
  {
    path: "/survivor/:id",
    component: SurvivorDetail,
  },
];

export const protectedRoutes = [
  {
    path: "/tickets",
    component: UserTickets,
  },
  {
    path: "/slot",
    component: Slot,
  },
  {
    path: "/poker",
    component: Poker,
  },
  {
    path: "/leagues",
    component: Leagues,
  },
  {
    path: "/leagues/:id",
    component: LeagueDetail,
  },
  {
    path: "/leagues/join/:code",
    component: LeagueJoin,
  },
];
