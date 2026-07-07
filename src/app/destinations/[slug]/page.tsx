import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/destinations/FavoriteButton";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const session = await getServerSession(authOptions);

  
  
  const destination = await prisma.destination.findUnique({
    where: {
      slug,
    },
  });

  if (!destination) {
    notFound();
  }

  let isFavorite = false;
  if (session?.user) {
    
      const favorite = await prisma.favorite.findUnique({
        where: {
          userId_destinationId: {
            userId: session.user.id,
            destinationId: destination.id,
          },
        },
      });

      isFavorite = !!favorite;
    }

  

  return (
    <div className="mx-auto max-w-4xl">
        <Link
            href="/explore"
            className="mb-8 inline-block text-blue-600 hover:underline"
            >
            ← Back to Explore
        </Link>
        <Image
            src={destination.imageUrl!}
            alt={destination.name}
            width={1200}
            height={700}
            className="mb-8 h-[450px] w-full rounded-xl object-cover"
        />
        <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold">
              {destination.name}
            </h1>

            <FavoriteButton
              destinationId={destination.id}
              slug={destination.slug}
              isFavorite={isFavorite}
            />
        </div>

      <p className="mt-2 text-lg text-gray-500">
        {destination.city}, {destination.country}
      </p>

      <p className="mt-8 text-lg leading-8">{destination.description}</p>
      
    </div>
  );
}