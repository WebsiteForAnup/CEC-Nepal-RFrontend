# CEC Nepal V3

The Angular application serves the homepage, contact page and the public directories and
detail pages for services, projects, news, downloads, galleries, articles and
team members. The company page combines the v2 About and Company Profile
content. Existing paths such as `/about`, `/company-profile`, `/gallery` and
`/news-event/:slug` remain usable.

Both versions read the same public records in `v2/src/data`. Articles use
the news entries in that feed. Galleries use the existing photo records.
Download entries show an availability notice until a file URL is published.
Rebuild after changing the shared data.

## Run locally

```sh
npm --prefix v3 ci
npm --prefix v3 start
```

Open `http://localhost:4200/`. The V3 pages and their assets work locally.
For the project map, careers, FAQ, legal pages and account features,
also start the v2 production preview on port 3001. Set `V2_ORIGIN` before
starting Angular if v2 runs on a different origin.

```sh
npm --prefix v2 ci
npm --prefix v2 run build
npm --prefix v2 run preview
```

## Build and routing

```sh
npm --prefix v3 run typecheck
npm --prefix v3 run build
```

Serve `v3/dist/cec/browser` with an Angular HTML fallback for public routes
and direct visits to detail URLs. Forward the exceptions listed in
[proxy.conf.mjs](proxy.conf.mjs) to v2 before applying that fallback.
The project directory and contact URLs with `view=map` as the first query parameter use v2’s existing
interactive maps. Individual project map URLs render in V3 using the shared reference geography. Production hosting must apply those routing rules on the
same origin.
