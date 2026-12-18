# The Redline
Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` for production testing.

Edit src/pages/index.astro for links and layout. The two SVGs in public are hand traces. Replace with approved brand exports before launch if exact fidelity is required.

## Publishing
Push this folder to GitHub. In Cloudflare Pages connect that repository, choose main, set NODE_VERSION to 24, build with npm run build and publish dist. Review the pages.dev URL first.

GoDaddy can remain the registrar. For the apex domain, add theredlineband.com to Cloudflare DNS, verify all existing DNS records including mail, check DNSSEC migration requirements, then change nameservers at GoDaddy to those assigned by Cloudflare. Once active, add theredlineband.com and www.theredlineband.com in Pages custom domains. Verify HTTPS on both and redirect www to the apex using Cloudflare Redirect Rules.

To keep GoDaddy DNS instead, add www.theredlineband.com in Pages first, then create a www CNAME at GoDaddy pointing to the assigned pages.dev hostname and configure HTTPS forwarding for the apex to www.

## Shows and discovery
Edit src/shows.ts to update the schedule. Keep show IDs stable so shared URLs and calendar links keep working. The home page hides past dates at Indianapolis midnight. Each show has a page at /gigs/{id}/ and a calendar download at /gigs/{id}.ics.

After deployment, verify https://theredlineband.com/ in Google Search Console. For HTML tag verification, set PUBLIC_GOOGLE_SITE_VERIFICATION to the content value in the Worker build environment and rebuild before clicking Verify. DNS verification also works. Submit sitemap.xml in Search Console.

In Cloudflare Web Analytics, use Add a site and select theredlineband.com for automatic setup. Avoid installing an additional beacon when automatic setup is enabled.
