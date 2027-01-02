import type { APIRoute } from "astro";
import { wireIncidents } from "../data/wire";
import { consumerGuides } from "../data/consumer-guides";
import { films } from "../data/films";
import { publishedFilms, filmHref } from "../lib/films";
import { productionOrigin } from "../data/site";

// Keep only real, indexable canonical public pages in the sitemap.
// The /labs/ homepage alias is noindex; empty creative archives stay out until launch.
export const GET: APIRoute = () => {
  const availableFilms = publishedFilms(films);
  const routes = [
    "/", "/hos/", "/lab/", "/about/", "/privacy/", "/before-you-buy/", "/before-you-buy/check-an-online-shop/", "/wire/", "/wire/editorial/",
    "/labs/hdf/", "/labs/ground-control/",
    ...(availableFilms.length ? ["/watch/", ...availableFilms.map(filmHref)] : []),
    ...consumerGuides.map(guide => "/before-you-buy/" + guide.slug + "/"),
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
