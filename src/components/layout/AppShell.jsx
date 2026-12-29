import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const { dir, t } = useApp();

  return (
    <div className="flex min-h-screen bg-background" dir={dir}>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-[1px] lg:hidden"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        <footer className="mx-auto w-full max-w-[1400px] px-4 pb-6 text-center text-[11px] leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
          CareBridge AI · {t("securityNote")}
        </footer>
      </div>
    </div>
  );
}