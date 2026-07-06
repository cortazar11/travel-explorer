import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Remove existing destinations
  await prisma.destination.deleteMany();

  // Add sample destinations
  await prisma.destination.createMany({
    data: [
      {
        name: "Eiffel Tower",
        slug: "eiffel-tower",
        city: "Paris",
        country: "France",
        description:
          "One of the world's most iconic landmarks and the symbol of Paris.",
        imageUrl:
          "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f",
      },
      {
        name: "Colosseum",
        slug: "colosseum",
        city: "Rome",
        country: "Italy",
        description:
          "The largest ancient amphitheatre ever built and one of Rome's greatest attractions.",
        imageUrl:
          "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
      },
      {
        name: "Sagrada Família",
        slug: "sagrada-familia",
        city: "Barcelona",
        country: "Spain",
        description:
          "Gaudí's unfinished masterpiece and one of Spain's most visited monuments.",
        imageUrl:
          "https://images.unsplash.com/photo-1728249960363-13079cc2c6f6"
      },
      {
        name: "Big Ben",
        slug: "big-ben",
        city: "London",
        country: "United Kingdom",
        description:
          "The famous clock tower overlooking the Houses of Parliament.",
        imageUrl:
          "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
      },
      {
        name: "Statue of Liberty",
        slug: "statue-of-liberty",
        city: "New York",
        country: "United States",
        description:
          "A symbol of freedom welcoming visitors to New York Harbor.",
        imageUrl:
          "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a",
      },
      {
        name: "Mount Fuji",
        slug: "mount-fuji",
        city: "Fujinomiya",
        country: "Japan",
        description:
          "Japan's highest mountain and one of the country's most recognizable landmarks.",
        imageUrl:
          "https://images.unsplash.com/photo-1570459027562-4a916cc6113f",
      },
    ],
  });

  console.log("🌍 Destinations seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });