import React from "react";
import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/auth";
import { DashboardClient } from "@/components/DashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard Admin — IDN Sports Center",
};

export default async function DashboardPage() {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  if (user.role_name !== "admin") {
    redirect("/akun");
  }

  return <DashboardClient currentUser={user} />;
}
