"use client";

import Link from "next/link";

type RegisterLinkProps = {
  onClick?: () => void;
};

export default function RegisterLink({ onClick }: RegisterLinkProps) {
  return (
    <p className="mt-6 text-center text-sm text-gray-600">
      Missing an account?{" "}
      <Link
        href="/register"
        onClick={onClick}
        className="font-medium text-blue-600 hover:underline"
      >
        Create account
      </Link>
    </p>
  );
}