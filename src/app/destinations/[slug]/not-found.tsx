import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl py-20 text-center">
      <h1 className="text-4xl font-bold">
        Destination not found
      </h1>

      <p className="mt-4 text-gray-600">
        We couldnot find the destination you are looking for.
      </p>

      <Link
        href="/explore"
        className="mt-8 inline-block rounded-lg bg-black px-6 py-3 text-white"
      >
        Back to Explore
      </Link>
    </div>
  );
}