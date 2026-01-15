import { useState, useEffect } from "react";

export function useHashSearch() {
  const getSearch = () => {
    // Check if we are in a browser environment
    if (typeof window === "undefined") return "";
    
    const hash = window.location.hash;
    const searchIndex = hash.indexOf("?");
    return searchIndex !== -1 ? hash.slice(searchIndex) : "";
  };

  const [search, setSearch] = useState(getSearch());

  useEffect(() => {
    const handleHashChange = () => {
      setSearch(getSearch());
    };

    window.addEventListener("hashchange", handleHashChange);
    // Also listen to popstate as some routers use it even with hash? 
    // Usually hashchange is enough for hash routing.
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return search;
}
