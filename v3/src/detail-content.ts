import {
  cardsFor,
  galleries,
  serviceCategories,
  serviceDetail,
  team,
  type Card,
  type Kind,
} from "./catalog";
import { projects, publishedNews, services } from "./public-content";

type TextSection = { title: string; text?: string; items?: readonly string[] };
type MediaBlock = {
  type: string;
  value?: string;
  url?: string;
  caption?: string;
};
type Related = { title: string; href: string; image?: string; description?: string; date?: string; meta?: string };
export type Detail = Card & {
  facts?: { label: string; value: string }[];
  sections?: TextSection[];
  photos?: readonly string[];
  body?: string;
  blocks?: readonly MediaBlock[];
  related?: Related[];
  articlePreview?: Related;
};

function facts(entries: Record<string, string | undefined>) {
  return Object.entries(entries).flatMap(([label, value]) =>
    value ? [{ label, value }] : [],
  );
}

export function findDetail(kind: Kind, slug: string): Detail | undefined {
  const card = cardsFor(kind).find((item) => item.slug === slug);
  if (!card) return;

  switch (kind) {
    case "services": {
      const item = services.find((service) => service.slug === slug);
      const detail = serviceDetail(slug);
      if (!item) return;
      return {
        ...card,
        description: detail?.subheadline || card.description,
        image: detail?.image || card.image,
        body: detail?.fullDescription || item.fullDescription,
        sections: [
          { title: "The challenge", text: detail?.painPoints },
          { title: "Our approach", text: detail?.approach },
          {
            title: "Scope of expertise",
            items: detail?.capabilities || item.benefits,
          },
          { title: "Process", items: detail?.process || item.process },
          { title: "Tools and technology", items: detail?.techStack },
          {
            title: detail?.caseStudy?.title || "Case study",
            text: detail?.caseStudy?.description,
          },
        ],
        related: projects
          .filter((project) =>
            project.categories.includes(serviceCategories[slug]),
          )
          .map((project) => ({
            title: project.name,
            href: "/project/" + project.slug,
            image: project.image_url || project.images?.find(Boolean),
            meta: [project.capacity, project.location].filter(Boolean).join(" · "),
          })),
      };
    }
    case "projects": {
      const item = projects.find((project) => project.slug === slug);
      if (!item) return;
      const technical = item.technicalDetails;
      return {
        ...card,
        facts: facts({
          Capacity: item.capacity,
          Location: item.location,
          Status: item.status,
          Developer: item.developer,
          Commissioned: item.commissioned,
          "CEC contribution": item.cecInputs,
          Technology: technical?.type,
          "Head height": technical?.headHeight,
          Discharge: technical?.discharge,
          Turbine: technical?.turbineType,
        }),
        photos: [...new Set(item.images ?? [])].filter(
          (image) => image && image !== card.image,
        ),
        sections: [
          {
            title: "Project timeline",
            items: item.timeline?.map(
              ({ dateRange, details }) =>
                [dateRange.start, dateRange.end].filter(Boolean).join(" to ") +
                " · " +
                details,
            ),
          },
        ],
        related: services
          .filter((service) =>
            item.categories.includes(serviceCategories[service.slug]),
          )
          .map((service) => ({
            title: service.title,
            href: "/service/" + service.slug,
            image: service.image,
            meta: service.category,
          })),
      };
    }
    case "news":
    case "articles": {
      const allNews = publishedNews();
      const item = allNews.find((news) => news.slug === slug);
      if (!item) return;
      return {
        ...card,
        meta: item.author,
        body: item.content,
        blocks: item.richContent,
        articlePreview: kind === "news" && item.type === "news" ? { ...card, href: "/article/" + item.slug } : undefined,
        related: allNews
          .filter((news) =>
            item.relatedNewsSlugs?.some(
              (relatedSlug: string) => relatedSlug === news.slug,
            ),
          )
          .map((news) => ({
            title: news.title,
            href:
              (kind === "articles" && news.type === "news"
                ? "/article/"
                : "/news-event/") + news.slug,
          })),
      };
    }
    case "downloads":
      return card;
    case "galleries": {
      const item = galleries.find((gallery) => gallery.slug === slug);
      return {
        ...card,
        related: galleries
          .filter(
            (gallery) =>
              gallery.category === item?.category && gallery.slug !== slug,
          )
          .map((gallery) => ({
            title: gallery.title,
            href: "/gallery/" + gallery.slug,
          })),
      };
    }
    case "team": {
      const item = team.members.find((member) => member.slug === slug);
      if (!item) return;
      const experience =
        typeof item.experience === "object" ? item.experience : undefined;
      return {
        ...card,
        description: item.bio,
        facts: facts({
          Education: item.education,
          "Recruitment type": experience?.recruitmentType,
          Joined: experience?.joinDate,
        }),
        body:
          experience?.more_info ||
          (typeof item.experience === "string" ? item.experience : undefined),
      };
    }
  }
}
