import type { Routes } from "@angular/router";
import { HomePage } from "./home";

const collection = () => import("./collection").then((m) => m.CollectionPage);
const detail = () => import("./detail").then((m) => m.DetailPage);

const sections = [
  ["services", "service", "Services"],
  ["projects", "project", "Projects"],
  ["news", "news-event", "News & events"],
  ["downloads", "download", "Downloads"],
  ["galleries", "gallery", "Galleries"],
  ["articles", "article", "Articles"],
  ["team", "team", "Team"],
] as const;

export const routes: Routes = [
  {
    path: "",
    component: HomePage,
    title: "CEC Nepal | Clean Energy Consultants",
  },
  ...sections.flatMap(([kind, singular, label]) => [
    {
      path: kind,
      title: label + " | CEC Nepal",
      loadComponent: collection,
      data: { kind },
    },
    { path: singular + "/:slug", loadComponent: detail, data: { kind } },
  ]),
  { path: "gallery", redirectTo: "galleries", pathMatch: "full" },
  { path: "galleries/:slug", redirectTo: "gallery/:slug" },
  { path: "downloads/:slug", redirectTo: "download/:slug" },
  { path: "news/:slug", redirectTo: "news-event/:slug" },
  { path: "individual/:slug", redirectTo: "team/:slug" },
  { path: "about", redirectTo: "company" },
  { path: "company-profile", redirectTo: "company" },
  {
    path: "company",
    title: "Company | CEC Nepal",
    loadComponent: () => import("./company").then((m) => m.CompanyPage),
  },
  {
    path: "contact",
    title: "Contact | CEC Nepal",
    loadComponent: () => import("./contact").then((m) => m.ContactPage),
  },
  {
    path: "privacy",
    title: "Privacy Policy | CEC Nepal",
    loadComponent: () => import("./legal").then((m) => m.LegalPage),
  },
  {
    path: "terms",
    title: "Terms of Service | CEC Nepal",
    loadComponent: () => import("./legal").then((m) => m.LegalPage),
  },
  {
    path: "**",
    title: "Page not found | CEC Nepal",
    loadComponent: () => import("./not-found").then((m) => m.NotFoundPage),
  },
];
