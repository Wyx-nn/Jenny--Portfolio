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
  visualWork: document.getElementById("visual-work"),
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
  const externalAttrs = isExternal(action.href)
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
  const [studentUnion, canva, careerWorkshop, ssld, islamMentalHealth] =
    journey.projects;
  const [elementary, biology, ielts, minth, deloitte, mathOutreach] =
    journey.experiences;

  return [
    {
      entry: studentUnion,
      side: "left",
      label: journey.leftLabel,
      icon: "groups",
      nodeAccent: "teal"
    },
    { entry: elementary, side: "right", label: journey.rightLabel, icon: "school" },
    { entry: biology, side: "right", label: journey.rightLabel, icon: "biotech" },
    { entry: ielts, side: "right", label: journey.rightLabel, icon: "language" },
    {
      entry: minth,
      side: "right",
      label: journey.rightLabel,
      pace: "breather",
      icon: "inventory"
    },
    {
      entry: deloitte,
      side: "right",
      label: journey.rightLabel,
      pace: "featured",
      icon: "analytics"
    },
    {
      entry: canva,
      side: "left",
      label: journey.leftLabel,
      pace: "featured",
      icon: "draw"
    },
    {
      entry: careerWorkshop,
      side: "left",
      label: journey.leftLabel,
      pace: "breather",
      icon: "present"
    },
    {
      entry: ssld,
      side: "left",
      label: journey.leftLabel,
      pace: "featured",
      icon: "psychology"
    },
    {
      entry: islamMentalHealth,
      side: "left",
      label: journey.leftLabel,
      icon: "diversity"
    },
    {
      entry: mathOutreach,
      side: "right",
      label: journey.rightLabel,
      icon: "calculate"
    }
  ];
}

function renderTimelineCard(entry, side, icon, label) {
  const accentClass = entry.accent ? ` timeline__card--${entry.accent}` : "";
  const iconClass = entry.accent
    ? ` timeline__card-icon--${entry.accent}`
    : " timeline__card-icon--muted";

  return `
    <article class="timeline__card timeline__card--${side}${accentClass}">
      <div class="timeline__card-copy">
        <span class="timeline__card-label">${escapeHtml(label)}</span>
        <h4>${escapeHtml(entry.meta)}</h4>
        <p class="timeline__card-kicker">${escapeHtml(entry.title)}</p>
        <div class="timeline__card-facts timeline__card-facts--${side}">
          <span class="timeline__card-period">${escapeHtml(entry.period)}</span>
          <span class="timeline__card-divider" aria-hidden="true"></span>
          ${renderTags(entry.tags, "timeline-tag")}
        </div>
      </div>
      <span class="timeline__card-icon${iconClass}" aria-hidden="true">${icons[icon] ?? icons.arrow}</span>
    </article>
  `;
}

function renderTimelineRow(item) {
  const rowClasses = [`timeline__row`, `timeline__row--${item.side}`];
  const nodeClasses = ["timeline__node"];

  if (item.pace) {
    rowClasses.push(`timeline__row--${item.pace}`);
  }

  if (item.nodeAccent ?? item.entry.accent) {
    nodeClasses.push(`timeline__node--${item.nodeAccent ?? item.entry.accent}`);
  }

  const card = renderTimelineCard(item.entry, item.side, item.icon, item.label);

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
          <p class="section-copy">${escapeHtml(about.paragraph)}</p>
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
            <span class="profile-card__meta-divider" aria-hidden="true">&bull;</span>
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
          <div class="profile-card__current-row">
            <span class="profile-card__label">Currently Learning</span>
            <p class="profile-card__current">${escapeHtml(
              about.card.currentlyLearning
            )}</p>
          </div>
        </div>
      </aside>
    </div>

    <div class="shell journey-block">
      <div class="journey-heading">
        <h3>${escapeHtml(about.journey.title)}</h3>
      </div>

      <div class="journey-shell">
      <div class="timeline">
        <div class="timeline__labels" aria-hidden="true">
          <span>${escapeHtml(about.journey.leftLabel)}</span>
          <span>${escapeHtml(about.journey.rightLabel)}</span>
        </div>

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
  const [ssldProject, careerWorkshop] = work.supportingProjects;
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
          <div class="featured-card__preview">
            <div class="featured-card__frame">
              <div class="featured-card__chrome" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <img
                src="${work.featuredProject.image.src}"
                alt="${escapeHtml(work.featuredProject.image.alt)}"
                loading="lazy"
              >
              <div class="featured-card__overlay" aria-hidden="true">
                <span class="featured-card__cue">Case Preview</span>
              </div>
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
              <strong class="ecosystem-card__status">${escapeHtml(
                ssldProject.status
              )}</strong>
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
              src="${careerWorkshop.image.src}"
              alt="${escapeHtml(careerWorkshop.image.alt)}"
              loading="lazy"
            >
          </div>

          <div class="supporting-card__body">
            <div class="stack stack--xs">
              <h3>${escapeHtml(careerWorkshop.title)}</h3>
              <p class="section-copy section-copy--card">${escapeHtml(
                careerWorkshop.description
              )}</p>
            </div>

            <div class="tag-row">
              ${renderTags(careerWorkshop.footerTags, "tag tag--round")}
            </div>
          </div>
        </article>
      </div>
    </div>
  `;
}

function buildArtifactMedia(page, title) {
  if (page.kind === "document") {
    return `
      <iframe
        class="visual-card__frame visual-card__frame--document"
        src="${page.src}#page=${page.page}&view=FitH&zoom=page-width&toolbar=0&navpanes=0&scrollbar=0"
        title="${escapeHtml(`${title} ${page.label ?? `Page ${page.page}`}`)}"
        loading="lazy"
        scrolling="no"
      ></iframe>
    `;
  }

  return `
    <img
      class="visual-card__image"
      src="${page.src}"
      alt="${escapeHtml(page.alt ?? `${title} preview`)}"
      loading="lazy"
      style="object-fit:${page.fit ?? "cover"}; object-position:${page.position ?? "center center"};"
    >
  `;
}

function renderArtifactCard(item, index) {
  const isSlides = item.previewKind === "slides";
  const initialPage = isSlides ? item.slides[0] : item.image;

  return `
    <article
      class="visual-card visual-card--${item.previewKind}"
      data-artifact-index="${index}"
      aria-label="${escapeHtml(`${item.title} ${item.type} preview`)}"
    >
      <div class="visual-card__stage visual-card__stage--${item.previewKind}">
        <div class="visual-card__viewport" data-artifact-viewport>
          <div class="visual-card__media" data-artifact-media>
            ${buildArtifactMedia(initialPage, item.title)}
          </div>
          ${
            isSlides
              ? `
                <div class="visual-card__nav" role="group" aria-label="Preview slides for ${escapeHtml(item.title)}">
                  <div class="visual-card__controls">
                    <button class="visual-card__control" type="button" data-artifact-prev aria-label="Show previous preview slide">
                      <span aria-hidden="true">&larr;</span>
                    </button>
                    <button class="visual-card__control" type="button" data-artifact-next aria-label="Show next preview slide">
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                </div>
              `
              : ""
          }
        </div>
        <a
          class="visual-card__open"
          href="${item.href}"
          target="_blank"
          rel="noreferrer"
          aria-label="Open ${item.title}"
        >
          <span aria-hidden="true">&nearr;</span>
        </a>
      </div>
    </article>
  `;
}

function initArtifactShowcase(items) {
  const cards = root.visualWork.querySelectorAll("[data-artifact-index]");

  cards.forEach((card) => {
    const item = items[Number(card.dataset.artifactIndex)];

    if (!item || item.previewKind !== "slides" || item.slides.length < 2) {
      return;
    }

    const media = card.querySelector("[data-artifact-media]");
    const previousButton = card.querySelector("[data-artifact-prev]");
    const nextButton = card.querySelector("[data-artifact-next]");
    let currentIndex = 0;

    const sync = () => {
      media.innerHTML = buildArtifactMedia(item.slides[currentIndex], item.title);
    };

    previousButton.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + item.slides.length) % item.slides.length;
      sync();
    });

    nextButton.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % item.slides.length;
      sync();
    });
  });
}

function renderVisualWork() {
  const { visualWork } = siteContent;

  root.visualWork.innerHTML = `
    <div class="shell visual-work-stack">
      <div class="section-heading">
        <p class="eyebrow">${escapeHtml(visualWork.label)}</p>
        <h2>${escapeHtml(visualWork.title)}</h2>
      </div>

      <div class="visual-strip visual-strip--curated" aria-label="Presentations and posters showcase">
        ${visualWork.items.map((item, index) => renderArtifactCard(item, index)).join("")}
      </div>
    </div>
  `;

  initArtifactShowcase(visualWork.items);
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
                  <strong class="contact-card__availability">${escapeHtml(
                    contact.availability
                  )}</strong>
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
      sectionIds: navId === "work" ? ["work", "visual-work"] : [navId]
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
  renderVisualWork();
  renderContact();
  renderFooter();
  enableScrollSpy();
}

bootstrap();
