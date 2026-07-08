"use client";
import {useRouter, useSearchParams} from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialValue = searchParams.get("search") ?? "";
    const [search, setSearch] = useState(initialValue);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (search) {
                params.set("search", search);
            }   
        else {
                params.delete("search");
            }   
                                
            router.replace(`/explore?${params.toString()}`);
        }, 5000);

        return () => clearTimeout(timeoutId);
    }, [search, router, searchParams]);

  return (
    <input
      type="text"
      placeholder="Search destinations..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full rounded-lg border px-4 py-2"
    />
  );
}