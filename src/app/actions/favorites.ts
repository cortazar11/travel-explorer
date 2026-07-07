"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addFavorite(destinationId: string,slug: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    throw new Error("You must be signed in.");
  }

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_destinationId: {
        userId: session.user.id,
        destinationId,
      },
    },
  });

  if (existing) {
    throw new Error("This destination is already in your favorites.");
  }

await prisma.favorite.create({
    data: {
      userId: session.user.id,
      destinationId,
    },
  });

  revalidatePath(`/destinations/${slug}`);
}

export async function removeFavorite(
  destinationId: string,
  slug: string
) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    throw new Error("You must be signed in.");
  }

  await prisma.favorite.delete({
    where: {
      userId_destinationId: {
        userId: session.user.id,
        destinationId,
      },
    },
  });

  revalidatePath(`/destinations/${slug}`);
}