
"use strict";

/* =========================================
   PROFILE LINKS
========================================= */

const PROFILE_LINKS = {
  linkedin: "https://www.linkedin.com/in/abdul-rahman-abdul-qadir/",
  github: "https://github.com/AbdulRahman-AbdulQadir"
};


/* =========================================
   PROJECT DATA
========================================= */

const createProjectImage = (title, subtitle, colorA, colorB) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${colorA}"/>
          <stop offset="100%" stop-color="${colorB}"/>
        </linearGradient>
      </defs>

      <rect width="1200" height="750" fill="#100b20"/>
      <circle cx="200" cy="150" r="220" fill="${colorA}" opacity=".25"/>
      <circle cx="1050" cy="650" r="260" fill="${colorB}" opacity=".2"/>

      <rect x="90" y="90" width="1020" height="570"
        rx="35" fill="#1b1530" stroke="#ffffff" stroke-opacity=".15"/>

      <rect x="130" y="130" width="940" height="65"
        rx="18" fill="#ffffff" fill-opacity=".07"/>

      <circle cx="165" cy="162" r="9" fill="${colorA}"/>
      <circle cx="195" cy="162" r="9" fill="${colorB}"/>
      <circle cx="225" cy="162" r="9" fill="#ffffff" fill-opacity=".5"/>

      <rect x="150" y="245" width="900" height="300"
        rx="25" fill="url(#bg)" fill-opacity=".16"/>

      <rect x="190" y="295" width="470" height="28"
        rx="14" fill="#ffffff" fill-opacity=".85"/>

      <rect x="190" y="350" width="340" height="17"
        rx="8" fill="#ffffff" fill-opacity=".4"/>

      <rect x="190" y="390" width="390" height="17"
        rx="8" fill="#ffffff" fill-opacity=".3"/>

      <rect x="190" y="455" width="210" height="45"
        rx="14" fill="${colorA}"/>

      <text x="190" y="590" fill="#ffffff"
        font-family="Arial" font-size="38" font-weight="bold">${title}</text>

      <text x="190" y="625" fill="#c4b5fd"
        font-family="Arial" font-size="20">${subtitle}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};


const projects = [
  {
    title: "HomeFix",
    category: "Web Application",
    label: "Featured Project",
    featured: false,
    description:
      "A Django-based home maintenance request management system with customer and staff functionality.",
    href: "projects/homefix.html",
    demo: "https://homefix-t8km.onrender.com",
    thumb: "assets/images/homefix-staff-dashboard.png",
    technologies: ["Python", "Django", "PostgreSQL", "Tailwind CSS"]
  },

  {
    title: "School Management System",
    category: "Management Application",
    label: "Team Project",
    featured: true,
    description:
      "A collaborative school management application for students, teachers, parents, and administrators.",
    href: "projects/school-management.html",
    demo: "https://abdulrahman361.pythonanywhere.com",
    thumb: "assets/images/home_page.jpg",
    technologies: ["Python", "Django", "JavaScript", "Tailwind CSS"]
  },

  {
    title: "Django E-commerce Project",
    category: "E-commerce",
    label: "Learning Project",
    featured: false,
    description:
      "A learning project exploring e-commerce backend concepts while following a YouTube course.",
    href: "projects/ecommerce.html",
    thumb: "assets/images/Eco_img.jpg",
    technologies: ["Python", "Django", "HTML"]
  }
];


/* =========================================
   RENDER PROJECT CARDS
========================================= */

const projectsGrid = document.getElementById("projectsGrid");

const renderProjects = () => {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projects.map(project => `
    <article class="project-card reveal">

      <div class="project-thumb">
        <img
          src="${project.thumb}"
          alt="${project.title} project preview"
          loading="lazy">
      </div>

      <div class="project-body">

        <div class="project-top">
          <h3 class="project-title">${project.title}</h3>

          <div class="project-badges">
            ${project.featured
              ? `<span class="project-badge">Top Project</span>`
              : ""}
            <span class="project-category">${project.category}</span>
          </div>
        </div>

        <p class="project-desc">${project.description}</p>

        <div class="project-tags">
          ${project.technologies.map(technology =>
            `<span class="tag">${technology}</span>`
          ).join("")}
        </div>

        <div class="project-actions">

          <a
            class="project-cta"
            href="${project.href}">
            View Project Details →
          </a>

          ${project.demo
            ? `<a
                class="project-demo"
                href="${project.demo}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open ${project.title} live demo in a new tab">
                View Live Demo ↗
              </a>`
            : ""}

        </div>

      </div>
    </article>
  `).join("");
};

renderProjects();


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

const setMobileNav = (open) => {
  if (!menuBtn || !mobileNav) return;

  menuBtn.setAttribute("aria-expanded", String(open));
  mobileNav.hidden = !open;
};

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    setMobileNav(mobileNav.hidden);
  });

  document.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", () => {
      setMobileNav(false);
    });
  });
}


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const navLinks = [...document.querySelectorAll(".nav-link")];

const sections = ["home", "projects", "about", "contact"]
  .map(id => document.getElementById(id))
  .filter(Boolean);

const setActiveLink = (id) => {
  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${id}`
    );
  });
};

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, {
    rootMargin: "-45% 0px -45% 0px",
    threshold: 0.01
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  reveals.forEach(element => {
    element.classList.add("visible");
  });
}


/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   SOCIAL LINKS
========================================= */

document.querySelectorAll(".social-link").forEach(link => {
  const label = link.textContent.trim();

  if (label === "LinkedIn") {
    link.href = PROFILE_LINKS.linkedin;
  }

  if (label === "GitHub") {
    link.href = PROFILE_LINKS.github;
  }
});

