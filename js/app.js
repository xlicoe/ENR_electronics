/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER & HASH ROUTER
 * ============================================================================
 * Handles zero-build hash navigation (#/, #/syllabus, #/calendar, #/lectures,
 * #/labs, #/labs/<id>, #/assignments, #/resources, #/download), left/right
 * sidebars, mobile drawers, and interactive lab/filter events.
 * ============================================================================
 */

(function () {
  window.OCW = window.OCW || {};

  const state = {
    calendarPhase: "all",
    datasheetCategory: "all",
    datasheetQuery: "",
    downloadStatus: "all",
    labsNavExpanded: false
  };

  function parseHash() {
    const raw = (window.location.hash || "#/").replace(/^#/, "");
    const [pathPart, queryPart] = raw.split("?");
    const normalized = pathPart && pathPart.startsWith("/") ? pathPart : `/${pathPart || ""}`;
    const segments = normalized.split("/").filter(Boolean);
    const params = {};
    if (queryPart) {
      queryPart.split("&").forEach((pair) => {
        const [k, v] = pair.split("=");
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }
    return { path: normalized, segments, params };
  }

  function renderNavMarkup(activeRoute, activeLabId, prefix) {
    const labs = window.LABS_DATA || [];
    const esc = window.OCW.esc;
    const chevron = window.OCW.icons.chevronDown;

    const navItems = [
      { id: "home", label: "Course Home", href: "#/" },
      { id: "syllabus", label: "Syllabus", href: "#/syllabus" },
      { id: "calendar", label: "Calendar & Schedule", href: "#/calendar" },
      { id: "lectures", label: "Lecture Notes & Slides", href: "#/lectures" },
      { id: "labs", label: "Labs & Lab Manual", href: "#/labs", hasLabsSub: true },
      { id: "assignments", label: "Assignments & Exams", href: "#/assignments" },
      { id: "resources", label: "Datasheets & Resources", href: "#/resources" },
      { id: "download", label: "Download Course", href: "#/download" }
    ];

    const subId = `${prefix}-labs-subnav`;

    return `
      <ul class="course-nav-list">
        ${navItems
          .map((item) => {
            const isActive = activeRoute === item.id && !activeLabId;
            if (!item.hasLabsSub) {
              return `
                <li class="course-nav-item">
                  <div class="course-nav-row">
                    <a href="${item.href}" class="course-nav-link ${isActive ? "active" : ""}" data-nav-link="1">
                      ${esc(item.label)}
                    </a>
                  </div>
                </li>
              `;
            }

            const expanded = state.labsNavExpanded || activeRoute === "labs";
            return `
              <li class="course-nav-item">
                <div class="course-nav-row">
                  <a href="${item.href}" class="course-nav-link ${isActive ? "active" : ""}" data-nav-link="1">
                    ${esc(item.label)}
                  </a>
                  <button type="button" class="course-nav-toggle"
                          data-toggle-labs-nav="${subId}"
                          aria-expanded="${expanded ? "true" : "false"}"
                          aria-controls="${subId}"
                          aria-label="Toggle lab module list">
                    ${chevron}
                  </button>
                </div>
                <ul id="${subId}" class="course-nav-sublist" ${expanded ? "" : "hidden"}>
                  ${labs
                    .map((lab) => {
                      const p = window.OCW.storage.getLabProgress(lab);
                      const dotClass = p.percent === 100 ? "done" : p.percent > 0 ? "in-progress" : "";
                      const subActive = activeRoute === "labs" && activeLabId === lab.id;
                      return `
                        <li>
                          <a href="#/labs/${esc(lab.id)}" class="course-nav-sublink ${subActive ? "active" : ""}" data-nav-link="1">
                            <span>${esc(lab.number)}: ${esc(lab.shortTitle)}</span>
                            <span class="nav-lab-dot ${dotClass}" title="${p.percent}% completed"></span>
                          </a>
                        </li>
                      `;
                    })
                    .join("")}
                </ul>
              </li>
            `;
          })
          .join("")}
      </ul>
    `;
  }

  function hydrateShell() {
    const cfg = window.COURSE_CONFIG;
    const esc = window.OCW.esc;

    // Document title
    document.title = `${cfg.course.shortCode}: ${cfg.course.title} | ${cfg.siteBrand.institutionFull}`;

    // Brand text
    const brandPrimary = document.getElementById("brand-primary");
    const brandSecondary = document.getElementById("brand-secondary");
    if (brandPrimary) brandPrimary.textContent = cfg.siteBrand.institutionShort;
    if (brandSecondary) {
      const hasSub = Boolean(cfg.siteBrand.portalLabel && cfg.siteBrand.portalLabel.trim());
      brandSecondary.textContent = hasSub ? cfg.siteBrand.portalLabel : "";
      brandSecondary.hidden = !hasSub;
    }

    // Optional custom logo (gracefully falls back to built-in geometric OCW bars if file not present)
    const headerEmblem = document.getElementById("brand-emblem");
    const footerEmblem = document.getElementById("footer-emblem");
    if (cfg.siteBrand.logoPath) {
      const testImg = new Image();
      testImg.onload = function () {
        const imgMarkup = `<img src="${esc(cfg.siteBrand.logoPath)}" alt="${esc(cfg.siteBrand.institutionFull)} logo">`;
        if (headerEmblem) {
          headerEmblem.classList.add("has-logo");
          headerEmblem.innerHTML = imgMarkup;
        }
        if (footerEmblem) {
          footerEmblem.classList.add("has-logo");
          footerEmblem.style.border = "1px solid #d4d8dd";
          footerEmblem.innerHTML = imgMarkup;
        }
      };
      testImg.src = cfg.siteBrand.logoPath;
    }

    // Banner fields
    const metaEl = document.getElementById("banner-meta");
    const titleEl = document.getElementById("banner-title-link");
    const subEl = document.getElementById("banner-subtitle");
    const moodleHeader = document.getElementById("header-moodle-link");
    const bannerMoodle = document.getElementById("banner-moodle-btn");

    if (metaEl) {
      metaEl.innerHTML = `
        <span>${esc(cfg.course.number)}</span>
        <span class="ocw-meta-sep">|</span>
        <span>${esc(cfg.course.term)}</span>
        <span class="ocw-meta-sep">|</span>
        <span>${esc(cfg.course.level)}</span>
      `;
    }
    if (titleEl) titleEl.textContent = cfg.course.title;
    if (subEl) subEl.textContent = `${cfg.siteBrand.department}, ${cfg.siteBrand.institutionFull} • Based on Curtis A. Meyer's Basic Electronics & Lab Manual`;
    if (moodleHeader) moodleHeader.href = cfg.course.moodlePortal.href;
    if (bannerMoodle) bannerMoodle.href = cfg.course.moodlePortal.href;

    // Footer
    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      footerCopy.textContent = `© ${cfg.siteBrand.copyrightYear} ${cfg.siteBrand.department}, ${cfg.siteBrand.institutionFull}. Courseware UX inspired by MIT OpenCourseWare.`;
    }
  }

  function updateSidebars(routeName, labId) {
    const desktopNav = document.getElementById("desktop-course-nav");
    const mobileNav = document.getElementById("mobile-course-nav-body");
    const rightSidebar = document.getElementById("right-sidebar");
    const mobileInfoBody = document.getElementById("mobile-info-drawer-body");

    if (desktopNav) desktopNav.innerHTML = renderNavMarkup(routeName, labId, "desktop");
    if (mobileNav) mobileNav.innerHTML = renderNavMarkup(routeName, labId, "mobile");

    const isHome = routeName === "home";
    const rightHtml = window.OCW.renderers.rightSidebar(isHome);
    if (rightSidebar) {
      rightSidebar.innerHTML = rightHtml;
      rightSidebar.classList.toggle("inner-page-sidebar", !isHome);
    }
    if (mobileInfoBody) {
      mobileInfoBody.innerHTML = window.OCW.renderers.rightSidebar(false);
    }
  }

  function renderCurrentRoute(preserveScroll) {
    const { segments, params } = parseHash();
    const first = (segments[0] || "").toLowerCase();
    const second = segments[1] || "";
    const mainEl = document.getElementById("course-main-panel");
    if (!mainEl) return;

    let routeName = "home";
    let labId = null;
    let html = "";

    if (!first || first === "home") {
      routeName = "home";
      html = window.OCW.renderers.home();
    } else if (first === "syllabus") {
      routeName = "syllabus";
      html = window.OCW.renderers.syllabus();
    } else if (first === "calendar") {
      routeName = "calendar";
      html = window.OCW.renderers.calendar({ phase: state.calendarPhase });
    } else if (first === "lectures") {
      routeName = "lectures";
      html = window.OCW.renderers.lectures();
    } else if (first === "labs") {
      routeName = "labs";
      if (second) {
        labId = second;
        html = window.OCW.renderers.labDetail(labId);
      } else {
        html = window.OCW.renderers.labsIndex();
      }
    } else if (first === "assignments") {
      routeName = "assignments";
      html = window.OCW.renderers.assignments();
    } else if (first === "resources") {
      routeName = "resources";
      if (params.highlight) {
        state.datasheetCategory = "all";
        state.datasheetQuery = "";
      }
      html = window.OCW.renderers.resources({
        category: state.datasheetCategory,
        query: state.datasheetQuery,
        highlight: params.highlight || ""
      });
    } else if (first === "download") {
      routeName = "download";
      html = window.OCW.renderers.download({ status: state.downloadStatus });
    } else {
      routeName = "home";
      html = window.OCW.renderers.home();
    }

    mainEl.innerHTML = html;
    updateSidebars(routeName, labId);

    // Highlighted datasheet smooth scroll
    if (routeName === "resources" && params.highlight) {
      const targetCard = document.getElementById(`ds-card-${params.highlight}`);
      if (targetCard) {
        window.setTimeout(() => {
          targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      }
    } else if (!preserveScroll) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function exportCourseManifest() {
    const cfg = window.COURSE_CONFIG;
    const labs = window.LABS_DATA || [];
    const manifest = {
      exportedAt: new Date().toISOString(),
      course: {
        number: cfg.course.number,
        title: cfg.course.title,
        term: cfg.course.term,
        instructor: cfg.instructor.name,
        institution: cfg.siteBrand.institutionFull
      },
      labs: labs.map((l) => ({
        id: l.id,
        number: l.number,
        title: l.title,
        week: l.week,
        meyerChapter: l.meyerChapter,
        manualPdf: l.manualPdf
      })),
      phases: cfg.phases,
      datasheets: cfg.datasheets
    };

    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cfg.course.shortCode.replace(/\s+/g, "_")}_course_manifest.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Mobile Drawers
  function openDrawer(drawerId) {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById(drawerId);
    if (!backdrop || !drawer) return;
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllDrawers() {
    const backdrop = document.getElementById("drawer-backdrop");
    const leftDrawer = document.getElementById("mobile-nav-drawer");
    const rightDrawer = document.getElementById("mobile-info-drawer");
    if (backdrop) backdrop.hidden = true;
    if (leftDrawer) leftDrawer.hidden = true;
    if (rightDrawer) rightDrawer.hidden = true;
    document.body.style.overflow = "";
  }

  function bindGlobalEvents() {
    // Search triggers
    document.querySelectorAll("[data-open-search]").forEach((btn) => {
      btn.addEventListener("click", () => window.OCW.search.open());
    });

    // Mobile drawer controls
    const menuBtn = document.getElementById("mobile-menu-btn");
    const infoBtn = document.getElementById("mobile-info-btn");
    const drawerBackdrop = document.getElementById("drawer-backdrop");

    if (menuBtn) menuBtn.addEventListener("click", () => openDrawer("mobile-nav-drawer"));
    if (infoBtn) infoBtn.addEventListener("click", () => openDrawer("mobile-info-drawer"));
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeAllDrawers);
    document.querySelectorAll("[data-close-drawer]").forEach((btn) => {
      btn.addEventListener("click", closeAllDrawers);
    });

    // Delegated click handler across dynamic views & nav
    document.addEventListener("click", (e) => {
      // Close mobile drawer when clicking a nav link inside it
      if (e.target.closest("#mobile-nav-drawer [data-nav-link]")) {
        closeAllDrawers();
      }

      // Left nav Labs accordion toggle
      const labsToggle = e.target.closest("[data-toggle-labs-nav]");
      if (labsToggle) {
        const targetId = labsToggle.dataset.toggleLabsNav;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const isOpen = !targetEl.hidden;
          targetEl.hidden = isOpen;
          labsToggle.setAttribute("aria-expanded", String(!isOpen));
          state.labsNavExpanded = !isOpen;
        }
        return;
      }

      // Home Course Description Show more / Show less
      const descBtn = e.target.closest("#toggle-course-desc");
      if (descBtn) {
        const ext = document.getElementById("home-desc-extended");
        if (ext) {
          const opening = ext.hidden;
          ext.hidden = !opening;
          descBtn.textContent = opening ? "Show less" : "Show more";
          descBtn.setAttribute("aria-expanded", String(opening));
        }
        return;
      }

      // Generic collapsible target toggle (Topics tree & Download Course drawers)
      const toggleBtn = e.target.closest("[data-toggle-target]");
      if (toggleBtn) {
        const target = document.getElementById(toggleBtn.dataset.toggleTarget);
        if (target) {
          const nextHidden = !target.hidden;
          target.hidden = nextHidden;
          toggleBtn.setAttribute("aria-expanded", String(!nextHidden));
        }
        return;
      }

      // Pre-Lab Concept Hint toggle
      const hintBtn = e.target.closest("[data-toggle-hint]");
      if (hintBtn) {
        const hintEl = document.getElementById(hintBtn.dataset.toggleHint);
        if (hintEl) {
          const opening = hintEl.hidden;
          hintEl.hidden = !opening;
          hintBtn.textContent = opening ? "Hide Concept Hint" : "Show Concept Hint / Sanity Check";
          hintBtn.setAttribute("aria-expanded", String(opening));
        }
        return;
      }

      // Calendar Phase Filter
      const calTab = e.target.closest("[data-cal-phase]");
      if (calTab) {
        state.calendarPhase = calTab.dataset.calPhase;
        renderCurrentRoute(true);
        return;
      }

      // Datasheet Category Filter
      const dsTab = e.target.closest("[data-ds-cat]");
      if (dsTab) {
        state.datasheetCategory = dsTab.dataset.dsCat;
        renderCurrentRoute(true);
        return;
      }

      // Download Course Status Filter
      const dlTab = e.target.closest("[data-dl-status]");
      if (dlTab) {
        state.downloadStatus = dlTab.dataset.dlStatus;
        renderCurrentRoute(true);
        return;
      }

      // Action buttons
      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.action;
        if (action === "print-page") {
          window.print();
        } else if (action === "export-manifest") {
          exportCourseManifest();
        } else if (action === "reset-lab") {
          const id = actionBtn.dataset.labId;
          if (id && window.confirm("Reset all checkboxes and local bench notes for this lab module?")) {
            window.OCW.storage.resetLab(id);
            renderCurrentRoute(true);
          }
        } else if (action === "expand-all-dl" || action === "collapse-all-dl") {
          const expand = action === "expand-all-dl";
          document.querySelectorAll(".resource-group-toggle").forEach((btn) => {
            const list = document.getElementById(btn.dataset.toggleTarget);
            if (list) list.hidden = !expand;
            btn.setAttribute("aria-expanded", String(expand));
          });
        }
      }
    });

    // Delegated change handler for Interactive Lab Checkboxes
    document.addEventListener("change", (e) => {
      const cb = e.target.closest('input[type="checkbox"][data-lab-check]');
      if (!cb) return;
      const labId = cb.dataset.labId;
      const group = cb.dataset.group;
      const itemId = cb.dataset.itemId;
      window.OCW.storage.setChecked(labId, group, itemId, cb.checked);

      // Update immediate wrapper styling without resetting scroll or hints
      const card = cb.closest(".check-item, .prelab-card, .step-card");
      if (card) card.classList.toggle("checked", cb.checked);

      // Live-update module progress bar, sidebar progress, and left-nav status dots
      const lab = (window.LABS_DATA || []).find((l) => l.id === labId);
      if (lab) {
        const p = window.OCW.storage.getLabProgress(lab);
        const textEl = document.getElementById("lab-progress-text");
        const barEl = document.getElementById("lab-progress-bar");
        if (textEl) textEl.textContent = `${p.completed} / ${p.total} checked (${p.percent}%)`;
        if (barEl) {
          barEl.style.width = `${p.percent}%`;
          barEl.classList.toggle("complete", p.percent === 100);
        }
      }

      const overall = window.OCW.storage.getOverallLabProgress(window.LABS_DATA || []);
      const sidePct = document.getElementById("sidebar-overall-pct");
      const sideBar = document.getElementById("sidebar-overall-bar");
      if (sidePct) sidePct.textContent = `${overall.percent}%`;
      if (sideBar) {
        sideBar.style.width = `${overall.percent}%`;
        sideBar.classList.toggle("complete", overall.percent === 100);
      }

      // Refresh left nav dots
      const { segments } = parseHash();
      const desktopNav = document.getElementById("desktop-course-nav");
      const mobileNav = document.getElementById("mobile-course-nav-body");
      if (desktopNav) desktopNav.innerHTML = renderNavMarkup(segments[0] || "home", segments[1] || null, "desktop");
      if (mobileNav) mobileNav.innerHTML = renderNavMarkup(segments[0] || "home", segments[1] || null, "mobile");
    });

    // Delegated input handler for Lab Scratchpad & Datasheet Filter
    document.addEventListener("input", (e) => {
      const noteEl = e.target.closest("textarea[data-lab-note]");
      if (noteEl) {
        window.OCW.storage.setNote(noteEl.dataset.labNote, noteEl.value);
        const statusEl = document.getElementById("scratchpad-saved-status");
        if (statusEl) {
          statusEl.textContent = "Saved just now";
        }
        return;
      }

      if (e.target && e.target.id === "datasheet-filter-input") {
        const pos = e.target.selectionStart;
        state.datasheetQuery = e.target.value;
        renderCurrentRoute(true);
        const refocused = document.getElementById("datasheet-filter-input");
        if (refocused) {
          refocused.focus();
          try {
            refocused.setSelectionRange(pos, pos);
          } catch (_err) {}
        }
      }
    });

    window.addEventListener("hashchange", () => renderCurrentRoute(false));
  }

  function boot() {
    hydrateShell();
    window.OCW.search.init();
    bindGlobalEvents();
    renderCurrentRoute(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
