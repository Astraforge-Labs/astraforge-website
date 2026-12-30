# Deployment

## Cloudflare Pages (preferred)
1. Create a separate GitHub repository under Astraforge-Labs called astraforge-website, and push this source to main. Do not modify the existing project repositories.
2. In Cloudflare Dashboard, Workers & Pages, create a Pages project using Git integration. Grant access only to the website repo.
3. Use main as production branch, Astro as framework, build command npm run build, output directory dist, root directory repository root, Node 24. Set SITE_URL to the assigned HTTPS Pages URL (or the verified canonical custom URL). Set NODE_VERSION=24 if needed. Configure preview builds on pull requests.
4. Deploy; verify the assigned pages.dev address, response status, headers, navigation, sitemap.xml (specifically sitemap-index.xml), robots.txt, RSS, and HTTPS. Only then link the public URL.
5. In Pages > Custom domains, associate the purchased domain and www if desired. For an apex domain, add the domain as a Cloudflare zone and use its assigned nameservers; verify every existing DNS record including MX, TXT, DKIM, SPF and DMARC before an authorised nameserver change. For a subdomain at another DNS provider, add the domain to Pages first, then CNAME to the assigned Pages hostname.
6. Choose apex or www as canonical, set SITE_URL to its URL, rebuild, and configure the alternate hostname and pages.dev alias to redirect via available Cloudflare redirect settings. Verify propagation and certificates; do not remove unrelated records.
7. Automatic deployment happens after pushes; use deployment previews to review changes before merging. Roll back using the previous production deployment from the Pages dashboard, or revert the commit.

Official docs: https://developers.cloudflare.com/pages/configuration/build-configuration/ and https://developers.cloudflare.com/pages/configuration/custom-domains/

## Alternative
GitHub Pages can serve dist/ using a dedicated Actions workflow with an uploaded Pages artifact. Configure repository Pages source as GitHub Actions, use a custom domain or a root organisation website repository, and set SITE_URL appropriately. This source uses root-relative paths; arbitrary project subpaths require adapting paths/base before using that fallback.

Do not enable billing, paid workers, or additional services. The user reported that the domain may have been purchased through Zoho; verify the registrar and preserve all existing mail and account-verification records before DNS changes. A custom domain has its own registrar renewal fees.

## Current status
Deployment requires the account holder's GitHub repository creation and Cloudflare authorisation. The user supplied astraforgelabs.com; SITE_URL defaults to https://astraforgelabs.com. DNS and certificate status have not been verified. For an initial pages.dev-only launch, explicitly set SITE_URL to the assigned Pages URL until the custom domain activates.
