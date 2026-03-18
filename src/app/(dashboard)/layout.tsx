// app/(dashboard)/layout.tsx
import MySidebar from "@/components/layout/Sidebar";
import MyHeader from "@/components/layout/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <MySidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <MyHeader />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
