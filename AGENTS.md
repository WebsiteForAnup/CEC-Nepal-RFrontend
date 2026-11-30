# Repository guidance

These instructions apply throughout this repository. Read any more specific
`AGENTS.md` in the directory being changed as well.

## Project and tech stack

This is the Clean Energy Consultants (CEC) Nepal website, including
public content, project maps, and authenticated administration pages.

- React 19 and React DOM, with React Router 7.
- TypeScript 6 and Vite 8 with the React plugin; a legacy JavaScript frontend
  remains alongside the TypeScript versions.
- CSS and CSS Modules. The v2 frontend uses semantic color tokens in
  `v2/src/color.css` and shared public styles in `v2/src/styles/site.css`.
- The v2 application uses a Node.js HTTP server, React server rendering, and
  browser hydration. Production requires the Node server, not only static hosting.
- Neon authentication and Data API/database integrations, Backblaze B2 storage,
  and AWS S3 SDK dependencies for storage integration.
- Leaflet for maps and KML/GeoJSON project geography.
- EmailJS is installed; the v2 public contact form uses Formspree.
- Node's built-in test runner and Prettier in v2; Python scripts support scraping
  and content/image preparation. Deployment files include Nginx and Supervisor.

Use package manifests and actual source as the authority for installed tooling;
the root README contains older stack versions.

## File structure

```text
src/                  Legacy JavaScript React application
src2/                 TypeScript React application selected by root TS scripts
v2/                   Separate TypeScript SSR application and package
  src/
    components/       Shared UI, public layout, and home sections
    pages/            Public route pages and admin screens
    routing/          Route-related helpers
    hooks/            UI behavior and editor hooks
    services/         Content, database, storage, maps, and KML services
    data/             Checked-in content snapshots and geography
    styles/           Shared styles and admin styles
    lib/, types/, utils/  Supporting integrations, types, and utilities
    App.tsx           Public application
    AdminApp.tsx      Browser-dependent admin application
    entry-server.tsx  Server-rendering entry point
    main.tsx          Browser hydration entry point
  public/             v2 static assets
  tests/              SSR, sitemap, KML, and color tests
  scripts/            Supporting scripts and project-map SQL schema
  server.mjs          Development and production HTTP server
  sitemap.mjs         Live sitemap and robots generation
  dist/               Generated client and server bundles
public/               Shared static assets for root frontend builds
server/               Deployment scripts and server configuration
scraper/              Python scrapers and extracted content
CECNEPAL/             Static HTML/CSS reference site and source materials
.github/workflows/    Existing deployment automation
schema.sql            Root database schema
*.py, *.js, *.mjs     Content, image, seed, and database utility scripts
```

The root Vite configuration selects `src` or `src2` through `APP_ENV` and writes
normal root builds to `docs/`. The v2 package has its own configuration,
dependencies, lockfile, static assets, and deployment instructions. Determine
which application a request targets before editing; do not automatically mirror
changes across all three source trees. Do not hand-edit generated build output.

## Required rules

### TypeScript strict mode

- Always use TypeScript strict mode for TypeScript work. New or updated
  TypeScript configurations must set `compilerOptions.strict` to `true`.
- Both root `tsconfig.json` and `v2/tsconfig.json` currently set `strict: false`.
  This is existing technical debt, not permission to use non-strict checking.
  Until those configurations are migrated, explicitly pass `--strict` when
  checking the affected TypeScript application.
- Write new application code in TypeScript (`.ts`/`.tsx`). Use explicit boundary
  types and narrow `unknown` values; do not bypass strict errors with blanket
  `any`, `@ts-nocheck`, or disabled strict checks.
- Report pre-existing strict-check failures separately from newly introduced
  errors. Do not silently claim that an ordinary Vite build checks types.

### Git push confirmation

- Always request and receive explicit user confirmation before running any
  `git push` operation. State the intended remote, branch/ref, and whether the
  operation creates, updates, force-updates, or deletes a remote ref.
- This rule also covers pushes invoked through aliases, scripts, tools, or APIs.
  General authorization to edit, commit, or complete a task is not push approval.
- Do not execute a push while confirmation is pending. Existing workflows can
  deploy on pushes to `main`, so explain that consequence when applicable.

## Working conventions

- Inspect the working tree before editing and preserve unrelated user changes.
- Follow nearby component and service patterns. Keep data access in services
  and reusable behavior in hooks rather than enlarging page components.
- In v2, keep server and initial browser content consistent. Load browser-only
  APIs, Leaflet, and session-dependent admin code after mounting; never share
  mutable user/session state between server requests.
- Public v2 pages read checked-in JSON through `publicContent.ts`; admin Neon
  records and browser drafts are separate. Content changes require rebuilding
  public bundles even though the sitemap reads deployed JSON on request.
- Use existing semantic color tokens and component-local CSS Modules. Preserve
  accessible controls, keyboard behavior, and reduced-motion support.
- Keep credentials private. Do not commit `.env` files, print secret values, or
  serialize credentials into rendered HTML. Treat `VITE_*` values as browser
  exposed. Consult environment examples without copying secret values.
- Inspect seed, database, upload, and deployment scripts before running them;
  they may mutate external systems and are not ordinary local validation.

## Commands and validation

Run commands from the repository root unless otherwise indicated. Root and v2
have separate npm lockfiles; install dependencies in the package being used.

| Purpose | Command |
| --- | --- |
| Legacy JavaScript dev server | `npm run dev:js` |
| Root TypeScript dev server | `npm run dev:ts` |
| Root frontend build | `npm run build:js` or `npm run build:ts` |
| Root strict type check | `npx tsc --project tsconfig.json --strict` |
| v2 development server | `npm run dev:v2` |
| v2 client and SSR build | `npm run build:v2` |
| v2 strict type check | `npm run typecheck:v2 -- --strict` |
| v2 production preview (after build) | `npm run preview:v2` |
| v2 SSR tests | `npm --prefix v2 run test:ssr` |
| v2 KML tests | `npm --prefix v2 run test:kml` |
| v2 color-token tests | `npm --prefix v2 run test:colors` |
| v2 sitemap tests | Run `node --test tests/sitemap.test.mjs` from `v2/` |
| v2 formatting check | `npm --prefix v2 run format:check` |

For TypeScript changes, run the applicable strict type check and build. Run
focused tests for changed behavior; use the formatting check for files within
its configured scope. Documentation-only changes need a content/diff review.
Report checks performed and any failures or environment limitations. There is
no root `build` or `test` script; some older deployment automation assumes one,
so verify the chosen deployment path rather than relying on that assumption.
