import type { ReactNode } from "react";
import DashboardLayout from "@/app/(dashboard)/layout";

export default function DashboardEntryLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
