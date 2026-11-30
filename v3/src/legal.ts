import { Component, inject, resource } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { privacyPolicyHtml } from "../../v2/src/data/privacyPolicy";

@Component({
  selector: "cec-legal-page",
  imports: [RouterLink],
  template: `
    <main class="inner-page" id="main" tabindex="-1">
      <section class="page-banner">
        <div class="wrap">
          <nav class="page-crumbs" aria-label="Breadcrumb">
            <a routerLink="/">Home</a><span>{{ title }}</span>
          </nav>
          <h1>{{ title }}</h1>
        </div>
      </section>
      <div class="wrap page-content">
        @if (content.hasValue()) {
          <article class="legal-document" [innerHTML]="content.value()"></article>
        } @else if (content.error()) {
          <p role="status">The document could not load. <a href="/terms.html">Open the terms directly</a>.</p>
        } @else {
          <p role="status">Loading document…</p>
        }
      </div>
    </main>
  `,
})
export class LegalPage {
  private readonly route = inject(ActivatedRoute);
  protected readonly isTerms = this.route.snapshot.routeConfig?.path === "terms";
  protected readonly title = this.isTerms ? "Terms of Service" : "Privacy Policy";
  protected readonly content = resource({
    loader: async ({ abortSignal }) => {
      let html = privacyPolicyHtml;
      if (this.isTerms) {
        const response = await fetch("/terms.html", { signal: abortSignal });
        if (!response.ok) throw new Error("Terms document unavailable");
        html = await response.text();
      }
      return html.replace(/<(\/?)(h[12])(?=[\s>])/gi, (_, closing, heading) =>
        "<" + closing + (heading.toLowerCase() === "h1" ? "h2" : "h3"),
      );
    },
  });
}
