"use client";

import { signIn } from "next-auth/react";

export default function GithubButton() {
  return (
    <button
      onClick={() => signIn("github")}
      className="w-full rounded border py-2"
    >
      Continue with GitHub
    </button>
  );
}