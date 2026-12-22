"use client"

import BreadCrumb from "@/components/BreadCrumb";
import { useSession, signOut } from "next-auth/react";

export default function page() {
  const { data: session } = useSession();

  return (
    <div>
      <BreadCrumb />
      <h2 className="py-5 text-2xl">Hello, <span className="underline underline-offset-5">{session?.user?.name}</span></h2>
    </div>
  )
}
  