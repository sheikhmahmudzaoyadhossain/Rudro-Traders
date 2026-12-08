"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { CourierOrdersView } from "@/components/admin/CourierOrdersView";

export default function SteadfastOrdersPage() {
  return (
    <AdminShell>
      <CourierOrdersView provider="steadfast" title="Steadfast Courier Orders" />
    </AdminShell>
  );
}
