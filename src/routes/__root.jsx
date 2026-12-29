import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CareBridge AI — Bilingual Medical Report Understanding" },
      {
        name: "description",
        content:
          "CareBridge AI helps families upload medical reports, understand extracted values in English and Urdu, track blood pressure and prepare a doctor summary. Educational demo.",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  useEffect(() => {
    const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
    if (!localHosts.has(window.location.hostname) || !("serviceWorker" in navigator)) return;

    let active = true;
    const isStaleWorker = (scriptUrl) => {
      try {
        const url = new URL(scriptUrl);
        return url.origin === window.location.origin && url.pathname.endsWith("/sw.js");
      } catch {
        return false;
      }
    };

    async function removeStaleWorker() {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        const staleRegistrations = registrations.filter((registration) =>
          [registration.active, registration.waiting, registration.installing]
            .filter(Boolean)
            .some((worker) => isStaleWorker(worker.scriptURL))
        );
        if (!staleRegistrations.length) return;

        const controlledByStaleWorker = isStaleWorker(navigator.serviceWorker.controller?.scriptURL);
        const removed = await Promise.all(staleRegistrations.map((registration) => registration.unregister()));
        if (active && controlledByStaleWorker && removed.some(Boolean)) window.location.reload();
      } catch (error) {
        console.error("Could not remove the stale local service worker", error);
      }
    }

    removeStaleWorker();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}