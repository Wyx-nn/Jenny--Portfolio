import { siteContent } from "./site-content.js";

const icons = {
  mail: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6.75h16v10.5H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path>
      <path d="M4.5 7.25 12 13l7.5-5.75" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  link: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 14 14 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
      <path d="M8 16H6a3 3 0 1 1 0-6h2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
      <path d="M16 8h2a3 3 0 1 1 0 6h-2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  arrow: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
      <path d="M8.5 7H17v8.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  groups: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="8" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
      <circle cx="16" cy="9.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
      <path d="M4.8 17c.5-2 2.2-3.3 4.2-3.3s3.7 1.3 4.2 3.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
      <path d="M13.4 17c.35-1.65 1.7-2.7 3.45-2.7 1.1 0 2.05.35 2.85 1.25" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    </svg>
  `,
  school: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m4 10 8-4 8 4-8 4-8-4Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path>
      <path d="M7 11.5V16c1.3 1 3 1.5 5 1.5s3.7-.5 5-1.5v-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  biotech: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5c0 2-2 2.8-2 4.7S9 13 9 15s-2 2.7-2 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
      <path d="M15 5c0 2 2 2.8 2 4.7S15 13 15 15s2 2.7 2 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
      <path d="M8 7h8M8 12h8M8 17h8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    </svg>
  `,
  language: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 7h8M9 7c0 5-2 8-4 10M9 7c.6 3.4 2 6.1 4 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
      <path d="M16 9h3l-3 8m0 0-3-8h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  inventory: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8.5h14v10H5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path>
      <path d="M8 8.5V6h8v2.5M9.5 12h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  analytics: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 18V11M12 18V7M18 18v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
      <path d="M5 18h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    </svg>
  `,
  psychology: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 18.5v-2.2m0 0c2.9 0 5-1.8 5-4.6 0-2.7-1.8-4.7-4.8-4.7-3.1 0-5.2 2-5.2 4.8 0 1.8.8 3.1 2.2 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
      <circle cx="12" cy="19" r="1.1" fill="currentColor"></circle>
    </svg>
  `,
  draw: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 16.5 7.8-7.8 3.5 3.5-7.8 7.8L6 20z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path>
      <path d="m12.9 9.6 1.9-1.9a1.8 1.8 0 0 1 2.6 0l.9.9a1.8 1.8 0 0 1 0 2.6l-1.9 1.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  present: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 6.5h14v8H5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path>
      <path d="M12 14.5V19M9 19h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
      <path d="m9 11 2-2 2 1.6 2-2.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `,
  diversity: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="8" cy="8.5" r="2" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
      <circle cx="16" cy="8.5" r="2" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
      <circle cx="12" cy="13.5" r="2" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
      <path d="M6 18c.5-1.6 1.8-2.5 3.5-2.5M18 18c-.5-1.6-1.8-2.5-3.5-2.5M10 18c.4-1.3 1.1-2.1 2-2.1s1.6.8 2 2.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    </svg>
  `,
  calculate: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="4.5" width="12" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"></rect>
      <path d="M9 8.5h6M9 12h2M13 12h2M9 15.5h2M13 15.5h2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    </svg>
  `
};

const root = {
  nav: document.getElementById("primary-nav"),
  navCta: document.getElementById("nav-cta"),
  home: document.getElementById("home"),
  about: document.getElementById("about"),
  work: document.getElementById("work"),
  contact: document.getElementById("contact"),
  footer: document.getElementById("footer")
};

const isExternal = (href) => /^https?:\/\//.test(href);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderTags(tags, className = "tag") {
  return tags
    .map((tag) => `<span class="${className}">${escapeHtml(tag)}</span>`)
    .join("");
}

function renderIcon(icon) {
  return `<span class="icon">${icons[icon] ?? icons.arrow}</span>`;
}

function renderActionLink(action, className = "button") {
  const externalAttrs = action.newTab
    ? ' target="_blank" rel="noopener noreferrer"'
    : isExternal(action.href)
      ? ' target="_blank" rel="noreferrer"'
      : "";

  return `
    <a class="${className}${action.tone ? ` ${className}--${action.tone}` : ""}" href="${action.href}"${externalAttrs}>
      ${action.icon ? renderIcon(action.icon) : ""}
      <span>${escapeHtml(action.label)}</span>
    </a>
  `;
}

function renderNav() {
  root.nav.innerHTML = siteContent.navigation.items
    .map(
      (item, index) => `
        <a class="site-nav__link${index === 0 ? " is-active" : ""}" href="${item.href}">
          ${escapeHtml(item.label)}
        </a>
      `
    )
    .join("");

  root.navCta.href = siteContent.navigation.cta.href;
  root.navCta.textContent = siteContent.navigation.cta.label;
}

function renderHome() {
  const { home } = siteContent;
  const headlineMarkup = Array.isArray(home.headlineDesktopLines)
    ? `${escapeHtml(home.headlineDesktopLines[0])}<br class="hero-copy__headline-break">${escapeHtml(home.headlineDesktopLines[1])}`
    : escapeHtml(home.headline);

  root.home.innerHTML = `
    <div class="shell hero-layout">
      <div class="hero-copy">
        <div class="stack stack--sm">
          <h1>${headlineMarkup}</h1>
          <h2>${escapeHtml(home.subheadline)}</h2>
          <p class="hero-copy__support">${escapeHtml(home.supportLine)}</p>
        </div>

        <div class="hero-tags">
          ${renderTags(home.roleTags, "hero-tag")}
        </div>

        <div class="hero-shortcuts">
          ${home.shortcuts
            .map(
              (shortcut) => `
                <a class="shortcut-link" href="${shortcut.href}"${
                  isExternal(shortcut.href) ? ' target="_blank" rel="noreferrer"' : ""
                }>
                  ${renderIcon(shortcut.icon)}
                  <span>${escapeHtml(shortcut.label)}</span>
                </a>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="hero-visual">
        <div class="hero-visual__frame">
          <img
            src="${home.heroImage.src}"
            alt="${escapeHtml(home.heroImage.alt)}"
            loading="eager"
          >
        </div>
        <div class="hero-visual__shadow"></div>
      </div>
    </div>
  `;
}

function buildTimelineEntries(journey) {
  return journey.entries.map((entry, index) => ({
    entry,
    side: index % 2 === 0 ? "left" : "right",
    icon: entry.icon
  }));
}

function renderTextLines(lines, fallback) {
  const textLines = Array.isArray(lines) && lines.length > 0 ? lines : [fallback];
  return textLines.map(escapeHtml).join("<br>");
}

function renderTimelineCard(entry, side, icon) {
  return `
    <article class="timeline__card timeline__card--${side}">
      <div class="timeline__card-copy">
        <h4>${renderTextLines(entry.metaLines, entry.meta)}</h4>
        <p class="timeline__card-kicker">${renderTextLines(entry.titleLines, entry.title)}</p>
        <div class="timeline__card-facts timeline__card-facts--${side}">
          <span class="timeline__card-period">${escapeHtml(entry.period)}</span>
          <span class="timeline__card-divider" aria-hidden="true"></span>
          ${renderTags(entry.tags, "timeline-tag")}
        </div>
      </div>
      <span class="timeline__card-icon timeline__card-icon--teal" aria-hidden="true">${icons[icon] ?? icons.arrow}</span>
    </article>
  `;
}

function renderTimelineRow(item) {
  const rowClasses = [`timeline__row`, `timeline__row--${item.side}`];
  const nodeClasses = ["timeline__node", "timeline__node--teal"];

  const card = renderTimelineCard(item.entry, item.side, item.icon);

  if (item.side === "left") {
    return `
      <div class="${rowClasses.join(" ")}">
        ${card}
        <div class="${nodeClasses.join(" ")}" aria-hidden="true"></div>
        <div class="timeline__spacer" aria-hidden="true"></div>
      </div>
    `;
  }

  return `
    <div class="${rowClasses.join(" ")}">
      <div class="timeline__spacer" aria-hidden="true"></div>
      <div class="${nodeClasses.join(" ")}" aria-hidden="true"></div>
      ${card}
    </div>
  `;
}

function renderAbout() {
  const { about } = siteContent;
  const timelineEntries = buildTimelineEntries(about.journey);

  root.about.innerHTML = `
    <div class="shell about-layout">
      <div class="about-intro">
        <div class="stack stack--sm">
          <p class="eyebrow">${escapeHtml(about.label)}</p>
          <h2>${escapeHtml(about.title)}</h2>
          ${about.paragraphs
            .map((paragraph) => `<p class="section-copy">${escapeHtml(paragraph)}</p>`)
            .join("")}
        </div>
      </div>

      <aside class="profile-card">
        <div class="profile-card__top">
          <span class="profile-card__eyebrow">${escapeHtml(about.card.eyebrow)}</span>
          <div class="profile-card__traits">
            ${renderTags(about.card.traits, "profile-trait")}
          </div>
        </div>

        <div class="profile-card__identity">
          <h3 class="profile-card__name">${escapeHtml(about.card.name)}</h3>
          <p class="profile-card__meta">
            <span>${escapeHtml(about.card.education)}</span>
            <span class="profile-card__meta-divider" aria-hidden="true">&middot;</span>
            <span>${escapeHtml(about.card.location)}</span>
          </p>
        </div>

        <div class="profile-card__divider"></div>

        <div class="profile-card__details">
          <div class="profile-card__group profile-card__group--toolstack">
            <span class="profile-card__label">Toolstack</span>
            <div class="profile-card__toolstack">
              ${about.card.toolstackLines
                .map(
                  (line) =>
                    `<span class="profile-card__toolstack-line">${escapeHtml(line)}</span>`
                )
                .join("")}
            </div>
          </div>
          ${
            about.card.currentlyLearning
              ? `<div class="profile-card__current-row">
                  <span class="profile-card__label">Currently Learning</span>
                  <p class="profile-card__current">${escapeHtml(about.card.currentlyLearning)}</p>
                </div>`
              : ""
          }
        </div>
      </aside>
    </div>

    <div class="shell journey-block">
      <div class="journey-heading">
        <h3>${escapeHtml(about.journey.title)}</h3>
      </div>

      <div class="journey-shell">
      <div class="timeline">
        <div class="timeline__rows">
          ${timelineEntries.map((item) => renderTimelineRow(item)).join("")}
        </div>
      </div>
      </div>
    </div>
  `;
}

function renderWork() {
  const { work } = siteContent;
  const [ssldProject, beyondGrind] = work.supportingProjects;
  const ssldInfoRows = [
    {
      label: ssldProject.proof.label,
      value: ssldProject.proof.value,
      tone: "metric"
    },
    {
      label: ssldProject.review.label,
      value: ssldProject.review.value,
      tone: "status"
    }
  ];

  root.work.innerHTML = `
    <div class="shell work-stack">
      <div class="section-heading">
        <div class="stack stack--xs">
          <p class="eyebrow">${escapeHtml(work.label)}</p>
          <h2>${escapeHtml(work.title)}</h2>
        </div>
      </div>

      <article class="featured-card">
        <div class="featured-card__media">
          <div class="featured-card__showcase">
            <div class="featured-card__preview">
              <img
                src="${work.featuredProject.image.src}"
                alt="${escapeHtml(work.featuredProject.image.alt)}"
                loading="lazy"
              >
            </div>
          </div>
        </div>

        <div class="featured-card__copy">
          <div class="stack stack--xs">
            <p class="eyebrow eyebrow--compact">${escapeHtml(
              work.featuredProject.eyebrow
            )}</p>
            <h3>${escapeHtml(work.featuredProject.title)}</h3>
            <p class="section-copy">${escapeHtml(
              work.featuredProject.description
            )}</p>
          </div>

          <div class="tag-row">
            ${renderTags(work.featuredProject.tags, "tag")}
          </div>

          ${renderActionLink(
            {
              label: work.featuredProject.ctaLabel,
              href: work.featuredProject.href,
              newTab: work.featuredProject.newTab,
              tone: "primary",
              icon: "arrow"
            },
            "button"
          )}
        </div>
      </article>

      <div class="supporting-grid">
        <article class="supporting-card supporting-card--ecosystem">
          <div class="ecosystem-card__header">
            <div class="ecosystem-card__title-row">
              <h3>${escapeHtml(ssldProject.title)}</h3>
            </div>

            <p class="section-copy section-copy--card ecosystem-card__description">${escapeHtml(
              ssldProject.description
            )}</p>
          </div>

          <div class="ecosystem-card__previews">
            ${ssldProject.coursePreviews
              .map(
                (course) => `
                  <div class="course-proof course-proof--${course.tone}">
                    <div class="course-proof__frame">
                      <img
                        src="${course.image.src}"
                        alt="${escapeHtml(course.image.alt)}"
                        loading="lazy"
                        style="object-position:${course.image.position}; object-fit:${course.image.fit ?? "cover"};"
                      >
                    </div>
                    <p class="course-proof__title">
                      <span class="course-proof__title-main">${escapeHtml(course.title)}</span>
                      ${
                        course.subtitle
                          ? `<span class="course-proof__title-sub">${escapeHtml(course.subtitle)}</span>`
                          : ""
                      }
                    </p>
                  </div>
                `
              )
              .join("")}
          </div>

          <div class="ecosystem-card__info">
            ${ssldInfoRows
              .map(
                (row) => `
                  <div class="ecosystem-card__info-row">
                    <span class="ecosystem-card__info-label">${escapeHtml(row.label)}</span>
                    <strong class="ecosystem-card__info-value ecosystem-card__info-value--${row.tone}">${escapeHtml(
                      row.value
                    )}</strong>
                  </div>
                `
              )
              .join("")}
          </div>

          <div class="tag-row ecosystem-card__tags">
            ${renderTags(ssldProject.tags, "tag tag--round")}
          </div>

          <div class="button-row">
            ${ssldProject.actions
              .map((action) => renderActionLink(action, "button"))
              .join("")}
          </div>
        </article>

        <article class="supporting-card supporting-card--poster">
          <div class="supporting-card__visual supporting-card__visual--image">
            <img
              src="${beyondGrind.image.src}"
              alt="${escapeHtml(beyondGrind.image.alt)}"
              loading="lazy"
            >
          </div>

          <div class="supporting-card__body">
            <div class="stack stack--xs">
              <h3>${escapeHtml(beyondGrind.title)}</h3>
              <p class="section-copy section-copy--card">${escapeHtml(
                beyondGrind.description
              )}</p>
            </div>

            <div class="tag-row">
              ${renderTags(beyondGrind.footerTags, "tag tag--round")}
            </div>

            <button class="button button--primary" type="button" data-genially-open>
              ${escapeHtml(beyondGrind.ctaLabel)}
              ${renderIcon("arrow")}
            </button>
          </div>
        </article>
      </div>

      <section class="facilitation-work" aria-labelledby="facilitation-work-title">
        <div class="facilitation-work__heading">
          <h3 id="facilitation-work-title">${escapeHtml(work.facilitationWork.title)}</h3>
        </div>

        <div class="facilitation-work__grid">
          ${work.facilitationWork.items
            .map(
              (item) => `
                <article class="facilitation-card">
                  <div class="facilitation-card__visual">
                    <img src="${item.image.src}" alt="${escapeHtml(item.image.alt)}" loading="lazy">
                  </div>
                  <div class="facilitation-card__body">
                    <h4>${escapeHtml(item.title)}</h4>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="tag-row facilitation-card__tags">
                      ${renderTags(item.tags, "tag tag--round")}
                    </div>
                    ${
                      item.action
                        ? `<a class="facilitation-card__link" href="${item.action.href}" target="_blank" rel="noopener noreferrer">
                            ${escapeHtml(item.action.label)} ${renderIcon("arrow")}
                          </a>`
                        : ""
                    }
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </section>

      <dialog class="module-modal" data-genially-modal aria-label="${escapeHtml(
        beyondGrind.embed.title
      )}">
        <div class="module-modal__surface">
          <button class="module-modal__close" type="button" data-genially-close aria-label="Close e-Module">
            <span aria-hidden="true">×</span>
          </button>
          <div class="module-modal__frame" data-genially-frame></div>
          <a class="module-modal__fallback" href="${beyondGrind.embed.url}" target="_blank" rel="noopener noreferrer" hidden data-genially-fallback>
            Open in Genially
          </a>
        </div>
      </dialog>
    </div>
  `;

  enableGeniallyModal(beyondGrind.embed);
}

function enableGeniallyModal(embed) {
  const modal = root.work.querySelector("[data-genially-modal]");
  const openButton = root.work.querySelector("[data-genially-open]");
  const closeButton = modal?.querySelector("[data-genially-close]");
  const frameHost = modal?.querySelector("[data-genially-frame]");
  const fallback = modal?.querySelector("[data-genially-fallback]");

  if (!modal || !openButton || !closeButton || !frameHost || !fallback) {
    return;
  }

  const openInNewTab = () => {
    window.open(embed.url, "_blank", "noopener,noreferrer");
  };

  const clearFrame = () => {
    frameHost.replaceChildren();
    fallback.hidden = true;
  };

  const closeModal = () => {
    if (modal.open) {
      modal.close();
    }
    clearFrame();
  };

  openButton.addEventListener("click", () => {
    if (typeof modal.showModal !== "function") {
      openInNewTab();
      return;
    }

    frameHost.innerHTML = `
      <iframe
        title="${escapeHtml(embed.title)}"
        frameborder="0"
        width="1280"
        height="720"
        src="${embed.url}"
        type="text/html"
        allowscriptaccess="always"
        allowfullscreen="true"
        allow="fullscreen"
        scrolling="yes"
        allownetworking="all"
      ></iframe>
    `;

    frameHost.querySelector("iframe")?.addEventListener("error", () => {
      fallback.hidden = false;
      openInNewTab();
    });

    modal.showModal();
  });

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("close", clearFrame);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

function renderContact() {
  const { contact } = siteContent;

  root.contact.innerHTML = `
    <div class="shell">
      <div class="contact-card">
        <div class="contact-card__copy">
          <h2>${escapeHtml(contact.headline)}</h2>

          <div class="button-row contact-card__actions">
            ${contact.actions
              .map((action) => renderActionLink(action, "button"))
              .join("")}
          </div>
        </div>

        <div class="contact-card__visual">
          <img
            class="contact-card__photo"
            src="${contact.visualImage}"
            alt=""
            loading="lazy"
          >

          <aside class="contact-card__meta">
            <div class="contact-card__meta-shell">
              <span class="contact-card__meta-line" aria-hidden="true"></span>

              <div class="contact-card__meta-content">
                <div class="contact-card__meta-block">
                  <span class="contact-card__label">Currently Based In</span>
                  <strong>${escapeHtml(contact.location)}</strong>
                </div>

                <div class="contact-card__meta-block">
                  <span class="contact-card__label">Availability</span>
                  <strong class="contact-card__availability">${contact.availability
                    .map(
                      (line) =>
                        `<span class="contact-card__availability-line">${escapeHtml(line)}</span>`
                    )
                    .join("")}</strong>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}

function renderFooter() {
  root.footer.innerHTML = "";
  root.footer.hidden = true;
}

function enableScrollSpy() {
  const links = Array.from(document.querySelectorAll(".site-nav__link"));
  const navGroups = siteContent.navigation.items.map((item) => {
    const navId = item.href.replace("#", "");

    return {
      navId,
      sectionIds: [navId]
    };
  });

  const linkByNavId = new Map(
    navGroups.map((group, index) => [group.navId, links[index]])
  );

  const sections = navGroups.flatMap((group) =>
    group.sectionIds
      .map((sectionId) => {
        const element = document.getElementById(sectionId);

        if (!element) {
          return null;
        }

        return {
          navId: group.navId,
          element
        };
      })
      .filter(Boolean)
  );

  if (!sections.length) {
    return;
  }

  let currentNavId = "";
  let ticking = false;

  const setActiveNav = (navId) => {
    if (!navId || navId === currentNavId) {
      return;
    }

    currentNavId = navId;

    linkByNavId.forEach((link, id) => {
      if (!link) {
        return;
      }

      const isActive = id === navId;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateActiveNav = () => {
    ticking = false;

    const navHeight =
      document.querySelector(".site-nav")?.getBoundingClientRect().height ?? 0;
    const viewportTop = window.scrollY + navHeight;
    const viewportBottom = window.scrollY + window.innerHeight;
    const focusY = window.scrollY + navHeight + window.innerHeight * 0.32;
    const lastSection = sections[sections.length - 1];
    const documentHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );

    if (lastSection?.navId === "contact") {
      const lastTop = lastSection.element.offsetTop;
      const lastBottom = lastTop + lastSection.element.offsetHeight;
      const lastRect = lastSection.element.getBoundingClientRect();
      const nearBottom =
        viewportBottom >=
        documentHeight - Math.max(80, window.innerHeight * 0.08);
      const contactClearlyInView =
        lastRect.top <= window.innerHeight * 0.62 &&
        lastRect.bottom >= navHeight + window.innerHeight * 0.18;
      const contactOwnsViewport =
        viewportTop >= lastTop - window.innerHeight * 0.12 &&
        viewportBottom >= lastTop + Math.min(lastSection.element.offsetHeight * 0.28, 180) &&
        viewportTop < lastBottom;

      if (nearBottom || contactClearlyInView || contactOwnsViewport) {
        setActiveNav(lastSection.navId);
        return;
      }
    }

    let nextNavId = sections[0].navId;

    for (const section of sections) {
      const top = section.element.offsetTop;
      const bottom = top + section.element.offsetHeight;

      if (focusY >= top && focusY < bottom) {
        nextNavId = section.navId;
        break;
      }

      if (focusY >= top) {
        nextNavId = section.navId;
      }
    }

    setActiveNav(nextNavId);
  };

  const requestUpdate = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(updateActiveNav);
  };

  links.forEach((link, index) => {
    const navId = navGroups[index]?.navId;

    link.addEventListener("click", () => {
      if (navId) {
        setActiveNav(navId);
      }
    });
  });

  setActiveNav(currentNavId);
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("hashchange", requestUpdate);
  window.addEventListener("load", requestUpdate, { once: true });
  window.setTimeout(requestUpdate, 120);
  window.setTimeout(requestUpdate, 360);

  if (document.fonts?.ready) {
    document.fonts.ready.then(requestUpdate).catch(() => {});
  }

  requestUpdate();
}

function bootstrap() {
  document.title = siteContent.meta.title;
  renderNav();
  renderHome();
  renderAbout();
  renderWork();
  renderContact();
  renderFooter();
  enableScrollSpy();
}

bootstrap();
