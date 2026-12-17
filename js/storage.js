/**
 * ============================================================================
 * LOCAL STORAGE MANAGER FOR INTERACTIVE LAB PROGRESS & BENCH NOTES
 * ============================================================================
 * Safely persists student lab checklists and scratchpad notes in the browser.
 * Falls back gracefully to in-memory state if localStorage is restricted.
 * ============================================================================
 */

(function () {
  window.OCW = window.OCW || {};

  const STORAGE_KEY = "phy245_electronics_ocw_state_v1";
  let memoryFallback = { checks: {}, notes: {} };

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { checks: {}, notes: {} };
      const parsed = JSON.parse(raw);
      return {
        checks: parsed && typeof parsed.checks === "object" ? parsed.checks : {},
        notes: parsed && typeof parsed.notes === "object" ? parsed.notes : {}
      };
    } catch (_err) {
      return memoryFallback;
    }
  }

  function saveState(state) {
    memoryFallback = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Storage quota or private mode fallback — keep in-memory state silently.
    }
  }

  function makeCheckKey(labId, group, itemId) {
    return `${labId}::${group}::${itemId}`;
  }

  function isChecked(labId, group, itemId) {
    const state = loadState();
    return Boolean(state.checks[makeCheckKey(labId, group, itemId)]);
  }

  function setChecked(labId, group, itemId, checked) {
    const state = loadState();
    const key = makeCheckKey(labId, group, itemId);
    if (checked) {
      state.checks[key] = true;
    } else {
      delete state.checks[key];
    }
    saveState(state);
  }

  function getNote(labId) {
    const state = loadState();
    return state.notes[labId] || "";
  }

  function setNote(labId, text) {
    const state = loadState();
    state.notes[labId] = text;
    saveState(state);
  }

  function resetLab(labId) {
    const state = loadState();
    const prefix = `${labId}::`;
    Object.keys(state.checks).forEach((key) => {
      if (key.startsWith(prefix)) delete state.checks[key];
    });
    delete state.notes[labId];
    saveState(state);
  }

  function getLabProgress(lab) {
    const state = loadState();
    const groups = [
      { key: "eq", items: lab.equipment || [] },
      { key: "prelab", items: lab.prelab || [] },
      { key: "step", items: lab.steps || [] }
    ];
    let total = 0;
    let completed = 0;
    groups.forEach((g) => {
      g.items.forEach((item) => {
        total += 1;
        if (state.checks[makeCheckKey(lab.id, g.key, item.id)]) {
          completed += 1;
        }
      });
    });
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, total, percent };
  }

  function getOverallLabProgress(labs) {
    let totalItems = 0;
    let completedItems = 0;
    let completedLabs = 0;
    (labs || []).forEach((lab) => {
      const p = getLabProgress(lab);
      totalItems += p.total;
      completedItems += p.completed;
      if (p.total > 0 && p.completed === p.total) {
        completedLabs += 1;
      }
    });
    const percent = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);
    return {
      completedItems,
      totalItems,
      completedLabs,
      totalLabs: (labs || []).length,
      percent
    };
  }

  window.OCW.storage = {
    isChecked,
    setChecked,
    getNote,
    setNote,
    resetLab,
    getLabProgress,
    getOverallLabProgress
  };
})();
