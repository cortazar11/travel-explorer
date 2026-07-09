"use server";

import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from 'next/cache';


export async function createTrip(formData: FormData) {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        throw new Error("Unauthorized");
    }
    const name = formData.get('name') as string;
  

    if (!name.trim()) {    

        throw new Error('Name is required');
    } 

    await prisma.trip.create({
      data: {
        name: name.trim(),
          userId: session.user.id,
      },
  });

    revalidatePath('/trips');
  
}