import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;

  const destination = await prisma.destination.findUnique({
    where: {
      slug,
    },
  });

  if (!destination) {
    notFound();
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
      <h1  className="text-4xl font-bold">{destination.name}</h1>

      <p className="mt-2 text-lg text-gray-500">
        {destination.city}, {destination.country}
      </p>

      <p className="mt-8 text-lg leading-8">{destination.description}</p>
    </div>
  );
}