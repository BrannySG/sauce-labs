import { useEffect, useState } from "react";

/**
 * Tiny hash router. Hash URLs (`#/game/<id>`) work on GitHub Pages and
 * Cloudflare alike without any server-side rewrite rules, so every game
 * page is a shareable deep link.
 */
export type Route = { name: "home" } | { name: "game"; id: string } | { name: "stats" };

function parse(hash: string): Route {
  const match = hash.match(/^#\/game\/([^/?#]+)/);
  if (match) return { name: "game", id: decodeURIComponent(match[1]) };
  if (/^#\/stats\/?$/.test(hash)) return { name: "stats" };
  return { name: "home" };
}

export function gameHref(id: string): string {
  return `#/game/${encodeURIComponent(id)}`;
}

export const homeHref = "#/";

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
