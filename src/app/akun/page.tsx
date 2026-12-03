import React from "react";
import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/auth";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AkunClient } from "@/components/AkunClient";

export const dynamic = "force-dynamic";

export default async function AkunPage() {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/login?next=/akun");
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-light-surface">
      <Navbar />
      <main className="flex-1">
        <AkunClient user={user} />
      </main>
      <Footer />
    </div>
  );
}
