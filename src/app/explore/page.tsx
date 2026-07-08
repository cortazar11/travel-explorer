import Link from "next/link";

import { prisma } from "@/lib/prisma";
import SearchBar from "@/components/destinations/SearchBar";
import DestinationCard from "@/components/destinations/DestinationCard";

type ExplorePageProps = {
  searchParams: Promise<{
    search?: string;
  }>;
};

export default async function ExplorePage({
  searchParams,
}: ExplorePageProps) {
  const { search } = await searchParams;

  const destinations = await prisma.destination.findMany({
    where: search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              city: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              country: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : undefined,
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Explore Destinations
        </h1>

        {search && (
          <p className="mt-2 text-gray-500">
            Results for{" "}
            <span className="font-semibold">
              &quot;{search}&quot;
            </span>
          </p>
        )}
      </div>

      <div className="mb-10 max-w-xl">
        <SearchBar />
      </div>

      {destinations.length === 0 ? (
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-semibold">
            No destinations found
          </h2>

          <p className="mt-3 text-gray-500">
            Try another destination, city or country.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              href={`/destinations/${destination.slug}`}
            >
              <DestinationCard
                destination={destination}
              />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}