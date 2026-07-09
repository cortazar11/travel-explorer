import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import NewTripButton from "@/components/trips/NewTripButton";

export default async function TripsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
    }
  const trips = await prisma.trip.findMany({
    where: {    
        userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return (
    <div>
      <h1>My Trips</h1>
      <NewTripButton />
      <ul>
        {trips.map((trip) => (
          <li key={trip.id}>{trip.name}</li>
        ))}
      </ul>     
    </div>
  );
}