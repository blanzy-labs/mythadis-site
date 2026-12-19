import type { APIRoute } from "astro";
import { wireIncidents } from "../data/wire";
import { productionOrigin } from "../data/site";

// Only current, public, canonical pages. The /labs/ homepage alias is noindex.
export const GET: APIRoute = () => {
  const routes = [
    "/", "/about/", "/before-you-buy/", "/wire/", "/wire/editorial/",
    "/labs/hdf/", "/labs/ground-control/", "/watch/",
    ...wireIncidents.map(incident => "/wire/" + incident.slug + "/"),
  ];
  const entries = [...new Set(routes)].map(path =>
    "<url><loc>" + new URL(path, productionOrigin).href + "</loc></url>"
  );
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join("") + "</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
};
