import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';

import { projects, publicContent, publishedNews, services } from './public-content';

type Menu = 'services' | 'projects' | 'insights' | 'about' | 'demo';

@Component({
  selector: 'cec-header',
  templateUrl: './header.html',
  host: {
    style: 'display: contents',
    '(window:scroll)': 'syncScroll()',
    '(window:pageshow)': 'syncScroll()',
    '(document:keydown.escape)': 'onEscape($event)',
  },
})
export class SiteHeader {
  protected readonly company = publicContent.company;
  protected readonly serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));
  protected readonly projectBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
  protected readonly projectStatuses = [...new Set(projects.map(({ status }) => status).filter(Boolean))]
    .map((label) => ({ label, href: '/projects?' + new URLSearchParams({ category: label }) }));
  protected readonly latestNews = publishedNews()[0];
  protected readonly compact = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly mobileOpen = signal(false);
  protected readonly activeMenu = signal<Menu | null>(null);
  protected readonly category = signal('');

  private readonly header = viewChild.required<ElementRef<HTMLElement>>('header');
  private readonly navigation = viewChild.required<ElementRef<HTMLElement>>('navigation');
  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly backdrop = viewChild.required<ElementRef<HTMLButtonElement>>('backdrop');
  private readonly destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const layout = window.matchMedia('(max-width: 850px)');
      const sync = () => {
        const navigation = this.navigation().nativeElement;
        const toggle = this.menuToggle().nativeElement;
        const focusInNav = navigation.contains(document.activeElement);
        const focusOnToggle = document.activeElement === toggle;

        this.closeMenu(!layout.matches && focusInNav);
        this.compact.set(layout.matches);
        this.mobileOpen.set(false);

        if (layout.matches && focusInNav) {
          toggle.hidden = false;
          toggle.focus();
        }
        if (!layout.matches && focusOnToggle) {
          navigation.hidden = false;
          navigation.querySelector<HTMLButtonElement>('.nav-trigger')?.focus();
        }
      };
      sync();
      this.syncScroll();
      layout.addEventListener('change', sync);
      this.destroy.onDestroy(() => layout.removeEventListener('change', sync));
    });
  }

  protected syncScroll(): void {
    this.scrolled.set(window.scrollY > 0);
  }

  protected toggleMobile(): void {
    this.closeMenu();
    this.mobileOpen.update((open) => !open);
  }

  protected toggleMenu(menu: Menu): void {
    if (this.activeMenu() === menu) {
      this.closeMenu();
      return;
    }

    this.category.set(menu + '-category-1');
    this.header().nativeElement
      .querySelectorAll<HTMLDetailsElement>('#panel-' + menu + ' details[open]')
      .forEach((detail) => { detail.open = false; });
    this.activeMenu.set(menu);
  }

  protected closeMenu(restoreFocus = false): void {
    const menu = this.activeMenu();
    this.activeMenu.set(null);
    if (menu && restoreFocus) {
      this.header().nativeElement.querySelector<HTMLButtonElement>('#trigger-' + menu)?.focus();
    }
  }

  protected onFocusOut(event: FocusEvent): void {
    const destination = event.relatedTarget;
    if (destination instanceof Node &&
        !this.header().nativeElement.contains(destination) &&
        destination !== this.backdrop().nativeElement) {
      this.closeMenu();
    }
  }

  protected onEscape(event: Event): void {
    if (event.defaultPrevented) return;
    if (this.activeMenu()) {
      this.closeMenu(true);
    } else if (this.mobileOpen() && this.header().nativeElement.contains(document.activeElement)) {
      this.menuToggle().nativeElement.focus();
      this.mobileOpen.set(false);
    }
  }
}
