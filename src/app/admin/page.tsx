import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { requireHospitalAdmin } from "@/lib/supabase/server";

export const metadata = {
  title: "Admin Dashboard | BBT Healthcare",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const auth = await requireHospitalAdmin();

  if (!auth.authorized) {
    if (auth.reason === "forbidden") {
      return (
        <section className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink-950">
            Access Restricted
          </h1>
          <p className="mt-2 text-sm text-ink-600">
            Your account ({auth.user?.email}) is authenticated in Supabase Auth
            but is not listed as an active staff member in{" "}
            <code>public.admin_users</code>. Ask a super-admin to grant access.
          </p>
        </section>
      );
    }

    redirect("/admin/login");
  }

  return <AdminDashboardClient />;
}
