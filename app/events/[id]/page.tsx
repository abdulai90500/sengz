import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventDetailClient from "./EventDetailClient";
import { formatDate, formatDateTime, formatCurrency } from "@/lib/utils";
import { Calendar, MapPin, Users, Tag, Clock } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const event = await prisma.event.findUnique({ where: { id } });
    if (!event) return { title: "Event Not Found – Sengz Global Express" };
    return {
      title: `${event.title} – Sengz Global Express`,
      description: event.description.substring(0, 160),
    };
  } catch {
    return { title: "Sengz Global Express" };
  }
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;

  let event;
  try {
    event = await prisma.event.findUnique({
      where: { id },
      include: {
        category: true,
        creator: { select: { name: true, email: true } },
        tickets: { select: { id: true } },
      },
    });
  } catch {
    event = null;
  }

  if (!event || event.status !== "PUBLISHED") notFound();

  const ticketsSold = event.tickets.length;
  const available = event.capacity ? event.capacity - ticketsSold : null;

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden h-72 sm:h-96">
              {event.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full gradient-brand flex items-center justify-center">
                  <Calendar className="w-20 h-20 text-amber-400 opacity-40" />
                </div>
              )}
            </div>

            {/* Title & category */}
            <div>
              {event.category && <span className="badge-violet mb-3 inline-block">{event.category.name}</span>}
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">{event.title}</h1>
              <p className="text-purple-400 text-sm mt-2">Organized by {event.creator.name}</p>
            </div>

            {/* Description */}
            <div className="card">
              <h2 className="text-base font-bold text-white mb-3">About This Event</h2>
              <p className="text-purple-300 text-sm leading-relaxed whitespace-pre-wrap">{event.description}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Ticket card */}
            <div className="card sticky top-20">
              <div className="text-center mb-5">
                <p className="text-3xl font-black gradient-text">
                  {event.price === 0 ? "FREE" : formatCurrency(event.price, event.currency)}
                </p>
                <p className="text-purple-400 text-xs mt-1">per ticket</p>
              </div>

              {/* Event info */}
              <div className="space-y-3 mb-5">
                <div className="flex items-start gap-2.5 text-sm">
                  <Calendar className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white font-medium">{formatDate(event.eventDate)}</p>
                    <p className="text-purple-400 text-xs">
                      {new Date(event.eventDate).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white font-medium">{event.location}</p>
                    {event.venue && <p className="text-purple-400 text-xs">{event.venue}</p>}
                  </div>
                </div>
                {available !== null && (
                  <div className="flex items-center gap-2.5 text-sm">
                    <Users className="w-4 h-4 text-amber-400 shrink-0" />
                    <p className="text-purple-300">
                      <span className="text-white font-semibold">{available}</span> tickets remaining
                    </p>
                  </div>
                )}
              </div>

              {/* Availability bar */}
              {event.capacity && (
                <div className="mb-5">
                  <div className="flex justify-between text-xs text-purple-400 mb-1.5">
                    <span>{ticketsSold} sold</span>
                    <span>{event.capacity} total</span>
                  </div>
                  <div className="h-2 bg-purple-900/50 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min((ticketsSold / event.capacity) * 100, 100)}%`,
                        background: "linear-gradient(90deg, #4F0080, #F5A623)",
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Buy button — client component */}
              <EventDetailClient
                eventId={event.id}
                eventTitle={event.title}
                price={event.price}
                currency={event.currency}
                soldOut={available !== null && available <= 0}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
