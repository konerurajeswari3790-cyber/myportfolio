"use strict";

const skillGroups = [
  {
    category: "FRONTEND",
    skills: []
  },
  {
    category: "BACKEND",
    skills: []
  },
  {
    category: "DATABASE",
    skills: []
  },
  {
    category: "TOOLS",
    skills: [
      { name: "AI tools", icon: "AI", note: "Used as needed for project requirements" }
    ]
  }
];

const projects = [
  {
    title: "Task Board",
    label: "PERSONAL PROJECT",
    description: "A lightweight Kanban task board for organizing work across To Do, In Progress, and Done, with priorities, due dates, drag-and-drop, and browser persistence.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    year: "WEB APP",
    glow: "rgba(131, 241, 228, 0.18)",
    background: "radial-gradient(ellipse at 70% 22%, rgba(52, 124, 132, .22), transparent 50%), #111925",
    repository: "https://github.com/konerurajeswari3790-cyber/task-board",
    demo: ""
  },
  {
    title: "Project Two",
    label: "SAMPLE / PLACEHOLDER",
    description: "Add a project you actually built. Keep the description short, specific, and honest about your contribution.",
    technologies: ["Node.js", "API", "Database"],
    year: "[YEAR]",
    glow: "rgba(139, 131, 241, 0.2)",
    background: "radial-gradient(ellipse at 28% 30%, rgba(91, 77, 157, .27), transparent 52%), #151624",
    repository: "",
    demo: ""
  },
  {
    title: "Project Three",
    label: "SAMPLE / PLACEHOLDER",
    description: "Use this card for another portfolio piece, experiment, or useful tool. Update the links and stack below.",
    technologies: ["JavaScript", "UI", "UX"],
    year: "[YEAR]",
    glow: "rgba(120, 147, 255, 0.19)",
    background: "radial-gradient(ellipse at 72% 38%, rgba(55, 81, 151, .24), transparent 50%), #131a27",
    repository: "",
    demo: ""
  }
];

const articles = [
  {
    category: "PROJECT NOTES",
    date: "DRAFT / NOT PUBLISHED",
    title: "Turning project requirements into a task board",
    description: "A draft inspired by your Task Board repository: organizing work with statuses, priorities, and due dates.",
    symbol: "01",
    background: "radial-gradient(ellipse at 50% 50%, rgba(77, 157, 152, .19), transparent 65%), #121923",
    paragraphs: [
      "This editable draft is inspired by the Task Board project on your GitHub. It organizes work into To Do, In Progress, and Done, with priorities and optional due dates.",
      "The draft is not a published article. Replace it with your own story about the project, what you learned while building it, and any details you want readers to know."
    ]
  },
  {
    category: "ENGINEERING",
    date: "[PUBLICATION DATE]",
    title: "The details that make an interface feel right",
    description: "Replace this sample with an insight about accessibility, interaction design, or frontend craft.",
    symbol: "↗",
    background: "radial-gradient(ellipse at 50% 50%, rgba(109, 96, 175, .2), transparent 65%), #151522",
    paragraphs: [
      "A placeholder for an original article in your own voice. Consider starting with a concrete situation or a question you have been working through.",
      "Then share what you learned, what you would change next time, and where a reader can explore the idea further."
    ]
  },
  {
    category: "LEARNING",
    date: "[PUBLICATION DATE]",
    title: "Learning out loud, one experiment at a time",
    description: "A sample slot for a learning log, a technical experiment, or something you want to understand better.",
    symbol: "✳",
    background: "radial-gradient(ellipse at 50% 50%, rgba(87, 128, 178, .2), transparent 65%), #121923",
    paragraphs: [
      "This sample is not a claim about a real project or achievement. Replace it with your own notes and specific examples.",
      "A useful learning note can be brief: what you tried, what surprised you, and what you plan to explore next."
    ]
  }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const pageLoader = document.querySelector("#page-loader");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderSkills() {
  const grid = document.querySelector("#skills-grid");
  const items = skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({ ...skill, category: group.category }))
  );

  items.forEach((skill) => {
    const card = makeElement("article", "skill-card reveal");
    const category = makeElement("span", "skill-category", skill.category);
    const icon = makeElement("span", "skill-icon", skill.icon);
    icon.setAttribute("aria-hidden", "true");
    const title = makeElement("h3", "", skill.name);
    const note = makeElement("span", "skill-note", skill.note);
    card.append(category, icon, title, note, makeElement("span", "skill-bottom"));
    grid.append(card);
  });
}

function createProjectLink(url, label) {
  if (!url) {
    const unavailable = makeElement("span", "link-disabled", `${label} · add URL`);
    unavailable.setAttribute("aria-label", `${label} link placeholder. Add a URL in script.js.`);
    return unavailable;
  }

  const link = makeElement("a", "", `${label} ↗`);
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer";
  return link;
}

function renderProjects() {
  const grid = document.querySelector("#projects-grid");

  projects.forEach((project, index) => {
    const card = makeElement("article", "project-card reveal");
    const art = makeElement("div", "project-art");
    art.setAttribute("aria-hidden", "true");
    art.style.setProperty("--art-background", project.background);
    art.style.setProperty("--art-glow", project.glow);
    art.append(makeElement("span", "project-number", `0${index + 1} — 03`));
    art.append(makeElement("span", "art-orb"));

    const interfaceMock = makeElement("div", "art-interface");
    const interfaceBar = makeElement("div", "interface-bar");
    interfaceBar.append(makeElement("span"), makeElement("span"), makeElement("span"));
    const interfaceLine = makeElement("div", "interface-line");
    const shortLine = makeElement("div", "interface-line short");
    const interfacePills = makeElement("div", "interface-pills");
    interfacePills.append(makeElement("span"), makeElement("span"));
    interfaceMock.append(interfaceBar, interfaceLine, shortLine, interfacePills);
    art.append(interfaceMock, makeElement("span", "project-stamp", "CONCEPT / PREVIEW"));

    const info = makeElement("div", "project-info");
    const topLine = makeElement("div", "project-topline");
    topLine.append(
      makeElement("span", "project-label", project.label),
      makeElement("span", "project-year", project.year)
    );
    const title = makeElement("h3", "", project.title);
    const description = makeElement("p", "", project.description);
    const tags = makeElement("div", "project-tags");
    project.technologies.forEach((technology) => tags.append(makeElement("span", "", technology)));
    const links = makeElement("div", "project-links");
    links.append(createProjectLink(project.repository, "GitHub"), createProjectLink(project.demo, "Live demo"));

    info.append(topLine, title, description, tags, links);
    card.append(art, info);
    grid.append(card);
  });
}

function renderArticles() {
  const grid = document.querySelector("#blog-grid");

  articles.forEach((article, index) => {
    const card = makeElement("article", "blog-card reveal");
    const art = makeElement("div", "blog-art");
    art.style.setProperty("--blog-background", article.background);
    art.setAttribute("aria-hidden", "true");
    art.append(
      makeElement("span", "blog-art-index", `NOTE / 0${index + 1}`),
      makeElement("span", "blog-art-symbol", article.symbol)
    );

    const copy = makeElement("div", "blog-copy");
    const metadata = makeElement("div", "article-meta");
    metadata.append(
      makeElement("span", "", article.category),
      makeElement("span", "", article.date)
    );
    const title = makeElement("h3", "", article.title);
    const description = makeElement("p", "", article.description);
    const readButton = makeElement("button", "read-article");
    readButton.type = "button";
    readButton.append(document.createTextNode("Read article "), makeElement("span", "", "↗"));
    readButton.setAttribute("aria-haspopup", "dialog");
    readButton.addEventListener("click", () => openArticle(article, art.style.getPropertyValue("--blog-background")));
    copy.append(metadata, title, description, readButton);
    card.append(art, copy);
    grid.append(card);
  });
}

const articleDialog = document.querySelector("#article-dialog");

renderSkills();
renderProjects();
renderArticles();

function openArticle(article, background) {
  document.querySelector("#dialog-category").textContent = article.category;
  document.querySelector("#dialog-date").textContent = article.date;
  document.querySelector("#article-title").textContent = article.title;
  document.querySelector("#dialog-cover").style.background = background;

  const body = document.querySelector("#dialog-body");
  body.replaceChildren(...article.paragraphs.map((paragraph) => makeElement("p", "", paragraph)));

  articleDialog.showModal();
  document.querySelector("#dialog-close").focus();
}

function closeMobileMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navMenu.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navMenu.classList.toggle("is-open", !isExpanded);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeMobileMenu();
  if (articleDialog.open) articleDialog.close();
});

document.querySelector("#dialog-close").addEventListener("click", () => articleDialog.close());
articleDialog.addEventListener("click", (event) => {
  if (event.target === articleDialog) articleDialog.close();
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = entry.target.id;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -58% 0px", threshold: 0 });

  document.querySelectorAll("main > section[id]").forEach((section) => sectionObserver.observe(section));

  if (!reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

function startTypingEffect() {
  if (reducedMotion) return;

  const phrases = ["full stack developer", "frontend developer", "backend developer", "software engineer"];
  const target = document.querySelector(".typing-text");
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  function tick() {
    const phrase = phrases[phraseIndex];

    if (deleting) {
      characterIndex -= 1;
      target.textContent = phrase.slice(0, Math.max(characterIndex, 0));
      if (characterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(tick, 380);
        return;
      }
    } else {
      const nextPhrase = phrases[phraseIndex];
      characterIndex += 1;
      target.textContent = nextPhrase.slice(0, characterIndex);
      if (characterIndex >= nextPhrase.length) {
        deleting = true;
        window.setTimeout(tick, 1700);
        return;
      }
    }

    window.setTimeout(tick, deleting ? 38 : 65);
  }

  window.setTimeout(tick, 2100);
}

function setupCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let frameRequested = false;
  let pointerX = 0;
  let pointerY = 0;

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(() => {
      glow.style.transform = `translate3d(${pointerX - 140}px, ${pointerY - 140}px, 0)`;
      glow.classList.add("is-active");
      frameRequested = false;
    });
  }, { passive: true });
}

function validateField(input, errorElement) {
  const value = input.value.trim();
  let error = "";

  if (input.required && !value) {
    error = "This field is required.";
  } else if (input.name === "name" && value.length < 2) {
    error = "Please enter at least 2 characters.";
  } else if (input.type === "email" && value && !input.validity.valid) {
    error = "Enter a valid email address.";
  } else if (input.name === "message" && value.length < 10) {
    error = "Please enter at least 10 characters.";
  } else if (input.name === "subject" && value.length > 120) {
    error = "Keep the subject under 120 characters.";
  }

  input.setAttribute("aria-invalid", String(Boolean(error)));
  errorElement.textContent = error;
  return !error;
}

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.textContent = "";
  formFeedback.classList.remove("is-error");

  const fields = [
    [document.querySelector("#contact-name"), document.querySelector("#name-error"), "name"],
    [document.querySelector("#contact-email"), document.querySelector("#email-error"), "email"],
    [document.querySelector("#contact-subject"), document.querySelector("#subject-error"), "subject"],
    [document.querySelector("#contact-message"), document.querySelector("#message-error"), "message"]
  ];

  const isValid = fields.reduce((valid, [input, error]) => validateField(input, error) && valid, true);
  if (!isValid) {
    formFeedback.textContent = "Please review the highlighted fields.";
    formFeedback.classList.add("is-error");
    const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  formFeedback.textContent = "Looks good. No message was sent; connect a backend or email provider to deliver it.";
  contactForm.reset();
  fields.forEach(([input, error]) => {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  });
});

contactForm.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("input", () => {
    const error = document.querySelector(`#${input.id.replace("contact-", "")}-error`);
    if (error && input.hasAttribute("aria-invalid")) {
      validateField(input, error);
    }
  });
});

document.querySelector("#copyright-year").textContent = new Date().getFullYear();

window.addEventListener("load", () => {
  window.setTimeout(() => pageLoader.classList.add("is-hidden"), reducedMotion ? 0 : 350);
});

startTypingEffect();
setupCursorGlow();
