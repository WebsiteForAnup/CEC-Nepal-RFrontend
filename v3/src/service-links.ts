import { services } from './public-content';
import { serviceIcons } from './service-icons';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';

@Component({
  selector: 'cec-service-links',
  templateUrl: './service-links.html',
  host: { style: 'display: contents' },
})
export class ServiceLinks {
  protected readonly services = services;
  protected readonly icons = serviceIcons;
  protected readonly overflow = signal(false);
  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(true);

  private readonly list = viewChild.required<ElementRef<HTMLUListElement>>('serviceList');
  private readonly destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const observer = new ResizeObserver(() => this.syncControls());
      observer.observe(this.list().nativeElement);
      this.destroy.onDestroy(() => observer.disconnect());
      this.syncControls();
    });
  }

  protected syncControls(): void {
    const { scrollWidth, clientWidth, scrollLeft } = this.list().nativeElement;
    const limit = scrollWidth - clientWidth;
    this.overflow.set(limit > 1);
    this.atStart.set(scrollLeft <= 1);
    this.atEnd.set(scrollLeft >= limit - 1);
  }

  protected move(direction: -1 | 1): void {
    if (direction === -1 ? this.atStart() : this.atEnd()) return;

    const list = this.list().nativeElement;
    const width = list.firstElementChild?.getBoundingClientRect().width ?? 0;
    list.scrollBy({
      left: direction * width,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
}
