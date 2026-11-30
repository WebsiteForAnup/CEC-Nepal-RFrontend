import { Component, computed, inject, input, signal } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";

function youtubeId(value: string): string | undefined {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return;
    const [kind, segment] = url.pathname.split("/").slice(1);
    const id = url.hostname === "youtu.be" ? kind
      : ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)
        ? kind === "watch" ? url.searchParams.get("v")
          : ["shorts", "embed", "live"].includes(kind) ? segment : null
        : null;
    return id && /^[\w-]{11}$/.test(id) ? id : undefined;
  } catch {
    return;
  }
}

@Component({
  selector: "cec-youtube-preview",
  template: `
    @if (videoId(); as id) {
      <figure [class.short]="vertical()">
        @if (playing() === id) {
          <iframe [src]="player()" [title]="caption() || 'YouTube video'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        } @else {
          <button type="button" (click)="playing.set(id)" [attr.aria-label]="'Play ' + (caption() || 'YouTube video')">
            <img [src]="'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'" alt="" loading="lazy">
            <span>Play video</span>
          </button>
        }
        <figcaption>
          @if (caption()) { <span>{{ caption() }}</span> }
          <a [href]="'https://www.youtube.com/watch?v=' + id">Watch on YouTube</a>
        </figcaption>
      </figure>
    }
  `,
  styles: `
    figure { margin: 0; max-width: 48rem; }
    figure.short { max-width: 22rem; }
    iframe, button { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: .65rem; background: #162d42; }
    .short :is(iframe, button) { aspect-ratio: 9 / 16; }
    button { position: relative; padding: 0; overflow: hidden; cursor: pointer; color: white; font: inherit; }
    img { width: 100%; height: 100%; object-fit: cover; }
    button span { position: absolute; inset: 50% auto auto 50%; transform: translate(-50%, -50%); background: #126c3b; border-radius: .4rem; padding: .65rem .85rem; white-space: nowrap; }
    figcaption { display: flex; flex-wrap: wrap; gap: .3rem .9rem; margin-block-start: .45rem; }
  `,
})
export class YouTubePreview {
  readonly url = input.required<string>();
  readonly caption = input("");
  readonly vertical = input(false);
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly videoId = computed(() => youtubeId(this.url()));
  protected readonly playing = signal("");
  protected readonly player = computed(() => {
    const id = this.videoId();
    return id ? this.sanitizer.bypassSecurityTrustResourceUrl("https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1") : null;
  });
}
