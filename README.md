# ArmPi_FPV Documentation

This repository contains the ArmPi_FPV VitePress documentation site. The
documentation source files are Markdown files under `docs/docs/`.

## Local development

Install dependencies and start the local documentation server:

```bash
npm ci
npm run docs:dev
```

Build the production site:

```bash
npm run docs:build
```

The production files are generated in `docs/.vitepress/dist/`.

## GitHub Pages deployment

Build and stage the site before pushing:

```bash
npm run docs:build
npm run docs:stage-main
```

For this repository, the initial GitHub Pages URL is:

```text
https://GITHUB-USERNAME.github.io/ArmPi-FPV-vite/projects/ArmPi_FPV/en/latest/
```

Open **Settings > Pages**, select **Deploy from a branch**, and choose
**main** and **/(root)**.

When a custom domain is configured later, the same site path becomes:

```text
https://wiki.hiwonder.com/projects/ArmPi_FPV/en/latest/
```
