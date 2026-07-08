import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DestinationCard from "@/components/destinations/DestinationCard";
import Link from "next/link";


export default async function FavoritesPage() {
const session = await getServerSession(authOptions);
if (!session?.user) {
  redirect("/");
}

const favorites = await prisma.favorite.findMany({
  where: {
    userId: session.user.id,
  },
  include: {
    destination: true,
  },
});

if (favorites.length === 0) {
  return (
      <div className="py-12 text-center">
        <h1 className="text-3xl font-bold">Your Favorites</h1>

        <p className="mt-4 text-gray-600">
          You havenot added any favorite destinations yet.
        </p>
      </div>
        );
    }

return (
  <div className="py-12">
    <h1 className="text-3xl font-bold text-center">Your Favorites</h1>
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">     
        {favorites.map((favorite) => (  
            <Link
                key={favorite.destination.id}
                href={`/destinations/${favorite.destination.slug}`}
            >
                <DestinationCard
                    destination={favorite.destination}
                />
            </Link>
        ))}
    </div>
  </div>
    );  
}