import { AppShell } from "@/components/layout/AppShell";
import { SessionProvider } from "@/lib/auth/SessionProvider";
import { InventoryProvider } from "@/lib/inventory/store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <InventoryProvider>
        <AppShell>{children}</AppShell>
      </InventoryProvider>
    </SessionProvider>
  );
}
