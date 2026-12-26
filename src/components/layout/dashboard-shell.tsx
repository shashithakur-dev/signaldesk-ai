
"use client";

import { Suspense, useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";

interface DashboardShellProps {
  children: React.ReactNode;
}

export default function DashboardShell({
  children,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090b10]">
      <Suspense
        fallback={
          <aside className="fixed inset-y-0 left-0 hidden w-[258px] border-r border-[#252b38] bg-[#0d1018] lg:block" />
        }
      >
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      </Suspense>

      <div className="min-h-screen lg:pl-[258px]">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
