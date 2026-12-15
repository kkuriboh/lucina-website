# Lucina site

Static pages built with [Eleventy](https://www.11ty.dev/). Edit the Markdown, rebuild, publish `_site/`.

- `src/index.njk` (Portuguese, `/`) and `src/en/index.njk` (English, `/en/`): the landing pages; screenshots are in `src/img/`
- `src/privacidade.md`: Política de Privacidade (Portuguese, the authoritative text) at `/privacidade/`
- `src/privacy.md`: English translation at `/en/privacy/`
- `src/_includes/`, `src/css/style.css`: page layout, footer and style (colors and type follow the app's design tokens) (no scripts, no external requests)

```sh
nub install         # once
nub run build       # writes _site/
nub run start       # preview with live reload
PATH_PREFIX=/lucina/ nub run build   # if served from a subfolder
```

When the policy changes, update the "Última atualização" date in both files, keep the two languages in step, and
keep the app's store listing link pointing at the published page.

## Publishing

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on every push to `main` or `master`.
Once, in the repository settings, open Pages and set the source to "GitHub Actions". The workflow sets
`PATH_PREFIX` itself, so the same files work at `user.github.io/repo/` and on a custom domain.
