import { shows, showInfo } from '../shows'
import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', ...shows.map(show => showInfo(show).path)]
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml' } })
}
