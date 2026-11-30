import { Component, computed, effect, ElementRef, input, signal, viewChild } from "@angular/core";
import type { Map as LeafletMap } from "leaflet";
import type { Feature, Point, Polygon } from "geojson";
import geography from "../../v2/src/data/mygeodata/all_projects.json";
import relationships from "../../v2/src/data/geography/project-map-links.json";

@Component({
  selector: "cec-project-map",
  template: `
    <section class="project-map" aria-labelledby="project-map-title">
      <h2 id="project-map-title">Project geography</h2>
      @if (features().length) {
        <p>Use the map controls to explore the site. The project geometry is indicative.</p>
        <div #canvas class="project-map-canvas" role="region" aria-label="Interactive project map"></div>
        @if (failed()) { <p role="status">The interactive map could not load.</p> }
      } @else {
        <p>Map geometry has not been published for this project.</p>
      }
    </section>
  `,
  styles: `
    .project-map { margin-block-end: clamp(2rem, 5vw, 4rem); }
    .project-map p { margin-block: .5rem 1rem; }
    .project-map-canvas {
      height: clamp(20rem, 58vh, 37rem);
      isolation: isolate;
      background: #e3ece7;
      border: 1px solid var(--page-line);
      border-radius: .75rem;
    }
  `,
})
export class ProjectMap {
  readonly slug = input.required<string>();
  private readonly canvas = viewChild<ElementRef<HTMLDivElement>>("canvas");
  protected readonly failed = signal(false);
  protected readonly features = computed(() => {
    const link = relationships.links.find((item) => item.projectSlug === this.slug());
    if (!link) return [];

    const features: Feature<Point | Polygon>[] = [];
    for (const feature of geography.features) {
      if (Number(feature.properties.Name.split(".")[0]) !== link.featureNumber) continue;
      const geometry = feature.geometry as Point | Polygon;
      if (geometry.type === "Point" && geometry.coordinates.every((value) => value === 0)) continue;
      features.push({ type: "Feature", geometry, properties: null });
    }
    return features;
  });

  constructor() {
    effect((cleanup) => {
      const element = this.canvas()?.nativeElement;
      const features = this.features();
      if (!element || !features.length) return;

      let cancelled = false;
      let map: LeafletMap | undefined;
      let resize: ResizeObserver | undefined;
      this.failed.set(false);
      cleanup(() => {
        cancelled = true;
        resize?.disconnect();
        map?.remove();
      });

      void import("leaflet").then((leaflet) => {
        if (cancelled) return;
        const instance = leaflet.map(element, { scrollWheelZoom: false });
        map = instance;
        leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(instance);
        const layer = leaflet.geoJSON(features, {
          style: { color: "#126c3b", weight: 3, fillOpacity: .22 },
          pointToLayer: (_feature, coordinates) => leaflet.circleMarker(coordinates, {
            radius: 7, color: "#fff", fillColor: "#126c3b", fillOpacity: 1,
          }),
        }).addTo(instance);
        instance.fitBounds(layer.getBounds(), { padding: [24, 24], maxZoom: 15 });
        resize = new ResizeObserver(() => instance.invalidateSize());
        resize.observe(element);
      }).catch(() => {
        if (!cancelled) this.failed.set(true);
      });
    });
  }
}
