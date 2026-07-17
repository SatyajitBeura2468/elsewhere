# Elsewhere

Elsewhere is a production-ready interactive-fiction browser connected to the public internet of an alternate Earth. It is not a landing page or a static mock-up: tabs, navigation, search, internal domains, history, bookmarks, media, documents, local progression, evidence export and responsive browser modes all operate inside the experience.

> **Fiction disclosure:** Elsewhere is an invented alternate-history experience. Its contemporary news, institutions, records and scientific claims are fictional. Apollo 11 landed on 20 July 1969 in real history; no geometric lunar structure or 1973 lunar transmission has been verified in our world.

## Features

- Original desktop and mobile browser shell with working tabs, close/switch/new-tab actions, address bar, back, forward, refresh, bookmarks, history and keyboard shortcuts.
- Typed local index with exactly 80 meaningful first-release entries: encyclopaedia, news, atlas, public records, scientific papers, commercial services, media and restricted archives.
- Fuse.js search with phrase matching, fuzzy matching, typo tolerance, aliases, category labels, suggestions, recent queries, access-aware results and 12 conditional query families.
- Coherent alternate-history timeline built around the 1969 lunar discovery and the 1973 Signal.
- Three non-linear discovery chains, versioned local progression, restrained integrity states, mutable access, context-sensitive impossible tabs and a complete first-season ending.
- Deterministic parallel-self generator using only a nickname, city and interest entered inside the experience.
- Exportable evidence cards, parallel citizen cards and persistent Reality Passport images with an Interactive Fiction disclosure.
- Article, news, atlas, archive, record, media, settings, About, restricted, zero-result, unresolved-route and offline-friendly states.
- Responsive layouts for desktop, tablet and compact mobile browser modes, with accessible tab and menu dialogs.
- Motion reduction, visible focus, semantic controls, sound off by default and an in-product local reset.

## Local development

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`.

## Validation

```bash
npm run lint
npm run test
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## Architecture

```text
src/
  browser/       Browser chrome, tabs, address/navigation, status and menus
  components/    Search, evidence export, identity and visual primitives
  content/       Typed lore records split by service
  pages/         Service-specific renderers and system screens
  search/        Search index, suggestions and conditional query handling
  state/         Browser/progression context, storage and deterministic identity
  styles/        Tokens, shell, content surfaces and responsive behavior
  test/          Content, search and progression verification
```

`ElsewhereContext` owns the simulated browser and visitor progress. Browser tab history is independent from real device browsing history. The active internal address is mirrored into a `?u=` query parameter so every page has a stable shareable deep link.

The content layer is data-first. `ElsewherePage` records reference other records by stable IDs; page renderers are selected by `service`. Search indexing, progression, storage and rendering remain separate.

## Adding a page

1. Choose the appropriate file under `src/content/`.
2. Create a record with the `page()` helper and a unique `id`, domain/slug, service, specific summary, keywords and written sections.
3. Reference related pages by ID; never duplicate lore text just to create a link.
4. Add `required`, `unlocks` or `integrity` only when the page participates in progression.
5. Confirm the total/index expectations in `src/test/content.test.ts` and run all validation commands.

## Discoveries and progression

Searches and page visits unlock named discoveries. `integrityStage()` converts discovery depth into six restrained connection states; it is intentionally not presented as points. Access gates check explicit discovery IDs, which lets visitors reach mystery paths in different orders without a single hard quest line.

Narrative triggers are deterministic and behavior-based. The impossible tab appears only after sufficient connected discovery. Parallel identities are derived locally from the submitted fields and remain stable for the same input.

Contributor-only narrative details and the consistency ledger are in [docs/LORE.md](docs/LORE.md). That file contains spoilers.

## Privacy

Elsewhere does not use accounts, fingerprinting, analytics, cameras, microphones, contacts, location APIs, real browsing history or device files. It stores only:

- searches performed inside Elsewhere;
- pages opened and bookmarked inside Elsewhere;
- discovery and integrity progress;
- the optional nickname, city and interest submitted to the parallel-self tool;
- motion and sound preferences;
- a randomly created local observer number.

All data lives in versioned `localStorage` and can be erased from Settings.

## Accessibility

- Semantic headings, links, buttons, forms, tabs and dialogs.
- Keyboard shortcuts: `Ctrl/Cmd+L` address bar, `Ctrl/Cmd+T` new tab, `Ctrl/Cmd+W` close tab, `Ctrl/Cmd+R` refresh, `Alt+Left/Right` history.
- Visible focus rings and keyboard-navigable suggestions.
- Touch targets and a dedicated mobile tab switcher.
- `prefers-reduced-motion` support plus an in-product motion control.
- No clue is conveyed only through colour or sound.

## Deployment

The repository includes Netlify production configuration and SPA routing:

```bash
npx netlify status
npx netlify deploy
npx netlify deploy --prod
```

Equivalent static hosts should run `npm run build`, publish `dist/`, and rewrite unmatched routes to `index.html`.

No environment variables or external APIs are required.

## Known limitations

- First-release media uses functional procedural playback rather than streamed video files, keeping the site lightweight and fully local.
- The atlas is an authored fictional directory and stylised map, not a geospatial navigation service.
- Sharing downloads images locally; direct social posting is left to the device share surface.
- Progress is intentionally browser-local and does not sync across devices.

## Future expansion

- Additional internally consistent publications and ordinary civic services.
- More location-specific authored entries and lunar settlement districts.
- Optional Web Share integration and richer short-form generated media.
- Content-authoring validation for dates, entity references and discovery graphs.
- An opt-in, privacy-preserving cloud passport only if the product later needs cross-device continuity.

## Licence

All fictional content and original interface code in this repository are provided as part of the Elsewhere project. Third-party packages retain their respective licences.
