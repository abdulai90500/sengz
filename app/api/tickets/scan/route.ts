import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { ticketNumber } = await request.json();
    if (!ticketNumber) return NextResponse.json({ error: "Ticket number required" }, { status: 400 });

    const ticket = await prisma.ticket.findUnique({
      where: { ticketNumber },
      include: {
        event: {
          select: {
            title: true,
            eventDate: true,
            location: true,
            creatorId: true,
          },
        },
        payment: { select: { status: true } },
      },
    });

    if (!ticket) {
      return NextResponse.json({ valid: false, reason: "Ticket not found" }, { status: 404 });
    }

    // Check organizer or admin
    const role = (session.user as { role?: string }).role;
    if (ticket.event.creatorId !== session.user.id && role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (ticket.scanned) {
      return NextResponse.json({
        valid: false,
        reason: "Already scanned",
        ticket: {
          buyerName: ticket.buyerName,
          buyerEmail: ticket.buyerEmail,
          eventTitle: ticket.event.title,
          scannedAt: ticket.scannedAt,
        },
      });
    }

    // Mark as scanned
    const updated = await prisma.ticket.update({
      where: { ticketNumber },
      data: { scanned: true, scannedAt: new Date() },
    });

    return NextResponse.json({
      valid: true,
      ticket: {
        id: updated.id,
        buyerName: ticket.buyerName,
        buyerEmail: ticket.buyerEmail,
        eventTitle: ticket.event.title,
      },
    });
  } catch (error) {
    console.error("[scan]", error);
    return NextResponse.json({ error: "Scan failed" }, { status: 500 });
  }
}
