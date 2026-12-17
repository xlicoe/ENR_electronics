/**
 * ============================================================================
 * VIEW RENDERERS — MIT OPENCOURSEWARE (course_v2) UX
 * ============================================================================
 * Pure JavaScript HTML renderers for all course sections and sidebars.
 * All external/untrusted strings are escaped via `esc()`.
 * ============================================================================
 */

(function () {
  window.OCW = window.OCW || {};

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Crisp inline SVG icon library (works 100% offline, zero icon font FOUT)
  const ICONS = {
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    chevronDown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
    slides: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    lab: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.5 14h7"/></svg>`,
    assignment: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    exam: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    chip: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    print: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    calendar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    pen: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
  };

  function renderBreadcrumbs(trail) {
    const parts = trail.map((item, idx) => {
      const isLast = idx === trail.length - 1;
      if (isLast || !item.href) {
        return `<span aria-current="page">${esc(item.label)}</span>`;
      }
      return `<a href="${esc(item.href)}">${esc(item.label)}</a>`;
    });
    return `<nav class="ocw-breadcrumbs" aria-label="Breadcrumb">${parts.join('<span aria-hidden="true">›</span>')}</nav>`;
  }

  function renderResourceChip(res) {
    const icon =
      res.type === "ipynb"
        ? ICONS.code
        : res.category === "slides"
          ? ICONS.slides
          : res.category === "prelab"
            ? ICONS.lab
            : ICONS.assignment;
    if (res.status !== "published") {
      return `
        <span class="resource-chip upcoming" title="Will be posted during this week of the semester">
          ${icon}
          <span>${esc(res.title)}</span>
          <span style="font-size: 0.7rem; opacity: 0.85;">(Upcoming)</span>
        </span>
      `;
    }
    const isIpynb = res.type === "ipynb";
    return `
      <a class="resource-chip" href="${esc(res.href)}" ${isIpynb ? "download" : 'target="_blank" rel="noopener"'}
         title="${isIpynb ? "Right-click and Save link as... to download Colab notebook" : "Open or download file"}">
        ${icon}
        <span>${esc(res.title)}</span>
      </a>
    `;
  }

  function renderTopicBranch(nodes, depth) {
    if (!nodes || !nodes.length) return "";
    return `<ul class="${depth === 0 ? "ocw-topic-tree" : ""}">
      ${nodes
        .map((node, i) => {
          const hasChildren = node.children && node.children.length > 0;
          if (!hasChildren) {
            return `<li class="ocw-topic-leaf">${esc(node.name)}</li>`;
          }
          const uid = `topic-${depth}-${i}-${node.name.replace(/\W+/g, "").toLowerCase()}`;
          return `
            <li>
              <div class="ocw-topic-node">
                <button type="button" class="ocw-topic-toggle" data-toggle-target="${uid}" aria-expanded="true" aria-label="Toggle ${esc(node.name)}">
                  ${ICONS.chevronDown}
                </button>
                <strong>${esc(node.name)}</strong>
              </div>
              <div id="${uid}">
                ${renderTopicBranch(node.children, depth + 1)}
              </div>
            </li>
          `;
        })
        .join("")}
    </ul>`;
  }

  // --------------------------------------------------------------------------
  // VIEW 1: COURSE HOME (Signature MIT OCW Home Layout)
  // --------------------------------------------------------------------------
  function renderHome() {
    const cfg = window.COURSE_CONFIG;
    const labs = window.LABS_DATA || [];

    return `
      <section class="ocw-section">
        <h2 class="ocw-section-title">Course Description</h2>
        <div>
          ${cfg.course.summaryShort.map((p) => `<p style="margin: 0 0 0.85rem;">${esc(p)}</p>`).join("")}
          <div id="home-desc-extended" hidden>
            ${cfg.course.summaryExtended.map((p) => `<p style="margin: 0 0 0.85rem;">${esc(p)}</p>`).join("")}
          </div>
          <button type="button" id="toggle-course-desc" class="ocw-text-btn" aria-expanded="false">Show more</button>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Course Info</h2>
        <div class="ocw-course-info-grid">
          <div>
            <div class="ocw-meta-block">
              <div class="ocw-info-label">Instructor</div>
              <div class="ocw-meta-value"><strong>${esc(cfg.instructor.name)}</strong></div>
              <div class="ocw-meta-sub">
                <a href="mailto:${esc(cfg.instructor.email)}">${esc(cfg.instructor.email)}</a> • ${esc(cfg.instructor.office)}
              </div>
              <div class="ocw-meta-sub" style="margin-top: 0.35rem;">
                <a href="${esc(cfg.instructor.bookingUrl)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-neutral ocw-btn-sm">
                  ${ICONS.calendar} ${esc(cfg.instructor.bookingLabel)}
                </a>
              </div>
            </div>

            <div class="ocw-meta-block">
              <div class="ocw-info-label">Departments</div>
              <div class="ocw-meta-value">${esc(cfg.siteBrand.department)}, ${esc(cfg.siteBrand.institutionFull)}</div>
            </div>

            <div class="ocw-meta-block">
              <div class="ocw-info-label">As Taught In</div>
              <div class="ocw-meta-value">${esc(cfg.course.term)} • ${esc(cfg.course.level)}</div>
              <div class="ocw-meta-sub">${esc(cfg.course.meetingSchedule.lecture)}</div>
              <div class="ocw-meta-sub">${esc(cfg.course.meetingSchedule.lab)}</div>
            </div>

            <div class="ocw-meta-block">
              <div class="ocw-info-label">Primary Text &amp; Lab Manual</div>
              <div class="ocw-meta-value">Curtis A. Meyer, <em>Basic Electronics &amp; Lab Manual</em></div>
              <div class="ocw-meta-sub"><a href="#/syllabus">View full textbook &amp; lab notebook policy ›</a></div>
            </div>
          </div>

          <div>
            <div class="ocw-info-label">Topics</div>
            ${renderTopicBranch(cfg.course.topics, 0)}
          </div>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Learning Resource Types</h2>
        <div class="ocw-lrt-grid">
          ${cfg.course.learningResourceTypes
            .map(
              (item) => `
              <a href="${esc(item.route)}" class="ocw-lrt-item">
                ${ICONS[item.icon] || ICONS.book}
                <span>${esc(item.label)}</span>
              </a>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="ocw-section">
        <div class="ocw-section-title">
          <span>Course Progression (4 Phases • ${labs.length} Lab Modules)</span>
          <a href="#/calendar" style="font-size: 0.85rem; font-weight: 600;">Full 16-Week Calendar ›</a>
        </div>
        <div class="phase-glance-grid">
          ${cfg.phases
            .map(
              (phase) => `
              <div class="phase-glance-card">
                <div>
                  <div class="phase-glance-meta">
                    <span>${esc(phase.weeksRange)}</span>
                    <span>${esc(phase.meyerChapters)}</span>
                  </div>
                  <h3 class="phase-glance-title" style="margin-top: 0.35rem;">${esc(phase.title)}</h3>
                  <p class="phase-glance-desc" style="margin-top: 0.3rem;">${esc(phase.summary)}</p>
                </div>
                <div style="display: flex; gap: 0.75rem; font-size: 0.82rem; font-weight: 600; margin-top: 0.35rem;">
                  <a href="#/calendar">View Weeks ›</a>
                  <a href="#/labs">Open Labs ›</a>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 2: SYLLABUS (Policies, Grading, Lab Notebook Rules, AI Policy)
  // --------------------------------------------------------------------------
  function renderSyllabus() {
    const cfg = window.COURSE_CONFIG;
    const ai = cfg.syllabus.aiPolicy;

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Syllabus" }])}
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 0.75rem; margin-bottom: 1rem;">
        <div>
          <h1 class="ocw-page-title">Syllabus</h1>
          <p class="ocw-page-lead" style="margin-bottom: 0;">${esc(cfg.course.number)} — ${esc(cfg.course.title)} (${esc(cfg.course.term)})</p>
        </div>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;" class="no-print">
          <button type="button" class="ocw-btn ocw-btn-neutral ocw-btn-sm" data-action="print-page">${ICONS.print} Print Syllabus</button>
          ${
            cfg.course.syllabusPdf.status === "published"
              ? `<a href="${esc(cfg.course.syllabusPdf.href)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-primary ocw-btn-sm">${ICONS.download} Syllabus PDF</a>`
              : `<span class="ocw-badge ocw-badge-gray" style="padding: 0.4rem 0.65rem;">PDF Syllabus Coming Soon</span>`
          }
        </div>
      </div>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Course Meeting Times &amp; Prerequisites</h2>
        <div class="ocw-table-wrap">
          <table class="ocw-table">
            <tbody>
              <tr>
                <th style="width: 28%;">Lecture Sessions</th>
                <td>${esc(cfg.course.meetingSchedule.lecture)}</td>
              </tr>
              <tr>
                <th>Laboratory Sessions</th>
                <td>${esc(cfg.course.meetingSchedule.lab)}</td>
              </tr>
              <tr>
                <th>Credit &amp; Level</th>
                <td>${esc(cfg.course.credits)} — ${esc(cfg.course.level)}</td>
              </tr>
              <tr>
                <th>Prerequisites</th>
                <td>${esc(cfg.course.prerequisites)}</td>
              </tr>
              <tr>
                <th>Instructor &amp; Office</th>
                <td>
                  <strong>${esc(cfg.instructor.name)}</strong> (${esc(cfg.instructor.office)}) •
                  <a href="mailto:${esc(cfg.instructor.email)}">${esc(cfg.instructor.email)}</a><br>
                  Office Hours: ${esc(cfg.instructor.officeHours)} —
                  <a href="${esc(cfg.instructor.bookingUrl)}" target="_blank" rel="noopener"><strong>${esc(cfg.instructor.bookingLabel)}</strong> ${ICONS.external}</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Textbooks &amp; Lab Manual</h2>
        <div class="ocw-table-wrap">
          <table class="ocw-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Title &amp; Author</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              ${cfg.textbooks
                .map(
                  (tb) => `
                  <tr>
                    <td><span class="ocw-badge ${tb.role.includes("Optional") ? "ocw-badge-gray" : "ocw-badge-blue"}">${esc(tb.role)}</span></td>
                    <td><strong>${esc(tb.title)}</strong><br><span style="color: #5f666d;">${esc(tb.author)} (${esc(tb.publisher)})</span></td>
                    <td>${esc(tb.notes)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Grading Breakdown</h2>
        <div class="ocw-table-wrap">
          <table class="ocw-table">
            <thead>
              <tr>
                <th>Component</th>
                <th style="width: 90px;">Weight</th>
                <th>Expectations</th>
              </tr>
            </thead>
            <tbody>
              ${cfg.syllabus.grading
                .map(
                  (row) => `
                  <tr>
                    <td><strong>${esc(row.component)}</strong></td>
                    <td><strong style="color: var(--ocw-red);">${esc(row.weight)}</strong></td>
                    <td>${esc(row.details)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Laboratory Notebook &amp; Bench Policy (Meyer Format)</h2>
        <div class="ocw-callout">
          <div class="ocw-callout-title">${ICONS.pen} Ink-Only Experimental Documentation &amp; Pre-Lab Sign-Off</div>
          <ul style="margin: 0.4rem 0 0; padding-left: 1.25rem;">
            ${cfg.syllabus.labNotebookRules.map((rule) => `<li style="margin-bottom: 0.35rem;">${esc(rule)}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section class="ocw-section" id="ai-policy-section">
        <h2 class="ocw-section-title ocw-section-title-accent">${esc(ai.title)}</h2>
        <div class="ocw-callout ocw-callout-crimson">
          <ul style="margin: 0 0 0.65rem; padding-left: 1.25rem;">
            ${ai.principles.map((p) => `<li style="margin-bottom: 0.35rem;"><strong>${esc(p)}</strong></li>`).join("")}
          </ul>
          <p style="margin: 0; font-size: 0.88rem; color: #3a2326;">${esc(ai.labNote)}</p>
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 3: CALENDAR & 16-WEEK SCHEDULE
  // --------------------------------------------------------------------------
  function renderCalendar(filterState) {
    const cfg = window.COURSE_CONFIG;
    const phaseFilter = (filterState && filterState.phase) || "all";

    const visiblePhases =
      phaseFilter === "all"
        ? cfg.phases
        : cfg.phases.filter((p) => p.id === phaseFilter);

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Calendar & Schedule" }])}
      <h1 class="ocw-page-title">Calendar &amp; 16-Week Schedule</h1>
      <p class="ocw-page-lead">
        Organized into four instructional phases aligned with <em>Curtis A. Meyer's Basic Electronics</em> (Ch. 1–12) and Labs 01–11.
        Weekly slides, assignments, and Colab notebooks are activated as the semester progresses.
      </p>

      <div class="ocw-filter-bar no-print">
        <div class="ocw-filter-tabs" role="tablist" aria-label="Filter schedule by phase">
          <button type="button" class="ocw-filter-tab ${phaseFilter === "all" ? "active" : ""}" data-cal-phase="all">All Phases (Wks 1–16)</button>
          ${cfg.phases
            .map(
              (p) => `
              <button type="button" class="ocw-filter-tab ${phaseFilter === p.id ? "active" : ""}" data-cal-phase="${esc(p.id)}">
                Phase ${p.number} (${esc(p.weeksRange)})
              </button>
            `
            )
            .join("")}
        </div>
        <button type="button" class="ocw-btn ocw-btn-neutral ocw-btn-sm" data-action="print-page">${ICONS.print} Print Schedule</button>
      </div>

      <div class="ocw-table-wrap">
        <table class="ocw-table">
          <thead>
            <tr>
              <th style="width: 82px;">Week</th>
              <th>Lecture Topic &amp; Materials</th>
              <th style="width: 195px;">Meyer Reading</th>
              <th style="width: 225px;">Laboratory Module</th>
            </tr>
          </thead>
          <tbody>
            ${visiblePhases
              .map((phase) => {
                const headerRow = `
                  <tr class="ocw-phase-row">
                    <td colspan="4">
                      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem;">
                        <span>${esc(phase.title)}</span>
                        <span style="font-size: 0.8rem; font-weight: 600;">${esc(phase.meyerChapters)}</span>
                      </div>
                    </td>
                  </tr>
                `;
                const weekRows = phase.weeks
                  .map((w) => {
                    const milestoneHtml = w.milestone
                      ? `<div style="margin-top: 0.5rem;"><span class="ocw-badge ${w.milestone.type === "exam" ? "ocw-badge-red" : "ocw-badge-blue"}">${esc(w.milestone.label)}</span></div>`
                      : "";
                    const labLinkHtml = w.labId
                      ? `<a href="#/labs/${esc(w.labId)}" style="font-weight: 600; display: inline-flex; align-items: flex-start; gap: 0.35rem;">${ICONS.lab}<span>${esc(w.labLabel)}</span></a>`
                      : `<span style="color: #5f666d; font-weight: 500;">${esc(w.labLabel || "—")}</span>`;

                    return `
                      <tr>
                        <td><strong>Week ${w.week}</strong></td>
                        <td>
                          <div style="font-weight: 600; color: var(--ocw-black);">${esc(w.title)}</div>
                          ${
                            w.resources && w.resources.length
                              ? `<div class="resource-link-list">${w.resources.map(renderResourceChip).join("")}</div>`
                              : ""
                          }
                          ${milestoneHtml}
                        </td>
                        <td style="color: var(--ocw-text-secondary); font-size: 0.85rem;">${esc(w.reading)}</td>
                        <td style="font-size: 0.86rem;">${labLinkHtml}</td>
                      </tr>
                    `;
                  })
                  .join("");
                return headerRow + weekRows;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 4: LECTURE NOTES, SLIDES & COLAB NOTEBOOKS
  // --------------------------------------------------------------------------
  function renderLectures() {
    const cfg = window.COURSE_CONFIG;

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Lecture Notes & Slides" }])}
      <h1 class="ocw-page-title">Lecture Notes, Slides &amp; Colab Notebooks</h1>
      <p class="ocw-page-lead">
        Weekly lecture decks, supplemental analytical notes, and Python/Colab modeling notebooks paired with Meyer's textbook chapters.
      </p>

      <div class="ocw-callout">
        <div class="ocw-callout-title">${ICONS.code} Python / Google Colab Tip</div>
        <p style="margin: 0;">${esc(cfg.course.colabTip)}</p>
      </div>

      ${cfg.phases
        .map((phase) => {
          const rows = phase.weeks
            .map((w) => {
              const lectureFiles = (w.resources || []).filter((r) =>
                ["slides", "code", "reading"].includes(r.category)
              );
              return `
                <tr>
                  <td style="width: 85px;"><strong>Week ${w.week}</strong></td>
                  <td>
                    <div style="font-weight: 600; color: var(--ocw-black);">${esc(w.title)}</div>
                    <div style="font-size: 0.81rem; color: var(--ocw-text-muted); margin-top: 0.12rem;">Reading: ${esc(w.reading)}</div>
                  </td>
                  <td>
                    ${
                      lectureFiles.length
                        ? `<div class="resource-link-list" style="margin-top: 0;">${lectureFiles.map(renderResourceChip).join("")}</div>`
                        : `<span style="color: #848c94; font-size: 0.84rem;">Review / Bench week</span>`
                    }
                  </td>
                </tr>
              `;
            })
            .join("");

          return `
            <section class="ocw-section">
              <h2 class="ocw-section-title">
                <span>${esc(phase.title)}</span>
                <span class="ocw-badge ocw-badge-blue">${esc(phase.meyerChapters)}</span>
              </h2>
              <div class="ocw-table-wrap">
                <table class="ocw-table">
                  <thead>
                    <tr>
                      <th>Week</th>
                      <th style="width: 42%;">Topic &amp; Textbook Mapping</th>
                      <th>Slides, Readings &amp; Notebooks</th>
                    </tr>
                  </thead>
                  <tbody>${rows}</tbody>
                </table>
              </div>
            </section>
          `;
        })
        .join("")}
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 5: LABS & LAB MANUAL OVERVIEW
  // --------------------------------------------------------------------------
  function renderLabsIndex() {
    const labs = window.LABS_DATA || [];
    const overall = window.OCW.storage.getOverallLabProgress(labs);

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Labs & Lab Manual" }])}
      <h1 class="ocw-page-title">Labs &amp; Interactive Lab Manual</h1>
      <p class="ocw-page-lead">
        All 11 core experiments from Curtis A. Meyer's <em>Basic Electronics Lab Manual</em> plus the Weeks 14–16 Capstone Design Project.
        Open any module to access interactive equipment checklists, pre-lab questions with concept hints, and step-by-step ink-in-notebook checkpoints.
      </p>

      <div class="lab-toolbar">
        <div class="lab-toolbar-progress">
          <div class="ocw-progress-header">
            <span>Personal Semester Lab Progress (Saved Locally in Browser)</span>
            <span>${overall.completedItems} / ${overall.totalItems} items (${overall.percent}%) • ${overall.completedLabs}/${overall.totalLabs} labs complete</span>
          </div>
          <div class="ocw-progress-bar">
            <div class="ocw-progress-fill ${overall.percent === 100 ? "complete" : ""}" style="width: ${overall.percent}%;"></div>
          </div>
        </div>
      </div>

      <div class="ocw-callout ocw-callout-warn">
        <div class="ocw-callout-title">Bench Safety &amp; Pre-Lab Sign-Off Reminder</div>
        <p style="margin: 0;">
          Answer all Preliminary Lab Questions in ink before arriving in Peterson Hall 142. Always set DC power supply current limits
          (≤ 100 mA for small-signal circuits) and verify IC supply pins (<code>V+</code> / <code>V−</code> / <code>GND</code>) before enabling output power.
        </p>
      </div>

      <div class="labs-index-grid">
        ${labs
          .map((lab) => {
            const p = window.OCW.storage.getLabProgress(lab);
            const statusBadge =
              p.percent === 100
                ? `<span class="ocw-badge ocw-badge-green">Completed</span>`
                : p.percent > 0
                  ? `<span class="ocw-badge ocw-badge-blue">${p.percent}% Done</span>`
                  : `<span class="ocw-badge ocw-badge-gray">Week ${lab.week}</span>`;
            return `
              <article class="lab-card">
                <div>
                  <div class="lab-card-header">
                    <span class="lab-card-num">${esc(lab.number)} • ${esc(lab.meyerChapter.split("(")[0].trim())}</span>
                    ${statusBadge}
                  </div>
                  <h2 class="lab-card-title">
                    <a href="#/labs/${esc(lab.id)}">${esc(lab.title)}</a>
                  </h2>
                  <p class="lab-card-summary">${esc(lab.summary)}</p>
                </div>

                <div>
                  <div class="ocw-progress-bar" style="height: 5px; margin-bottom: 0.65rem;">
                    <div class="ocw-progress-fill ${p.percent === 100 ? "complete" : ""}" style="width: ${p.percent}%;"></div>
                  </div>
                  <div class="lab-card-footer">
                    <span style="color: var(--ocw-text-muted);">${(lab.prelab || []).length} Pre-Lab Qs • ${(lab.steps || []).length} Checkpoints</span>
                    <a href="#/labs/${esc(lab.id)}" style="font-weight: 700;">Open Module ›</a>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 6: INTERACTIVE LAB DETAIL MODULE
  // --------------------------------------------------------------------------
  function renderLabDetail(labId) {
    const labs = window.LABS_DATA || [];
    const idx = labs.findIndex((l) => l.id === labId);
    if (idx === -1) {
      return `
        ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Labs", href: "#/labs" }, { label: "Not Found" }])}
        <h1 class="ocw-page-title">Lab Module Not Found</h1>
        <p>The requested lab module could not be found. <a href="#/labs">Return to the Lab Manual index.</a></p>
      `;
    }

    const lab = labs[idx];
    const prevLab = idx > 0 ? labs[idx - 1] : null;
    const nextLab = idx < labs.length - 1 ? labs[idx + 1] : null;
    const storage = window.OCW.storage;
    const progress = storage.getLabProgress(lab);
    const savedNote = storage.getNote(lab.id);

    return `
      ${renderBreadcrumbs([
        { label: "Course Home", href: "#/" },
        { label: "Labs & Lab Manual", href: "#/labs" },
        { label: `${lab.number}: ${lab.shortTitle}` }
      ])}

      <div style="margin-bottom: 0.5rem; display: flex; flex-wrap: wrap; gap: 0.45rem; align-items: center;">
        <span class="ocw-badge ocw-badge-red">${esc(lab.number)}</span>
        <span class="ocw-badge ocw-badge-blue">Week ${lab.week} • Phase ${lab.phase}</span>
        <span class="ocw-badge ocw-badge-gray">${esc(lab.meyerChapter)}</span>
        <span class="ocw-badge ocw-badge-gray">Bench Time: ${esc(lab.duration)}</span>
      </div>

      <h1 class="ocw-page-title">${esc(lab.title)}</h1>
      <p class="ocw-page-lead">${esc(lab.summary)}</p>

      <div class="lab-toolbar">
        <div class="lab-toolbar-progress">
          <div class="ocw-progress-header">
            <span>Module Checklist Progress</span>
            <span id="lab-progress-text">${progress.completed} / ${progress.total} checked (${progress.percent}%)</span>
          </div>
          <div class="ocw-progress-bar">
            <div id="lab-progress-bar" class="ocw-progress-fill ${progress.percent === 100 ? "complete" : ""}" style="width: ${progress.percent}%;"></div>
          </div>
        </div>
        <div class="lab-toolbar-actions no-print">
          ${
            lab.manualPdf && lab.manualPdf.status === "published"
              ? `<a href="${esc(lab.manualPdf.href)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-primary ocw-btn-sm">${ICONS.download} Manual PDF</a>`
              : `<span class="ocw-badge ocw-badge-gray" style="padding: 0.4rem 0.6rem;">PDF Pending</span>`
          }
          <button type="button" class="ocw-btn ocw-btn-neutral ocw-btn-sm" data-action="print-page">${ICONS.print} Print Worksheet</button>
          <button type="button" class="ocw-btn ocw-btn-neutral ocw-btn-sm" data-action="reset-lab" data-lab-id="${esc(lab.id)}">Reset Checks</button>
        </div>
      </div>

      <section class="ocw-section">
        <h2 class="ocw-section-title">1. Experiment Objectives &amp; Theory Bridge</h2>
        <ul style="margin: 0 0 1rem; padding-left: 1.25rem;">
          ${(lab.objectives || []).map((obj) => `<li style="margin-bottom: 0.3rem;">${esc(obj)}</li>`).join("")}
        </ul>
        <div class="ocw-callout" style="margin-bottom: 0;">
          <div class="ocw-callout-title">${ICONS.book} Key Theoretical Relations</div>
          <p style="margin: 0;">${lab.theoryHtml}</p>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">
          <span>2. Equipment &amp; Parts Checklist</span>
          <span style="font-size: 0.78rem; font-weight: 500; color: var(--ocw-text-muted);">Check off components at your bench</span>
        </h2>
        <div class="checklist-group">
          ${(lab.equipment || [])
            .map((eq) => {
              const checked = storage.isChecked(lab.id, "eq", eq.id);
              const dsLink = eq.datasheetId
                ? `<a href="#/resources?highlight=${encodeURIComponent(eq.datasheetId)}" class="ocw-badge ocw-badge-blue" style="margin-left: 0.5rem;">${ICONS.chip} View Datasheet ›</a>`
                : "";
              return `
                <label class="check-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-lab-check="1" data-lab-id="${esc(lab.id)}" data-group="eq" data-item-id="${esc(eq.id)}" ${checked ? "checked" : ""}>
                  <span class="check-item-content">
                    <span class="check-item-label">${esc(eq.item)}</span>
                    ${dsLink}
                  </span>
                </label>
              `;
            })
            .join("")}
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">
          <span>3. Preliminary Lab Questions (Pre-Lab Sign-Off • ~10%)</span>
          <span class="ocw-badge ocw-badge-blue">Complete Before Lab</span>
        </h2>
        <p style="font-size: 0.88rem; color: var(--ocw-text-secondary); margin-top: -0.35rem; margin-bottom: 0.9rem;">
          Solve these in your bound lab notebook prior to bench work and obtain instructor sign-off before turning on power supplies.
        </p>

        ${(lab.prelab || [])
          .map((q, qIdx) => {
            const checked = storage.isChecked(lab.id, "prelab", q.id);
            const hintId = `hint-${lab.id}-${q.id}`;
            return `
              <div class="prelab-card ${checked ? "checked" : ""}">
                <div class="prelab-top">
                  <input type="checkbox" id="chk-${esc(lab.id)}-${esc(q.id)}"
                         data-lab-check="1" data-lab-id="${esc(lab.id)}" data-group="prelab" data-item-id="${esc(q.id)}" ${checked ? "checked" : ""}>
                  <div style="flex: 1;">
                    <label for="chk-${esc(lab.id)}-${esc(q.id)}" style="cursor: pointer; display: block;">
                      <strong>Pre-Lab Q${qIdx + 1}:</strong> ${esc(q.question)}
                    </label>
                    <div style="margin-top: 0.45rem;" class="no-print">
                      <button type="button" class="ocw-text-btn" data-toggle-hint="${esc(hintId)}" aria-expanded="false">
                        Show Concept Hint / Sanity Check
                      </button>
                    </div>
                    <div id="${esc(hintId)}" class="prelab-hint-box" hidden>
                      <strong>Concept Check:</strong> ${esc(q.hint)}
                    </div>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")}
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title ocw-section-title-accent">
          <span>4. Step-by-Step Procedure &amp; Notebook Checkpoints</span>
          <span class="ocw-badge ocw-badge-red">Record Italicized Prompts in Ink</span>
        </h2>
        ${(lab.steps || [])
          .map((st, sIdx) => {
            const checked = storage.isChecked(lab.id, "step", st.id);
            return `
              <article class="step-card ${checked ? "checked" : ""}">
                <div class="step-header">
                  <label class="step-header-left">
                    <input type="checkbox" data-lab-check="1" data-lab-id="${esc(lab.id)}" data-group="step" data-item-id="${esc(st.id)}" ${checked ? "checked" : ""}>
                    <span class="step-number">Step ${sIdx + 1}</span>
                    <span class="step-title">${esc(st.title)}</span>
                  </label>
                </div>
                <div class="step-body">
                  <p style="margin: 0;">${esc(st.instruction)}</p>
                  <div class="notebook-checkpoint">
                    <div class="notebook-checkpoint-label">${ICONS.pen} Lab Notebook Checkpoint (Answer in Ink)</div>
                    <p>${esc(st.checkpoint)}</p>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">
          <span>5. Personal Bench Scratchpad (Local Browser Notes)</span>
          <span id="scratchpad-saved-status" style="font-size: 0.78rem; font-weight: 500; color: var(--ocw-text-muted);">Auto-saved locally</span>
        </h2>
        <textarea class="lab-scratchpad"
                  data-lab-note="${esc(lab.id)}"
                  aria-label="Bench measurements scratchpad for ${esc(lab.number)}"
                  placeholder="Jot down measured resistor values (DMM), cutoff frequencies fc, Vpp readings, or questions for Prof. Li before transferring final analysis to your ink lab notebook...">${esc(savedNote)}</textarea>
      </section>

      <nav class="lab-pager no-print" aria-label="Lab navigation">
        <div>
          ${
            prevLab
              ? `<a href="#/labs/${esc(prevLab.id)}" class="ocw-btn ocw-btn-neutral ocw-btn-sm">‹ ${esc(prevLab.number)}: ${esc(prevLab.shortTitle)}</a>`
              : `<a href="#/labs" class="ocw-btn ocw-btn-neutral ocw-btn-sm">‹ All Lab Modules</a>`
          }
        </div>
        <div>
          ${
            nextLab
              ? `<a href="#/labs/${esc(nextLab.id)}" class="ocw-btn ocw-btn-primary ocw-btn-sm">${esc(nextLab.number)}: ${esc(nextLab.shortTitle)} ›</a>`
              : `<a href="#/assignments" class="ocw-btn ocw-btn-primary ocw-btn-sm">Assignments &amp; Exams ›</a>`
          }
        </div>
      </nav>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 7: ASSIGNMENTS, QUIZZES & EXAMS
  // --------------------------------------------------------------------------
  function renderAssignments() {
    const cfg = window.COURSE_CONFIG;
    const allItems = [];
    cfg.phases.forEach((p) => {
      p.weeks.forEach((w) => {
        (w.resources || []).forEach((res) => {
          if (["assignment", "prelab", "quiz", "exam", "project"].includes(res.category)) {
            allItems.push({ ...res, week: w.week, weekTitle: w.title, phaseNum: p.number });
          }
        });
      });
    });

    const problemSets = allItems.filter((i) => i.category === "assignment");
    const prelabs = allItems.filter((i) => i.category === "prelab");
    const examsAndQuizzes = allItems.filter((i) => ["quiz", "exam", "project"].includes(i.category));

    function renderRows(list) {
      return list
        .map(
          (item) => `
          <tr>
            <td style="width: 82px;"><strong>Week ${item.week}</strong></td>
            <td>
              <div style="font-weight: 600; color: var(--ocw-black);">${esc(item.title)}</div>
              <div style="font-size: 0.8rem; color: var(--ocw-text-muted);">${esc(item.weekTitle)}</div>
            </td>
            <td style="width: 115px;"><span class="ocw-badge ${item.category === "exam" ? "ocw-badge-red" : item.category === "project" ? "ocw-badge-green" : "ocw-badge-blue"}">${esc(item.category)}</span></td>
            <td style="width: 145px;">
              ${
                item.status === "published"
                  ? `<a href="${esc(item.href)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-outline-blue ocw-btn-sm">${ICONS.download} ${esc(item.type.toUpperCase())}</a>`
                  : `<span class="ocw-badge ocw-badge-gray">Upcoming</span>`
              }
            </td>
          </tr>
        `
        )
        .join("");
    }

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Assignments & Exams" }])}
      <h1 class="ocw-page-title">Assignments, Pre-Labs &amp; Exams</h1>
      <p class="ocw-page-lead">
        Weekly problem sets, pre-lab worksheets, pop quiz archives, and exam / project survival guides.
      </p>

      <div class="ocw-callout" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.9rem;">
        <div>
          <div class="ocw-callout-title">${ICONS.external} Submit Completed Work via Moodle</div>
          <p style="margin: 0; font-size: 0.88rem;">${esc(cfg.course.moodlePortal.note)}</p>
        </div>
        <a href="${esc(cfg.course.moodlePortal.href)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-primary">
          Open Moodle Portal ${ICONS.external}
        </a>
      </div>

      <section class="ocw-section">
        <h2 class="ocw-section-title ocw-section-title-accent">Exams, Pop Quizzes &amp; Capstone Guides</h2>
        <div class="ocw-table-wrap">
          <table class="ocw-table">
            <thead>
              <tr><th>Week</th><th>Assessment / Guide</th><th>Type</th><th>File</th></tr>
            </thead>
            <tbody>${renderRows(examsAndQuizzes)}</tbody>
          </table>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Weekly Problem Sets (${problemSets.length})</h2>
        <div class="ocw-table-wrap">
          <table class="ocw-table">
            <thead>
              <tr><th>Week</th><th>Problem Set</th><th>Category</th><th>File</th></tr>
            </thead>
            <tbody>${renderRows(problemSets)}</tbody>
          </table>
        </div>
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Downloadable Pre-Lab Worksheets</h2>
        <p style="font-size: 0.87rem; color: var(--ocw-text-secondary); margin-top: -0.35rem; margin-bottom: 0.8rem;">
          All 11 labs also include interactive pre-lab questions and concept checks inside the <a href="#/labs">Interactive Lab Manual</a>.
        </p>
        <div class="ocw-table-wrap">
          <table class="ocw-table">
            <thead>
              <tr><th>Week</th><th>Pre-Lab Sheet</th><th>Category</th><th>File</th></tr>
            </thead>
            <tbody>${renderRows(prelabs)}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 8: DATASHEETS & RESOURCE LIBRARY
  // --------------------------------------------------------------------------
  function renderResources(filterState) {
    const cfg = window.COURSE_CONFIG;
    const activeCat = (filterState && filterState.category) || "all";
    const query = ((filterState && filterState.query) || "").trim().toLowerCase();
    const highlightId = (filterState && filterState.highlight) || "";

    const categories = ["all", ...Array.from(new Set((cfg.datasheets || []).map((d) => d.category)))];

    const filteredDatasheets = (cfg.datasheets || []).filter((ds) => {
      const catOk = activeCat === "all" || ds.category === activeCat;
      const queryOk =
        !query ||
        `${ds.part} ${ds.name} ${ds.category} ${ds.specs} ${ds.pinout} ${(ds.labs || []).join(" ")}`
          .toLowerCase()
          .includes(query);
      return catOk && queryOk;
    });

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Datasheets & Resources" }])}
      <h1 class="ocw-page-title">Datasheets &amp; Resource Library</h1>
      <p class="ocw-page-lead">
        Quick-reference pinouts, electrical ratings, and manufacturer PDFs for every semiconductor and IC in the PHY 245 lab kit,
        plus bench manuals and circuit simulation tools.
      </p>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Component Datasheets &amp; Pinout Quick-Reference (${filteredDatasheets.length})</h2>
        <div class="ocw-filter-bar no-print">
          <div class="ocw-filter-tabs" role="tablist" aria-label="Filter datasheets by component family">
            ${categories
              .map(
                (cat) => `
                <button type="button" class="ocw-filter-tab ${activeCat === cat ? "active" : ""}" data-ds-cat="${esc(cat)}">
                  ${cat === "all" ? "All Parts" : esc(cat)}
                </button>
              `
              )
              .join("")}
          </div>
          <input type="search" id="datasheet-filter-input" class="ocw-inline-search"
                 placeholder="Filter part #, pinout, or lab (e.g., TL082)..."
                 value="${esc((filterState && filterState.query) || "")}"
                 aria-label="Filter component datasheets">
        </div>

        ${
          filteredDatasheets.length
            ? filteredDatasheets
                .map(
                  (ds) => `
                  <article class="datasheet-card ${highlightId === ds.id ? "highlighted" : ""}" id="ds-card-${esc(ds.id)}">
                    <div class="datasheet-top">
                      <div>
                        <span class="datasheet-part">${esc(ds.part)}</span>
                        <span style="margin-left: 0.45rem; font-weight: 600; color: var(--ocw-text);">${esc(ds.name)}</span>
                      </div>
                      <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
                        <span class="ocw-badge ocw-badge-gray">${esc(ds.package)}</span>
                        <span class="ocw-badge ocw-badge-blue">${esc(ds.category)}</span>
                      </div>
                    </div>
                    <div class="datasheet-specs">${esc(ds.specs)}</div>
                    <p class="datasheet-pinout"><strong>Pinout &amp; Bench Note:</strong> ${esc(ds.pinout)}</p>
                    <div class="datasheet-actions">
                      <div style="font-size: 0.8rem; color: var(--ocw-text-muted);">
                        Used in: <strong>${esc((ds.labs || []).join(", "))}</strong>
                      </div>
                      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        <a href="${esc(ds.externalUrl)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-outline-blue ocw-btn-sm">
                          Manufacturer Datasheet PDF ${ICONS.external}
                        </a>
                      </div>
                    </div>
                  </article>
                `
                )
                .join("")
            : `<p style="color: var(--ocw-text-muted); padding: 1rem 0;">No components match your filter. Try clearing the search box.</p>`
        }
      </section>

      <section class="ocw-section">
        <h2 class="ocw-section-title">Bench Equipment Guides &amp; Reference Charts</h2>
        <div class="resource-list">
          ${(cfg.equipmentManuals || [])
            .map((m) => renderDownloadItemRow({ ...m, context: m.category }))
            .join("")}
        </div>
      </section>

      ${(cfg.externalResources || [])
        .map(
          (group) => `
          <section class="ocw-section">
            <h2 class="ocw-section-title">${esc(group.group)}</h2>
            <div class="ocw-table-wrap">
              <table class="ocw-table">
                <thead>
                  <tr>
                    <th style="width: 34%;">Resource</th>
                    <th style="width: 145px;">Format</th>
                    <th>Why It's Useful</th>
                  </tr>
                </thead>
                <tbody>
                  ${group.items
                    .map(
                      (item) => `
                      <tr>
                        <td>
                          <a href="${esc(item.url)}" target="_blank" rel="noopener" style="font-weight: 600;">
                            ${esc(item.title)} ${ICONS.external}
                          </a>
                        </td>
                        <td><span class="ocw-badge ocw-badge-gray">${esc(item.type)}</span></td>
                        <td style="font-size: 0.88rem; color: var(--ocw-text-secondary);">${esc(item.description)}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
        )
        .join("")}
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 9: MIT OCW "DOWNLOAD COURSE" INVENTORY VIEW
  // --------------------------------------------------------------------------
  function renderDownloadItemRow(item) {
    const tagType = (item.type || "file").toLowerCase();
    const tagClass =
      tagType === "pdf"
        ? "pdf"
        : tagType === "ipynb" || tagType === "code"
          ? "ipynb"
          : tagType === "lab"
            ? "lab"
            : "spec";
    const isAvailable = item.status === "published" || item.isExternal;
    const href = item.isExternal ? item.externalUrl : item.href;

    return `
      <div class="resource-item">
        <div class="resource-item-left">
          <div class="resource-thumbnail" aria-hidden="true">
            <div class="resource-type-tag ${tagClass}">${esc(tagType.toUpperCase())}</div>
            <div class="resource-thumb-body">
              ${ICONS.download}
              ${item.size ? `<span class="resource-size">${esc(item.size)}</span>` : ""}
            </div>
          </div>
          <div class="resource-item-info">
            ${
              isAvailable
                ? `<a href="${esc(href)}" ${tagType === "ipynb" ? "download" : 'target="_blank" rel="noopener"'} class="resource-item-title">${esc(item.title)}</a>`
                : `<span class="resource-item-title upcoming">${esc(item.title)}</span>`
            }
            <div class="resource-item-meta">${esc(item.context || "")}${item.pathHint ? ` • <code>${esc(item.pathHint)}</code>` : ""}</div>
          </div>
        </div>
        <div style="flex-shrink: 0;">
          ${
            isAvailable
              ? `<a href="${esc(href)}" ${tagType === "ipynb" ? "download" : 'target="_blank" rel="noopener"'} class="ocw-btn ocw-btn-outline-blue ocw-btn-sm">
                  ${item.isExternal ? `Open PDF ${ICONS.external}` : `${ICONS.download} Download`}
                </a>`
              : `<span class="ocw-badge ocw-badge-gray">Upcoming</span>`
          }
        </div>
      </div>
    `;
  }

  function renderDownloadCourse(filterState) {
    const cfg = window.COURSE_CONFIG;
    const labs = window.LABS_DATA || [];
    const statusFilter = (filterState && filterState.status) || "all";

    const groups = [
      {
        id: "dl-syllabus",
        title: "Syllabus & Course Administration",
        items: [
          {
            title: `${cfg.course.shortCode} Complete Course Syllabus (${cfg.course.term})`,
            type: "pdf",
            size: cfg.course.syllabusPdf.size,
            href: cfg.course.syllabusPdf.href,
            pathHint: cfg.course.syllabusPdf.href,
            status: cfg.course.syllabusPdf.status,
            context: "Policies, Grading, Notebook Rules & AI Policy"
          }
        ]
      },
      {
        id: "dl-slides",
        title: "Lecture Slides & Supplemental Readings",
        items: []
      },
      {
        id: "dl-labs",
        title: "Laboratory Manuals & Pre-Lab Worksheets (Meyer Labs 01–11)",
        items: labs.map((lab) => ({
          title: `${lab.number}: ${lab.title}`,
          type: "lab",
          size: (lab.manualPdf && lab.manualPdf.size) || "PDF",
          href: (lab.manualPdf && lab.manualPdf.href) || `#/labs/${lab.id}`,
          pathHint: lab.manualPdf ? lab.manualPdf.href : "",
          status: (lab.manualPdf && lab.manualPdf.status) || "upcoming",
          context: `Week ${lab.week} • ${lab.meyerChapter}`
        }))
      },
      {
        id: "dl-assignments",
        title: "Problem Sets, Pop Quizzes & Exam Survival Guides",
        items: []
      },
      {
        id: "dl-code",
        title: "Python / Google Colab Notebooks",
        items: []
      },
      {
        id: "dl-datasheets",
        title: "Component Datasheets & Bench Equipment Manuals",
        items: [
          ...(cfg.datasheets || []).map((ds) => ({
            title: `${ds.part} — ${ds.name} (${ds.package})`,
            type: "spec",
            size: "PDF",
            externalUrl: ds.externalUrl,
            isExternal: true,
            status: "published",
            context: `${ds.category} • Used in ${(ds.labs || []).join(", ")}`
          })),
          ...(cfg.equipmentManuals || []).map((m) => ({
            title: m.title,
            type: "pdf",
            size: m.size,
            href: m.href,
            pathHint: m.href,
            status: m.status,
            context: m.category
          }))
        ]
      }
    ];

    cfg.phases.forEach((p) => {
      p.weeks.forEach((w) => {
        (w.resources || []).forEach((res) => {
          const entry = {
            title: res.title,
            type: res.type,
            size: res.size || "",
            href: res.href,
            pathHint: res.href,
            status: res.status,
            context: `Week ${w.week} • ${w.title}`
          };
          if (res.category === "slides" || res.category === "reading") {
            groups[1].items.push(entry);
          } else if (res.category === "prelab") {
            groups[2].items.push({ ...entry, type: "pdf" });
          } else if (res.category === "code") {
            groups[4].items.push(entry);
          } else {
            groups[3].items.push(entry);
          }
        });
      });
    });

    let totalFiles = 0;
    let publishedFiles = 0;
    groups.forEach((g) => {
      g.items.forEach((i) => {
        totalFiles += 1;
        if (i.status === "published" || i.isExternal) publishedFiles += 1;
      });
    });

    return `
      ${renderBreadcrumbs([{ label: "Course Home", href: "#/" }, { label: "Download Course" }])}
      <h1 class="ocw-page-title">Download Course Materials</h1>
      <p class="ocw-page-lead">
        Browse and download individual slides, lab guides, problem sets, Colab notebooks, and IC datasheets organized by MIT OCW resource category.
      </p>

      <div class="ocw-callout" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.9rem;">
        <div>
          <div class="ocw-callout-title">${ICONS.download} Course Resource Package Summary</div>
          <p style="margin: 0; font-size: 0.88rem;">
            <strong>${publishedFiles}</strong> of <strong>${totalFiles}</strong> indexed course files are currently published and ready for download.
            Remaining items activate automatically as each week unlocks in <code>data/course-config.js</code>.
          </p>
        </div>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;" class="no-print">
          <button type="button" class="ocw-btn ocw-btn-primary ocw-btn-sm" data-action="export-manifest">${ICONS.download} Export Manifest (JSON)</button>
          <button type="button" class="ocw-btn ocw-btn-neutral ocw-btn-sm" data-action="print-page">${ICONS.print} Print Inventory</button>
        </div>
      </div>

      <div class="ocw-filter-bar no-print">
        <div class="ocw-filter-tabs" role="tablist" aria-label="Filter downloadable materials">
          <button type="button" class="ocw-filter-tab ${statusFilter === "all" ? "active" : ""}" data-dl-status="all">All Materials (${totalFiles})</button>
          <button type="button" class="ocw-filter-tab ${statusFilter === "published" ? "active" : ""}" data-dl-status="published">Available Now (${publishedFiles})</button>
          <button type="button" class="ocw-filter-tab ${statusFilter === "upcoming" ? "active" : ""}" data-dl-status="upcoming">Upcoming (${totalFiles - publishedFiles})</button>
        </div>
        <div style="display: flex; gap: 0.5rem;">
          <button type="button" class="ocw-text-btn" data-action="expand-all-dl">Expand All</button>
          <span style="color: #bbb;">|</span>
          <button type="button" class="ocw-text-btn" data-action="collapse-all-dl">Collapse All</button>
        </div>
      </div>

      ${groups
        .map((g) => {
          const filtered = g.items.filter((item) => {
            const avail = item.status === "published" || item.isExternal;
            if (statusFilter === "published") return avail;
            if (statusFilter === "upcoming") return !avail;
            return true;
          });
          if (!filtered.length) return "";
          return `
            <section class="resource-group">
              <button type="button" class="resource-group-toggle" data-toggle-target="${esc(g.id)}" aria-expanded="true">
                <span class="resource-group-toggle-left">
                  <span class="resource-chevron">${ICONS.chevronDown}</span>
                  <h2 class="resource-group-title">${esc(g.title)}</h2>
                </span>
                <span class="ocw-badge ocw-badge-gray">${filtered.length} file${filtered.length === 1 ? "" : "s"}</span>
              </button>
              <div id="${esc(g.id)}" class="resource-list">
                ${filtered.map(renderDownloadItemRow).join("")}
              </div>
            </section>
          `;
        })
        .join("")}
    `;
  }

  // --------------------------------------------------------------------------
  // RIGHT SIDEBAR RENDERER (MIT OCW Image Card on Home; Course Info on Inner)
  // --------------------------------------------------------------------------
  function renderRightSidebar(isHome) {
    const cfg = window.COURSE_CONFIG;
    const labs = window.LABS_DATA || [];
    const overall = window.OCW.storage.getOverallLabProgress(labs);

    if (isHome) {
      return `
        <div class="ocw-card">
          <div class="ocw-card-body ocw-card-body-compact">
            <figure class="ocw-hero-figure">
              <img src="${esc(cfg.course.heroImage)}"
                   alt="Physics electronics laboratory bench with oscilloscope, dual power supply, multimeter, and breadboard circuit"
                   class="ocw-hero-img">
              <figcaption class="ocw-hero-caption">${esc(cfg.course.heroCaption)}</figcaption>
            </figure>

            <hr class="ocw-divider">

            <div class="ocw-btn-stack">
              <a href="#/download" class="ocw-btn ocw-btn-outline-blue ocw-btn-block">
                ${ICONS.download} Download Course
              </a>
              <a href="${esc(cfg.course.moodlePortal.href)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-neutral ocw-btn-block">
                Moodle Submission Portal ${ICONS.external}
              </a>
              <a href="#/labs" class="ocw-btn ocw-btn-crimson ocw-btn-block">
                ${ICONS.lab} Open Interactive Labs
              </a>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="ocw-card">
        <div class="ocw-card-body ocw-card-body-compact">
          <h2 class="ocw-sidebar-section-title">Course Info</h2>

          <div class="ocw-sidebar-meta-row">
            <div class="ocw-info-label">Instructor</div>
            <div><strong>${esc(cfg.instructor.name)}</strong></div>
            <div style="font-size: 0.82rem; color: var(--ocw-text-muted);">
              ${esc(cfg.instructor.office)} • <a href="mailto:${esc(cfg.instructor.email)}">${esc(cfg.instructor.email)}</a>
            </div>
            <div style="margin-top: 0.45rem;">
              <a href="${esc(cfg.instructor.bookingUrl)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-neutral ocw-btn-sm ocw-btn-block">
                ${ICONS.calendar} ${esc(cfg.instructor.bookingLabel)}
              </a>
            </div>
          </div>

          <hr class="ocw-divider">

          <div class="ocw-sidebar-meta-row">
            <div class="ocw-info-label">Course Number &amp; Term</div>
            <div><strong>${esc(cfg.course.number)}</strong></div>
            <div style="font-size: 0.82rem; color: var(--ocw-text-muted);">${esc(cfg.course.term)} • ${esc(cfg.course.level)}</div>
          </div>

          <div class="ocw-sidebar-meta-row">
            <div class="ocw-info-label">Lab Progress Tracker</div>
            <div class="ocw-progress-box">
              <div class="ocw-progress-header">
                <span>Checklist Completion</span>
                <span id="sidebar-overall-pct">${overall.percent}%</span>
              </div>
              <div class="ocw-progress-bar">
                <div id="sidebar-overall-bar" class="ocw-progress-fill ${overall.percent === 100 ? "complete" : ""}" style="width: ${overall.percent}%;"></div>
              </div>
              <div style="font-size: 0.76rem; color: var(--ocw-text-muted); margin-top: 0.35rem;">
                ${overall.completedLabs} of ${overall.totalLabs} modules fully checked
              </div>
            </div>
          </div>

          <hr class="ocw-divider">

          <div class="ocw-btn-stack">
            <a href="#/download" class="ocw-btn ocw-btn-outline-blue ocw-btn-block">
              ${ICONS.download} Download Course
            </a>
            <a href="${esc(cfg.course.moodlePortal.href)}" target="_blank" rel="noopener" class="ocw-btn ocw-btn-neutral ocw-btn-sm ocw-btn-block">
              Moodle Portal ${ICONS.external}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  window.OCW.icons = ICONS;
  window.OCW.esc = esc;
  window.OCW.renderers = {
    home: renderHome,
    syllabus: renderSyllabus,
    calendar: renderCalendar,
    lectures: renderLectures,
    labsIndex: renderLabsIndex,
    labDetail: renderLabDetail,
    assignments: renderAssignments,
    resources: renderResources,
    download: renderDownloadCourse,
    rightSidebar: renderRightSidebar
  };
})();
