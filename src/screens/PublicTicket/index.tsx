import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CopyLinkButton, TicketCard } from "../../components/Social/TicketCard";
import { publicTicketUrl, SocialTicket } from "../../consts/social";
import { getPublicTicket } from "../../service/social";
import "../../components/Social/social.scss";

export const PublicTicket = () => {
  const { ticket_id = "" } = useParams();
  const [ticket, setTicket] = useState<SocialTicket | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let alive = true;
    getPublicTicket(ticket_id)
      .then((t) => alive && setTicket(t))
      .catch(() => alive && setNotFound(true));
    return () => {
      alive = false;
    };
  }, [ticket_id]);

  if (notFound)
    return (
      <section className="flex-1 flex flex-col items-center justify-center">
        <h1 className="social__title">Ticket not found</h1>
      </section>
    );
  if (!ticket) return null;

  return (
    <section className="flex-1 flex flex-col items-center py-16 px-4 gap-6 w-full">
      <h1 className="social__title text-center">
        {ticket.username}'s ticket
      </h1>
      <p className="social__muted">
        Shared from{" "}
        <Link className="social__link" to={`/u/${ticket.username}`}>
          {ticket.username}
        </Link>
        's profile
      </p>
      <div className="w-full max-w-xl">
        <TicketCard ticket={ticket} />
      </div>
      <CopyLinkButton url={publicTicketUrl(ticket.ticket_id)} label="Copy link" />
      <Link className="social__button" to="/play">
        Play your own ticket
      </Link>
    </section>
  );
};
