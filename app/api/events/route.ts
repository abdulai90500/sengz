import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const events = await prisma.event.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true, tickets: { select: { id: true } } },
      orderBy: { eventDate: "asc" },
    });
    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, location, venue, eventDate, endDate, price, currency, capacity, image, categoryId } = body;

    if (!title || !description || !location || !eventDate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location,
        venue,
        eventDate: new Date(eventDate),
        endDate: endDate ? new Date(endDate) : null,
        price: parseFloat(price) || 0,
        currency: currency || "USD",
        capacity: capacity ? parseInt(capacity) : null,
        image,
        categoryId,
        creatorId: session.user.id!,
        status: "DRAFT",
      },
    });

    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    console.error("[events POST]", error);
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
  }
}
