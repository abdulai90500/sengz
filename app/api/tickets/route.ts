import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateQRCode, generateTicketNumber } from "@/lib/qr";
import { sendTicketEmail } from "@/lib/email";
import { formatDateTime } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const { eventId, buyerName, buyerEmail, buyerPhone, paymentMethod } = await request.json();

    if (!eventId || !buyerName || !buyerEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Find the event
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event || event.status !== "PUBLISHED") {
      return NextResponse.json({ error: "Event not found or unavailable" }, { status: 404 });
    }

    // Check capacity
    if (event.capacity) {
      const sold = await prisma.ticket.count({ where: { eventId } });
      if (sold >= event.capacity) {
        return NextResponse.json({ error: "Event is sold out" }, { status: 409 });
      }
    }

    // Get session for optional buyer link
    const session = await auth();
    const ticketNumber = generateTicketNumber();

    // Generate QR code
    const qrData = JSON.stringify({ ticketNumber, eventId, buyerEmail });
    const qrCode = await generateQRCode(qrData);

    // Handle Stripe for paid events
    if (event.price > 0 && paymentMethod === "stripe") {
      if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === "sk_test_placeholder") {
        // Mock mode — create ticket directly
      } else {
        const Stripe = (await import("stripe")).default;
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

        const checkoutSession = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price_data: {
                currency: event.currency.toLowerCase(),
                product_data: { name: event.title, description: `Ticket for ${event.title}` },
                unit_amount: Math.round(event.price * 100),
              },
              quantity: 1,
            },
          ],
          mode: "payment",
          success_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/stripe/success?session_id={CHECKOUT_SESSION_ID}&eventId=${eventId}&buyerName=${encodeURIComponent(buyerName)}&buyerEmail=${encodeURIComponent(buyerEmail)}&buyerPhone=${encodeURIComponent(buyerPhone || "")}`,
          cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/events/${eventId}`,
          customer_email: buyerEmail,
          metadata: { eventId, buyerName, buyerEmail, buyerPhone: buyerPhone || "" },
        });

        return NextResponse.json({ stripeUrl: checkoutSession.url });
      }
    }

    // Create ticket (free or mock payment)
    const ticket = await prisma.ticket.create({
      data: {
        ticketNumber,
        qrCode,
        buyerName,
        buyerEmail,
        buyerPhone,
        eventId,
        buyerId: session?.user?.id,
        payment: event.price > 0
          ? {
              create: {
                amount: event.price,
                currency: event.currency,
                provider: paymentMethod === "orange_money" ? "ORANGE_MONEY"
                        : paymentMethod === "afrimoney" ? "AFRIMONEY"
                        : "STRIPE",
                status: paymentMethod === "stripe" ? "PENDING" : "COMPLETED",
              },
            }
          : {
              create: {
                amount: 0,
                currency: event.currency,
                provider: "FREE",
                status: "COMPLETED",
              },
            },
      },
      include: { event: true, payment: true },
    });

    // Send confirmation email
    await sendTicketEmail({
      to: buyerEmail,
      buyerName,
      eventTitle: event.title,
      eventDate: formatDateTime(event.eventDate),
      eventLocation: event.location,
      ticketNumber,
      qrCode,
    }).catch(console.error);

    return NextResponse.json({ ticket }, { status: 201 });
  } catch (error) {
    console.error("[tickets POST]", error);
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get("eventId");

    const tickets = await prisma.ticket.findMany({
      where: {
        ...(eventId ? { eventId } : {}),
        ...(
          (session.user as { role?: string }).role !== "ADMIN"
            ? { event: { creatorId: session.user.id! } }
            : {}
        ),
      },
      include: { event: { select: { title: true } }, payment: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(tickets);
  } catch {
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 });
  }
}
