import Modal from "@/components/ui/Modal";
import { createTrip } from "@/app/actions/trips";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function NewTripModal({
  open,
  onClose,
}: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      {/* Trip form goes here */}
      <form action={createTrip}>
        <div className="space-y-4">

          <h2 className="text-2xl font-bold">
            New Trip
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Trip name"
            className="w-full rounded border px-4 py-2"
          />

          <div className="flex justify-end gap-2">

            <button
              type="button"
              onClick={onClose}
              className="rounded border px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Create
            </button>

          </div>

        </div>
      </form>
    </Modal>
  );
}