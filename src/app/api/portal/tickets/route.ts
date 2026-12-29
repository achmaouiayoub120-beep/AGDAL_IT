import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";
import { portalRepository } from "@/lib/repositories/portal-repo";
import { ticketCreateSchema, ticketReplySchema } from "@/lib/validation/schemas";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const snapshot = portalRepository.getDashboardSnapshot(session);
  return NextResponse.json({ tickets: snapshot.tickets });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body?.action === "reply") {
      const parsedReply = ticketReplySchema.safeParse(body);
      if (!parsedReply.success) {
        return NextResponse.json(
          { error: "Message invalide." },
          { status: 400 }
        );
      }
      const updated = portalRepository.replyToTicket(
        session,
        parsedReply.data.ticketId,
        parsedReply.data.message
      );
      if (!updated) {
        return NextResponse.json(
          { error: "Ticket introuvable." },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, ticket: updated });
    }

    const parsed = ticketCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Données du ticket invalides.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const ticket = portalRepository.createTicket(session, parsed.data);
    return NextResponse.json({ ok: true, ticket }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la création du ticket." },
      { status: 500 }
    );
  }
}
