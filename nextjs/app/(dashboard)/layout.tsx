import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex min-h-screen"
      style={{ background: "#0B0E14" }}
    >
      <Sidebar />

      <main
        className="flex-1 max-h-screen overflow-auto"
        style={{ background: "#0B0E14" }}
      >
        <div className="p-6 md:p-8 pt-6">{children}</div>
      </main>
    </div>
  );
}
