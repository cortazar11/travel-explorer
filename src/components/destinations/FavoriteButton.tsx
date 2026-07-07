"use client";

import { addFavorite, removeFavorite } from "@/app/actions/favorites";
import { useRouter } from "next/navigation";

type Props = {
  destinationId: string;
  slug: string;
  isFavorite: boolean;
};

export default function FavoriteButton({
  destinationId,
  slug,
  isFavorite,
}: Props) {
    const router = useRouter();

    const handleClick = async () => {
        try {
            if (isFavorite) {
            await removeFavorite(destinationId, slug);
            } else {
            await addFavorite(destinationId, slug);
            }

            router.refresh();
        } catch (error) {
            console.error(error);
        }
    };
  return (
    <button className="text-3xl" onClick={handleClick}>
      {isFavorite ? "♥" : "♡"}
    </button>
  );
}