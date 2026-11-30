# STX Group homepage style

## Typography

The homepage uses **Lexend Deca** with a sans-serif fallback. The table records computed CSS font sizes at a 376 px mobile viewport and a 1440 px desktop viewport. [STX Group homepage](https://stxgroup.com/)

| Homepage element | Mobile size | Desktop size | Font weight |
| --- | ---: | ---: | ---: |
| Hero headline | 44 px | 48 px | 600 |
| Section headings | 20 px | 40 px | 600 |
| News card titles | 20 px | 20 px | 600 |
| Bottom contact heading | 20 px | 24 px | 600 |
| Body paragraphs | 18 px | 18 px | 300 |
| Call-to-action buttons | 18 px | 18 px | 600 |
| Quick links and news dates | 16 px | 16 px | 400 |
| Footer links | 18 px | 18 px | 400 |

Body paragraphs have a 27 px line height at both widths. Section headings have a 24 px line height on mobile and a 48 px line height on desktop.

## Responsive image sizes

These are rendered element dimensions in CSS pixels, rounded to the nearest pixel. The browser viewports were 376 × 812 px and 1440 × 1000 px. A 15 px scrollbar left 361 px and 1425 px of usable page width, respectively. [STX Group homepage](https://stxgroup.com/)

| Homepage media | Mobile (width × height) | Desktop (width × height) | Display behavior |
| --- | ---: | ---: | --- |
| Hero video and fallback image | 361 × 583 px | 1425 × 800 px | Full available width with centered `object-fit: cover` |
| Quick-link icons | 60 × 60 px frame | 95 × 95 px frame | `object-fit: contain` preserves the icon proportions. The links stack on mobile and form one row on desktop. |
| Intro section photo | 301 × 201 px | 655 × 532 px | Centered `cover`. The photo sits above the copy on mobile and to its right on desktop. |
| Brand-card photos | Hidden | About 338 × 400 px per card | Four photos sit side by side on desktop with centered `cover`. |
| Latest News thumbnails | 301 × 200 px | 1300 × 200 px | The measured thumbnails keep a fixed height and use centered `cover`, which crops more vertically in the wide desktop box. |
| Membership and partnership logos | About 20 px wide for the measurable images | 150–180 px wide | `contain` preserves logo proportions. Some mobile logo boxes had zero width when measured. |

## Text and image layout by screen width

The layouts below were measured at four viewport widths. They show how the page rearranges at those widths. [STX Group homepage](https://stxgroup.com/)

| Section | Phone (376 px) | Tablet (768 px) | Small desktop (1024 px) | Wide desktop (1440 px) |
| --- | --- | --- | --- | --- |
| Hero | Headline wraps to three lines over full-width media, with the CTA below. | Two headline lines over the media, with the CTA below. | One headline line over the media, with the CTA below. | One headline line over the media, with the CTA below. |
| Product quick links | One column of six icon-and-label tiles. | Two columns and three rows. | Three columns and two rows. | Six tiles in a single row. |
| Intro | Photo above the heading, body copy, and CTA. Each block is 301 px wide. | Text on the left (381 px) and photo on the right (342 px). | Text on the left (522 px) and photo on the right (457 px). | Text on the left (715 px) and photo on the right (655 px). |
| Our brands | Heading and brand links remain visible. The card photos are hidden. | Four photo cards in a two-column, two-row grid. | Four photo cards in one row. | Four photo cards in one row. |
| Latest News | Single-column cards with the thumbnail above the title and date. | Same order, with wider thumbnails. | Same order, with wider thumbnails. | Same order, with thumbnails spanning the 1300 px content column. |
| Memberships & Partnerships | Heading above a horizontal strip of small logos. | Heading above one row of logos, with mixed image widths. | Heading above one row of logos, with more space per logo. | Heading above one row of logos, with images 150–180 px wide. |
| Careers | Heading, copy, and CTA in one column. The media panel collapses to zero height. | Text on the left and media panel on the right. | Text on the left and media panel on the right. | Text on the left and media panel on the right. |

The intro and Careers sections share the same horizontal proportions at 768 px and above. The text panel uses roughly 52–53% of the combined measured width, and the right media panel uses roughly 47–48%. The media panel extends toward the right edge of the viewport, past the main content gutter.
