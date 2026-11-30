import { isDevMode } from '@angular/core';
import home from '../../v2/src/data/pages/home.json';
import about from '../../v2/src/data/pages/about.json';
import profile from '../../v2/src/data/pages/company_profile.json';
import catalog from '../../v2/src/data/collections/services.json';
import portfolio from '../../v2/src/data/collections/projects.json';
import feed from '../../v2/src/data/collections/news-events/feed.json';
import contact from '../../v2/src/data/global/contact.json';
import company from '../../v2/src/data/global/site-config.json';
import navigation from '../../v2/src/data/global/navigation.json';

export const services = [...catalog.services].sort((a, b) => a.ordering_rank - b.ordering_rank);
export const projects = portfolio.projects;

export function publishedNews() {
  return feed.newsAndEvents
    .filter((item) => isDevMode() || !item.isDemo)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const featuredProjects = ['seti-khola-hydropower-project', 'upper-kabeli-hpp', 'rudi-a-shp']
  .flatMap((slug) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });

export const publicContent = { home, about, profile, contact, company };
export const quickLinks = navigation.mainMenu
  .filter(({ slug }) => slug !== 'home')
  .map(({ slug, label }) => ({ label, href: '/' + (slug === 'news-events' ? 'news' : slug === 'about' ? 'company' : slug) }));

export type Office = (typeof contact.mapCoordinates)[number];

export function officeMap(office: Office): string {
  const { latitude, longitude, zoom } = office;
  return 'https://www.openstreetmap.org/?mlat=' + latitude + '&mlon=' + longitude +
    '#map=' + zoom + '/' + latitude + '/' + longitude;
}
