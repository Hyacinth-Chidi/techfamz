"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
      className="flex min-h-11 w-full cursor-pointer items-center px-[22px] text-[0.96875rem] font-medium text-text-muted outline-offset-[-3px] transition-colors hover:text-text-primary"
    >
      Sign out
    </button>
  );
}
