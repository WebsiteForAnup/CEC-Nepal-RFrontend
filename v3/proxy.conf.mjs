const target = process.env.V2_ORIGIN || "http://127.0.0.1:3001";

export default [
  {
    context: [
      "^/(?:contact|projects)\\?view=map(?:&|$)",
      "^/nepal_outline\\.geojson(?:\\?|$)",
      "^/(careers|faq|privacy|terms|sitemap\\.xml|robots\\.txt)(?:/)?(?:\\?|$)",
      "^/(admin|auth|account|assets|imports)(?:/|\\?|$)",
    ],
    target,
  },
];
