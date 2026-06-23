import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:password@localhost:5432/sengz",
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding SENGZ database...");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: "music" }, update: {}, create: { name: "Music", slug: "music", icon: "🎵" } }),
    prisma.category.upsert({ where: { slug: "sports" }, update: {}, create: { name: "Sports", slug: "sports", icon: "⚽" } }),
    prisma.category.upsert({ where: { slug: "arts" }, update: {}, create: { name: "Arts & Culture", slug: "arts", icon: "🎨" } }),
    prisma.category.upsert({ where: { slug: "business" }, update: {}, create: { name: "Business", slug: "business", icon: "💼" } }),
    prisma.category.upsert({ where: { slug: "food" }, update: {}, create: { name: "Food & Drink", slug: "food", icon: "🍽️" } }),
    prisma.category.upsert({ where: { slug: "community" }, update: {}, create: { name: "Community", slug: "community", icon: "🤝" } }),
  ]);
  console.log(`✅ Created ${categories.length} categories`);

  // Create admin user
  const adminPassword = await bcrypt.hash("Admin@123!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@sengz.com" },
    update: {},
    create: {
      name: "SENGZ Admin",
      email: "admin@sengz.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });
  console.log(`✅ Admin user: admin@sengz.com / Admin@123!`);

  // Create organizer
  const orgPassword = await bcrypt.hash("Organizer@123!", 12);
  const organizer = await prisma.user.upsert({
    where: { email: "organizer@sengz.com" },
    update: {},
    create: {
      name: "Event Organizer",
      email: "organizer@sengz.com",
      password: orgPassword,
      role: "ORGANIZER",
    },
  });
  console.log(`✅ Organizer: organizer@sengz.com / Organizer@123!`);

  // Create sample events
  const now = new Date();
  const sampleEvents = [
    {
      title: "Freetown Music Festival 2025",
      description: "The biggest music festival in Sierra Leone! Featuring top artists from across West Africa. Live performances, food vendors, and an unforgettable night under the stars.",
      location: "Freetown, Sierra Leone",
      venue: "Cotton Tree Grounds",
      eventDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      price: 25,
      currency: "USD",
      capacity: 500,
      status: "PUBLISHED" as const,
      featured: true,
      categoryId: categories[0].id,
      creatorId: organizer.id,
    },
    {
      title: "Sierra Leone Tech Summit",
      description: "Join us for a day of innovation, networking, and learning with tech leaders from across the region. Keynote speakers, workshops, and startup pitches.",
      location: "Freetown, Sierra Leone",
      venue: "Radisson Blu Mammy Yoko Hotel",
      eventDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
      price: 50,
      currency: "USD",
      capacity: 200,
      status: "PUBLISHED" as const,
      featured: false,
      categoryId: categories[3].id,
      creatorId: organizer.id,
    },
    {
      title: "Community Art Exhibition",
      description: "Showcasing the incredible talent of Sierra Leonean artists. Free entry — come experience local art, sculpture, and photography.",
      location: "Bo, Sierra Leone",
      venue: "Bo Cultural Center",
      eventDate: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000),
      price: 0,
      currency: "USD",
      capacity: 300,
      status: "PUBLISHED" as const,
      featured: false,
      categoryId: categories[2].id,
      creatorId: organizer.id,
    },
  ];

  for (const event of sampleEvents) {
    await prisma.event.upsert({
      where: { id: event.title.toLowerCase().replace(/\s+/g, "-").substring(0, 20) },
      update: {},
      create: event,
    }).catch(() =>
      prisma.event.create({ data: event })
    );
  }
  console.log(`✅ Created ${sampleEvents.length} sample events`);

  console.log("\n🎉 Seeding complete!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Admin:     admin@sengz.com / Admin@123!");
  console.log("Organizer: organizer@sengz.com / Organizer@123!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
