import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import { Search, SlidersHorizontal, Calendar } from "lucide-react";

async function getEvents(search?: string, category?: string) {
  try {
    return await prisma.event.findMany({
      where: {
        status: "PUBLISHED",
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: "insensitive" } },
                { description: { contains: search, mode: "insensitive" } },
                { location: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
        ...(category ? { category: { slug: category } } : {}),
      },
      include: { category: true, tickets: true },
      orderBy: { eventDate: "asc" },
    });
  } catch {
    return [];
  }
}

async function getCategories() {
  try {
    return await prisma.category.findMany({ orderBy: { name: "asc" } });
  } catch {
    return [];
  }
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const params = await searchParams;
  const events = await getEvents(params.search, params.category);
  const categories = await getCategories();

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-black text-white mb-2">Browse Events</h1>
          <p className="text-purple-400">Discover amazing events happening near you</p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <form method="GET" className="flex-1 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
              <input
                name="search"
                defaultValue={params.search}
                placeholder="Search events..."
                className="input-field pl-10"
              />
            </div>
            <select
              name="category"
              defaultValue={params.category}
              className="input-field w-40 cursor-pointer"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-primary px-5">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Results */}
        {events.length === 0 ? (
          <div className="text-center py-20">
            <Calendar className="w-16 h-16 text-purple-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No events found</h3>
            <p className="text-purple-400 text-sm">
              {params.search
                ? `No results for "${params.search}". Try a different search.`
                : "No events are currently available. Check back soon!"}
            </p>
          </div>
        ) : (
          <>
            <p className="text-purple-400 text-sm mb-6">
              Showing <span className="text-white font-semibold">{events.length}</span> events
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  id={event.id}
                  title={event.title}
                  description={event.description}
                  location={event.location}
                  eventDate={event.eventDate}
                  price={event.price}
                  currency={event.currency}
                  image={event.image}
                  category={event.category}
                  ticketCount={event.tickets.length}
                  capacity={event.capacity}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
