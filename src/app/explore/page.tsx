import { prisma } from "@/lib/prisma";
import DestinationCard from "@/components/destinations/DestinationCard";
import Link from "next/link";

export default async function ExplorePage() {
  const destinations = await prisma.destination.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">
        Explore Destinations
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
                <Link
                    key={destination.id}
                    href={`/destinations/${destination.slug}`}
                >
                    <DestinationCard destination={destination} />
                </Link>
            ))}
    </div>
    </div>
  );
}