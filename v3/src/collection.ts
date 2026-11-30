import { DatePipe } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import {
  cardsFor,
  collections,
  serviceCategories,
  team,
  type Kind,
} from "./catalog";
import { publicContent } from "./public-content";

@Component({
  selector: "cec-collection",
  imports: [DatePipe, RouterLink],
  templateUrl: "./collection.html",
})
export class CollectionPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParamMap, {
    requireSync: true,
  });
  protected readonly kind: Kind = this.route.snapshot.data["kind"];
  protected readonly collection = collections[this.kind];
  protected readonly entries = cardsFor(this.kind);
  protected readonly fallback = publicContent.company.assets.logoUrl;
  protected readonly serviceFilters = Object.entries(serviceCategories);
  protected readonly categories =
    this.kind === "team"
      ? team.tabs.map(({ id, label }) => ({ value: id, label }))
      : [
          ...new Set(
            this.entries.flatMap((item) =>
              item.category ? [item.category] : [],
            ),
          ),
        ]
          .sort()
          .map((label) => ({ value: label, label }));
  protected readonly query = computed(() => this.params().get("q") ?? "");
  protected readonly category = computed(
    () => this.params().get("category") ?? "",
  );
  protected readonly service = computed(
    () => this.params().get("service") ?? "",
  );
  protected readonly mapHref = computed(
    () =>
      "/projects?" +
      new URLSearchParams({
        view: "map",
        q: this.query(),
        category: this.category(),
        service: this.service(),
      }),
  );
  protected readonly matches = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    const selectedTeam = team.tabs.find((tab) => tab.id === category);
    const service = this.service();
    return this.entries.filter((item) => {
      const matchesCategory =
        !category ||
        (this.kind === "team"
          ? selectedTeam?.categories.some((group) =>
              item.categories?.includes(group),
            )
          : item.category === category);
      return (
        matchesCategory &&
        (this.kind !== "projects" ||
          !service ||
          item.categories?.includes(serviceCategories[service])) &&
        [item.title, item.description, item.meta].some((value) =>
          value?.toLowerCase().includes(query),
        )
      );
    });
  });

  protected replaceImage(event: Event): void {
    const image = event.target;
    if (
      image instanceof HTMLImageElement &&
      image.getAttribute("src") !== this.fallback
    ) {
      image.src = this.fallback;
    }
  }

  protected filter(
    event: Event,
    query: string,
    category: string,
    service: string,
  ): void {
    event.preventDefault();
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: query.trim() || null,
        category: category || null,
        service: service || null,
      },
    });
  }
}
