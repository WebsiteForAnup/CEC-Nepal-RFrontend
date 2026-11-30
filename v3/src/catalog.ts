import galleryData from "../../v2/src/data/collections/gallery.json";
import downloadData from "../../v2/src/data/collections/downloads.json";
import teamData from "../../v2/src/data/collections/team/registry.json";
import feasibility from "../../v2/src/data/collections/services/feasibility-studies.json";
import engineering from "../../v2/src/data/collections/services/detail-engineering-design.json";
import supervision from "../../v2/src/data/collections/services/construction-supervision.json";
import verification from "../../v2/src/data/collections/services/bill-verification.json";
import audit from "../../v2/src/data/collections/services/due-diligence-audit.json";
import modelling from "../../v2/src/data/collections/services/physical-modelling.json";
import survey from "../../v2/src/data/collections/services/survey-investigations.json";
import { projects, publishedNews, services } from "./public-content";

export const serviceCategories: Readonly<Record<string, string>> = {
  "feasibility-studies": "Feasibility Study",
  "detail-engineering-design": "Detail Engineering Design",
  "construction-supervision": "Construction Supervision",
  "bill-verification": "Bill Verification",
  "due-diligence-audit": "Due Diligence Audit",
};

const expandedServices = [
  feasibility,
  engineering,
  supervision,
  verification,
  audit,
  modelling,
  survey,
];
export const team = teamData;
export const galleries = galleryData.gallery;
export const downloads = downloadData.downloads;

export const collections = {
  services: {
    title: "Engineering services",
    label: "Services",
    path: "/service",
    summary:
      "Explore engineering support from initial studies to plant operation.",
  },
  projects: {
    title: "Project portfolio",
    label: "Projects",
    path: "/project",
    summary:
      "Explore CEC Nepal’s work by project status or engineering service.",
  },
  news: {
    title: "News & events",
    label: "News & events",
    path: "/news-event",
    summary: "Follow project milestones and updates from CEC Nepal.",
  },
  downloads: {
    title: "Downloads",
    label: "Downloads",
    path: "/download",
    summary: "Browse technical resources, reports and templates.",
  },
  galleries: {
    title: "Project & field galleries",
    label: "Galleries",
    path: "/gallery",
    summary: "See our projects, fieldwork and teams in practice.",
  },
  articles: {
    title: "Articles",
    label: "Articles",
    path: "/article",
    summary: "Read published stories and project updates from CEC Nepal.",
  },
  team: {
    title: team.title,
    label: "Team",
    path: "/team",
    summary: team.subtitle,
  },
};

export type Kind = keyof typeof collections;
export type Card = {
  slug: string;
  title: string;
  description?: string;
  category?: string;
  categories?: readonly string[];
  image?: string;
  date?: string;
  meta?: string;
  file?: { url: string; pdf: boolean };
};

function resourceFile(value: string, type: string): Card["file"] {
  const url = value.trim();
  if (!/^(?:https:\/\/|\/(?![\/\\]))/i.test(url) || /[\\\s]/.test(url)) return;
  try {
    const parsed = new URL(url, "https://cecnepal.com.np");
    if (parsed.protocol !== "https:" || parsed.username || parsed.password) return;
    return { url, pdf: type.trim().toUpperCase() === "PDF" || /\.pdf$/i.test(parsed.pathname) };
  } catch {
    return;
  }
}

export function cardsFor(kind: Kind): Card[] {
  switch (kind) {
    case "services":
      return services.map((item) => item);
    case "projects":
      return projects.map((item) => ({
        slug: item.slug,
        title: item.name,
        description: item.description,
        image: item.image_url,
        category: item.status,
        categories: item.categories,
        meta: [item.capacity, item.location].filter(Boolean).join(" · "),
      }));
    case "news":
      return publishedNews().map((item) => item);
    case "articles":
      return publishedNews().filter((item) => item.type === "news");
    case "downloads":
      return downloads.map((item) => ({
        ...item,
        meta: item.type + " · " + item.size,
        file: resourceFile(item.downloadUrl, item.type),
      }));
    case "galleries":
      return galleries;
    case "team":
      return [...team.members]
        .sort((a, b) => a.assignments.ordering - b.assignments.ordering)
        .map((item) => ({
          slug: item.slug,
          title: item.name,
          image: item.image_url,
          categories: item.assignments.categories,
          meta: Object.values(item.assignments.meta)
            .filter(Boolean)
            .join(" · "),
        }));
  }
}

export function serviceDetail(slug: string) {
  return expandedServices.find((item) => item.slug === slug);
}
