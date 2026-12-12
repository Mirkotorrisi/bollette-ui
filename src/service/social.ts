import {
  LeaderboardRow,
  League,
  LeagueDetail,
  LeagueResetRule,
  PublicProfile,
  SocialTicket,
  SurvivorDetail,
  SurvivorTournament,
  UserStats,
  Badge,
} from "../consts/social";
import { getAxiosInstance } from "./getAxiosInstance";

// ---------------------------------------------------------------- profilo & classifica

export const getPublicProfile = async (
  username: string
): Promise<PublicProfile> => {
  const res = await getAxiosInstance().get(
    `/profile/${encodeURIComponent(username)}`
  );
  return res.data;
};

export const getMyStats = async (): Promise<{
  stats: UserStats;
  badges: Badge[];
}> => {
  const res = await getAxiosInstance().get(`/profile/me`);
  return res.data;
};

export const getPublicTicket = async (
  ticketId: string | number
): Promise<SocialTicket> => {
  const res = await getAxiosInstance().get(`/profile/ticket/${ticketId}`);
  return res.data;
};

export const getLeaderboard = async (params: {
  metric: "profit" | "yield";
  period: "weekly" | "monthly" | "all";
  minTickets?: number;
}): Promise<LeaderboardRow[]> => {
  const res = await getAxiosInstance().get(`/ranking/leaderboard`, { params });
  return res.data;
};

export const claimDailyBonus = async (): Promise<{
  bonus: number;
  account_sum: number;
}> => {
  const res = await getAxiosInstance().post(`/users/bonus`);
  return res.data;
};

// ---------------------------------------------------------------- leghe

export const getMyLeagues = async (): Promise<League[]> => {
  const res = await getAxiosInstance().get(`/leagues`);
  return res.data;
};

export const createLeague = async (data: {
  name: string;
  initial_budget: number;
  starts_at: string;
  ends_at: string;
  reset_rule: LeagueResetRule;
}): Promise<League> => {
  const res = await getAxiosInstance().post(`/leagues`, data);
  return res.data;
};

export const previewLeague = async (code: string): Promise<League> => {
  const res = await getAxiosInstance().get(`/leagues/code/${code}`);
  return res.data;
};

export const joinLeague = async (code: string): Promise<League> => {
  const res = await getAxiosInstance().post(`/leagues/join/${code}`);
  return res.data;
};

export const getLeagueDetail = async (id: string | number): Promise<LeagueDetail> => {
  const res = await getAxiosInstance().get(`/leagues/${id}`);
  return res.data;
};

// ---------------------------------------------------------------- survivor

export const getSurvivorList = async (): Promise<SurvivorTournament[]> => {
  const res = await getAxiosInstance().get(`/survivor`);
  return res.data;
};

export const getMySurvivors = async (): Promise<SurvivorTournament[]> => {
  const res = await getAxiosInstance().get(`/survivor/mine`);
  return res.data;
};

export const createSurvivor = async (data: {
  name: string;
  min_odd: number;
  rounds: { starts_at: string; ends_at: string }[];
}): Promise<SurvivorDetail> => {
  const res = await getAxiosInstance().post(`/survivor`, data);
  return res.data;
};

export const joinSurvivor = async (id: number): Promise<SurvivorTournament> => {
  const res = await getAxiosInstance().post(`/survivor/${id}/join`);
  return res.data;
};

export const getSurvivorDetail = async (
  id: string | number
): Promise<SurvivorDetail> => {
  const res = await getAxiosInstance().get(`/survivor/${id}`);
  return res.data;
};
