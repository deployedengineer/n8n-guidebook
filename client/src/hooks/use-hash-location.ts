import { useSyncExternalStore } from "react";

// returns path from hash: #/foo?bar -> /foo
const currentLocation = () => {
  if (typeof window === "undefined") return "/";
  const hash = window.location.hash.replace(/^#/, "");
  // handle empty hash
  if (!hash) return "/";
  // ensure leading slash
  const path = hash.startsWith("/") ? hash : "/" + hash;
  // strip query
  const queryIndex = path.indexOf("?");
  return queryIndex === -1 ? path : path.slice(0, queryIndex);
};

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

export const useHashLocation = () => {
  const location = useSyncExternalStore(subscribe, currentLocation, () => "/");
  
  const navigate = (to: string) => {
    // 'to' might contain query string: "/foo?bar=baz"
    // we simply set the hash to this value
    window.location.hash = to;
  };
  
  return [location, navigate] as const;
};
