import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { featuredProjects, publicContent, publishedNews, services } from './public-content';
import { ServiceLinks } from './service-links';

@Component({
  selector: 'cec-home',
  imports: [NgTemplateOutlet, ServiceLinks],
  templateUrl: './home.html',
  host: { style: 'display: contents' },
})
export class HomePage {
  protected readonly content = publicContent;
  protected readonly projects = featuredProjects;
  protected readonly heroProject = featuredProjects[0];
  protected readonly services = services.slice(0, 6);

  protected readonly updates = [
    ...publishedNews().map(({ slug, title, type }) => ({
      label: type === 'event' ? 'Event' : 'News',
      title,
      href: '/news-event/' + slug,
    })),
    ...featuredProjects.map(({ slug, name }) => ({
      label: 'Project spotlight',
      title: name,
      href: '/project/' + slug,
    })),
  ];

  protected readonly mobileTicker = signal(false);
  private readonly updateIndex = signal(0);
  private readonly destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const layout = window.matchMedia('(max-width: 700px)');
      const sync = () => this.mobileTicker.set(layout.matches);
      sync();
      layout.addEventListener('change', sync);
      this.destroy.onDestroy(() => layout.removeEventListener('change', sync));
    });
  }

  protected stepUpdate(step: number): void {
    const length = this.updates.length;
    if (length > 1) this.updateIndex.update((index) => (index + step + length) % length);
  }

  protected currentUpdate() {
    return this.updates[this.updateIndex()];
  }
}
