// Keep the disclosure state in the header when migrating to Angular.
function setupNavigation(header, backdrop) {
  const toggle = header.querySelector(".menu-toggle");
  const navigation = header.querySelector(".primary-nav");
  const compactLayout = window.matchMedia("(max-width: 850px)");
  let activeTrigger = null;

  function controlledPanel(button) {
    return document.getElementById(button.getAttribute("aria-controls"));
  }

  function closePanel(restoreFocus = false) {
    if (!activeTrigger) return;

    const trigger = activeTrigger;
    activeTrigger = null;
    if (restoreFocus) trigger.focus();
    trigger.setAttribute("aria-expanded", "false");
    controlledPanel(trigger).hidden = true;
    backdrop.hidden = true;
  }

  function setMobileMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.innerHTML = open ? 'Close <span aria-hidden="true">×</span>' : 'Menu <span aria-hidden="true">☰</span>';
    navigation.hidden = compactLayout.matches && !open;
  }

  function syncLayout() {
    const focusInNavigation = navigation.contains(document.activeElement);
    const focusOnToggle = document.activeElement === toggle;
    closePanel(focusInNavigation && !compactLayout.matches && !!activeTrigger);
    toggle.hidden = !compactLayout.matches;
    setMobileMenu(false);

    if (compactLayout.matches && focusInNavigation) toggle.focus();
    if (!compactLayout.matches && focusOnToggle) navigation.querySelector(".nav-trigger").focus();
  }

  toggle.addEventListener("click", () => {
    closePanel();
    setMobileMenu(navigation.hidden);
  });

  navigation.addEventListener("click", (event) => {
    const trigger = event.target.closest(".nav-trigger");
    if (trigger) {
      const wasOpen = trigger === activeTrigger;
      closePanel();
      if (wasOpen) return;

      activeTrigger = trigger;
      trigger.setAttribute("aria-expanded", "true");
      const panel = controlledPanel(trigger);
      panel.hidden = false;
      backdrop.hidden = false;

      selectCategory(panel.querySelector(".mega-controls [aria-pressed]"));
      panel.querySelectorAll(".mega-mobile details").forEach((item) => { item.open = false; });
      return;
    }

    if (event.target.closest(".nav-close")) closePanel(true);

    const category = event.target.closest(".mega-controls [aria-pressed]");
    if (category) selectCategory(category);
  });

  function selectCategory(category) {
    for (const button of category.closest(".mega-controls").querySelectorAll("[aria-pressed]")) {
      const selected = button === category;
      button.setAttribute("aria-pressed", String(selected));
      controlledPanel(button).hidden = !selected;
    }
  }

  header.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget) && event.relatedTarget !== backdrop) {
      closePanel();
    }
  });

  backdrop.addEventListener("click", () => closePanel(true));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;

    if (activeTrigger) {
      closePanel(true);
    } else if (compactLayout.matches && !navigation.hidden && header.contains(document.activeElement)) {
      toggle.focus();
      setMobileMenu(false);
    }
  });

  compactLayout.addEventListener("change", syncLayout);
  syncLayout();

  function syncHeaderBackground() {
    header.classList.toggle("is-scrolled", window.scrollY > 0);
  }

  window.addEventListener("scroll", syncHeaderBackground, { passive: true });
  window.addEventListener("pageshow", syncHeaderBackground);
  syncHeaderBackground();
}

const header = document.querySelector(".cec-home .site-header");
const navigationBackdrop = document.querySelector(".cec-home .nav-backdrop");
if (header && navigationBackdrop) setupNavigation(header, navigationBackdrop);

function setupSectorSlider(slider) {
  const list = slider.querySelector(".sector-list");
  const previous = slider.querySelector(".sector-control--previous");
  const next = slider.querySelector(".sector-control--next");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateControls() {
    const maxScroll = list.scrollWidth - list.clientWidth;
    previous.hidden = next.hidden = maxScroll <= 1;
    previous.setAttribute("aria-disabled", String(list.scrollLeft <= 1));
    next.setAttribute("aria-disabled", String(list.scrollLeft >= maxScroll - 1));
  }

  function move(control, direction) {
    if (control.getAttribute("aria-disabled") === "true" || !list.firstElementChild) return;

    list.scrollBy({
      left: direction * list.firstElementChild.getBoundingClientRect().width,
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  }

  previous.addEventListener("click", () => move(previous, -1));
  next.addEventListener("click", () => move(next, 1));
  list.addEventListener("scroll", updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(list);
  new MutationObserver(updateControls).observe(list, { childList: true });
  updateControls();
}

const sectorSlider = document.querySelector(".cec-home .sector-slider");
if (sectorSlider) setupSectorSlider(sectorSlider);

function setupNewsTicker(ticker) {
  const hero = ticker.previousElementSibling;
  const heroLayout = hero.querySelector(".hero-layout");
  const mobileLayout = window.matchMedia("(max-width: 700px)");

  function positionTicker() {
    const focusedControl = ticker.contains(document.activeElement) ? document.activeElement : null;
    if (mobileLayout.matches) {
      hero.after(ticker);
    } else {
      heroLayout.prepend(ticker);
    }
    focusedControl?.focus({ preventScroll: true });
  }

  mobileLayout.addEventListener("change", positionTicker);
  if (!mobileLayout.matches) positionTicker();

  const items = [...ticker.querySelectorAll(".ticker-items li")];
  if (items.length < 2) return;

  const controls = ticker.querySelector(".ticker-controls");
  const [previous, next] = controls.querySelectorAll("button");
  let current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    items.forEach((item, itemIndex) => { item.hidden = itemIndex !== current; });
  }

  previous.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  show(0);
  controls.hidden = false;
}

const newsTicker = document.querySelector(".cec-home .news-ticker");
if (newsTicker) setupNewsTicker(newsTicker);

const footer = document.querySelector(".cec-home .site-footer");
if (footer) {
  const officeClock = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  });
  const status = footer.querySelector(".footer-office-status");
  const copyrightYear = footer.querySelector(".footer-year");

  function updateOfficeStatus() {
    const parts = Object.fromEntries(officeClock.formatToParts(new Date()).map(({ type, value }) => [type, value]));
    const hour = Number(parts.hour);
    const isOpen = parts.weekday !== "Sat" && hour >= 10 && hour < 17;

    status.textContent = isOpen ? "Open now" : "Closed";
    status.hidden = false;
    copyrightYear.textContent = parts.year;
  }

  updateOfficeStatus();
  window.setInterval(updateOfficeStatus, 30000);
}
