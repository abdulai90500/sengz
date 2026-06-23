import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function requireAdmin(role?: string) {
  return role !== "ADMIN";
}

export async function GET() {
  try {
    const session = await auth();
    const role = (session?.user as { role?: string })?.role;

    if (!session?.user || requireAdmin(role)) {
      return NextResponse.json({ error: "Admin only" }, { status: 403 });
    }

    const [userCount, eventCount, ticketCount, revenue, recentUsers, recentEvents] = await Promise.all([
      prisma.user.count(),
      prisma.event.count(),
      prisma.ticket.count(),
      prisma.payment.aggregate({
        _sum: { amount: true },
        where: { status: "COMPLETED" },
      }),
      prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
        select: { id: true, name: true, email: true, role: true, createdAt: true },
      }),
      prisma.event.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
        include: {
          creator: { select: { name: true } },
          tickets: { select: { id: true } },
          category: true,
        },
      }),
    ]);

    return NextResponse.json({
      stats: {
        users: userCount,
        events: eventCount,
        tickets: ticketCount,
        revenue: revenue._sum.amount || 0,
      },
      recentUsers,
      recentEvents,
    });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
