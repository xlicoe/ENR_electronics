/**
 * ============================================================================
 * FULL-SITE INSTANT SEARCH ENGINE & MODAL CONTROLLER
 * ============================================================================
 * Indexes all course pages, policies, 16-week schedule entries, lecture files,
 * assignments, 11+ lab modules (including parts, pre-lab Qs, and checkpoints),
 * IC datasheets, and simulation tools. Zero external dependencies.
 * ============================================================================
 */

(function () {
  window.OCW = window.OCW || {};

  let index = [];
  let activeCategory = "all";
  let selectedIndex = 0;
  let currentMatches = [];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripTags(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function buildIndex() {
    const cfg = window.COURSE_CONFIG;
    const labs = window.LABS_DATA || [];
    const items = [];

    // 1. Core Pages & Policies
    items.push({
      id: "page-syllabus",
      category: "Policies",
      title: "Course Syllabus, Grading & Lab Notebook Rules",
      subtitle: `${cfg.course.number} • ${cfg.course.term}`,
      text: [
        cfg.course.title,
        cfg.course.prerequisites,
        cfg.course.meetingSchedule.lecture,
        cfg.course.meetingSchedule.lab,
        ...cfg.syllabus.grading.map((g) => `${g.component} ${g.weight} ${g.details}`),
        ...cfg.syllabus.labNotebookRules
      ].join(" "),
      route: "#/syllabus"
    });

    items.push({
      id: "page-ai-policy",
      category: "Policies",
      title: cfg.syllabus.aiPolicy.title,
      subtitle: "Syllabus • Academic Integrity & Validation",
      text: [
        cfg.syllabus.aiPolicy.title,
        ...cfg.syllabus.aiPolicy.principles,
        cfg.syllabus.aiPolicy.labNote
      ].join(" "),
      route: "#/syllabus"
    });

    items.push({
      id: "page-instructor",
      category: "Policies",
      title: `Instructor & Office Hours: ${cfg.instructor.name}`,
      subtitle: `${cfg.instructor.office} • ${cfg.instructor.email}`,
      text: `${cfg.instructor.name} ${cfg.instructor.email} ${cfg.instructor.office} ${cfg.instructor.officeHours} book meeting appointment`,
      route: "#/syllabus"
    });

    items.push({
      id: "page-download",
      category: "Files",
      title: "Download Course — Complete Resource Inventory",
      subtitle: "MIT OCW Style Categorized Downloads & Manifest",
      text: "download course zip pdf slides labs assignments pre-labs colab notebooks datasheets manifest print",
      route: "#/download"
    });

    // 2. Schedule Phases, Weeks & Attached Files
    (cfg.phases || []).forEach((phase) => {
      (phase.weeks || []).forEach((w) => {
        items.push({
          id: `week-${w.week}`,
          category: "Schedule",
          title: `Week ${w.week}: ${w.title}`,
          subtitle: `${phase.title.split(":")[0]} • ${w.reading}`,
          text: `${w.title} ${w.reading} ${w.labLabel || ""} ${w.milestone ? w.milestone.label : ""} ${phase.title} ${phase.summary}`,
          route: "#/calendar"
        });

        (w.resources || []).forEach((res, idx) => {
          const isAssignment = ["assignment", "quiz", "exam", "project", "prelab"].includes(res.category);
          items.push({
            id: `res-w${w.week}-${idx}`,
            category: "Files",
            title: res.title,
            subtitle: `Week ${w.week} • ${res.type.toUpperCase()} • ${res.status === "published" ? "Available" : "Upcoming"}`,
            text: `${res.title} week ${w.week} ${w.title} ${res.category} ${res.type} ${res.href}`,
            route: isAssignment ? "#/assignments" : "#/lectures"
          });
        });
      });
    });

    // 3. Interactive Lab Modules (including equipment, pre-lab Qs, steps, checkpoints)
    labs.forEach((lab) => {
      const equipText = (lab.equipment || []).map((e) => e.item).join(" ");
      const prelabText = (lab.prelab || []).map((p) => `${p.question} ${p.hint}`).join(" ");
      const stepText = (lab.steps || []).map((s) => `${s.title} ${s.instruction} ${s.checkpoint}`).join(" ");

      items.push({
        id: `lab-${lab.id}`,
        category: "Labs",
        title: `${lab.number}: ${lab.title}`,
        subtitle: `Week ${lab.week} • ${lab.meyerChapter} • ${lab.duration}`,
        text: `${lab.summary} ${stripTags(lab.theoryHtml)} ${(lab.objectives || []).join(" ")} ${equipText} ${prelabText} ${stepText}`,
        route: `#/labs/${lab.id}`
      });
    });

    // 4. Component Datasheets
    (cfg.datasheets || []).forEach((ds) => {
      items.push({
        id: `ds-${ds.id}`,
        category: "Datasheets",
        title: `${ds.part} — ${ds.name}`,
        subtitle: `${ds.category} • ${ds.package} • Used in ${(ds.labs || []).join(", ")}`,
        text: `${ds.part} ${ds.name} ${ds.category} ${ds.package} ${ds.specs} ${ds.pinout} ${(ds.labs || []).join(" ")}`,
        route: `#/resources?highlight=${encodeURIComponent(ds.id)}`
      });
    });

    // 5. Equipment Manuals & External Curated Resources
    (cfg.equipmentManuals || []).forEach((m, idx) => {
      items.push({
        id: `manual-${idx}`,
        category: "Datasheets",
        title: m.title,
        subtitle: `${m.category} • ${m.size}`,
        text: `${m.title} ${m.category} oscilloscope function generator multimeter resistor color code`,
        route: "#/resources"
      });
    });

    (cfg.externalResources || []).forEach((group) => {
      (group.items || []).forEach((item, idx) => {
        items.push({
          id: `ext-${group.group}-${idx}`,
          category: "Datasheets",
          title: item.title,
          subtitle: `${group.group} • ${item.type}`,
          text: `${item.title} ${item.description} ${item.type} ${group.group}`,
          route: "#/resources"
        });
      });
    });

    index = items;
  }

  function highlightText(text, terms) {
    let safe = escapeHtml(text);
    if (!terms.length) return safe;
    terms.forEach((term) => {
      if (!term) return;
      const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escapedTerm})`, "gi");
      safe = safe.replace(re, "<mark>$1</mark>");
    });
    return safe;
  }

  function makeSnippet(text, terms) {
    const clean = String(text || "");
    if (!terms.length) return clean.slice(0, 145) + (clean.length > 145 ? "…" : "");
    const lower = clean.toLowerCase();
    let bestPos = -1;
    for (const term of terms) {
      const pos = lower.indexOf(term.toLowerCase());
      if (pos !== -1 && (bestPos === -1 || pos < bestPos)) {
        bestPos = pos;
      }
    }
    if (bestPos === -1) {
      return clean.slice(0, 145) + (clean.length > 145 ? "…" : "");
    }
    const start = Math.max(0, bestPos - 48);
    const end = Math.min(clean.length, start + 155);
    return (start > 0 ? "…" : "") + clean.slice(start, end).trim() + (end < clean.length ? "…" : "");
  }

  function queryIndex(rawQuery, category) {
    const q = String(rawQuery || "").trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);

    const pool = category && category !== "all"
      ? index.filter((item) => item.category.toLowerCase() === category.toLowerCase())
      : index;

    if (!terms.length) {
      return pool.slice(0, 14).map((item) => ({ item, score: 1, terms: [] }));
    }

    const scored = [];
    pool.forEach((item) => {
      const titleLower = item.title.toLowerCase();
      const subLower = item.subtitle.toLowerCase();
      const bodyLower = item.text.toLowerCase();
      const combined = `${titleLower} ${subLower} ${bodyLower}`;

      // Require all search terms to match somewhere
      const allMatch = terms.every((t) => combined.includes(t));
      if (!allMatch) return;

      let score = 0;
      terms.forEach((t) => {
        if (titleLower.includes(t)) score += 10;
        if (titleLower.startsWith(t)) score += 5;
        if (subLower.includes(t)) score += 4;
        if (bodyLower.includes(t)) score += 2;
      });
      scored.push({ item, score, terms });
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 25);
  }

  function renderResults() {
    const container = document.getElementById("search-modal-results");
    const countEl = document.getElementById("search-result-count");
    const input = document.getElementById("search-modal-input");
    if (!container || !input) return;

    const query = input.value;
    currentMatches = queryIndex(query, activeCategory);
    selectedIndex = 0;

    if (countEl) {
      countEl.textContent = query.trim()
        ? `${currentMatches.length} result${currentMatches.length === 1 ? "" : "s"}`
        : `Showing quick jump items (${index.length} indexed entries)`;
    }

    if (!currentMatches.length) {
      container.innerHTML = `
        <div style="padding: 2rem 1.25rem; text-align: center; color: #5f666d;">
          <p style="margin: 0 0 0.35rem; font-weight: 600; color: #1f2328;">No matching course materials found for "${escapeHtml(query)}"</p>
          <p style="margin: 0; font-size: 0.85rem;">Try searching for a lab topic (e.g., <code>Bode</code>, <code>Schmitt</code>, <code>Thévenin</code>), component (<code>TL082</code>, <code>2N3904</code>, <code>74HC00</code>), or policy (<code>AI Policy</code>).</p>
        </div>
      `;
      return;
    }

    container.innerHTML = currentMatches
      .map(({ item, terms }, idx) => {
        const badgeClass =
          item.category === "Labs"
            ? "ocw-badge-red"
            : item.category === "Datasheets"
              ? "ocw-badge-green"
              : item.category === "Policies"
                ? "ocw-badge-gray"
                : "ocw-badge-blue";
        const snippet = makeSnippet(item.text, terms);
        return `
          <a href="${escapeHtml(item.route)}"
             class="search-result-item ${idx === selectedIndex ? "selected" : ""}"
             data-search-idx="${idx}">
            <div class="search-result-top">
              <span class="search-result-title">${highlightText(item.title, terms)}</span>
              <span class="ocw-badge ${badgeClass}">${escapeHtml(item.category)}</span>
            </div>
            <div style="font-size: 0.78rem; color: #5f666d;">${highlightText(item.subtitle, terms)}</div>
            <div class="search-result-snippet">${highlightText(snippet, terms)}</div>
          </a>
        `;
      })
      .join("");
  }

  function updateSelection(newIndex) {
    const container = document.getElementById("search-modal-results");
    if (!container || !currentMatches.length) return;
    selectedIndex = (newIndex + currentMatches.length) % currentMatches.length;
    const rows = container.querySelectorAll(".search-result-item");
    rows.forEach((row, i) => {
      row.classList.toggle("selected", i === selectedIndex);
      if (i === selectedIndex) {
        row.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function openModal(initialQuery) {
    const backdrop = document.getElementById("search-modal-backdrop");
    const input = document.getElementById("search-modal-input");
    if (!backdrop || !input) return;

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (typeof initialQuery === "string") {
      input.value = initialQuery;
    }
    renderResults();
    window.setTimeout(() => {
      input.focus();
      input.select();
    }, 20);
  }

  function closeModal() {
    const backdrop = document.getElementById("search-modal-backdrop");
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function initSearch() {
    buildIndex();

    const backdrop = document.getElementById("search-modal-backdrop");
    const input = document.getElementById("search-modal-input");
    const closeBtn = document.getElementById("search-modal-close");
    const filterWrap = document.getElementById("search-modal-filters");
    const resultsEl = document.getElementById("search-modal-results");

    if (input) {
      input.addEventListener("input", renderResults);
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          updateSelection(selectedIndex + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          updateSelection(selectedIndex - 1);
        } else if (e.key === "Enter" && currentMatches[selectedIndex]) {
          e.preventDefault();
          const targetRoute = currentMatches[selectedIndex].item.route;
          closeModal();
          window.location.hash = targetRoute;
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-search-cat]");
        if (!btn) return;
        activeCategory = btn.dataset.searchCat;
        filterWrap.querySelectorAll("[data-search-cat]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderResults();
      });
    }

    if (resultsEl) {
      resultsEl.addEventListener("click", (e) => {
        const link = e.target.closest(".search-result-item");
        if (link) {
          closeModal();
        }
      });
    }

    // Global keyboard shortcuts: Cmd/Ctrl + K or "/" opens search; Esc closes
    document.addEventListener("keydown", (e) => {
      const isBackdropOpen = backdrop && !backdrop.hidden;
      if (e.key === "Escape" && isBackdropOpen) {
        e.preventDefault();
        closeModal();
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isBackdropOpen) closeModal();
        else openModal();
        return;
      }

      const tag = (document.activeElement && document.activeElement.tagName) || "";
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(tag);
      if (e.key === "/" && !isTyping && !isBackdropOpen) {
        e.preventDefault();
        openModal();
      }
    });
  }

  window.OCW.search = {
    init: initSearch,
    open: openModal,
    close: closeModal,
    query: queryIndex
  };
})();
