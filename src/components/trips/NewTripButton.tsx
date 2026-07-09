"use client";

import { useState } from "react";
import NewTripModal from "./NewTripModal";

export default function NewTripButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        + New Trip
      </button>

      <NewTripModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}