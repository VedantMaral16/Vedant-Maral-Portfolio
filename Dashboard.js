"use strict";

const CONTACT = { email: "vedantmaral16@gmail.com", whatsapp: "919699394276" };

/* Add a project by copying an object. Empty or missing fields are not shown. */
const PROJECTS = {
  fullstack: [
    {
      name: "Kisan-Mitra",
      category: "Full stack web platform · Agriculture",
      overview: "An agricultural web platform that organises web-based workflows for users through a clean browser interface.",
      problem: "",
      features: [
        "Responsive pages with user navigation",
        "Structured forms with client-side validation",
        "Backend logic connected to a MySQL database",
        "Storing, retrieving and updating records"
      ],
      contribution: [
        "Built the responsive frontend with HTML5, CSS3 and JavaScript",
        "Implemented backend logic and MySQL operations",
        "Managed the code with Git and GitHub"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Node.js", "MySQL", "Git"],
      image: "",
      github: "https://github.com/VedantMaral16/Kisan-Mitra",
      demo: "",
      documentation: ""
    }
  ],
  /*
    Add only completed work, for example:
    { name: "", category: "", overview: "", objective: "", methodology: [], outcomes: [],
      technologies: [], image: "", github: "", documentation: "" }
    Ideas: network traffic analysis, Linux security audit, vulnerability assessment,
    log analysis, security lab write-ups.
  */
  cybersecurity: []
};

const CERTIFICATIONS = [
  { name: "Alpha – DSA with Java", issuer: "Apna College", file: "VEDANT MARAL (Cert JAVA DSA).pdf" },
  { name: "Full Stack Web Developer", issuer: "Apna College", file: "" }
];

/* { role: "", organization: "", domain: "", duration: "", workMode: "", responsibilities: [], technologies: [], certificate: "" } */
const EXPERIENCE = [];

/* { title: "", type: "", date: "", description: "", link: "" } */
const ACHIEVEMENTS = [];

const TITLES = { fullstack: "Full Stack Development Projects", cybersecurity: "Cybersecurity Projects" };

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const link = (url, label) =>
  url ? `<a class="button small" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : "";

const tags = (items = []) =>
  items.length ? `<ul class="tags">${items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : "";

const block = (title, content) => {
  if (!content || !content.length) return "";
  const body = Array.isArray(content)
    ? `<ul class="bullets">${content.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
    : `<p class="muted">${escapeHTML(content)}</p>`;
  return `<div><h4>${title}</h4>${body}</div>`;
};

const projectCard = (p) => `
  <article class="card project">
    ${p.image ? `<img src="${escapeHTML(p.image)}" alt="Screenshot of ${escapeHTML(p.name)}" loading="lazy">` : ""}
    <p class="eyebrow">${escapeHTML(p.category)}</p>
    <h3>${escapeHTML(p.name)}</h3>
    <p class="muted">${escapeHTML(p.overview)}</p>
    <div class="columns">
      ${block("Problem", p.problem)}
      ${block("Objective", p.objective)}
      ${block("Key features", p.features)}
      ${block("My contribution", p.contribution)}
      ${block("Methodology", p.methodology)}
      ${block("Learning outcomes", p.outcomes)}
    </div>
    ${tags(p.technologies)}
    <div class="actions">${link(p.github, "GitHub")}${link(p.demo, "Live Demo")}${link(p.documentation, "Documentation")}</div>
  </article>`;

function renderContent() {
  $("#fullstackList").innerHTML = PROJECTS.fullstack.map(projectCard).join("");
  $("#cyberList").innerHTML = PROJECTS.cybersecurity.map(projectCard).join("") ||
    `<div class="card empty"><h3>Security lab work is in progress</h3><p class="muted">Completed and documented projects will be published here.</p></div>`;

  $("#certificationList").innerHTML = CERTIFICATIONS.map((c) => `
    <article class="card">
      <p class="eyebrow">${escapeHTML(c.issuer)}</p>
      <h3>${escapeHTML(c.name)}</h3>
      <div class="actions">${link(c.file && encodeURI(c.file), "View Certificate")}</div>
    </article>`).join("");

  $("#experienceList").innerHTML = EXPERIENCE.map((job) => `
    <article class="card">
      <p class="eyebrow">${escapeHTML(job.organization)}</p>
      <h3>${escapeHTML(job.role)}</h3>
      <p class="muted">${[job.domain, job.duration, job.workMode].filter(Boolean).map(escapeHTML).join(" · ")}</p>
      ${block("Responsibilities", job.responsibilities)}
      ${tags(job.technologies)}
      <div class="actions">${link(job.certificate, "Certificate")}</div>
    </article>`).join("");

  $("#achievementList").innerHTML = ACHIEVEMENTS.map((a) => `
    <article class="card">
      <p class="eyebrow">${[a.type, a.date].filter(Boolean).map(escapeHTML).join(" · ")}</p>
      <h3>${escapeHTML(a.title)}</h3>
      <p class="muted">${escapeHTML(a.description)}</p>
      <div class="actions">${link(a.link, "View")}</div>
    </article>`).join("");

  Object.entries({ experience: EXPERIENCE, achievements: ACHIEVEMENTS }).forEach(([id, items]) => {
    $(`#${id}`).hidden = !items.length;
    $(`[data-optional="${id}"]`).hidden = !items.length;
  });
}

function switchDomain(domain) {
  document.body.dataset.domain = domain;
  $("#projectsTitle").textContent = TITLES[domain];
  $$("[data-domain-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.domainChoice === domain));
  });
  $$("[data-domain-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.domainPanel !== domain;
  });
}

function setupNavigation() {
  const toggle = $("#menuToggle");
  const nav = $("#mainNav");
  const isOpen = () => nav.classList.contains("open");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };

  toggle.addEventListener("click", () => setMenu(!isOpen()));
  document.addEventListener("click", (event) => {
    if (event.target.closest(".main-nav a") || !event.target.closest(".site-header")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;

    let current = links[0];
    links.forEach((item) => {
      const section = $(item.hash);
      if (!section.hidden && section.getBoundingClientRect().top <= innerHeight * 0.35) current = item;
    });
    if (max > 0 && scrollY >= max - 2) current = links[links.length - 1];
    links.forEach((item) => item.toggleAttribute("aria-current", item === current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
}

function setupReveal() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  });
  $$("[data-reveal]").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function setupCopy() {
  $$("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        showToast("Copied to clipboard");
      } catch {
        showToast(`Copy manually: ${button.dataset.copy}`);
      }
    });
  });
}

function validate(field) {
  const value = field.value.trim();
  const label = field.labels[0].textContent.toLowerCase();
  let message = "";

  if (!value) message = `Please enter your ${label}.`;
  else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Please enter a valid email address.";
  else if (value.length < field.minLength) message = `Please enter at least ${field.minLength} characters.`;

  field.setAttribute("aria-invalid", String(Boolean(message)));
  $(`#${field.id}Error`).textContent = message;
  return !message;
}

function showFallback(data, reason) {
  const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
  const subject = encodeURIComponent(data.subject);
  const text = encodeURIComponent(body);

  $("#gmailFallback").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${subject}&body=${text}`;
  $("#whatsappFallback").href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`${data.subject}\n\n${body}`)}`;
  $("#mailFallback").href = `mailto:${CONTACT.email}?subject=${subject}&body=${text}`;
  $("#fallback").hidden = false;
  $("#formStatus").textContent = `${reason} Your message is not sent yet. Choose an option below.`;
}

function setupForm() {
  const form = $("#contactForm");
  const button = $("#sendButton");
  const status = $("#formStatus");
  const fields = [...form.querySelectorAll("[required]")];

  form.noValidate = true;
  fields.forEach((field) => field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validate(field);
  }));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    $("#fallback").hidden = true;

    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      status.textContent = "Please correct the highlighted fields.";
      invalid[0].focus();
      return;
    }

    const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    if (data._honey) return;

    if (location.protocol === "file:") {
      showFallback(data, "Direct sending works only on the published website.");
      return;
    }

    button.disabled = true;
    status.textContent = "Sending…";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio: ${data.subject}` }),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error("Rejected");
      form.reset();
      status.textContent = "Thank you. Your message has been submitted.";
    } catch {
      showFallback(data, "Direct sending is unavailable right now.");
    } finally {
      clearTimeout(timer);
      button.disabled = false;
    }
  });
}

$$("[data-domain-choice]").forEach((button) => {
  button.addEventListener("click", () => switchDomain(button.dataset.domainChoice));
});
$("#year").textContent = new Date().getFullYear();
renderContent();
setupNavigation();
setupReveal();
setupCopy();
setupForm();

const themeToggle = $("#themeToggle");
themeToggle.addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  themeToggle.textContent = light ? "Dark" : "Light";
  themeToggle.setAttribute("aria-pressed", String(light));
});

document.addEventListener("pointermove", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - box.left}px`);
  card.style.setProperty("--y", `${event.clientY - box.top}px`);
});

const ROLES = ["Full Stack Developer", "BCA Student", "Cybersecurity Enthusiast"];
const roleLine = $(".role");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let word = 0, length = 0, step = 1;
  const type = () => {
    length += step;
    roleLine.textContent = ROLES[word].slice(0, length);
    let wait = step > 0 ? 80 : 40;
    if (length === ROLES[word].length) { step = -1; wait = 1500; }
    else if (length === 0) { step = 1; word = (word + 1) % ROLES.length; }
    setTimeout(type, wait);
  };
  type();
}
