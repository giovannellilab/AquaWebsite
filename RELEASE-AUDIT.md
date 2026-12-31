# AQUA Website — Package D release checklist
Review date: 31 December 2026. Grant 101229475; project DOI 10.3030/101229475. The public website uses the approved B2 design and C3/C4 information architecture.

## Verified public sources
- [CORDIS project record](https://cordis.europa.eu/project/id/101229475/it): Horizon Europe ERC project, host and coordinator University of Naples Federico II, 1 January 2027–31 December 2031.
- [ERC communications guidance](https://erc.europa.eu/manage-your-project/communicate-your-research) and [official combined logo](https://erc.europa.eu/support/logos): recognition of EU funding and ERC, model disclaimer, grant number/DOI. The PNG is the official Horizon Europe combination downloaded from https://erc.europa.eu/sites/default/files/2025-08/LOGO_ERC-FLAG_EU.png; used as supplied.
- [University PI profile](https://www.dipartimentodibiologia.unina.it/personale/donato-giovannelli/) and [institutional privacy office](https://www.unina.it/it/ateneo/statuto-e-normativa/privacy).
- [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [Garante cookie FAQ](https://www.garanteprivacy.it/faq/cookie), [GitHub Pages hosting collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [GA cookies](https://support.google.com/analytics/answer/11397207), [GA retention](https://support.google.com/analytics/answer/7667196), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## Implemented technical controls
Official funding/footer links; host and project DOI; local Inter/IBM Plex Mono fonts and OFL licenses; versioned opt-in analytics, withdrawal, no ad signals; privacy/cookie/accessibility pages; targeted WCAG fixes; canonical URLs, sitemap, robots, page descriptions, social preview JPEGs and JSON-LD project/article/output records; CI responsive, accessibility, link, metadata and consent checks. Source illustrations retain native aspect ratios where scientific interpretation requires it. B2 artwork reused for social share previews. No new project scientific claims or partner logos.

## Institutional confirmations — open
1. The University privacy office must confirm controller allocation and legal bases for hosting, email and optional analytics; provider contracts, data processing terms, international transfer safeguards, retention and contact routes. The posted notices identify these outstanding details, not a completed institutional approval.
2. Google Analytics property administrator must confirm settings, actual server retention and data sharing, linked advertising products, processor terms and access. Client-side settings and mocked consent tests cannot establish property-level compliance. Search Console owner must verify the domain and submit the sitemap; no credentials or verification token invented.
3. University communications office/authorized ERC contact may confirm local branding arrangements; the EU/ERC combination and disclaimer follow published guidance. No university or partner logos added without authorized assets. Final AQUA logo deferred at Don's request.
4. Manual accessibility evaluation (assistive technologies, keyboard/zoom, diagram text equivalents and statutory declaration), and long-term field Core Web Vitals require human review/traffic. Automated axe checks are not WCAG certification.
5. Remaining editorial material: approved team portraits, biographies and authentic archival/actual AQUA campaign photography. No fabricated appointments or expeditions.

## Release gate
Use GitHub Pages build/deploy and AQUA responsive validation on the same commit, check production URLs and user interactions, record any failures and retain prior stable commit. Only publish a release tag after technical tests pass. A technical release is not an institutional compliance certification.
