import { getAccessToken } from "@base44/sdk";

const isBrowser = typeof window !== "undefined";

const isClearAccessTokenRequested = () =>
  isBrowser && new URLSearchParams(window.location.search).get("clear_access_token") === "true";

const readAccessToken = () => {
  if (!isBrowser) return null;
  try {
    if (isClearAccessTokenRequested()) {
      const { localStorage } = window;
      if (localStorage == null) return null;
      try {
        localStorage.removeItem("base44_access_token");
        localStorage.removeItem("token");
      } catch (error) {
        if (error?.name !== "SecurityError") throw error;
      }
      // createClient reads storage again. Fail closed if clearing silently failed.
      if (localStorage.getItem("base44_access_token") || localStorage.getItem("token")) {
        throw new Error("Could not clear the previous session");
      }
    }
    return getAccessToken();
  } catch (error) {
    // A blocked getter or method is normal for guests in restricted browsers.
    if (error?.name === "SecurityError") return null;
    throw error;
  }
};

export function getAppParams() {
  return {
    appId: import.meta.env.VITE_BASE44_APP_ID,
    token: readAccessToken(),
    functionsVersion: (isBrowser && new URLSearchParams(window.location.search).get("functions_version")?.trim()) || import.meta.env.VITE_BASE44_FUNCTIONS_VERSION,
    appBaseUrl: import.meta.env.VITE_BASE44_APP_BASE_URL,
  };
}

export function isDemoAuthMode() {
  if (!isBrowser) return false;
  const hostname = window.location.hostname;
  const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
  const hasBase44AppId = /^[a-f0-9]{24}$/i.test(import.meta.env.VITE_BASE44_APP_ID);
  const hasBase44Config = hasBase44AppId && Boolean(import.meta.env.VITE_BASE44_APP_BASE_URL?.trim());
  return (!hasBase44AppId && isLocalhost) || (import.meta.env.VITE_VERCEL_DEMO_AUTH === "true" && !hasBase44Config);
}
