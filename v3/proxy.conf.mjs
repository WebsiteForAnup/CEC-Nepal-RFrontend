import { readFile } from "node:fs/promises";

const staffPage = new URL("./.admin-build/staff.html", import.meta.url);
const target = process.env.V2_ORIGIN || "http://127.0.0.1:3001";

export default [
  {
    context: ["^/(admin|auth|account)(?:/|\\?|$)"],
    target,
    async bypass(request, response) {
      if (!["GET", "HEAD"].includes(request.method)) return false;
      const html = await readFile(staffPage);
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : html);
      return "/staff-assets/staff.html";
    },
  },
  {
    context: [
      "^/(?:contact|projects)\\?view=map(?:&|$)",
      "^/nepal_outline\\.geojson(?:\\?|$)",
      "^/(careers|faq|sitemap\\.xml|robots\\.txt)(?:/)?(?:\\?|$)",
      "^/(assets|imports)(?:/|\\?|$)",
    ],
    target,
  },
];
