import Image from "next/image";

type DestinationCardProps = {
  destination: {
    id: string;
    name: string;
    city: string;
    country: string;
    description: string | null;
    imageUrl: string | null;
  };
};

export default function DestinationCard({
  destination,
}: DestinationCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
      {destination.imageUrl && (
        <Image
          src={destination.imageUrl}
          alt={destination.name}
          className="h-52 w-full object-cover"
          width={400}
          height={300}
        />
      )}

      <div className="p-4">
        <h2 className="text-xl font-semibold">
          {destination.name}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {destination.city}, {destination.country}
        </p>

        {destination.description && (
          <p className="mt-3 text-sm text-gray-700">
            {destination.description}
          </p>
        )}
      </div>
    </article>
  );
}