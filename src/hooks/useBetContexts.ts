import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BET_MODE } from "../consts/social";
import { BetContext, GLOBAL_CONTEXT } from "../redux/tickets";
import { selectUser } from "../redux/user";
import { getMyLeagues, getMySurvivors } from "../service/social";

/**
 * Contesti in cui l'utente può giocare adesso: saldo globale, leghe attive
 * di cui è membro e tornei survivor in cui è ancora in gioco.
 */
export const useBetContexts = () => {
  const user = useSelector(selectUser);
  const [contexts, setContexts] = useState<BetContext[]>([GLOBAL_CONTEXT]);

  const refresh = useCallback(async () => {
    if (!user.id) {
      setContexts([GLOBAL_CONTEXT]);
      return;
    }
    try {
      const [leagues, survivors] = await Promise.all([
        getMyLeagues(),
        getMySurvivors(),
      ]);
      setContexts([
        GLOBAL_CONTEXT,
        ...leagues
          .filter((l) => l.is_active)
          .map((l) => ({
            mode: BET_MODE.LEAGUE,
            contextId: l.id,
            label: l.name,
          })),
        ...survivors
          .filter(
            (s) => s.my_status === "active" && ["open", "running"].includes(s.status)
          )
          .map((s) => ({
            mode: BET_MODE.SURVIVOR,
            contextId: s.id,
            label: s.name,
            minOdd: s.min_odd,
          })),
      ]);
    } catch {
      setContexts([GLOBAL_CONTEXT]);
    }
  }, [user.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { contexts, refresh };
};
