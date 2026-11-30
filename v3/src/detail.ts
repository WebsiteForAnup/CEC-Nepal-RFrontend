import { DatePipe } from "@angular/common";
import { Component, computed, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { DomSanitizer, Title } from "@angular/platform-browser";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { collections, type Kind } from "./catalog";
import { findDetail } from "./detail-content";
import { YouTubePreview } from "./youtube-preview";
import { ProjectMap } from "./project-map";
import { publicContent } from "./public-content";

@Component({
  selector: "cec-detail",
  imports: [DatePipe, RouterLink, ProjectMap, YouTubePreview],
  templateUrl: "./detail.html",
})
export class DetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly params = toSignal(this.route.paramMap, {
    requireSync: true,
  });
  protected readonly kind: Kind = this.route.snapshot.data["kind"];
  private readonly query = toSignal(this.route.queryParamMap, { requireSync: true });
  protected readonly showMap = computed(() => this.kind === "projects" && this.query().get("view") === "map");
  protected readonly collection = collections[this.kind];
  protected readonly detail = computed(() =>
    findDetail(this.kind, this.params().get("slug") ?? ""),
  );
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly pdfPreview = computed(() => {
    const file = this.detail()?.file;
    // File URLs come from the checked-in public catalog and have passed resourceFile validation.
    return file?.pdf ? this.sanitizer.bypassSecurityTrustResourceUrl(file.url) : null;
  });
  protected readonly fallback = publicContent.company.assets.logoUrl;

  constructor() {
    effect(() =>
      this.title.setTitle(
        (this.detail()?.title ?? "Page not found") + " | CEC Nepal",
      ),
    );
  }

  protected editorialLink(url: string): boolean {
    return /^https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be|facebook\.com)\//i.test(
      url,
    );
  }

  protected replaceImage(event: Event): void {
    const image = event.target;
    if (
      image instanceof HTMLImageElement &&
      image.getAttribute("src") !== this.fallback
    ) {
      image.src = this.fallback;
    }
  }
}
