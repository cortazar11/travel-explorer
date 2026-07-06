"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";

import LoginModal from "./LoginModal";

type Props = {
  session: Session | null;
};

export default function AuthButtons({ session }: Props) {
  const [open, setOpen] = useState(false);

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <span>Hello, {session.user?.name}</span>

        <button
          onClick={() => signOut()}
          className="rounded-full bg-black px-4 py-1.5 text-sm text-white hover:bg-gray-800 transition"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-full bg-black px-4 py-1.5 text-sm text-white hover:bg-gray-800 transition"
      >
        Sign In
      </button>

      <LoginModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}