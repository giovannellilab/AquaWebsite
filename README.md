# AQUA Website

Minimal Jekyll site for the ERC AQUA project, designed for GitHub Pages and the
custom domain `www.projectaqua.eu`.

## Local Preview

Install dependencies (Ruby and Bundler are required; do not commit generated files or local gems):

```sh
bundle install
```

Run the development server:

```sh
bundle exec jekyll serve
```

Open `http://localhost:4000`.

## GitHub Pages Deployment

1. Push this repository to GitHub.
2. In the repository settings, enable GitHub Pages from the default branch.
3. Keep the `CNAME` file in the repository root. It sets the custom domain to
   `www.projectaqua.eu`.
4. Configure DNS for `www.projectaqua.eu` according to GitHub Pages custom
   domain instructions.

## Content Notes

The project grant, host, and dates are verified against CORDIS. Team portraits and actual expedition photographs will be added when supplied. See [CONTRIBUTING.md](CONTRIBUTING.md) and [RELEASE-AUDIT.md](RELEASE-AUDIT.md) for editorial and institutional checks. No blanket license has been added.

## Visual system (Package B)

The palette is sourced from [AquaBrand](https://github.com/giovannellilab/AquaBrand/blob/main/guidelines/visual-identity.md). The shared CSS defines the brand tokens, spacing, typography, and three page modes. Pages default to editorial; use `visual_mode: vision` for the scientific narrative and `visual_mode: exploration` for field and dispatch pages. Dispatch detail pages use exploration automatically.

For approved imagery, set `hero_image`, `hero_image_alt`, and optionally `hero_image_caption` in the relevant page's front matter. Use only original or appropriately authorized project imagery. Dispatches use `image`, `image_alt`, and optionally `image_caption`. Unset image fields intentionally render no image. To install the approved logo PNG, add the file and set `aqua_logo` in `_config.yml`. The current typographic mark is only a provisional fallback.


## Package B2 creative preview

The original art-direction mockups are archived in [AquaBrand](https://github.com/giovannellilab/AquaBrand/tree/main/references/website).
The creative stylesheet layers poster-scale typography, original conceptual SVG artwork and page-specific compositions over the existing technical components. The locally hosted Bebas Neue display face is provisional and licensed under the SIL OFL (included next to the font). No field or portrait photography has been invented.

The `package-b2` branch is for review only. Its preview workflow builds the
Jekyll site and captures desktop/mobile screenshots as an Actions artifact.
The workflow does not deploy to GitHub Pages. Production stays on main.


## Package D

The site delivers local fonts, official funding acknowledgement, privacy/cookie/accessibility notices, structured metadata, social previews, sitemap and robots.txt. Production deploys from main; automated testing does not certify WCAG or GDPR compliance. Search Console verification requires an authorized domain-owner account. See RELEASE-AUDIT.md.
