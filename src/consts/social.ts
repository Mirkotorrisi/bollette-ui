export enum BET_MODE {
  GLOBAL = "GLOBAL",
  LEAGUE = "LEAGUE",
  SURVIVOR = "SURVIVOR",
}

export type TicketStatus = "won" | "lost" | "ongoing";

export interface SocialBet {
  team_1: string;
  team_2: string;
  result: string;
  odd: number;
  commence_time: string;
  status: TicketStatus;
}

export interface SocialTicket {
  ticket_id: number;
  user_id?: number;
  username?: string;
  import: number;
  max_win?: number;
  status: TicketStatus;
  insert_time: string;
  mode?: BET_MODE;
  context_id?: number;
  multiplier?: number;
  bets?: SocialBet[];
  bets_count?: number;
  hidden?: boolean;
  is_mine?: boolean;
  round_number?: number;
  round_id?: number;
}

export interface UserStats {
  total: number;
  won: number;
  lost: number;
  staked: number;
  returned: number;
  profit: number;
  yield: number;
  win_rate: number;
  avg_won_odd: number;
  best_won_odd: number;
  streak: { type: "won" | "lost" | null; length: number };
}

export interface Badge {
  key: string;
  label: string;
  description: string;
  awarded_at?: string;
}

export interface PublicProfile {
  username: string;
  account_sum: number;
  stats: UserStats;
  badges: Badge[];
  trophies: { context_id: number; awarded_at: string; tournament_name: string }[];
  recent_tickets: SocialTicket[];
}

export interface LeaderboardRow {
  rank: number;
  user_id: number;
  username: string;
  total: number;
  won: number;
  staked: number;
  profit: number;
  yield: number;
  win_rate: number;
}

export type LeagueResetRule = "none" | "daily" | "weekly" | "monthly";

export interface League {
  id: number;
  name: string;
  code: string;
  owner_id: number;
  initial_budget: number;
  starts_at: string;
  ends_at: string;
  reset_rule: LeagueResetRule;
  members_count: number;
  my_balance?: number;
  is_active: boolean;
  is_over?: boolean;
  is_member?: boolean;
  is_owner?: boolean;
}

export interface LeagueRankingRow {
  rank: number;
  user_id: number;
  username: string;
  balance: number;
  total: number;
  won: number;
  lost: number;
  ongoing: number;
  is_me: boolean;
}

export interface LeagueDetail {
  league: League;
  ranking: LeagueRankingRow[];
  feed: SocialTicket[];
}

export type SurvivorStatus = "open" | "running" | "finished" | "cancelled";

export interface SurvivorTournament {
  id: number;
  name: string;
  owner_id: number;
  min_odd: number;
  status: SurvivorStatus;
  winner_user_id: number | null;
  winner_username: string | null;
  rounds_count: number;
  participants_count: number;
  active_count: number;
  first_round_starts_at: string;
  registration_open: boolean;
  is_participant: boolean;
  my_status: "active" | "eliminated" | null;
  is_owner: boolean;
}

export interface SurvivorRound {
  id: number;
  round_number: number;
  starts_at: string;
  ends_at: string;
  status: "pending" | "closed";
  picks_open: boolean;
  is_over: boolean;
}

export interface SurvivorParticipant {
  user_id: number;
  username: string;
  status: "active" | "eliminated";
  eliminated_round: number | null;
  rounds_passed: number;
  avg_odd: number;
  is_me: boolean;
  is_winner: boolean;
}

export interface SurvivorDetail {
  tournament: SurvivorTournament;
  rounds: SurvivorRound[];
  current_round: SurvivorRound | null;
  my_current_pick: SocialTicket | null;
  participants: SurvivorParticipant[];
  picks: SocialTicket[];
}

/** Sotto questa soglia di saldo globale compare il bonus giornaliero (allineato al server). */
export const DAILY_BONUS_THRESHOLD = 10;

export const badgeIcons: Record<string, string> = {
  sniper: "fas fa-crosshairs",
  on_fire: "fas fa-fire",
  veteran: "fas fa-medal",
  profitable: "fas fa-chart-line",
  survivor_winner: "fas fa-trophy",
};

export const modeLabels: Record<BET_MODE, string> = {
  [BET_MODE.GLOBAL]: "Global",
  [BET_MODE.LEAGUE]: "League",
  [BET_MODE.SURVIVOR]: "Survivor",
};

export const publicProfileUrl = (username: string) =>
  `${window.location.origin}/u/${encodeURIComponent(username)}`;
export const publicTicketUrl = (ticketId: number | string) =>
  `${window.location.origin}/t/${ticketId}`;
export const leagueJoinUrl = (code: string) =>
  `${window.location.origin}/leagues/join/${code}`;
