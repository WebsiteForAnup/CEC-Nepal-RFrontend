import { bootstrapApplication } from "@angular/platform-browser";
import { Component, inject } from "@angular/core";
import {
  provideRouter,
  Router,
  RouterOutlet,
  withInMemoryScrolling,
} from "@angular/router";
import { SiteHeader } from "./header";
import { SiteFooter } from "./footer";
import { routes } from "./routes";

@Component({
  selector: "cec-app",
  imports: [SiteHeader, RouterOutlet, SiteFooter],
  host: { style: "display: contents" },
  template: `
    <a class="skip-link" [href]="router.url.split('#')[0] + '#main'"
      >Skip to content</a
    >
    <cec-header />
    <router-outlet />
    <cec-footer />
  `,
})
class App {
  protected readonly router = inject(Router);
}

bootstrapApplication(App, {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: "enabled",
        anchorScrolling: "enabled",
      }),
    ),
  ],
}).catch((error: unknown) => console.error(error));
