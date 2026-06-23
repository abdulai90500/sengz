import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateQRCode, generateTicketNumber } from "@/lib/qr";
import { sendTicketEmail } from "@/lib/email";
import { formatDateTime } from "@/lib/utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("session_id");
    const eventId = searchParams.get("eventId");
    const buyerName = searchParams.get("buyerName") || "";
    const buyerEmail = searchParams.get("buyerEmail") || "";
    const buyerPhone = searchParams.get("buyerPhone") || "";

    if (!sessionId || !eventId || !buyerEmail) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    // Verify Stripe payment
    if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== "sk_test_placeholder") {
      const Stripe = (await import("stripe")).default;
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== "paid") {
        return NextResponse.redirect(new URL(`/events/${eventId}`, request.url));
      }
    }

    // Check if ticket already created (idempotency)
    const existing = await prisma.payment.findFirst({
      where: { reference: sessionId },
      include: { ticket: true },
    });
    if (existing) {
      return NextResponse.redirect(new URL(`/tickets/${existing.ticket.id}`, request.url));
    }

    // Get event
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return NextResponse.redirect(new URL("/", request.url));

    const ticketNumber = generateTicketNumber();
    const qrData = JSON.stringify({ ticketNumber, eventId, buyerEmail });
    const qrCode = await generateQRCode(qrData);

    const ticket = await prisma.ticket.create({
      data: {
        ticketNumber,
        qrCode,
        buyerName,
        buyerEmail,
        buyerPhone,
        eventId,
        payment: {
          create: {
            amount: event.price,
            currency: event.currency,
            provider: "STRIPE",
            reference: sessionId,
            status: "COMPLETED",
          },
        },
      },
    });

    await sendTicketEmail({
      to: buyerEmail,
      buyerName,
      eventTitle: event.title,
      eventDate: formatDateTime(event.eventDate),
      eventLocation: event.location,
      ticketNumber,
      qrCode,
    }).catch(console.error);

    return NextResponse.redirect(new URL(`/tickets/${ticket.id}`, request.url));
  } catch (error) {
    console.error("[stripe success]", error);
    return NextResponse.redirect(new URL("/", request.url));
  }
}
