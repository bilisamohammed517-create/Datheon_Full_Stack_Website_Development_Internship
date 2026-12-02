document.addEventListener("DOMContentLoaded", () => {
  // 1. Footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Dark / light theme toggle (saved in localStorage)
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("bilisa-theme", isDark ? "dark" : "light"); } catch (e) {}
    showToast(isDark ? "Dark mode enabled" : "Light mode enabled");
  });

  // 3. Mobile hamburger menu
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const hamburgerOpen = document.getElementById("hamburger-open");
  const hamburgerClose = document.getElementById("hamburger-close");

  function toggleMobileMenu(forceClose = false) {
    const shouldOpen = forceClose ? false : mobileDrawer.classList.contains("hidden");
    mobileDrawer.classList.toggle("hidden", !shouldOpen);
    hamburgerOpen.classList.toggle("hidden", shouldOpen);
    hamburgerClose.classList.toggle("hidden", !shouldOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(shouldOpen));
  }
  mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  document.querySelectorAll(".mobile-nav-link").forEach((link) =>
    link.addEventListener("click", () => toggleMobileMenu(true))
  );

  // 4. Featured projects + case study modal
  const projectsData = [
    {
      id: "attendance-tracker",
      category: "Classroom Utility • Web App",
      title: "Classroom Attendance & Analytics Tracker",
      summary: "A fast, keyboard-friendly attendance and participation tracker built for teachers, featuring a custom spinning-atom CSS loader and instant offline CSV exports.",
      tags: ["HTML5", "CSS3 Animations", "JavaScript ES6+", "LocalStorage"],
      repoUrl: "https://github.com/bilisamohammed517-create",
      problem: "Manual paper roll-calls consume valuable instructional minutes each period and make it difficult for teachers to spot multi-week attendance trends quickly.",
      architecture: "Single-page vanilla JavaScript architecture backed by browser LocalStorage with structured JSON snapshots, custom keyframe SVG animations, and zero external runtime dependencies.",
      features: [
        "One-click and keyboard-shortcut attendance marking (Present, Late, Excused)",
        "Custom hardware-accelerated spinning atom SVG/CSS loading indicator",
        "Automated weekly attendance percentage summaries and one-click CSV report download",
        "100% offline operation with automatic local state recovery",
      ],
      takeaway: "Designing around real teacher workflows proved that shaving two seconds off each interaction matters far more than complex visual bloat.",
    },
    {
      id: "offline-study-hub",
      category: "Offline-First • EdTech",
      title: "Offline-First Student Study & Schedule Hub",
      summary: "A zero-bandwidth study planner and flash-review organizer engineered for classmates who face intermittent mobile data and limited textbook availability.",
      tags: ["Offline-First", "JavaScript ES6+", "CSS Grid", "JSON Sync"],
      repoUrl: "https://github.com/bilisamohammed517-create",
      problem: "Cloud-based student planners fail to load or sync when mobile internet is unavailable or expensive, leaving students without access to revision schedules.",
      architecture: "Lightweight sub-35KB client-side application utilizing LocalStorage persistence, compact JSON import/export via shareable text snippets, and responsive mobile-first CSS Grid.",
      features: [
        "Instant cold-start load with zero network requests required after first visit",
        "Spaced-repetition exam countdowns and daily problem-set checklists",
        "Peer-to-peer timetable sharing via compact, copyable JSON strings",
        "High-contrast light and dark themes optimized for low-glare evening study",
      ],
      takeaway: "Treating offline capability as the baseline rather than an afterthought creates dramatically faster, more reliable software for everyone.",
    },
    {
      id: "math-visualizer",
      category: "Computational Math • Simulation",
      title: "Algorithmic Math & Calculus Visualizer",
      summary: "An interactive browser laboratory for exploring Riemann sums, Taylor series approximations, recursive sequences, and sorting algorithm step counts.",
      tags: ["Python", "JavaScript ES6+", "HTML5 Canvas", "Numerical Methods"],
      repoUrl: "https://github.com/bilisamohammed517-create",
      problem: "Static chalkboard diagrams make it challenging for students to build intuition for how limits, series convergence, and algorithm time complexity behave dynamically.",
      architecture: "HTML5 Canvas rendering engine paired with pure mathematical functions prototyped in Python and ported to modular ES6+ JavaScript for 60fps parameter scrubbing.",
      features: [
        "Real-time sliders for partition count (n) in Riemann sums and Taylor polynomial degrees",
        "Side-by-side operation counters comparing O(n²) vs. O(n log n) sorting algorithms",
        "Step-by-step trace mode for peer tutoring and classroom demonstrations",
        "Responsive canvas scaling across mobile phones and classroom projectors",
      ],
      takeaway: "Visualizing how error bounds shrink as n increases bridges the gap between symbolic formulas and genuine mathematical intuition.",
    },
    {
      id: "volunteer-portal",
      category: "Community Impact • Static Web",
      title: "Community Conservation & Orphanage Volunteer Portal",
      summary: "A fast-loading static coordination hub helping school clubs organize tree-planting drives, orphanage supply collections, and student volunteer shifts.",
      tags: ["Semantic HTML5", "TailwindCSS", "Accessibility", "GitHub Pages"],
      repoUrl: "https://github.com/bilisamohammed517-create",
      problem: "School club volunteer drives relied on scattered word-of-mouth announcements, leading to overlapping shift sign-ups and unclear supply lists.",
      architecture: "Static-first semantic HTML5 and CSS architecture hosted on GitHub Pages with ultra-low page weight, accessible forms, and printable shift rosters.",
      features: [
        "Clear event schedules and needed-item checklists for orphanage and conservation drives",
        "Mobile-first layout accessible on entry-level smartphones over 2G/3G networks",
        "Printable volunteer shift schedules for club coordinators",
        "Semantic landmarks and ARIA labels for screen-reader accessibility",
      ],
      takeaway: "Simple, well-structured static web tools can multiply the impact of grassroots student service organizations.",
    },
  ];

  const projectsGrid = document.getElementById("projects-grid");
  const arrowSvg = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>';
  const linkSvg = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>';

  projectsData.forEach((project) => {
    const card = document.createElement("article");
    card.className = "surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between";
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="font-mono-code text-xs text-emerald-500 font-medium">${project.category}</span>
        </div>
        <h3 class="text-lg sm:text-xl font-bold text-main tracking-tight">${project.title}</h3>
        <p class="text-sm text-sub mt-2.5 leading-relaxed">${project.summary}</p>
        <div class="flex flex-wrap gap-2 mt-4">
          ${project.tags.map((tag) => `<span class="font-mono-code text-[11px] px-2.5 py-1 rounded-md surface-subtle text-sub">${tag}</span>`).join("")}
        </div>
      </div>
      <div class="pt-6 mt-6 border-t border-theme flex items-center justify-between gap-3">
        <button type="button" data-case-study="${project.id}" class="px-4 py-2 rounded-xl text-xs font-semibold btn-primary inline-flex items-center gap-1.5 cursor-pointer">
          <span>View Case Study</span>${arrowSvg}
        </button>
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono-code text-dim hover:text-main transition-colors inline-flex items-center gap-1">
          <span>Code</span>${linkSvg}
        </a>
      </div>`;
    projectsGrid.appendChild(card);
  });

  const projectModal = document.getElementById("project-modal");

  function openProjectModal(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project) return;
    document.getElementById("modal-project-category").textContent = project.category;
    document.getElementById("modal-project-title").textContent = project.title;
    document.getElementById("modal-project-problem").textContent = project.problem;
    document.getElementById("modal-project-architecture").textContent = project.architecture;
    document.getElementById("modal-project-takeaway").textContent = project.takeaway;
    document.getElementById("modal-project-repo").href = project.repoUrl;
    document.getElementById("modal-project-tags").innerHTML = project.tags
      .map((t) => `<span class="font-mono-code text-xs px-2.5 py-1 rounded-md badge-brand">${t}</span>`).join("");
    document.getElementById("modal-project-features").innerHTML = project.features
      .map((f) => `<li>${f}</li>`).join("");
    projectModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeProjectModal() {
    projectModal.classList.remove("active");
    document.body.style.overflow = "";
  }

  projectsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-case-study]");
    if (btn) openProjectModal(btn.getAttribute("data-case-study"));
  });
  document.getElementById("close-project-modal").addEventListener("click", closeProjectModal);
  document.getElementById("modal-project-done").addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => { if (e.target === projectModal) closeProjectModal(); });

  // 5. Resume modal + print
  const resumeModal = document.getElementById("resume-modal");
  function openResumeModal() {
    toggleMobileMenu(true);
    resumeModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeResumeModal() {
    resumeModal.classList.remove("active");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-open-resume]").forEach((btn) => btn.addEventListener("click", openResumeModal));
  document.getElementById("close-resume-modal").addEventListener("click", closeResumeModal);
  resumeModal.addEventListener("click", (e) => { if (e.target === resumeModal) closeResumeModal(); });
  document.getElementById("print-resume-btn").addEventListener("click", () => window.print());

  // Escape closes everything
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeResumeModal();
      toggleMobileMenu(true);
    }
  });

  // 6. Copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text").textContent.trim();
  copyEmailBtn.addEventListener("click", () => {
    const tempInput = document.createElement("textarea");
    tempInput.value = emailText;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      copyEmailBtn.textContent = "Copied!";
      showToast("Email address copied to clipboard");
      setTimeout(() => { copyEmailBtn.textContent = "Copy"; }, 2200);
    } catch (err) {
      showToast("Unable to copy automatically");
    } finally {
      document.body.removeChild(tempInput);
    }
  });

  // 7. Contact form validation
  const contactForm = document.getElementById("contact-form");
  const fields = [
    { input: "sender-name", error: "error-name", ok: (v) => v.length >= 2 },
    { input: "sender-email", error: "error-email", ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { input: "sender-subject", error: "error-subject", ok: (v) => v.length >= 2 },
    { input: "sender-message", error: "error-message", ok: (v) => v.length >= 10 },
  ];
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    fields.forEach((f) => {
      const passed = f.ok(document.getElementById(f.input).value.trim());
      document.getElementById(f.error).classList.toggle("hidden", passed);
      if (!passed) valid = false;
    });
    if (!valid) { showToast("Please fix the highlighted fields"); return; }
    showToast(`Thank you, ${document.getElementById("sender-name").value.trim()}! Your message has been recorded.`);
    contactForm.reset();
  });

  // 8. Toast helper
  let toastTimeout;
  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toast-message");
  function showToast(message) {
    toastMsgEl.textContent = message;
    toastEl.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
    toastEl.classList.add("translate-y-0", "opacity-100");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
      toastEl.classList.remove("translate-y-0", "opacity-100");
    }, 3200);
  }
});
