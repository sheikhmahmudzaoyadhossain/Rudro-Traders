"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { CourierOrdersView } from "@/components/admin/CourierOrdersView";

export default function PathaoOrdersPage() {
  return (
    <AdminShell>
      <CourierOrdersView provider="pathao" title="Pathao Courier Orders" />
    </AdminShell>
  );
}
