import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "cec-not-found",
  imports: [RouterLink],
  template: `
    <main class="inner-page" id="main" tabindex="-1">
      <section class="page-banner">
        <div class="wrap"><h1>Page not found</h1></div>
      </section>
      <div class="wrap section">
        <a class="button button--outline" routerLink="/">Return home</a>
      </div>
    </main>
  `,
})
export class NotFoundPage {}
