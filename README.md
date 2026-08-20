<p align="center">
  <img src="docs/assets/readme-hero.svg" alt="OSBE — The open-source browser extension factory." width="100%">
</p>

<p align="center">
  <strong>The open-source browser extension factory.</strong><br>
  Focused ideas in. Inspectable Chrome extensions out.
</p>

<p align="center">
  <a href="#the-factory">Tour the factory</a>
  ·
  <a href="#extensions">Browse the output</a>
  ·
  <a href="docs/create-extension.md">Put an idea on the line</a>
</p>

## The factory

OSBE is a working production system for focused browser extensions. One shared line takes each product from a narrow brief to an installable, documented release.

```text
focused idea → typed scaffold → explicit access → automated checks → store-ready extension
```

| Stage        | What the factory makes repeatable                                                                              |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| **Brief**    | One browser problem, one outcome, and a written single-purpose boundary.                                       |
| **Scaffold** | Typed popup, action-result, dashboard, or content-only surfaces on the shared OSBE foundation.                 |
| **Specify**  | Canonical metadata for permissions, host access, local data, runtime behaviour, store facts, and presentation. |
| **Verify**   | Schema validation, available behavioural tests, typechecks, and production builds.                             |
| **Ship**     | Reproducible Manifest V3 packages, store dossiers, privacy documentation, and release workflows.               |

The point is not volume for its own sake. The factory makes product quality visible and repeatable. Every extension below is both a useful tool and proof that the line works.

## Extensions

Five extensions have shipped from the line. Every one has a clear job, one canonical source directory, and an explicit explanation of what it can access.

|                                                                                 | Extension                  | Clear job                                                                                   | Runs             | Get it                                                                                                                                      |
| ------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="extensions/markdown-clipper/assets/icon.png" width="44" alt="">       | **Markdown Clipper**       | Save pages and selections as clean Markdown with preview, copy, download, and local images. | On click         | [Chrome Web Store](https://chromewebstore.google.com/detail/hijgngliofllfijnhkjdhjmeaicdplim) · [Source](extensions/markdown-clipper)       |
| <img src="extensions/site-blocker/assets/icon.png" width="44" alt="">           | **Site Blocker**           | Block distracting sites with local rules and time-limited access.                           | On navigation    | [Chrome Web Store](https://chromewebstore.google.com/detail/fnlmommeiggegkgonapopokbcjgldfbe) · [Source](extensions/site-blocker)           |
| <img src="extensions/full-page-capture/assets/icon.png" width="44" alt="">      | **Full Page Capture**      | Capture complete pages as PNG or paginated PDF.                                             | On click         | [Chrome Web Store](https://chromewebstore.google.com/detail/balnbaioojcljaepfbnmcalphndfnfjm) · [Source](extensions/full-page-capture)      |
| <img src="extensions/window-resizer/assets/icon.png" width="44" alt="">         | **Window Resizer**         | Resize Chrome windows and page viewports with built-in or custom presets.                   | On click         | [Chrome Web Store](https://chromewebstore.google.com/detail/hepffihmlbanfkibiacnhenmlbeohjaf) · [Source](extensions/window-resizer)         |
| <img src="extensions/youtube-shorts-remover/assets/icon.png" width="44" alt=""> | **YouTube Shorts Remover** | Remove Shorts from navigation, feeds, search, recommendations, and direct viewing.          | On `youtube.com` | [Chrome Web Store](https://chromewebstore.google.com/detail/ggbofifdkhmddbcccefgdkhaglnbdino) · [Source](extensions/youtube-shorts-remover) |

The product colours are deliberately different at toolbar size. The shared shape says “OSBE”; blue, coral, amber, violet, and ink-red tell you which tool you are reaching for.

## What “open” means here

Open source is useful only when the product makes the important facts easy to find.

| Source                                            | Permissions                                                            | Data                                                        | Runtime                                                                       |
| ------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Every shipped extension lives in this repository. | Every requested browser permission has a plain-language justification. | Extension data stays local unless a product says otherwise. | Each README explains whether code runs on click, navigation, or a named site. |

OSBE extensions contain no remote code. They do not use OSBE accounts, advertising, or analytics. Product-specific behaviour and any sensitive browser access are documented in each extension’s `README.md`, `PRIVACY.md`, and `extension.config.json`.

> The code is the product. Inspect it, build it, or fork it.

## Quick start

Requirements: Node.js 20+ and pnpm 10.

```bash
pnpm install
pnpm extension list
pnpm extension dev markdown-clipper
```

Load the generated development extension from:

```text
extensions/markdown-clipper/build/chrome-mv3-dev
```

Run the complete repository check:

```bash
pnpm check
```

Or work with one extension:

```bash
pnpm extension check site-blocker
pnpm extension smoke site-blocker
pnpm extension package site-blocker
```

## Build on the line

The extension generator puts a new idea onto the same line used by the OSBE catalogue. It creates a typed, branded baseline with shared metadata, UI, artwork, validation, and release conventions.

```bash
pnpm new:extension my-extension "OSBE My Extension"
pnpm new:extension page-tool "OSBE Page Tool" --surface action-result
pnpm new:extension settings-tool "OSBE Settings Tool" --surface dashboard
pnpm new:extension page-cleaner "OSBE Page Cleaner" \
  --surface content-only \
  --match "https://example.com/*"
```

See [the extension creation guide](docs/create-extension.md) for surface choices, release metadata, store artwork, privacy documentation, and the submission checklist.

## Website

The OSBE website lives in [`apps/website`](apps/website). It reads extension metadata and canonical icons directly from the monorepo, so the public catalogue cannot quietly drift from the products.

```bash
pnpm --filter @osbe/website dev
pnpm --filter @osbe/website build
```

## Repository map

```text
apps/website/                 Public OSBE factory, catalogue, and brand site
extensions/*/                 One directory per shipped extension
  extension.config.json       Product, permission, store, and release facts
  assets/icon-source.svg      Canonical toolbar/store icon
  README.md                   Behaviour and architecture
  PRIVACY.md                  Product-specific privacy policy
packages/extension-kit/       Typed browser messaging, storage, and tab helpers
packages/ui/                  Shared components and theme tokens
packages/config/              Shared Plasmo, TypeScript, Tailwind, and PostCSS policy
scripts/                      Generator, validation, artwork, smoke, and release tools
docs/brand.md                 Brand, voice, colour, and icon system
```

Extensions are discovered from their own metadata; there is no registry to update. The same definition feeds validation, store dossiers, release workflows, and the website catalogue—the repository is the factory floor.

## Contributing

Good contributions make an extension easier to understand, safer to operate, or simpler to maintain.

1. Pick one focused change.
2. Read the target extension’s `README.md`, `PRIVACY.md`, and `extension.config.json`.
3. Add or update tests at the behaviour boundary.
4. Run `pnpm check`.
5. Explain any permission, storage, or runtime change explicitly in the pull request.

Ideas and bug reports are welcome in [GitHub Issues](https://github.com/FranciscoMoretti/osbe/issues).
