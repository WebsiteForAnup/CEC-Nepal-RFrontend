import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';

import { RouterLink } from '@angular/router';

import { officeMap, publicContent, quickLinks, services } from './public-content';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const officeHours = publicContent.contact.officeHours.flatMap(({ days, openTime, closeTime }) => {
  const [first, last = first] = days.split(' - ');
  const start = weekdays.indexOf(first);
  const end = weekdays.indexOf(last);
  const parseTime = (time: string) => {
    const match = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(time);
    return match ? (Number(match[1]) % 12 + (match[3] === 'PM' ? 12 : 0)) * 60 + Number(match[2]) : NaN;
  };
  if (start < 0 || end < 0) return [];
  const opens = parseTime(openTime);
  const closes = parseTime(closeTime);
  return weekdays.filter((_, day) => start <= end ? day >= start && day <= end : day >= start || day <= end)
    .map((day) => ({ day, opens, closes }));
});

const nepalClock = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Kathmandu',
  year: 'numeric',
  weekday: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hourCycle: 'h23',
});

@Component({
  selector: 'cec-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class SiteFooter {
  protected readonly company = publicContent.company;
  protected readonly contact = publicContent.contact;
  protected readonly phoneLink = this.contact.phone.replace(/[^+0-9]/g, '');
  protected readonly quickLinks = quickLinks;
  protected readonly services = services.slice(0, 5);
  protected readonly officeMap = officeMap;
  protected readonly year = signal(new Date().getFullYear().toString());
  protected readonly officeStatus = signal('');
  private readonly destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const update = () => {
        const { hour, minute, weekday, year } = Object.fromEntries(
          nepalClock.formatToParts(new Date()).map(({ type, value }) => [type, value]),
        );
        this.year.set(year);
        const time = Number(hour) * 60 + Number(minute);
        const isOpen = officeHours.some(({ day, opens, closes }) => day === weekday && time >= opens && time < closes);
        this.officeStatus.set(isOpen ? 'Open now' : 'Closed');
      };
      update();
      const interval = window.setInterval(update, 30_000);
      this.destroy.onDestroy(() => window.clearInterval(interval));
    });
  }
}
