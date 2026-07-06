"use client";

import Modal from "../ui/Modal";

import LoginForm from "./LoginForm";
import GithubButton from "./GithubButton";
import RegisterLink from "./RegisterLink";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function LoginModal({
  open,
  onClose,
}: Props) {
  return (
    <Modal
      open={open}
      onClose={onClose}
    >
      <h2 className="mb-6 text-center text-2xl font-semibold">
        Sign In
      </h2>

      <LoginForm />

      <div className="my-6 flex items-center">
        <div className="h-px flex-1 bg-gray-300" />

        <span className="mx-3 text-sm text-gray-500">
          OR
        </span>

        <div className="h-px flex-1 bg-gray-300" />
      </div>

      <GithubButton />

      <RegisterLink onClick={onClose} />
    </Modal>
  );
}