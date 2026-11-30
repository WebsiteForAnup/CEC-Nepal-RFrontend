# CEC Nepal homepage design

Open [index.html](index.html) from the repository to preview the homepage. The prototype uses [style.css](style.css), [scripts.js](scripts.js), and existing v2 imagery.

## Original brief

- Design a responsive homepage for Clean Energy Consultants Nepal as a three-file HTML, CSS, and JavaScript prototype.
- Use the supplied STX Group screenshot as visual inspiration for the large photographic hero, quick links below it, and alternating content sections. Use CEC Nepal’s own content and photography, including the Seti Khola hydropower site and solar panels.
- Follow the [default v2 palette](../v2/src/color.css), including the green navigation bar, navy text and dark sections, and orange accents.
- Structure the homepage around CEC Nepal’s introduction, engineering services, impact figures, selected hydropower projects, and contact information.

## Navigation and hero

- Restore the v2 sticky green header and angled logo panel. Include the Services, Projects, Insights, About CEC, and Demo dropdowns, plus the Contact us button.
- Give dropdown buttons rounded highlight states and place the [locally bundled Font Awesome chevron](icons/chevron-down.svg) inside a circular badge. The chevron points down when closed and up when open.
- Use multi-column panels on desktop and a collapsible menu with stacked panels on mobile. Support keyboard dismissal with Escape and restore focus when a panel closes via Escape or its close button.
- Use the Demo layout across all five dropdowns. On desktop, select a category in the left column to show its cards on the right. On mobile, use expandable categories.
- Show dropdown panels immediately on click or tap. Navbar state changes and highlights appear without animations or transitions.
- Start loading mega-menu thumbnails at low priority on page load. Give them fixed display dimensions and decode them asynchronously so opening the panel can paint its text and controls independently.
- Extend the hero image behind the transparent navigation bar and taller logo panel. The navigation bar turns solid green as soon as the page scrolls and while the mobile menu is open.
- Use a full-width, centered cover image with a minimum height of 583 px at 376 px and 800 px at 1440 px. Let the headline run on one line from 1024 px.

## News ticker

At 700 px and narrower, place the News & updates bar below the hero and above the service links. From 701 px to 1099 px, place it over the hero below the logo panel. At 1100 px and wider, use the strip below the navigation bar beside the logo panel. Previous and next buttons cycle through one published v2 news item and two project spotlights on demand.

On wide screens, the ticker uses the navbar’s green background and square edges. The two bars together match the logo panel’s height. Long headlines are shortened visually to keep the ticker on one line.

## Service quick links

- Place the eleven engineering service links below the News & updates section in the page order. Each link uses the same destination as the Services menu, with an SVG icon above its label.
- Give each icon a 60 × 60 px frame on screens up to 600 px wide and a 95 × 95 px frame on wider screens. Round three corners and keep the bottom-left corner square.
- Use the navbar green for the icon background. Show white artwork by default and black artwork on hover or visible keyboard focus.
- Use a horizontal slider so the strip can accommodate additional entries. Previous and next buttons appear when the links overflow. Touch swiping remains available and the horizontal scrollbar is hidden.

## Company section image

- Use the navbar green as the full-width section background, with white copy and a light call-to-action button.

- On desktop, place the solar image to the right of the company copy. Start with a diagonal from the top-right corner to the bottom-left, leaving the area above and to the left of the cut fully transparent.
- On mobile, place the image above the copy. Start the diagonal halfway across the top edge and run it to the bottom-left, removing the smaller triangle.
- Use a 53:47 text-to-image column split on desktop. Keep centered cover cropping at a 655:532 image ratio on desktop and 301:201 on mobile.
- Rotate both cuts 15° anticlockwise around their respective midpoints. With the current aspect ratios, the desktop cut runs from 79.41% of the top edge to 20.59% of the bottom edge. On mobile, it runs from 38.37% of the top edge to 11.63% of the bottom edge. All percentages are measured from the left.

## Typography

Use self-hosted Lexend Deca via `@font-face`. The original requested range was 400–800. The final range is 300–800 to include the lighter body copy. The [variable WOFF2](fonts/lexend-deca-latin.woff2) and its [SIL Open Font License](fonts/OFL.txt) are bundled with the prototype.

| Homepage element | Mobile (376 px) | Desktop (1440 px) | Weight |
| --- | ---: | ---: | ---: |
| Hero headline | 44 px | 48 px | 600 |
| Section headings | 20 px | 40 px | 600 |
| News card titles | 20 px | 20 px | 600 |
| Bottom contact heading | 20 px | 24 px | 600 |
| Body paragraphs | 18 px | 18 px | 300 |
| CTA buttons | 18 px | 18 px | 600 |
| Quick links and news dates | 16 px | 16 px | 400 |
| Footer links | 18 px | 18 px | 400 |

The news card title and date styles are design requirements for a future news section. The current prototype links to news through the Insights menu and footer.

Body paragraphs use a 27 px line height at both reference widths. Section headings use a 24 px line height on mobile and 48 px on desktop.

## Our work in numbers

Show four metrics from the v2 homepage content. Display 60+ projects completed, 1,000+ MW capacity developed, 40+ team members, and 25+ years of experience. Use four metric columns on larger screens, two on smaller screens, and one on narrow phones.

## Contact and footer

Use the site’s navy blue for the “Let’s talk about your project” section and the navbar green for the footer. Both use white text.

Use the v1 footer’s four columns for company information, quick links, services, and contact details. Stack the social links at the bottom of Contact Us, with locally hosted brand icons in circular outlines. Use understated link underlines that become more pronounced on hover or keyboard focus. Keep the copyright and legal links in a separate row. Office links open the corresponding maps, and the office status follows Nepal time.

## Button states

On hover or keyboard focus, swap each visible button’s foreground and background colors. For transparent buttons, use the underlying surface color. Navbar buttons change colors immediately.

## Angular handoff

The [stylesheet entry point](style.css) imports the shared foundations from `styles/base.css`, followed by separate files for the header, navbar, hero, news ticker, services strip, about section, expertise cards, counters, selected work, contact call to action (`hero-action.css`), and footer. Each section file includes its own responsive rules.

The markup uses semantic sections and the styles are scoped under `.cec-home`. The header, hero, service slider, company section, project cards, contact section, and footer can move into Angular components. The menu disclosure and slider behavior live in separate JavaScript functions, with the visible content and links defined in HTML. Preserve the section IDs, keyboard behavior, responsive image cut, and reduced-motion support when moving the prototype into Angular.
