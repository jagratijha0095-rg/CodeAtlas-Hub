// CodeAtlas 100 — Interactive Logic

(() => {
  const catMap = new Map(CATEGORIES.map((c) => [c.id, c]));

  const PROGRESS_META = {
    none: { pct: 0, label: "Not Started" },
    half: { pct: 50, label: "Half Complete" },
    complete: { pct: 80, label: "Complete" },
    full: { pct: 100, label: "Full Complete" }
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  const IMPORTANT_IDS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 21, 22, 23, 51, 61, 62, 85]);
  const EASY_IDS = new Set([1, 5, 9, 18, 21, 22, 23, 27, 55, 67, 68, 69, 70, 73, 74, 75, 76, 77]);
  const HARD_IDS = new Set([2, 3, 11, 15, 30, 31, 32, 33, 36, 37, 40, 41, 42, 43, 44, 45, 48, 49, 71, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 92, 93, 94, 98, 99]);

  function getDifficulty(id) {
    if (EASY_IDS.has(id)) return "easy";
    if (HARD_IDS.has(id)) return "hard";
    return "medium";
  }

  function isImportant(id) {
    return IMPORTANT_IDS.has(id);
  }

  const FUTURE_TOP_IDS = new Set((typeof FUTURE_PREDICTIONS !== "undefined" ? FUTURE_PREDICTIONS : []).map((f) => f.id));

  function levelBadgesHtml(id) {
    const diff = getDifficulty(id);
    const label = diff === "easy" ? "Easy" : diff === "hard" ? "Hard" : "Medium";
    const imp = isImportant(id) ? `<span class="lvl-badge lvl-important">⭐ Most Important</span>` : "";
    const fut = FUTURE_TOP_IDS.has(id) ? `<span class="lvl-badge lvl-future">🚀 Future Pick</span>` : "";
    return `<div class="level-badges">${fut}${imp}<span class="lvl-badge lvl-${diff}">${label}</span></div>`;
  }

  function launchConfetti(count = 42) {
    const layer = els.confettiLayer;
    if (!layer) return;
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4", "#f43f5e"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.width = `${6 + Math.random() * 7}px`;
      el.style.height = `${6 + Math.random() * 9}px`;
      el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 260}px`);
      el.style.setProperty("--rot", `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540)}deg`);
      el.style.setProperty("--dur", `${1.6 + Math.random() * 1.4}s`);
      el.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 3400);
    }
  }

  const state = {
    query: "",
    categoryId: "all",
    era: "all",
    levelFilter: "all",
    progressFilter: "all",
    sort: "id-asc",
    view: localStorage.getItem("codeatlas-view") || "grouped",
    theme: "dark",
    compare: [],
    activeLangId: null,
    progress: loadJson("codeatlas-progress", {}),
    focusLangId: Number(localStorage.getItem("codeatlas-focus")) || null
  };

  // DOM refs
  const els = {
    searchInput: document.getElementById("searchInput"),
    themeToggle: document.getElementById("themeToggle"),
    spinBtn: document.getElementById("spinBtn"),
    heroSpinBtn: document.getElementById("heroSpinBtn"),
    randomBtn: document.getElementById("randomBtn"),
    focusCard: document.getElementById("focusCard"),
    progressSummaryText: document.getElementById("progressSummaryText"),
    overallPct: document.getElementById("overallPct"),
    overallBarTrack: document.getElementById("overallBarTrack"),
    overallBarFill: document.getElementById("overallBarFill"),
    countComplete: document.getElementById("countComplete"),
    countHalf: document.getElementById("countHalf"),
    countFull: document.getElementById("countFull"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    distBar: document.getElementById("distBar"),
    categoryPills: document.getElementById("categoryPills"),
    levelSelect: document.getElementById("levelSelect"),
    progressSelect: document.getElementById("progressSelect"),
    guideCountImportant: document.getElementById("guideCountImportant"),
    guideCountEasy: document.getElementById("guideCountEasy"),
    guideCountMedium: document.getElementById("guideCountMedium"),
    guideCountHard: document.getElementById("guideCountHard"),
    confettiLayer: document.getElementById("confettiLayer"),
    eraSelect: document.getElementById("eraSelect"),
    sortSelect: document.getElementById("sortSelect"),
    resultsCount: document.getElementById("resultsCount"),
    statShowing: document.getElementById("statShowing"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    catalog: document.getElementById("catalog"),
    emptyState: document.getElementById("emptyState"),
    viewButtons: Array.from(document.querySelectorAll(".view-btn")),
    compareDock: document.getElementById("compareDock"),
    compareCount: document.getElementById("compareCount"),
    compareChips: document.getElementById("compareChips"),
    clearCompareBtn: document.getElementById("clearCompareBtn"),
    openCompareBtn: document.getElementById("openCompareBtn"),
    detailModal: document.getElementById("detailModal"),
    detailContent: document.getElementById("detailContent"),
    closeDetailBtn: document.getElementById("closeDetailBtn"),
    prevLangBtn: document.getElementById("prevLangBtn"),
    nextLangBtn: document.getElementById("nextLangBtn"),
    modalCompareBtn: document.getElementById("modalCompareBtn"),
    compareModal: document.getElementById("compareModal"),
    compareGrid: document.getElementById("compareGrid"),
    closeCompareBtn: document.getElementById("closeCompareBtn"),
    spinModal: document.getElementById("spinModal"),
    closeSpinBtn: document.getElementById("closeSpinBtn"),
    spinCanvas: document.getElementById("spinCanvas"),
    spinActionBtn: document.getElementById("spinActionBtn"),
    spinUnstartedOnly: document.getElementById("spinUnstartedOnly"),
    spinResult: document.getElementById("spinResult"),
    toast: document.getElementById("toast")
  };

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getInitials(name) {
    const clean = name.replace(/[^a-zA-Z0-9+# ]/g, "").trim();
    if (clean.length <= 3) return clean.toUpperCase();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function highlightCode(code) {
    let html = escapeHtml(code);
    // Comments first (single-line //, #, --, ;)
    html = html.replace(/(\/\/[^\n]*|#[^\n]*|--[^\n]*)/g, '<span class="tok-cmt">$1</span>');
    // Strings
    html = html.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, '<span class="tok-str">$1</span>');
    // Keywords
    const kw = /\b(def|fn|func|function|class|module|public|private|static|void|int|float|const|let|var|return|if|else|for|while|end|begin|print|println|import|from|where|SELECT|FROM|WHERE|GROUP BY|ORDER BY|MATCH|RETURN|BEGIN|END|PROCEDURE|PROGRAM|program|with|use|actor|new|package|out|in|true|false|TRUE|FALSE)\b/g;
    html = html.replace(kw, '<span class="tok-kw">$1</span>');
    // Numbers
    html = html.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    return html;
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2100);
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("codeatlas-theme", theme);
  }

  function getProgressStatus(id) {
    return state.progress[id] || "none";
  }

  function progButtonsHtml(id, inline = false) {
    const status = getProgressStatus(id);
    return `
      <div class="prog-btn-group ${inline ? "inline" : ""}" role="group" aria-label="Learning progress">
        <button type="button" class="prog-btn ${status === "complete" ? "active" : ""}" data-prog-id="${id}" data-prog-val="complete" title="Mark Complete (80%)">Complete</button>
        <button type="button" class="prog-btn ${status === "half" ? "active" : ""}" data-prog-id="${id}" data-prog-val="half" title="Mark Half Complete (50%)">Half Complete</button>
        <button type="button" class="prog-btn ${status === "full" ? "active" : ""}" data-prog-id="${id}" data-prog-val="full" title="Mark Full Complete (100%)">Full Complete</button>
      </div>
    `;
  }

  function setProgress(id, val) {
    const lang = LANGUAGES.find((l) => l.id === id);
    if (!lang) return;
    const current = getProgressStatus(id);
    if (current === val) {
      delete state.progress[id];
      showToast(`${lang.name}: marked as Not Started`);
    } else {
      state.progress[id] = val;
      showToast(`${lang.name}: ${PROGRESS_META[val].label} (${PROGRESS_META[val].pct}%)`);
      if (val === "full") launchConfetti(38);
    }
    localStorage.setItem("codeatlas-progress", JSON.stringify(state.progress));
    renderProgressDashboard();
    renderFocusBanner();
    renderCatalog();
    if (state.activeLangId === id) {
      const box = document.getElementById("modalProgressArea");
      if (box) {
        const st = getProgressStatus(id);
        const meta = PROGRESS_META[st];
        box.innerHTML = `
          <div class="card-prog-row"><span>${meta.label}</span><span>${meta.pct}%</span></div>
          <div class="card-prog-track" style="margin-bottom:0.55rem"><div class="card-prog-fill status-${st}" style="width:${meta.pct}%"></div></div>
          ${progButtonsHtml(id)}
        `;
      }
    }
    if (lastSpunId === id && !els.spinResult.hidden) {
      renderSpinResult(id);
    }
  }

  function renderProgressDashboard() {
    let complete = 0, half = 0, full = 0, pctSum = 0;
    for (const l of LANGUAGES) {
      const st = getProgressStatus(l.id);
      if (st === "complete") complete++;
      else if (st === "half") half++;
      else if (st === "full") full++;
      pctSum += PROGRESS_META[st].pct;
    }
    const started = complete + half + full;
    const overall = Math.round(pctSum / LANGUAGES.length);

    els.countComplete.textContent = String(complete);
    els.countHalf.textContent = String(half);
    els.countFull.textContent = String(full);
    els.progressSummaryText.textContent = `${started} of ${LANGUAGES.length} languages started`;
    els.overallPct.textContent = `${overall}%`;
    els.overallBarFill.style.width = `${overall}%`;
    els.overallBarTrack.setAttribute("aria-valuenow", String(overall));
    els.resetProgressBtn.hidden = started === 0;
  }

  function renderLevelGuide() {
    let imp = 0, easy = 0, med = 0, hard = 0;
    for (const l of LANGUAGES) {
      if (isImportant(l.id)) imp++;
      const d = getDifficulty(l.id);
      if (d === "easy") easy++;
      else if (d === "hard") hard++;
      else med++;
    }
    els.guideCountImportant.textContent = String(imp);
    els.guideCountEasy.textContent = String(easy);
    els.guideCountMedium.textContent = String(med);
    els.guideCountHard.textContent = String(hard);

    document.querySelectorAll(".guide-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.levelPick === state.levelFilter);
    });
  }

  function renderFocusBanner() {
    const lang = state.focusLangId ? LANGUAGES.find((l) => l.id === state.focusLangId) : null;
    els.focusCard.classList.toggle("is-focus-active", Boolean(lang));
    if (!lang) {
      els.focusCard.innerHTML = `
        <div class="focus-empty">
          <div>
            <span class="focus-badge">Confused what to learn first?</span>
            <h3>Spin the wheel &amp; lock in your first language!</h3>
            <p>Take a free spin — whichever random language lands first becomes your focus mission, with live progress tracking.</p>
          </div>
          <button type="button" id="heroSpinBtn" class="btn btn-spin">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 3v9l6.36 3.64"></path>
            </svg>
            Free Spin Now
          </button>
        </div>
      `;
      return;
    }

    const cat = catMap.get(lang.categoryId);
    const st = getProgressStatus(lang.id);
    const meta = PROGRESS_META[st];
    els.focusCard.innerHTML = `
      <div class="focus-active">
        <div class="focus-active-head">
          <div class="focus-lang-row">
            <div class="lang-avatar" style="background:${cat.color}">${escapeHtml(getInitials(lang.name))}</div>
            <div>
              <span class="focus-badge">🎯 Your Focus Language • #${lang.id}</span>
              <h3 class="focus-active-title">${escapeHtml(lang.name)}</h3>
              <div class="focus-lang-meta">${escapeHtml(cat.name)} • ${meta.label} (${meta.pct}%)</div>
            </div>
          </div>
          <div style="display:flex;gap:0.4rem">
            <button type="button" class="btn btn-ghost btn-sm" data-open-lang="${lang.id}">Details</button>
            <button type="button" id="heroSpinBtn" class="btn btn-spin btn-sm">Spin Again</button>
          </div>
        </div>
        <div class="card-prog-track"><div class="card-prog-fill status-${st}" style="width:${meta.pct}%"></div></div>
        ${progButtonsHtml(lang.id)}
      </div>
    `;
  }

  function getFiltered() {
    const q = state.query.trim().toLowerCase();
    let list = LANGUAGES.filter((lang) => {
      if (state.categoryId !== "all" && lang.categoryId !== state.categoryId) return false;

      if (state.levelFilter !== "all") {
        if (state.levelFilter === "important") {
          if (!isImportant(lang.id)) return false;
        } else if (getDifficulty(lang.id) !== state.levelFilter) {
          return false;
        }
      }

      if (state.progressFilter !== "all") {
        const st = getProgressStatus(lang.id);
        if (state.progressFilter === "started") {
          if (st === "none") return false;
        } else if (st !== state.progressFilter) {
          return false;
        }
      }

      if (state.era !== "all") {
        const [minY, maxY] = state.era.split("-").map(Number);
        if (lang.year < minY || lang.year > maxY) return false;
      }

      if (q) {
        const cat = catMap.get(lang.categoryId);
        const hay = [
          lang.id,
          lang.name,
          lang.creator,
          lang.type,
          lang.note || "",
          lang.summary,
          cat ? cat.fullName : "",
          lang.paradigms.join(" "),
          lang.uses.join(" "),
          lang.year
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (state.sort === "year-asc") list.sort((a, b) => a.year - b.year || a.id - b.id);
    else if (state.sort === "year-desc") list.sort((a, b) => b.year - a.year || a.id - b.id);
    else list.sort((a, b) => a.id - b.id);

    return list;
  }

  function renderDistBar() {
    els.distBar.innerHTML = CATEGORIES.map((c) => {
      const dimmed = state.categoryId !== "all" && state.categoryId !== c.id ? "dimmed" : "";
      return `<button class="dist-seg ${dimmed}" data-cat="${c.id}" style="flex:${c.count};background:${c.color}" title="${c.fullName} (${c.count})" aria-label="${c.fullName}, ${c.count} entries"></button>`;
    }).join("");
  }

  function renderPills() {
    const allActive = state.categoryId === "all" ? "active" : "";
    let html = `<button class="pill ${allActive}" data-cat="all" role="tab" aria-selected="${state.categoryId === "all"}">All <span class="pill-count">100</span></button>`;
    for (const c of CATEGORIES) {
      const active = state.categoryId === c.id ? "active" : "";
      html += `<button class="pill ${active}" data-cat="${c.id}" role="tab" aria-selected="${state.categoryId === c.id}">
        <span class="pill-dot" style="background:${c.color}"></span>
        ${escapeHtml(c.name)}
        <span class="pill-count">${c.count}</span>
      </button>`;
    }
    els.categoryPills.innerHTML = html;
  }

  function cardHtml(lang, idx = 0) {
    const cat = catMap.get(lang.categoryId);
    const isSelected = state.compare.includes(lang.id);
    const isFocus = state.focusLangId === lang.id;
    const st = getProgressStatus(lang.id);
    const meta = PROGRESS_META[st];
    const noteBadge = lang.note ? `<span class="card-note">${escapeHtml(lang.note)}</span>` : "";
    const focusFlag = isFocus ? `<span class="focus-flag">🎯 Focus</span>` : "";
    return `
      <article class="lang-card ${isSelected ? "selected-compare" : ""} ${isFocus ? "is-focus" : ""}" style="--cat-color:${cat.color};--stagger:${Math.min(idx, 14)}" data-id="${lang.id}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(lang.name)}">
        <div class="card-top">
          <div class="card-identity">
            <div class="lang-avatar" style="background:${cat.color}">${escapeHtml(getInitials(lang.name))}</div>
            <div class="card-name-wrap">
              <h3 class="card-name">${escapeHtml(lang.name)}</h3>
              <div class="card-meta">${lang.year} • ${escapeHtml(lang.creator.split("(")[0].trim())}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.3rem;flex-shrink:0">
            ${focusFlag}
            <span class="card-rank">#${String(lang.id).padStart(2, "0")}</span>
          </div>
        </div>
        ${levelBadgesHtml(lang.id)}
        <p class="card-summary">${escapeHtml(lang.summary)}</p>
        ${noteBadge}
        <div class="card-tags">
          ${lang.paradigms.slice(0, 3).map((p) => `<span class="tag">${escapeHtml(p)}</span>`).join("")}
        </div>
        <div>
          <div class="card-prog-row">
            <span>${meta.label}</span>
            <span>${meta.pct}%</span>
          </div>
          <div class="card-prog-track"><div class="card-prog-fill status-${st}" style="width:${meta.pct}%"></div></div>
        </div>
        ${progButtonsHtml(lang.id)}
        <div class="card-actions">
          <span class="card-type">${escapeHtml(lang.type)}</span>
          <button class="compare-toggle ${isSelected ? "active" : ""}" data-compare="${lang.id}" aria-label="Toggle compare for ${escapeHtml(lang.name)}">
            ${isSelected ? "✓ Added" : "+ Compare"}
          </button>
        </div>
      </article>
    `;
  }

  function tableHtml(list) {
    return `
      <div class="table-wrap">
        <table class="lang-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Language</th>
              <th>Level</th>
              <th>Category</th>
              <th>Year</th>
              <th>Progress</th>
              <th>Compare</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((lang) => {
              const cat = catMap.get(lang.categoryId);
              const isSelected = state.compare.includes(lang.id);
              const isFocus = state.focusLangId === lang.id;
              return `
                <tr data-id="${lang.id}">
                  <td><code>#${String(lang.id).padStart(2, "0")}</code></td>
                  <td><strong>${escapeHtml(lang.name)}</strong>${isFocus ? ` <span class="focus-flag">🎯 Focus</span>` : ""}${lang.note ? ` <span class="card-note" style="margin-left:6px">${escapeHtml(lang.note)}</span>` : ""}</td>
                  <td>${levelBadgesHtml(lang.id)}</td>
                  <td><span class="cat-badge"><span class="cat-dot" style="background:${cat.color}"></span>${escapeHtml(cat.name)}</span></td>
                  <td><code>${lang.year}</code></td>
                  <td>${progButtonsHtml(lang.id, true)}</td>
                  <td><button class="compare-toggle ${isSelected ? "active" : ""}" data-compare="${lang.id}">${isSelected ? "✓ Added" : "+ Compare"}</button></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCatalog() {
    const filtered = getFiltered();
    els.resultsCount.textContent = `Showing ${filtered.length} of ${LANGUAGES.length}`;
    els.statShowing.textContent = String(filtered.length);

    const hasFilters = state.query.trim() !== "" || state.categoryId !== "all" || state.levelFilter !== "all" || state.progressFilter !== "all" || state.era !== "all" || state.sort !== "id-asc";
    els.resetFiltersBtn.hidden = !hasFilters;

    renderDistBar();
    renderPills();
    renderLevelGuide();

    els.viewButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    if (filtered.length === 0) {
      els.catalog.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    if (state.view === "table") {
      els.catalog.innerHTML = tableHtml(filtered);
      return;
    }

    if (state.view === "grid" || state.sort !== "id-asc") {
      els.catalog.innerHTML = `<div class="cards-grid">${filtered.map((l, i) => cardHtml(l, i)).join("")}</div>`;
      return;
    }

    // Grouped by category
    const sections = CATEGORIES.map((cat) => {
      const items = filtered.filter((l) => l.categoryId === cat.id);
      if (items.length === 0) return "";
      const minId = items[0].id;
      const maxId = items[items.length - 1].id;
      return `
        <section class="cat-section">
          <div class="cat-header">
            <div class="cat-title-wrap">
              <span class="cat-num" style="background:${cat.color}">${cat.id}</span>
              <h2>${escapeHtml(cat.fullName)}</h2>
            </div>
            <span class="cat-range">#${minId}–#${maxId} (${items.length})</span>
          </div>
          <div class="cards-grid">${items.map((l, i) => cardHtml(l, i)).join("")}</div>
        </section>
      `;
    }).join("");
    els.catalog.innerHTML = sections;
  }

  function renderCompareDock() {
    if (state.compare.length === 0) {
      els.compareDock.hidden = true;
      return;
    }
    els.compareDock.hidden = false;
    els.compareCount.textContent = `${state.compare.length}/3`;
    els.compareChips.innerHTML = state.compare.map((id) => {
      const lang = LANGUAGES.find((l) => l.id === id);
      return `<span class="compare-chip">${escapeHtml(lang.name)} <button data-remove-compare="${id}" aria-label="Remove ${escapeHtml(lang.name)}">×</button></span>`;
    }).join("");
    els.openCompareBtn.disabled = state.compare.length < 2;
    els.openCompareBtn.style.opacity = state.compare.length < 2 ? "0.55" : "1";
  }

  function toggleCompare(id) {
    const idx = state.compare.indexOf(id);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
    } else {
      if (state.compare.length >= 3) {
        showToast("You can compare up to 3 languages at once.");
        return;
      }
      state.compare.push(id);
      const lang = LANGUAGES.find((l) => l.id === id);
      showToast(`Added ${lang.name} to compare`);
    }
    renderCompareDock();
    renderCatalog();
    if (state.activeLangId === id) updateModalCompareBtn();
  }

  function updateModalCompareBtn() {
    if (!state.activeLangId) return;
    const isIn = state.compare.includes(state.activeLangId);
    els.modalCompareBtn.textContent = isIn ? "✓ In Compare List" : "+ Add to Compare";
  }

  // Language modal 400-question state
  const langModalState = {
    tab: "overview", // "overview" | "practice"
    tier: "important", // "important" | "easy" | "medium" | "hard"
    page: 1,
    openAns: {},
    qProgress: loadJson("codeatlas-lang-q-progress", {})
  };

  function renderDetailModalContent(lang) {
    const cat = catMap.get(lang.categoryId);
    const tabsHtml = `
      <div class="modal-tabs" role="tablist">
        <button type="button" class="modal-tab-btn ${langModalState.tab === "overview" ? "active" : ""}" data-modal-tab="overview">Overview &amp; Code</button>
        <button type="button" class="modal-tab-btn ${langModalState.tab === "practice" ? "active" : ""}" data-modal-tab="practice">💻 Coding (400 Qs)</button>
        <button type="button" class="modal-tab-btn ${langModalState.tab === "theory" ? "active" : ""}" data-modal-tab="theory">🗣️ English &amp; Theory Qs</button>
      </div>
    `;

    let bodyHtml = "";
    if (langModalState.tab === "overview") {
      bodyHtml = `
        <div style="margin-top:0.4rem;display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center">
          ${levelBadgesHtml(lang.id)}
          ${lang.note ? `<span class="card-note">${escapeHtml(lang.note)}</span>` : ""}
        </div>

        <p class="detail-summary">${escapeHtml(lang.summary)}</p>

        <div class="detail-grid">
          <div class="detail-box"><span>First Appeared</span><strong>${lang.year}</strong></div>
          <div class="detail-box"><span>Type</span><strong>${escapeHtml(lang.type)}</strong></div>
          <div class="detail-box"><span>Creator</span><strong>${escapeHtml(lang.creator)}</strong></div>
        </div>

        <div class="detail-section-label">Your Progress</div>
        <div id="modalProgressArea">
          <div class="card-prog-row"><span>${PROGRESS_META[getProgressStatus(lang.id)].label}</span><span>${PROGRESS_META[getProgressStatus(lang.id)].pct}%</span></div>
          <div class="card-prog-track" style="margin-bottom:0.55rem"><div class="card-prog-fill status-${getProgressStatus(lang.id)}" style="width:${PROGRESS_META[getProgressStatus(lang.id)].pct}%"></div></div>
          ${progButtonsHtml(lang.id)}
        </div>

        <div class="detail-section-label">Paradigms</div>
        <div class="card-tags">${lang.paradigms.map((p) => `<span class="tag">${escapeHtml(p)}</span>`).join("")}</div>

        <div class="detail-section-label">Common Use Cases</div>
        <div class="card-tags">${lang.uses.map((u) => `<span class="tag">${escapeHtml(u)}</span>`).join("")}</div>

        ${typeof getLanguageCareerAndProjects === "function" ? (() => {
          const cp = getLanguageCareerAndProjects(lang);
          return `
            <div class="detail-section-label">🚀 Important Big Projects to Build</div>
            <ul class="eng-list" style="margin-bottom:0.65rem">
              ${cp.projects.map((pr) => `<li>${escapeHtml(pr)}</li>`).join("")}
            </ul>
            <div class="detail-section-label">🧭 Career Fields You Can Enter</div>
            <div class="card-tags">${cp.fields.map((f) => `<span class="tag">${escapeHtml(f)}</span>`).join("")}</div>
          `;
        })() : ""}

        <div class="detail-section-label">Sample Snippet</div>
        <div class="code-block-wrap">
          <div class="code-block-head">
            <span>${escapeHtml(lang.name)} example</span>
            <button id="copyCodeBtn" class="copy-btn" type="button">Copy code</button>
          </div>
          <pre class="code-pre"><code>${highlightCode(lang.snippet)}</code></pre>
        </div>
      `;
    } else if (langModalState.tab === "theory" && typeof getLanguageQuestions === "function") {
      const bank = getLanguageQuestions(lang);
      const list = bank.theory || [];
      const perPage = 10;
      const totalPages = Math.max(1, Math.ceil(list.length / perPage));
      langModalState.page = Math.min(Math.max(1, langModalState.page), totalPages);
      const slice = list.slice((langModalState.page - 1) * perPage, langModalState.page * perPage);
      bodyHtml = `
        <div class="vvi-banner">
          <div>
            <strong>🗣️ Separate English &amp; Theory Questions for ${escapeHtml(lang.name)}</strong>
            <span> • Practice speaking clear, confident interview answers about ${escapeHtml(lang.name)}.</span>
          </div>
        </div>
        <div class="lang-q-list">
          ${slice.map((q) => {
            const st = langModalState.qProgress[q.id] || "none";
            const isOpen = Boolean(langModalState.openAns[q.id]);
            return `
              <div class="lang-q-item">
                <div class="lang-q-head">
                  <span class="lvl-badge lvl-important">${escapeHtml(q.tag)} #${q.num}</span>
                </div>
                <p class="lang-q-text">${escapeHtml(q.question)}</p>
                ${isOpen ? `<div class="lang-q-ans"><strong>Suggested Answer:</strong> ${escapeHtml(q.answer)}</div>` : ""}
                <div class="lang-q-foot">
                  <button type="button" class="btn btn-ghost btn-sm" data-lang-ans="${q.id}">${isOpen ? "Hide Answer" : "Show Answer"}</button>
                  <div class="prog-btn-group inline">
                    <button type="button" class="prog-btn ${st === "complete" ? "active" : ""}" data-lq-id="${q.id}" data-lq-val="complete">Complete</button>
                    <button type="button" class="prog-btn ${st === "half" ? "active" : ""}" data-lq-id="${q.id}" data-lq-val="half">Half Complete</button>
                    <button type="button" class="prog-btn ${st === "full" ? "active" : ""}" data-lq-id="${q.id}" data-lq-val="full">Full Complete</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="pagination-bar" style="margin-top:0.85rem">
          <button type="button" class="btn btn-ghost btn-sm" data-lq-page="${langModalState.page - 1}" ${langModalState.page <= 1 ? "disabled" : ""}>← Prev</button>
          <span class="page-info">Page ${langModalState.page} of ${totalPages} (${list.length} Qs)</span>
          <button type="button" class="btn btn-ghost btn-sm" data-lq-page="${langModalState.page + 1}" ${langModalState.page >= totalPages ? "disabled" : ""}>Next →</button>
        </div>
      `;
    } else if (typeof getLanguageQuestions === "function") {
      const bank = getLanguageQuestions(lang);
      const tierList = bank[langModalState.tier] || bank.important;
      const perPage = 10;
      const totalPages = Math.max(1, Math.ceil(tierList.length / perPage));
      langModalState.page = Math.min(Math.max(1, langModalState.page), totalPages);
      const slice = tierList.slice((langModalState.page - 1) * perPage, langModalState.page * perPage);

      bodyHtml = `
        <div class="vvi-banner">
          <div>
            <strong>🔥 VERY VERY IMPORTANT: Interview Coding Mix (100 Qs)</strong>
            <span> • Total 400 coding questions for ${escapeHtml(lang.name)} (100 Easy + 100 Medium + 100 Hard + 100 Interview Mix)</span>
          </div>
        </div>
        <div class="tier-pills">
          <button type="button" class="pill ${langModalState.tier === "important" ? "active" : ""}" data-lang-tier="important">⭐ Very Very Important <span class="pill-count">100</span></button>
          <button type="button" class="pill ${langModalState.tier === "easy" ? "active" : ""}" data-lang-tier="easy">🟢 Easy <span class="pill-count">100</span></button>
          <button type="button" class="pill ${langModalState.tier === "medium" ? "active" : ""}" data-lang-tier="medium">🟡 Medium <span class="pill-count">100</span></button>
          <button type="button" class="pill ${langModalState.tier === "hard" ? "active" : ""}" data-lang-tier="hard">🔴 Hard <span class="pill-count">100</span></button>
        </div>
        <div class="lang-q-list">
          ${slice.map((q) => {
            const st = langModalState.qProgress[q.id] || "none";
            const isOpen = Boolean(langModalState.openAns[q.id]);
            return `
              <div class="lang-q-item ${q.tier === "important" ? "vvi" : ""}">
                <div class="lang-q-head">
                  <span class="lvl-badge ${q.tier === "important" ? "lvl-important" : q.tier === "easy" ? "lvl-easy" : q.tier === "hard" ? "lvl-hard" : "lvl-medium"}">${escapeHtml(q.tag)} #${q.num}</span>
                </div>
                <p class="lang-q-text">${escapeHtml(q.question)}</p>
                ${q.code ? `<pre class="lang-q-code"><code>${escapeHtml(q.code)}</code></pre>` : ""}
                ${isOpen ? `<div class="lang-q-ans"><strong>Approach:</strong> ${escapeHtml(q.answer)}</div>` : ""}
                <div class="lang-q-foot">
                  <button type="button" class="btn btn-ghost btn-sm" data-lang-ans="${q.id}">${isOpen ? "Hide Approach" : "Show Approach"}</button>
                  <div class="prog-btn-group inline">
                    <button type="button" class="prog-btn ${st === "complete" ? "active" : ""}" data-lq-id="${q.id}" data-lq-val="complete">Complete</button>
                    <button type="button" class="prog-btn ${st === "half" ? "active" : ""}" data-lq-id="${q.id}" data-lq-val="half">Half Complete</button>
                    <button type="button" class="prog-btn ${st === "full" ? "active" : ""}" data-lq-id="${q.id}" data-lq-val="full">Full Complete</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="pagination-bar" style="margin-top:0.85rem">
          <button type="button" class="btn btn-ghost btn-sm" data-lq-page="${langModalState.page - 1}" ${langModalState.page <= 1 ? "disabled" : ""}>← Prev</button>
          <span class="page-info">Page ${langModalState.page} of ${totalPages} (${tierList.length} Qs)</span>
          <button type="button" class="btn btn-ghost btn-sm" data-lq-page="${langModalState.page + 1}" ${langModalState.page >= totalPages ? "disabled" : ""}>Next →</button>
        </div>
      `;
    }

    els.detailContent.innerHTML = `
      <div class="detail-header">
        <div class="detail-avatar" style="background:${cat.color}">${escapeHtml(getInitials(lang.name))}</div>
        <div>
          <div class="detail-kicker">#${String(lang.id).padStart(2, "0")} • ${escapeHtml(cat.fullName)}</div>
          <h2 id="modalTitle">${escapeHtml(lang.name)}</h2>
        </div>
      </div>
      ${tabsHtml}
      ${bodyHtml}
    `;

    const copyBtn = document.getElementById("copyCodeBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lang.snippet);
          showToast(`Copied ${lang.name} snippet`);
        } catch {
          showToast("Copy failed — select code manually");
        }
      });
    }

    els.detailContent.querySelectorAll("[data-modal-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        langModalState.tab = btn.dataset.modalTab;
        langModalState.page = 1;
        renderDetailModalContent(lang);
      });
    });

    els.detailContent.querySelectorAll("[data-lang-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        langModalState.tier = btn.dataset.langTier;
        langModalState.page = 1;
        renderDetailModalContent(lang);
      });
    });

    els.detailContent.querySelectorAll("[data-lang-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.langAns;
        langModalState.openAns[qid] = !langModalState.openAns[qid];
        renderDetailModalContent(lang);
      });
    });

    els.detailContent.querySelectorAll("[data-lq-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.lqId;
        const val = btn.dataset.lqVal;
        if (langModalState.qProgress[qid] === val) delete langModalState.qProgress[qid];
        else langModalState.qProgress[qid] = val;
        localStorage.setItem("codeatlas-lang-q-progress", JSON.stringify(langModalState.qProgress));
        renderDetailModalContent(lang);
      });
    });

    els.detailContent.querySelectorAll("[data-lq-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = Number(btn.dataset.lqPage);
        if (p >= 1) {
          langModalState.page = p;
          renderDetailModalContent(lang);
        }
      });
    });
  }

  function openDetail(id) {
    const lang = LANGUAGES.find((l) => l.id === id);
    if (!lang) return;
    state.activeLangId = id;
    langModalState.tab = "overview";
    langModalState.page = 1;
    renderDetailModalContent(lang);

    updateModalCompareBtn();
    els.prevLangBtn.disabled = id === 1;
    els.nextLangBtn.disabled = id === LANGUAGES.length;
    els.detailModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDetail() {
    els.detailModal.hidden = true;
    state.activeLangId = null;
    if (els.compareModal.hidden) document.body.style.overflow = "";
  }

  function openCompare() {
    if (state.compare.length < 2) {
      showToast("Select at least 2 languages to compare.");
      return;
    }
    const items = state.compare.map((id) => LANGUAGES.find((l) => l.id === id));
    const headRow = `<tr><th>Property</th>${items.map((l) => {
      const cat = catMap.get(l.categoryId);
      return `<td style="border-top:3px solid ${cat.color}"><strong>#${l.id} ${escapeHtml(l.name)}</strong></td>`;
    }).join("")}</tr>`;

    const row = (label, fn) => `<tr><th>${label}</th>${items.map((l) => `<td>${fn(l)}</td>`).join("")}</tr>`;

    els.compareGrid.innerHTML = `
      <table class="compare-table">
        ${headRow}
        ${row("Category", (l) => escapeHtml(catMap.get(l.categoryId).name))}
        ${row("First Appeared", (l) => `<code>${l.year}</code>`)}
        ${row("Creator", (l) => escapeHtml(l.creator))}
        ${row("Type", (l) => escapeHtml(l.type))}
        ${row("Paradigms", (l) => escapeHtml(l.paradigms.join(", ")))}
        ${row("Use Cases", (l) => escapeHtml(l.uses.join(", ")))}
        ${row("Summary", (l) => escapeHtml(l.summary))}
        ${row("Snippet", (l) => `<pre><code>${highlightCode(l.snippet)}</code></pre>`)}
      </table>
    `;
    els.compareModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCompare() {
    els.compareModal.hidden = true;
    if (els.detailModal.hidden) document.body.style.overflow = "";
  }

  // --- Free Spin Wheel ---
  let wheelAngle = 0;
  let spinning = false;
  let lastSpunId = null;

  function drawWheel(angle) {
    const canvas = els.spinCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const r = size / 2;
    const slices = 16;
    const arc = (2 * Math.PI) / slices;
    const palette = ["#3b82f6", "#06b6d4", "#f97316", "#a855f7", "#10b981", "#eab308", "#f43f5e", "#6366f1"];

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(r, r);
    ctx.rotate(angle);

    for (let i = 0; i < slices; i++) {
      const start = i * arc;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r - 2, start, start + arc);
      ctx.closePath();
      ctx.fillStyle = palette[i % palette.length];
      ctx.fill();
      ctx.strokeStyle = "rgba(15,23,42,0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const sample = LANGUAGES[(i * 6) % LANGUAGES.length];
      ctx.save();
      ctx.rotate(start + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px Inter, system-ui, sans-serif";
      ctx.fillText(sample.name.slice(0, 10), r - 14, 4);
      ctx.restore();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, 2 * Math.PI);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.font = "bold 11px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("100", 0, 0);
    ctx.restore();
  }

  function renderSpinResult(id) {
    const lang = LANGUAGES.find((l) => l.id === id);
    if (!lang) return;
    const cat = catMap.get(lang.categoryId);
    const st = getProgressStatus(id);
    const meta = PROGRESS_META[st];
    els.spinResult.innerHTML = `
      <div class="spin-result-head">
        <div class="lang-avatar" style="background:${cat.color};width:44px;height:44px">${escapeHtml(getInitials(lang.name))}</div>
        <div>
          <div class="detail-kicker">Your Next Language • #${lang.id} (${escapeHtml(cat.name)})</div>
          <h3>${escapeHtml(lang.name)}</h3>
        </div>
      </div>
      <p>${escapeHtml(lang.summary)}</p>
      ${levelBadgesHtml(id)}
      <div>
        <div class="card-prog-row"><span>Current Progress: ${meta.label}</span><span>${meta.pct}%</span></div>
        <div class="card-prog-track"><div class="card-prog-fill status-${st}" style="width:${meta.pct}%"></div></div>
      </div>
      ${progButtonsHtml(id)}
      <div class="spin-result-actions">
        <button type="button" class="btn btn-primary btn-sm" id="spinOpenDetailBtn">Start Learning (Details)</button>
      </div>
    `;
    els.spinResult.hidden = false;
    document.getElementById("spinOpenDetailBtn").addEventListener("click", () => {
      closeSpin();
      openDetail(id);
    });
  }

  function openSpin() {
    drawWheel(wheelAngle);
    els.spinModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (lastSpunId) renderSpinResult(lastSpunId);
  }

  function closeSpin() {
    els.spinModal.hidden = true;
    if (els.detailModal.hidden && els.compareModal.hidden) document.body.style.overflow = "";
  }

  function startSpin() {
    if (spinning) return;
    let pool = LANGUAGES;
    if (els.spinUnstartedOnly.checked) {
      const unstarted = LANGUAGES.filter((l) => getProgressStatus(l.id) === "none");
      if (unstarted.length > 0) pool = unstarted;
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    spinning = true;
    const wheelWrap = els.spinCanvas.closest(".wheel-wrap");
    if (wheelWrap) wheelWrap.classList.add("spinning");
    els.spinActionBtn.disabled = true;
    els.spinActionBtn.textContent = "Spinning...";
    els.spinResult.hidden = true;

    const startAngle = wheelAngle;
    const extraTurns = (5 + Math.random() * 3) * Math.PI * 2;
    const duration = 3000;
    const startTime = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      wheelAngle = startAngle + extraTurns * ease;
      drawWheel(wheelAngle);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        spinning = false;
        if (wheelWrap) wheelWrap.classList.remove("spinning");
        els.spinActionBtn.disabled = false;
        els.spinActionBtn.textContent = "Spin Again!";
        lastSpunId = chosen.id;
        state.focusLangId = chosen.id;
        localStorage.setItem("codeatlas-focus", String(chosen.id));
        renderSpinResult(chosen.id);
        renderFocusBanner();
        renderCatalog();
        launchConfetti(58);
        showToast(`🎯 Locked in: ${chosen.name}!`);
      }
    }
    requestAnimationFrame(frame);
  }

  function resetFilters() {
    state.query = "";
    state.categoryId = "all";
    state.levelFilter = "all";
    state.progressFilter = "all";
    state.era = "all";
    state.sort = "id-asc";
    els.searchInput.value = "";
    els.levelSelect.value = "all";
    els.progressSelect.value = "all";
    els.eraSelect.value = "all";
    els.sortSelect.value = "id-asc";
    renderCatalog();
  }

  // Event listeners
  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderCatalog();
  });

  els.levelSelect.addEventListener("change", (e) => {
    state.levelFilter = e.target.value;
    renderCatalog();
  });

  document.querySelectorAll(".guide-card").forEach((card) => {
    card.addEventListener("click", () => {
      const pick = card.dataset.levelPick;
      state.levelFilter = state.levelFilter === pick ? "all" : pick;
      els.levelSelect.value = state.levelFilter;
      renderCatalog();
      const target = document.querySelector(".controls-bar");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  els.progressSelect.addEventListener("change", (e) => {
    state.progressFilter = e.target.value;
    renderCatalog();
  });

  els.resetProgressBtn.addEventListener("click", () => {
    state.progress = {};
    localStorage.removeItem("codeatlas-progress");
    renderProgressDashboard();
    renderFocusBanner();
    renderCatalog();
    showToast("All progress cleared.");
  });

  els.spinBtn.addEventListener("click", openSpin);
  els.closeSpinBtn.addEventListener("click", closeSpin);
  els.spinActionBtn.addEventListener("click", startSpin);
  els.spinModal.addEventListener("click", (e) => {
    if (e.target === els.spinModal) closeSpin();
  });

  els.focusCard.addEventListener("click", (e) => {
    if (e.target.closest("#heroSpinBtn")) {
      openSpin();
      return;
    }
    const openBtn = e.target.closest("[data-open-lang]");
    if (openBtn) openDetail(Number(openBtn.dataset.openLang));
  });

  // Global delegation for progress buttons across cards, table, modals, focus banner & spin result
  document.addEventListener("click", (e) => {
    const progBtn = e.target.closest("[data-prog-id][data-prog-val]");
    if (!progBtn) return;
    e.stopPropagation();
    setProgress(Number(progBtn.dataset.progId), progBtn.dataset.progVal);
  });

  els.eraSelect.addEventListener("change", (e) => {
    state.era = e.target.value;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  els.themeToggle.addEventListener("click", () => {
    setTheme(state.theme === "dark" ? "light" : "dark");
  });

  els.randomBtn.addEventListener("click", () => {
    const pick = LANGUAGES[Math.floor(Math.random() * LANGUAGES.length)];
    openDetail(pick.id);
  });

  els.resetFiltersBtn.addEventListener("click", resetFilters);
  els.emptyResetBtn.addEventListener("click", resetFilters);

  els.categoryPills.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-cat]");
    if (!pill) return;
    state.categoryId = pill.dataset.cat === "all" ? "all" : Number(pill.dataset.cat);
    renderCatalog();
  });

  els.distBar.addEventListener("click", (e) => {
    const seg = e.target.closest("[data-cat]");
    if (!seg) return;
    const id = Number(seg.dataset.cat);
    state.categoryId = state.categoryId === id ? "all" : id;
    renderCatalog();
  });

  els.viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      localStorage.setItem("codeatlas-view", state.view);
      renderCatalog();
    });
  });

  els.catalog.addEventListener("click", (e) => {
    if (e.target.closest("[data-prog-id]")) return;
    const cmpBtn = e.target.closest("[data-compare]");
    if (cmpBtn) {
      e.stopPropagation();
      toggleCompare(Number(cmpBtn.dataset.compare));
      return;
    }
    const card = e.target.closest("[data-id]");
    if (card) openDetail(Number(card.dataset.id));
  });

  els.catalog.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".lang-card[data-id]");
      if (card && e.target === card) {
        e.preventDefault();
        openDetail(Number(card.dataset.id));
      }
    }
  });

  els.compareChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-compare]");
    if (btn) toggleCompare(Number(btn.dataset.removeCompare));
  });

  els.clearCompareBtn.addEventListener("click", () => {
    state.compare = [];
    renderCompareDock();
    renderCatalog();
    updateModalCompareBtn();
  });

  els.openCompareBtn.addEventListener("click", openCompare);
  els.closeDetailBtn.addEventListener("click", closeDetail);
  els.closeCompareBtn.addEventListener("click", closeCompare);

  els.detailModal.addEventListener("click", (e) => {
    if (e.target === els.detailModal) closeDetail();
  });

  els.compareModal.addEventListener("click", (e) => {
    if (e.target === els.compareModal) closeCompare();
  });

  els.prevLangBtn.addEventListener("click", () => {
    if (state.activeLangId > 1) openDetail(state.activeLangId - 1);
  });

  els.nextLangBtn.addEventListener("click", () => {
    if (state.activeLangId < LANGUAGES.length) openDetail(state.activeLangId + 1);
  });

  els.modalCompareBtn.addEventListener("click", () => {
    if (state.activeLangId) toggleCompare(state.activeLangId);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== els.searchInput && els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) {
      e.preventDefault();
      els.searchInput.focus();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === "Escape") {
      const profM = document.getElementById("profileModal");
      if (profM && !profM.hidden) { profM.hidden = true; if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) document.body.style.overflow = ""; return; }
      const calM = document.getElementById("calModal");
      if (calM && !calM.hidden) { calM.hidden = true; if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) document.body.style.overflow = ""; return; }
      if (!els.spinModal.hidden) closeSpin();
      else if (!els.compareModal.hidden) closeCompare();
      else if (!els.detailModal.hidden) closeDetail();
    } else if (!els.detailModal.hidden) {
      if (e.key === "ArrowLeft" && state.activeLangId > 1) openDetail(state.activeLangId - 1);
      if (e.key === "ArrowRight" && state.activeLangId < LANGUAGES.length) openDetail(state.activeLangId + 1);
    }
  });

  // Initialize
  setTheme(state.theme);
  renderProgressDashboard();
  renderFocusBanner();
  renderCatalog();
  renderCompareDock();

  // ==================== 4-PAGE ROUTING, SPOTLIGHTS, APTITUDE, ENGLISH & CALENDAR ====================
  const validPages = ["home", "languages", "aptitude", "english", "projects"];
  const FULL_APTITUDE_BANK = typeof buildAptitudeBank === "function" && typeof APTITUDE_QUESTIONS !== "undefined"
    ? buildAptitudeBank(APTITUDE_QUESTIONS)
    : (typeof APTITUDE_QUESTIONS !== "undefined" ? APTITUDE_QUESTIONS : []);

  const PAGE_LABELS = {
    home: "Home",
    languages: "100 Languages",
    aptitude: "Aptitude",
    english: "English & Interview",
    projects: "Projects & Fields"
  };

  let currentPage = "home";

  const aptState = {
    topic: "All",
    level: "all",
    page: 1,
    perPage: 20,
    solved: loadJson("codeatlas-apt-solved", {}),
    progress: loadJson("codeatlas-apt-progress", {}),
    selected: {},
    openHint: {},
    openTrick: {},
    openSolution: {},
    generated: []
  };
  const engState = {
    checked: loadJson("codeatlas-eng-checked", {}),
    moduleProgress: loadJson("codeatlas-eng-mod-progress", {})
  };
  const calState = {
    year: 2026,
    month: 11, // 0-indexed: 11 = December 2026
    selectedDate: "2026-12-26",
    entries: loadJson("codeatlas-calendar", {
      "2026-12-26": { tags: ["Coding"], note: "Explore CodeAtlas Hub & pick first language" }
    })
  };

  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MIN_CAL = { year: 2026, month: 11 }; // Dec 2026
  const MAX_CAL = { year: 2027, month: 11 }; // Dec 2027

  function getAllAptQuestions() {
    return [...aptState.generated, ...FULL_APTITUDE_BANK];
  }

  function itemProgButtonsHtml(scope, id, status) {
    return `
      <div class="prog-btn-group inline" role="group" aria-label="Item progress">
        <button type="button" class="prog-btn ${status === "complete" ? "active" : ""}" data-item-scope="${scope}" data-item-id="${id}" data-item-val="complete">Complete</button>
        <button type="button" class="prog-btn ${status === "half" ? "active" : ""}" data-item-scope="${scope}" data-item-id="${id}" data-item-val="half">Half Complete</button>
        <button type="button" class="prog-btn ${status === "full" ? "active" : ""}" data-item-scope="${scope}" data-item-id="${id}" data-item-val="full">Full Complete</button>
      </div>
    `;
  }

  function updateHomeSnapshots() {
    const langPct = els.overallPct ? els.overallPct.textContent : "0%";
    const started = Object.keys(state.progress).length;
    const hLang = document.getElementById("homeLangProgress");
    if (hLang) hLang.textContent = `${langPct} (${started}/100 started)`;

    const allQ = getAllAptQuestions();
    const solvedCount = Object.keys(aptState.solved).filter((k) => aptState.solved[k]).length;
    const hApt = document.getElementById("homeAptProgress");
    if (hApt) hApt.textContent = `${solvedCount}/${allQ.length} solved`;

    const totalC = typeof ENGLISH_CHECKLIST !== "undefined" ? ENGLISH_CHECKLIST.length : 0;
    const checkedCount = Object.keys(engState.checked).filter((k) => engState.checked[k]).length;
    const hEng = document.getElementById("homeEngProgress");
    if (hEng) hEng.textContent = `${checkedCount}/${totalC} practiced`;
  }

  function showPage(pageName, updateHash = true) {
    const page = validPages.includes(pageName) ? pageName : "home";
    currentPage = page;
    validPages.forEach((p) => {
      const el = document.getElementById(`page-${p}`);
      if (el) el.hidden = p !== page;
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.nav === page);
    });
    const nextIdx = (validPages.indexOf(page) + 1) % validPages.length;
    const nextName = validPages[nextIdx];
    const nextLabel = document.getElementById("nextPageLabel");
    if (nextLabel) nextLabel.textContent = `Next: ${PAGE_LABELS[nextName]}`;
    const timerW = document.getElementById("aptTimerWidget");
    if (timerW) timerW.hidden = page !== "aptitude";
    if (updateHash) history.replaceState(null, "", `#${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
    updateHomeSnapshots();
  }

  const nextPageArrow = document.getElementById("nextPageArrow");
  if (nextPageArrow) {
    nextPageArrow.addEventListener("click", () => {
      const nextIdx = (validPages.indexOf(currentPage) + 1) % validPages.length;
      showPage(validPages[nextIdx]);
    });
  }

  document.addEventListener("click", (e) => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      showPage(navTrigger.dataset.nav);
      return;
    }

    const calOpenTrigger = e.target.closest("[data-open-cal]");
    if (calOpenTrigger) {
      openCalendar();
      return;
    }

    const itemProgBtn = e.target.closest("[data-item-scope][data-item-id][data-item-val]");
    if (itemProgBtn) {
      const { itemScope, itemId, itemVal } = itemProgBtn.dataset;
      if (itemScope === "apt") {
        if (aptState.progress[itemId] === itemVal) delete aptState.progress[itemId];
        else {
          aptState.progress[itemId] = itemVal;
          if (itemVal === "full") launchConfetti(28);
        }
        localStorage.setItem("codeatlas-apt-progress", JSON.stringify(aptState.progress));
        showToast(`Question ${itemId.toUpperCase()}: ${PROGRESS_META[aptState.progress[itemId] || "none"].label}`);
        renderAptitude();
      } else if (itemScope === "eng") {
        if (engState.moduleProgress[itemId] === itemVal) delete engState.moduleProgress[itemId];
        else {
          engState.moduleProgress[itemId] = itemVal;
          if (itemVal === "full") launchConfetti(28);
        }
        localStorage.setItem("codeatlas-eng-mod-progress", JSON.stringify(engState.moduleProgress));
        showToast(`Module updated: ${PROGRESS_META[engState.moduleProgress[itemId] || "none"].label}`);
        renderEnglishPage();
      }
    }
  });

  const homeSpinTrigger = document.getElementById("homeSpinTrigger");
  if (homeSpinTrigger) {
    homeSpinTrigger.addEventListener("click", () => {
      showPage("languages");
      openSpin();
    });
  }

  // Render Home Spotlights
  function renderFuturePredictions() {
    const grid = document.getElementById("futureGrid");
    if (grid && typeof FUTURE_PREDICTIONS !== "undefined") {
      grid.innerHTML = FUTURE_PREDICTIONS.map((f) => `
        <button type="button" class="future-card" style="--f-color:${f.color}" data-future-id="${f.id}">
          <div class="future-head">
            <span class="future-name">${escapeHtml(f.name)}</span>
            <span class="future-score">${f.score}/100</span>
          </div>
          <span class="future-trend">${escapeHtml(f.trend)}</span>
          <div class="card-prog-track"><div class="card-prog-fill" style="width:${f.score}%;background:${f.color}"></div></div>
          <p>${escapeHtml(f.why)}</p>
          <div class="future-career"><strong>Roles:</strong> ${escapeHtml(f.career)}</div>
        </button>
      `).join("");

      grid.addEventListener("click", (e) => {
        const card = e.target.closest("[data-future-id]");
        if (!card) return;
        showPage("languages");
        openDetail(Number(card.dataset.futureId));
      });
    }

    const patGrid = document.getElementById("companyPatternsGrid");
    if (patGrid && typeof COMPANY_PATTERNS !== "undefined") {
      patGrid.innerHTML = COMPANY_PATTERNS.map((c) => `
        <article class="pattern-card">
          <div class="pattern-card-head">
            <h3>${escapeHtml(c.company)}</h3>
            <span class="lvl-badge lvl-${c.level.toLowerCase()}">${escapeHtml(c.level)}</span>
          </div>
          <p class="pattern-focus">${escapeHtml(c.focus)}</p>
          <p class="pattern-tip">${escapeHtml(c.tip)}</p>
        </article>
      `).join("");
    }

    const perGrid = document.getElementById("personalitySpotlightGrid");
    if (perGrid && typeof PERSONALITY_SPOTLIGHT !== "undefined") {
      perGrid.innerHTML = PERSONALITY_SPOTLIGHT.map((p) => `
        <div class="future-card" style="--f-color:${p.color};cursor:pointer" data-nav="english">
          <div class="future-head">
            <span class="future-name">${p.icon} ${escapeHtml(p.title)}</span>
            <span class="future-score">${p.score}/100</span>
          </div>
          <div class="card-prog-track"><div class="card-prog-fill" style="width:${p.score}%;background:${p.color}"></div></div>
          <p>${escapeHtml(p.why)}</p>
        </div>
      `).join("");
    }
  }

  // Unlimited Random Aptitude Generator
  let genCounter = 1;
  function generateAptitudeQuestion() {
    const type = Math.floor(Math.random() * 4);
    const id = `gen${genCounter++}`;
    if (type === 0) {
      // Speed & Distance
      const speedMs = 10 + Math.floor(Math.random() * 11) * 5; // 10, 15, ... 60? keep reasonable
      const ms = (2 + Math.floor(Math.random() * 6)) * 5; // 10,15,20,25,30,35
      const time = 6 + Math.floor(Math.random() * 10);
      const length = ms * time;
      const ans = Math.round((ms * 18) / 5);
      const opts = [ans - 12, ans - 6, ans, ans + 9].sort((a, b) => a - b);
      return {
        id,
        topic: "Quantitative",
        pattern: "Generated • Speed & Time",
        difficulty: "Easy",
        important: true,
        question: `A train ${length} meters long passes a stationary pole in ${time} seconds. What is its speed in km/h?`,
        options: opts.map((v) => `${v} km/h`),
        answerIndex: opts.indexOf(ans),
        hint: "Find speed in m/s first (Length / Time), then multiply by 18/5.",
        shortTrick: `${length} / ${time} = ${ms} m/s. Since 5 m/s = 18 km/h, multiply ${ms / 5} × 18 = ${ans} km/h!`,
        solution: `Speed = ${length} / ${time} = ${ms} m/s.\nConvert to km/h: ${ms} × (18/5) = ${ans} km/h.`
      };
    }
    if (type === 1) {
      // Successive % increase/decrease
      const x = (1 + Math.floor(Math.random() * 4)) * 10; // 10,20,30,40
      const loss = (x * x) / 100;
      return {
        id,
        topic: "Quantitative",
        pattern: "Generated • Percentages",
        difficulty: "Easy",
        important: true,
        question: `A product's price is raised by ${x}% and then discounted by ${x}%. What is the net percentage change?`,
        options: ["0% (no change)", `${loss}% increase`, `${loss}% decrease`, `${loss / 2}% decrease`],
        answerIndex: 2,
        hint: "Start from $100: increase by the percentage, then apply the discount to the new total.",
        shortTrick: `Same % up and down ALWAYS gives a loss of (x² / 100)%. Here (${x}×${x})/100 = ${loss}% decrease!`,
        solution: `Start = 100.\nAfter +${x}% = ${100 + x}.\nAfter -${x}% = ${(100 + x) * (1 - x / 100)}.\nNet change = -${loss}% (${loss}% decrease).`
      };
    }
    if (type === 2) {
      // Number Series (×2 + k)
      const start = 2 + Math.floor(Math.random() * 6);
      const k = 1 + Math.floor(Math.random() * 3);
      const seq = [start];
      for (let i = 0; i < 4; i++) seq.push(seq[seq.length - 1] * 2 + k);
      const ans = seq[4] * 2 + k;
      const opts = [ans - 2, ans, ans + 2, ans + 5].sort((a, b) => a - b);
      return {
        id,
        topic: "Logical Reasoning",
        pattern: "Generated • Number Series",
        difficulty: "Medium",
        important: true,
        question: `Find the next number in the series: ${seq.join(", ")}, ?`,
        options: opts.map(String),
        answerIndex: opts.indexOf(ans),
        hint: "Check how each term relates to double the previous term.",
        shortTrick: `Rule is (previous × 2) + ${k}! So (${seq[4]} × 2) + ${k} = ${ans}.`,
        solution: `Each term follows T(n) = 2×T(n-1) + ${k}.\nNext term = 2×${seq[4]} + ${k} = ${ans}.`
      };
    }
    // Average with new member
    const count = 4 + Math.floor(Math.random() * 4);
    const oldAvg = 18 + Math.floor(Math.random() * 10);
    const inc = 1 + Math.floor(Math.random() * 2);
    const ans = oldAvg + (count + 1) * inc;
    const opts = [ans - 2, ans - 1, ans, ans + 2].sort((a, b) => a - b);
    return {
      id,
      topic: "Quantitative",
      pattern: "Generated • Averages",
      difficulty: "Medium",
      important: false,
      question: `The average score of ${count} students is ${oldAvg}. When a new student joins, the average rises to ${oldAvg + inc}. What is the new student's score?`,
      options: opts.map(String),
      answerIndex: opts.indexOf(ans),
      hint: "Find total sum before and after the new student joins, then subtract.",
      shortTrick: `Old avg (${oldAvg}) + extra for all ${count + 1} students (${count + 1} × ${inc}) = ${ans}!`,
      solution: `Old sum = ${count} × ${oldAvg} = ${count * oldAvg}.\nNew sum = ${count + 1} × ${oldAvg + inc} = ${(count + 1) * (oldAvg + inc)}.\nNew student's score = ${ans}.`
    };
  }

  // Render Aptitude & Reasoning Page
  function renderAptStats() {
    const allQ = getAllAptQuestions();
    const total = allQ.length;
    const solved = Object.keys(aptState.solved).filter((k) => aptState.solved[k]).length;
    const pct = total ? Math.round((solved / total) * 100) : 0;
    const tEl = document.getElementById("aptTotal");
    const sEl = document.getElementById("aptSolved");
    const aEl = document.getElementById("aptAccuracy");
    if (tEl) tEl.textContent = String(total);
    if (sEl) sEl.textContent = String(solved);
    if (aEl) aEl.textContent = `${pct}%`;

    const cImp = document.getElementById("aptCountImportant");
    const cEasy = document.getElementById("aptCountEasy");
    const cMed = document.getElementById("aptCountMedium");
    const cHard = document.getElementById("aptCountHard");
    if (cImp) cImp.textContent = String(allQ.filter((q) => q.important).length);
    if (cEasy) cEasy.textContent = String(allQ.filter((q) => q.difficulty === "Easy").length);
    if (cMed) cMed.textContent = String(allQ.filter((q) => q.difficulty === "Medium").length);
    if (cHard) cHard.textContent = String(allQ.filter((q) => q.difficulty === "Hard").length);

    document.querySelectorAll("[data-apt-level]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.aptLevel === aptState.level);
    });
    updateHomeSnapshots();
  }

  function renderAptitude() {
    const pillsEl = document.getElementById("aptTopicPills");
    const listEl = document.getElementById("aptQuestionsList");
    if (!pillsEl || !listEl || typeof APTITUDE_QUESTIONS === "undefined") return;
    const allQ = getAllAptQuestions();

    pillsEl.innerHTML = APTITUDE_TOPICS.map((topic) => {
      const count = topic === "All"
        ? allQ.length
        : allQ.filter((q) => q.topic === topic).length;
      return `<button type="button" class="pill ${aptState.topic === topic ? "active" : ""}" data-apt-topic="${escapeHtml(topic)}">${escapeHtml(topic)} <span class="pill-count">${count}</span></button>`;
    }).join("");

    const filtered = allQ.filter((q) => {
      if (aptState.topic !== "All" && q.topic !== aptState.topic) return false;
      if (aptState.level === "important" && !q.important) return false;
      if (["easy", "medium", "hard"].includes(aptState.level) && q.difficulty.toLowerCase() !== aptState.level) return false;
      return true;
    });

    const keys = ["A", "B", "C", "D"];
    const totalPages = Math.max(1, Math.ceil(filtered.length / aptState.perPage));
    aptState.page = Math.min(Math.max(1, aptState.page), totalPages);
    const pageSlice = filtered.slice((aptState.page - 1) * aptState.perPage, aptState.page * aptState.perPage);

    listEl.innerHTML = pageSlice.length === 0
      ? `<div class="empty-state"><div class="empty-emoji">?</div><h3>No questions match this filter</h3><p>Try choosing a different topic or difficulty level.</p></div>`
      : pageSlice.map((q, idx) => {
        const diffCls = q.difficulty.toLowerCase();
        const isSolved = Boolean(aptState.solved[q.id]);
        const chosen = aptState.selected[q.id];
        const status = aptState.progress[q.id] || "none";
        return `
          <article class="apt-card ${isSolved ? "solved" : ""}" style="animation-delay:${Math.min(idx * 30, 280)}ms" data-qid="${q.id}">
            <div class="apt-card-head">
              <div class="apt-meta">
                <span class="card-rank">${q.id.toUpperCase()}</span>
                <span class="apt-pattern">${escapeHtml(q.pattern)}</span>
                <span class="tag">${escapeHtml(q.topic)}</span>
                ${q.important ? `<span class="lvl-badge lvl-important">⭐ Most Important</span>` : ""}
                <span class="lvl-badge lvl-${diffCls}">${escapeHtml(q.difficulty)}</span>
              </div>
              ${isSolved ? `<span class="lvl-badge lvl-easy">✓ Solved</span>` : ""}
            </div>
            <p class="apt-question">${escapeHtml(q.question)}</p>
            <div class="apt-options">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (chosen !== undefined) {
                  if (oi === q.answerIndex && (chosen === oi || aptState.openSolution[q.id])) cls = "correct";
                  else if (oi === chosen && chosen !== q.answerIndex) cls = "wrong";
                } else if (aptState.openSolution[q.id] && oi === q.answerIndex) {
                  cls = "correct";
                }
                return `<button type="button" class="apt-opt ${cls}" data-apt-q="${q.id}" data-apt-opt="${oi}"><span class="apt-opt-key">${keys[oi]}</span><span>${escapeHtml(opt)}</span></button>`;
              }).join("")}
            </div>
            <div class="apt-card-foot">
              <div class="apt-help-bar" style="margin-top:0">
                <button type="button" class="btn btn-ghost btn-sm" data-apt-toggle="hint" data-apt-q="${q.id}">${aptState.openHint[q.id] ? "Hide Hint" : "💡 Hint"}</button>
                <button type="button" class="btn btn-outline btn-sm" data-apt-toggle="trick" data-apt-q="${q.id}">${aptState.openTrick[q.id] ? "Hide Short Trick" : "⚡ Short Trick"}</button>
                <button type="button" class="btn btn-ghost btn-sm" data-apt-toggle="solution" data-apt-q="${q.id}">${aptState.openSolution[q.id] ? "Hide Answer" : "📖 Show Answer & Solution"}</button>
              </div>
              ${itemProgButtonsHtml("apt", q.id, status)}
            </div>
            ${aptState.openHint[q.id] ? `<div class="apt-box apt-box-hint"><strong>💡 Hint:</strong>\n${escapeHtml(q.hint)}</div>` : ""}
            ${aptState.openTrick[q.id] ? `<div class="apt-box apt-box-trick"><strong>⚡ Short Trick:</strong>\n${escapeHtml(q.shortTrick)}</div>` : ""}
            ${aptState.openSolution[q.id] ? `<div class="apt-box apt-box-solution"><strong>✅ Answer: (${keys[q.answerIndex]}) ${escapeHtml(q.options[q.answerIndex])}</strong>\n${escapeHtml(q.solution)}</div>` : ""}
          </article>
        `;
      }).join("");

    const pagEl = document.getElementById("aptPagination");
    if (pagEl) {
      pagEl.innerHTML = filtered.length > aptState.perPage
        ? `
          <button type="button" class="btn btn-ghost btn-sm" data-apt-page="${aptState.page - 1}" ${aptState.page <= 1 ? "disabled" : ""}>← Prev</button>
          <span class="page-info">Page ${aptState.page} of ${totalPages} • ${filtered.length} questions</span>
          <button type="button" class="btn btn-ghost btn-sm" data-apt-page="${aptState.page + 1}" ${aptState.page >= totalPages ? "disabled" : ""}>Next →</button>
        `
        : `<span class="page-info">Showing all ${filtered.length} questions</span>`;
      pagEl.querySelectorAll("[data-apt-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = Number(btn.dataset.aptPage);
          if (p >= 1 && p <= totalPages) {
            aptState.page = p;
            renderAptitude();
            const topEl = document.getElementById("aptTopicPills");
            if (topEl) topEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
    }

    renderAptStats();
  }

  document.querySelectorAll("[data-apt-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pick = btn.dataset.aptLevel;
      aptState.level = aptState.level === pick ? "all" : pick;
      aptState.page = 1;
      renderAptitude();
    });
  });

  const genAptBtn = document.getElementById("genAptBtn");
  if (genAptBtn) {
    genAptBtn.addEventListener("click", () => {
      const newQ = generateAptitudeQuestion();
      aptState.generated.unshift(newQ);
      aptState.topic = "All";
      aptState.level = "all";
      renderAptitude();
      showToast("⚡ Generated a fresh practice question!");
    });
  }

  const aptTopicPills = document.getElementById("aptTopicPills");
  if (aptTopicPills) {
    aptTopicPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-apt-topic]");
      if (!btn) return;
      aptState.topic = btn.dataset.aptTopic;
      aptState.page = 1;
      renderAptitude();
    });
  }

  const aptQuestionsList = document.getElementById("aptQuestionsList");
  if (aptQuestionsList) {
    aptQuestionsList.addEventListener("click", (e) => {
      const optBtn = e.target.closest("[data-apt-opt]");
      if (optBtn) {
        const qid = optBtn.dataset.aptQ;
        const oi = Number(optBtn.dataset.aptOpt);
        const q = getAllAptQuestions().find((item) => item.id === qid);
        if (!q) return;
        aptState.selected[qid] = oi;
        if (oi === q.answerIndex) {
          const wasNew = !aptState.solved[qid];
          aptState.solved[qid] = true;
          localStorage.setItem("codeatlas-apt-solved", JSON.stringify(aptState.solved));
          showToast(wasNew ? "🎉 Correct! Question solved!" : "✓ Correct answer!");
          if (wasNew) launchConfetti(28);
        } else {
          showToast("Not quite — try the Hint or Short Trick!");
        }
        renderAptitude();
        return;
      }

      const toggleBtn = e.target.closest("[data-apt-toggle]");
      if (toggleBtn) {
        const qid = toggleBtn.dataset.aptQ;
        const type = toggleBtn.dataset.aptToggle;
        if (type === "hint") aptState.openHint[qid] = !aptState.openHint[qid];
        else if (type === "trick") aptState.openTrick[qid] = !aptState.openTrick[qid];
        else if (type === "solution") aptState.openSolution[qid] = !aptState.openSolution[qid];
        renderAptitude();
      }
    });
  }

  const resetAptBtn = document.getElementById("resetAptBtn");
  if (resetAptBtn) {
    resetAptBtn.addEventListener("click", () => {
      aptState.solved = {};
      aptState.progress = {};
      aptState.selected = {};
      aptState.openHint = {};
      aptState.openTrick = {};
      aptState.openSolution = {};
      localStorage.removeItem("codeatlas-apt-solved");
      localStorage.removeItem("codeatlas-apt-progress");
      renderAptitude();
      showToast("Aptitude progress reset.");
    });
  }

  // Render English & Interview Page
  function renderEnglishPage() {
    const modGrid = document.getElementById("englishModulesGrid");
    if (modGrid && typeof ENGLISH_MODULES !== "undefined") {
      modGrid.innerHTML = ENGLISH_MODULES.map((m) => {
        const status = engState.moduleProgress[m.id] || "none";
        const meta = PROGRESS_META[status];
        return `
          <article class="eng-card">
            <div class="eng-card-head">
              <span class="eng-emoji">${m.icon}</span>
              <h2>${escapeHtml(m.title)}</h2>
            </div>
            <ul class="eng-list">
              ${m.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="mini-tip">💡 ${escapeHtml(m.tip)}</div>
            <div class="eng-module-prog">
              <div class="card-prog-row"><span>${meta.label}</span><span>${meta.pct}%</span></div>
              <div class="card-prog-track" style="margin-bottom:0.5rem"><div class="card-prog-fill status-${status}" style="width:${meta.pct}%"></div></div>
              ${itemProgButtonsHtml("eng", m.id, status)}
            </div>
          </article>
        `;
      }).join("");
    }

    const postureGrid = document.getElementById("postureGrid");
    if (postureGrid && typeof POSTURE_CARDS !== "undefined") {
      postureGrid.innerHTML = POSTURE_CARDS.map((p) => `
        <article class="posture-card ${p.status === "DO" ? "is-do" : "is-avoid"}">
          <div class="posture-top">
            <span class="posture-icon">${p.icon}</span>
            <span class="lvl-badge ${p.status === "DO" ? "lvl-easy" : "lvl-hard"}">${p.status === "DO" ? "✓ DO" : "✕ AVOID"}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.desc)}</p>
        </article>
      `).join("");
    }

    const checkGrid = document.getElementById("englishChecklist");
    if (!checkGrid || typeof ENGLISH_CHECKLIST === "undefined") return;
    checkGrid.innerHTML = ENGLISH_CHECKLIST.map((item) => {
      const done = Boolean(engState.checked[item.id]);
      return `
        <label class="check-item ${done ? "done" : ""}">
          <input type="checkbox" data-check-id="${item.id}" ${done ? "checked" : ""} />
          <div>
            <small>${escapeHtml(item.group)}</small>
            <span>${escapeHtml(item.text)}</span>
          </div>
        </label>
      `;
    }).join("");

    const doneCount = Object.keys(engState.checked).filter((k) => engState.checked[k]).length;
    const total = ENGLISH_CHECKLIST.length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const sEl = document.getElementById("engCheckScore");
    const pEl = document.getElementById("engCheckPct");
    const bEl = document.getElementById("engCheckBar");
    if (sEl) sEl.textContent = `${doneCount}/${total}`;
    if (pEl) pEl.textContent = `${pct}% Ready`;
    if (bEl) bEl.style.width = `${pct}%`;
    updateHomeSnapshots();
  }

  const englishChecklist = document.getElementById("englishChecklist");
  if (englishChecklist) {
    englishChecklist.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-check-id]");
      if (!cb) return;
      engState.checked[cb.dataset.checkId] = cb.checked;
      localStorage.setItem("codeatlas-eng-checked", JSON.stringify(engState.checked));
      renderEnglishPage();
      if (cb.checked) showToast("✓ Daily habit checked!");
    });
  }

  // ==================== STUDY CALENDAR (DEC 2026 – DEC 2027) ====================
  function pad2(n) { return String(n).padStart(2, "0"); }
  function dateKey(y, m, d) { return `${y}-${pad2(m + 1)}-${pad2(d)}`; }
  function formatPrettyDate(key) {
    const [y, m, d] = key.split("-").map(Number);
    return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
  }

  function renderMiniCalendars() {
    const slots = document.querySelectorAll(".mini-cal-widget");
    const days = [26, 27, 28, 29, 30, 31];
    const totalPlanned = Object.keys(calState.entries).filter((k) => {
      const e = calState.entries[k];
      return e && ((e.tags && e.tags.length > 0) || (e.note && e.note.trim()));
    }).length;

    slots.forEach((slot) => {
      slot.innerHTML = `
        <div class="mini-cal-left">
          <span class="mini-cal-badge">📅 Dec 2026 • 2027 Planner</span>
          <span class="mini-cal-stats"><strong>${totalPlanned}</strong> scheduled day${totalPlanned === 1 ? "" : "s"}</span>
        </div>
        <div class="mini-cal-days">
          ${days.map((d) => {
            const k = dateKey(2026, 11, d);
            const entry = calState.entries[k] || { tags: [] };
            return `
              <button type="button" class="mini-day ${d === 26 ? "today" : ""}" data-mini-date="${k}" title="Schedule ${formatPrettyDate(k)}">
                <span>${d}</span>
                <span class="mini-day-dots">
                  ${(entry.tags || []).includes("Coding") ? `<i class="cal-dot dot-coding"></i>` : ""}
                  ${(entry.tags || []).includes("Aptitude") ? `<i class="cal-dot dot-aptitude"></i>` : ""}
                  ${(entry.tags || []).includes("English") ? `<i class="cal-dot dot-english"></i>` : ""}
                </span>
              </button>
            `;
          }).join("")}
          <button type="button" class="btn btn-outline btn-sm" data-open-cal="true">Open 2027 →</button>
        </div>
      `;
    });
  }

  document.addEventListener("click", (e) => {
    const miniDay = e.target.closest("[data-mini-date]");
    if (miniDay) {
      calState.selectedDate = miniDay.dataset.miniDate;
      calState.year = 2026;
      calState.month = 11;
      openCalendar();
    }
  });

  function renderCalendarModal() {
    const grid = document.getElementById("calDaysGrid");
    const label = document.getElementById("calMonthLabel");
    const prevBtn = document.getElementById("calPrevBtn");
    const nextBtn = document.getElementById("calNextBtn");
    if (!grid || !label) return;

    label.textContent = `${MONTH_NAMES[calState.month]} ${calState.year}`;
    prevBtn.disabled = calState.year === MIN_CAL.year && calState.month === MIN_CAL.month;
    nextBtn.disabled = calState.year === MAX_CAL.year && calState.month === MAX_CAL.month;

    const firstDay = new Date(calState.year, calState.month, 1).getDay();
    const daysInMonth = new Date(calState.year, calState.month + 1, 0).getDate();

    let html = "";
    for (let i = 0; i < firstDay; i++) {
      html += `<span class="cal-day empty"></span>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const k = dateKey(calState.year, calState.month, d);
      const entry = calState.entries[k] || { tags: [] };
      const isToday = k === "2026-12-26";
      const isSel = k === calState.selectedDate;
      html += `
        <button type="button" class="cal-day ${isToday ? "today" : ""} ${isSel ? "selected" : ""}" data-cal-date="${k}">
          <span class="cal-day-num">${d}</span>
          <span class="cal-day-dots">
            ${(entry.tags || []).includes("Coding") ? `<i class="cal-dot dot-coding"></i>` : ""}
            ${(entry.tags || []).includes("Aptitude") ? `<i class="cal-dot dot-aptitude"></i>` : ""}
            ${(entry.tags || []).includes("English") ? `<i class="cal-dot dot-english"></i>` : ""}
          </span>
        </button>
      `;
    }
    grid.innerHTML = html;

    const selLabel = document.getElementById("calSelectedDateLabel");
    const noteInput = document.getElementById("calNoteInput");
    const selEntry = calState.entries[calState.selectedDate] || { tags: [], note: "" };
    if (selLabel) selLabel.textContent = formatPrettyDate(calState.selectedDate);
    if (noteInput) noteInput.value = selEntry.note || "";
    document.querySelectorAll("[data-cal-tag]").forEach((btn) => {
      btn.classList.toggle("active", (selEntry.tags || []).includes(btn.dataset.calTag));
    });
  }

  function openCalendar() {
    const modal = document.getElementById("calModal");
    if (!modal) return;
    renderCalendarModal();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCalendar() {
    const modal = document.getElementById("calModal");
    if (!modal) return;
    modal.hidden = true;
    if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  const openCalBtn = document.getElementById("openCalBtn");
  const closeCalBtn = document.getElementById("closeCalBtn");
  const calModal = document.getElementById("calModal");
  if (openCalBtn) openCalBtn.addEventListener("click", openCalendar);
  if (closeCalBtn) closeCalBtn.addEventListener("click", closeCalendar);
  if (calModal) calModal.addEventListener("click", (e) => { if (e.target === calModal) closeCalendar(); });

  const calPrevBtn = document.getElementById("calPrevBtn");
  const calNextBtn = document.getElementById("calNextBtn");
  const calTodayBtn = document.getElementById("calTodayBtn");
  if (calPrevBtn) calPrevBtn.addEventListener("click", () => {
    if (calState.month === 0) { calState.year--; calState.month = 11; }
    else calState.month--;
    renderCalendarModal();
  });
  if (calNextBtn) calNextBtn.addEventListener("click", () => {
    if (calState.month === 11) { calState.year++; calState.month = 0; }
    else calState.month++;
    renderCalendarModal();
  });
  if (calTodayBtn) calTodayBtn.addEventListener("click", () => {
    calState.year = 2026;
    calState.month = 11;
    calState.selectedDate = "2026-12-26";
    renderCalendarModal();
  });

  const calDaysGrid = document.getElementById("calDaysGrid");
  if (calDaysGrid) calDaysGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cal-date]");
    if (!btn) return;
    calState.selectedDate = btn.dataset.calDate;
    renderCalendarModal();
  });

  document.querySelectorAll("[data-cal-tag]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tag = btn.dataset.calTag;
      if (!calState.entries[calState.selectedDate]) calState.entries[calState.selectedDate] = { tags: [], note: "" };
      const tags = calState.entries[calState.selectedDate].tags || [];
      const idx = tags.indexOf(tag);
      if (idx === -1) tags.push(tag);
      else tags.splice(idx, 1);
      calState.entries[calState.selectedDate].tags = tags;
      localStorage.setItem("codeatlas-calendar", JSON.stringify(calState.entries));
      renderCalendarModal();
      renderMiniCalendars();
    });
  });

  const calSaveNoteBtn = document.getElementById("calSaveNoteBtn");
  if (calSaveNoteBtn) calSaveNoteBtn.addEventListener("click", () => {
    const input = document.getElementById("calNoteInput");
    if (!calState.entries[calState.selectedDate]) calState.entries[calState.selectedDate] = { tags: [], note: "" };
    calState.entries[calState.selectedDate].note = input ? input.value.trim() : "";
    localStorage.setItem("codeatlas-calendar", JSON.stringify(calState.entries));
    renderMiniCalendars();
    showToast(`Saved note for ${formatPrettyDate(calState.selectedDate)}!`);
  });

  // Animated Background Canvas: Flowing Liquid Silk Waves + Delicate Luminous Motes (no universe/grid!)
  function initBgParticles() {
    const canvas = document.getElementById("bgParticles");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const isMobile = window.innerWidth < 768;
    let width = 0, height = 0;
    let motes = [];
    let flakes = [];
    let isPageVisible = true;
    document.addEventListener("visibilitychange", () => {
      isPageVisible = !document.hidden;
    });

    const waves = [
      { yFrac: 0.72, amp: 52, freq: 0.0022, speed: 0.0007, phase: 0.0, c1: "rgba(56, 189, 248, 0.16)", c2: "rgba(59, 130, 246, 0.03)" },
      { yFrac: 0.78, amp: 64, freq: 0.0017, speed: -0.00055, phase: 2.1, c1: "rgba(99, 102, 241, 0.17)", c2: "rgba(139, 92, 246, 0.03)" },
      { yFrac: 0.85, amp: 46, freq: 0.0026, speed: 0.0009, phase: 4.2, c1: "rgba(20, 184, 166, 0.14)", c2: "rgba(16, 185, 129, 0.02)" },
      { yFrac: 0.30, amp: 40, freq: 0.0019, speed: -0.00045, phase: 1.3, c1: "rgba(129, 140, 248, 0.09)", c2: "rgba(0, 0, 0, 0)" }
    ];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = isMobile ? 22 : Math.min(48, Math.max(26, Math.floor((width * height) / 28000)));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.18 - Math.random() * 0.35,
        a: 0.16 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.5 ? 205 : Math.random() > 0.5 ? 235 : 172
      }));

      const snowCount = isMobile ? 45 : Math.min(110, Math.max(60, Math.floor((width * height) / 14000)));
      flakes = Array.from({ length: snowCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 2.6,
        vy: 0.45 + Math.random() * 1.15,
        swayAmp: 0.35 + Math.random() * 0.8,
        swaySpeed: 0.0006 + Math.random() * 0.0014,
        phase: Math.random() * Math.PI * 2,
        a: 0.28 + Math.random() * 0.55
      }));
    }

    function step(t) {
      if (!isPageVisible) {
        requestAnimationFrame(step);
        return;
      }
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, width, height);
      if (isLight) {
        requestAnimationFrame(step);
        return;
      }

      // Rich deep obsidian-slate gradient base
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#050812");
      bg.addColorStop(0.5, "#0a1020");
      bg.addColorStop(1, "#0d1426");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Soft ambient corner washes
      const w1 = ctx.createRadialGradient(width * 0.15, height * 0.18, 0, width * 0.15, height * 0.18, width * 0.45);
      w1.addColorStop(0, "rgba(56, 189, 248, 0.12)");
      w1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = w1;
      ctx.fillRect(0, 0, width, height);

      const w2 = ctx.createRadialGradient(width * 0.85, height * 0.25, 0, width * 0.85, height * 0.25, width * 0.42);
      w2.addColorStop(0, "rgba(129, 140, 248, 0.12)");
      w2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = w2;
      ctx.fillRect(0, 0, width, height);

      // Flowing silky waves
      const stepX = isMobile ? 28 : 18;
      for (const wv of waves) {
        const baseY = height * wv.yFrac;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + stepX; x += stepX) {
          const y = baseY
            + Math.sin(x * wv.freq + t * wv.speed + wv.phase) * wv.amp
            + Math.cos(x * wv.freq * 0.55 - t * wv.speed * 0.7 + wv.phase) * (wv.amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - wv.amp, 0, height);
        grad.addColorStop(0, wv.c1);
        grad.addColorStop(1, wv.c2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp luminous wave crest line
        ctx.beginPath();
        for (let x = 0; x <= width + stepX; x += stepX) {
          const y = baseY
            + Math.sin(x * wv.freq + t * wv.speed + wv.phase) * wv.amp
            + Math.cos(x * wv.freq * 0.55 - t * wv.speed * 0.7 + wv.phase) * (wv.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wv.c1.replace(/0\.\d+\)$/, "0.42)");
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Soft rising luminous light motes
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -12) { m.y = height + 12; m.x = Math.random() * width; }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;
        const pulse = 0.65 + 0.35 * Math.sin(t * 0.002 + m.phase);
        ctx.fillStyle = `hsla(${m.hue}, 85%, 74%, ${m.a * pulse})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gentle falling snow with soft breeze sway
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * f.swaySpeed + f.phase) * f.swayAmp;
        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;

        ctx.fillStyle = `rgba(241, 248, 255, ${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(step);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(step);
  }

  // Keep Home snapshots synced on language updates
  const _origRenderProg = renderProgressDashboard;
  renderProgressDashboard = function () {
    _origRenderProg();
    updateHomeSnapshots();
  };

  // ==================== PROFILE & AUTH SYSTEM (LOCAL ACCOUNTS + STICKER AVATARS) ====================
  const STICKERS = ["🚀", "💻", "🧠", "👑", "⚡", "🦊", "🐼", "🎯", "🌟", "🔥", "🎨", "🦉"];
  const authState = {
    mode: "signin",
    selectedSticker: "🚀",
    accounts: loadJson("codeatlas-accounts", []),
    currentEmail: localStorage.getItem("codeatlas-current-user") || null
  };

  function getCurrentUser() {
    if (!authState.currentEmail) return null;
    return authState.accounts.find((a) => a.email === authState.currentEmail) || null;
  }

  function updateNavProfile() {
    const user = getCurrentUser();
    const sEl = document.getElementById("navProfileSticker");
    const nEl = document.getElementById("navProfileName");
    if (!sEl || !nEl) return;
    if (user) {
      sEl.textContent = user.sticker || "🚀";
      nEl.textContent = user.name.split(" ")[0].slice(0, 12);
    } else {
      sEl.textContent = "👤";
      nEl.textContent = "Sign In";
    }
  }

  function renderProfileModal() {
    const container = document.getElementById("profileModalContent");
    if (!container) return;
    const user = getCurrentUser();

    if (user) {
      const langStarted = Object.keys(state.progress).length;
      const aptSolved = Object.keys(aptState.solved).filter((k) => aptState.solved[k]).length;
      const engDone = Object.keys(engState.checked).filter((k) => engState.checked[k]).length;
      const calDays = Object.keys(calState.entries).filter((k) => {
        const en = calState.entries[k];
        return en && ((en.tags && en.tags.length > 0) || (en.note && en.note.trim()));
      }).length;

      container.innerHTML = `
        <div class="profile-card-hero">
          <div class="profile-big-avatar">${escapeHtml(user.sticker || "🚀")}</div>
          <div>
            <span class="focus-badge">${user.provider === "google" ? "Google Profile (Local)" : "Active Profile"}</span>
            <h2 id="profileModalTitle" style="margin:0.15rem 0 0">${escapeHtml(user.name)}</h2>
            <p style="margin:0.1rem 0 0;font-size:0.82rem;color:var(--text-muted)">${escapeHtml(user.email)}</p>
          </div>
        </div>

        <div class="profile-stats-grid">
          <div class="profile-stat-box"><span>Languages Started</span><strong>${langStarted}/100</strong></div>
          <div class="profile-stat-box"><span>Aptitude Solved</span><strong>${aptSolved}/${getAllAptQuestions().length}</strong></div>
          <div class="profile-stat-box"><span>English Checklist</span><strong>${engDone}/14</strong></div>
          <div class="profile-stat-box"><span>Calendar Days</span><strong>${calDays}</strong></div>
        </div>

        <div class="auth-field" style="margin-bottom:0.75rem">
          <label>Choose Your Profile Sticker</label>
          <div class="sticker-grid">
            ${STICKERS.map((st) => `<button type="button" class="sticker-opt ${user.sticker === st ? "active" : ""}" data-edit-sticker="${st}">${st}</button>`).join("")}
          </div>
        </div>

        <form id="editProfileForm" class="auth-form">
          <div class="auth-field">
            <label for="editNameInput">Display Name</label>
            <input id="editNameInput" type="text" value="${escapeHtml(user.name)}" required />
          </div>
          <div class="auth-field">
            <label for="editBioInput">Learning Goal / Bio</label>
            <input id="editBioInput" type="text" value="${escapeHtml(user.bio || "")}" placeholder="e.g., Cracking placements in 2027" />
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:space-between;margin-top:0.25rem">
            <button type="submit" class="btn btn-primary btn-sm">Save Profile</button>
            <button type="button" id="profileOpenAdminBtn" class="btn btn-outline btn-sm">👑 Owner Dashboard</button>
            <button type="button" id="signOutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          </div>
        </form>
      `;

      const pAdm = document.getElementById("profileOpenAdminBtn");
      if (pAdm) {
        pAdm.addEventListener("click", () => {
          closeProfile();
          openAdmin();
        });
      }

      container.querySelectorAll("[data-edit-sticker]").forEach((btn) => {
        btn.addEventListener("click", () => {
          user.sticker = btn.dataset.editSticker;
          localStorage.setItem("codeatlas-accounts", JSON.stringify(authState.accounts));
          updateNavProfile();
          renderProfileModal();
          showToast(`Sticker updated to ${user.sticker}`);
        });
      });

      document.getElementById("editProfileForm").addEventListener("submit", (e) => {
        e.preventDefault();
        user.name = document.getElementById("editNameInput").value.trim() || user.name;
        user.bio = document.getElementById("editBioInput").value.trim();
        localStorage.setItem("codeatlas-accounts", JSON.stringify(authState.accounts));
        updateNavProfile();
        renderProfileModal();
        showToast("Profile saved!");
      });

      document.getElementById("signOutBtn").addEventListener("click", () => {
        authState.currentEmail = null;
        localStorage.removeItem("codeatlas-current-user");
        updateNavProfile();
        renderProfileModal();
        showToast("Signed out.");
      });
      return;
    }

    const tabs = `
      <div class="auth-tabs">
        <button type="button" class="auth-tab ${authState.mode === "signin" ? "active" : ""}" data-auth-mode="signin">Sign In</button>
        <button type="button" class="auth-tab ${authState.mode === "signup" ? "active" : ""}" data-auth-mode="signup">Create Account</button>
        <button type="button" class="auth-tab ${authState.mode === "forgot" ? "active" : ""}" data-auth-mode="forgot">Forgot Password</button>
      </div>
    `;

    const googleBtn = `
      <button type="button" id="googleDemoBtn" class="google-btn">
        <span>G</span>
        <span>Continue with Google</span>
      </button>
      <div class="auth-divider">or use email</div>
    `;

    let formHtml = "";
    if (authState.mode === "signin") {
      formHtml = `
        ${googleBtn}
        <form id="signInForm" class="auth-form">
          <div class="auth-field"><label for="siEmail">Email</label><input id="siEmail" type="email" required placeholder="you@example.com" /></div>
          <div class="auth-field"><label for="siPass">Password</label><div class="pass-wrap"><input id="siPass" type="password" required placeholder="Enter password" /><button type="button" class="pass-toggle" data-toggle-pass="siPass" aria-label="Show or hide password">👁</button></div></div>
          <p id="siError" class="auth-error" hidden></p>
          <button type="submit" class="btn btn-primary">Sign In</button>
        </form>
      `;
    } else if (authState.mode === "signup") {
      formHtml = `
        ${googleBtn}
        <form id="signUpForm" class="auth-form">
          <div class="auth-field"><label for="suName">Full Name</label><input id="suName" type="text" required placeholder="Your name" /></div>
          <div class="auth-field"><label for="suEmail">Email</label><input id="suEmail" type="email" required placeholder="you@example.com" /></div>
          <div class="auth-field"><label for="suPass">Password</label><div class="pass-wrap"><input id="suPass" type="password" required minlength="4" placeholder="Create password (min 4 chars)" /><button type="button" class="pass-toggle" data-toggle-pass="suPass" aria-label="Show or hide password">👁</button></div></div>
          <div class="auth-field">
            <label>Pick a Sticker Avatar</label>
            <div class="sticker-grid">
              ${STICKERS.map((st) => `<button type="button" class="sticker-opt ${authState.selectedSticker === st ? "active" : ""}" data-pick-sticker="${st}">${st}</button>`).join("")}
            </div>
          </div>
          <button type="submit" class="btn btn-primary">Create My Profile</button>
        </form>
      `;
    } else {
      formHtml = `
        <form id="forgotForm" class="auth-form">
          <div class="auth-field"><label for="fpEmail">Registered Email</label><input id="fpEmail" type="email" required placeholder="you@example.com" /></div>
          <div class="auth-field"><label for="fpNewPass">New Password</label><div class="pass-wrap"><input id="fpNewPass" type="password" required minlength="4" placeholder="Enter new password" /><button type="button" class="pass-toggle" data-toggle-pass="fpNewPass" aria-label="Show or hide password">👁</button></div></div>
          <button type="submit" class="btn btn-primary">Reset Password</button>
        </form>
      `;
    }

    container.innerHTML = `
      <div class="auth-header">
        <span class="focus-badge">CodeAtlas_Hub Account</span>
        <h2 id="profileModalTitle">${authState.mode === "signin" ? "Welcome Back" : authState.mode === "signup" ? "Create Your Profile" : "Reset Password"}</h2>
        <p>Save your profile, sticker avatar, and study progress directly in this app.</p>
      </div>
      ${tabs}
      ${formHtml}
      <p class="auth-note">Local offline profile storage: accounts &amp; Google sign-in run locally on your device without an external server.</p>
    `;

    container.querySelectorAll("[data-auth-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        authState.mode = btn.dataset.authMode;
        renderProfileModal();
      });
    });

    container.querySelectorAll("[data-pick-sticker]").forEach((btn) => {
      btn.addEventListener("click", () => {
        authState.selectedSticker = btn.dataset.pickSticker;
        renderProfileModal();
      });
    });

    const gBtn = document.getElementById("googleDemoBtn");
    if (gBtn) {
      gBtn.addEventListener("click", () => {
        const email = prompt("Enter your Google email to sign in locally:", "student@gmail.com");
        if (!email) return;
        const cleanEmail = email.trim().toLowerCase();
        let existing = authState.accounts.find((a) => a.email === cleanEmail);
        if (!existing) {
          existing = {
            name: cleanEmail.split("@")[0].replace(/[._-]/g, " "),
            email: cleanEmail,
            password: "",
            sticker: authState.selectedSticker || "🚀",
            bio: "Learning daily on CodeAtlas Hub",
            provider: "google"
          };
          authState.accounts.push(existing);
          localStorage.setItem("codeatlas-accounts", JSON.stringify(authState.accounts));
        }
        authState.currentEmail = existing.email;
        localStorage.setItem("codeatlas-current-user", existing.email);
        updateNavProfile();
        renderProfileModal();
        launchConfetti(32);
        showToast(`Signed in as ${existing.name}!`);
      });
    }

    const siForm = document.getElementById("signInForm");
    if (siForm) {
      siForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("siEmail").value.trim().toLowerCase();
        const pass = document.getElementById("siPass").value;
        const acct = authState.accounts.find((a) => a.email === email && a.password === pass);
        if (!acct) {
          const errEl = document.getElementById("siError");
          if (errEl) {
            errEl.textContent = "Invalid email or password. Please check and try again.";
            errEl.hidden = false;
          }
          showToast("Invalid email or password. Try Create Account or Forgot Password.");
          return;
        }
        authState.currentEmail = acct.email;
        localStorage.setItem("codeatlas-current-user", acct.email);
        updateNavProfile();
        renderProfileModal();
        showToast(`Welcome back, ${acct.name}!`);
      });
    }

    const suForm = document.getElementById("signUpForm");
    if (suForm) {
      suForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("suName").value.trim();
        const email = document.getElementById("suEmail").value.trim().toLowerCase();
        const password = document.getElementById("suPass").value;
        if (authState.accounts.some((a) => a.email === email)) {
          showToast("Account already exists — please Sign In.");
          return;
        }
        const acct = { name, email, password, sticker: authState.selectedSticker, bio: "", provider: "local" };
        authState.accounts.push(acct);
        localStorage.setItem("codeatlas-accounts", JSON.stringify(authState.accounts));
        authState.currentEmail = email;
        localStorage.setItem("codeatlas-current-user", email);
        updateNavProfile();
        renderProfileModal();
        launchConfetti(36);
        showToast(`🎉 Profile created for ${name}!`);
      });
    }

    const fpForm = document.getElementById("forgotForm");
    if (fpForm) {
      fpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("fpEmail").value.trim().toLowerCase();
        const newPass = document.getElementById("fpNewPass").value;
        const acct = authState.accounts.find((a) => a.email === email);
        if (!acct) {
          showToast("No account found with that email.");
          return;
        }
        acct.password = newPass;
        localStorage.setItem("codeatlas-accounts", JSON.stringify(authState.accounts));
        authState.mode = "signin";
        renderProfileModal();
        showToast("Password reset! You can sign in now.");
      });
    }
  }

  function openProfile() {
    const modal = document.getElementById("profileModal");
    if (!modal) return;
    renderProfileModal();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProfile() {
    const modal = document.getElementById("profileModal");
    if (!modal) return;
    modal.hidden = true;
    if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  const openProfileBtn = document.getElementById("openProfileBtn");
  const closeProfileBtn = document.getElementById("closeProfileBtn");
  const profileModalEl = document.getElementById("profileModal");
  if (openProfileBtn) openProfileBtn.addEventListener("click", openProfile);
  if (closeProfileBtn) closeProfileBtn.addEventListener("click", closeProfile);
  if (profileModalEl) profileModalEl.addEventListener("click", (e) => { if (e.target === profileModalEl) closeProfile(); });

  updateNavProfile();

  // ==================== APTITUDE FLOATING CORNER TIMER ====================
  const timerState = {
    mode: "stopwatch", // "stopwatch" | "countdown"
    seconds: 0,
    presetSeconds: 300,
    running: false,
    interval: null
  };

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderTimer() {
    const disp = document.getElementById("aptTimerDisplay");
    const startBtn = document.getElementById("timerStartBtn");
    const widget = document.getElementById("aptTimerWidget");
    const presets = document.getElementById("aptTimerPresets");
    if (!disp || !startBtn || !widget) return;
    disp.textContent = formatTimer(timerState.seconds);
    startBtn.textContent = timerState.running ? "Pause" : "Start";
    widget.classList.toggle("running", timerState.running);
    if (presets) presets.hidden = timerState.mode !== "countdown";
    document.querySelectorAll(".apt-tmode").forEach((b) => {
      b.classList.toggle("active", b.dataset.tmode === timerState.mode);
    });
  }

  function stopTimerInterval() {
    if (timerState.interval) {
      clearInterval(timerState.interval);
      timerState.interval = null;
    }
    timerState.running = false;
  }

  const timerStartBtn = document.getElementById("timerStartBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");
  const timerCollapseBtn = document.getElementById("timerCollapseBtn");
  const aptTimerBody = document.getElementById("aptTimerBody");
  const aptTimerWidget = document.getElementById("aptTimerWidget");

  if (timerStartBtn) {
    timerStartBtn.addEventListener("click", () => {
      if (aptTimerWidget) aptTimerWidget.classList.remove("done");
      if (timerState.running) {
        stopTimerInterval();
        renderTimer();
        return;
      }
      if (timerState.mode === "countdown" && timerState.seconds <= 0) {
        timerState.seconds = timerState.presetSeconds;
      }
      timerState.running = true;
      timerState.interval = setInterval(() => {
        if (timerState.mode === "stopwatch") {
          timerState.seconds++;
        } else {
          timerState.seconds--;
          if (timerState.seconds <= 0) {
            timerState.seconds = 0;
            stopTimerInterval();
            if (aptTimerWidget) aptTimerWidget.classList.add("done");
            showToast("⏱ Time's up! Check your accuracy and try the next set.");
            launchConfetti(22);
          }
        }
        renderTimer();
      }, 1000);
      renderTimer();
    });
  }

  if (timerResetBtn) {
    timerResetBtn.addEventListener("click", () => {
      stopTimerInterval();
      if (aptTimerWidget) aptTimerWidget.classList.remove("done");
      timerState.seconds = timerState.mode === "countdown" ? timerState.presetSeconds : 0;
      renderTimer();
    });
  }

  if (timerCollapseBtn && aptTimerBody) {
    timerCollapseBtn.addEventListener("click", () => {
      aptTimerBody.hidden = !aptTimerBody.hidden;
      timerCollapseBtn.textContent = aptTimerBody.hidden ? "+" : "—";
    });
  }

  document.querySelectorAll(".apt-tmode").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopTimerInterval();
      if (aptTimerWidget) aptTimerWidget.classList.remove("done");
      timerState.mode = btn.dataset.tmode;
      timerState.seconds = timerState.mode === "countdown" ? timerState.presetSeconds : 0;
      renderTimer();
    });
  });

  document.querySelectorAll("[data-tsec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopTimerInterval();
      if (aptTimerWidget) aptTimerWidget.classList.remove("done");
      timerState.presetSeconds = Number(btn.dataset.tsec);
      timerState.seconds = timerState.presetSeconds;
      renderTimer();
    });
  });

  renderTimer();

  // ==================== CAREER NOTES & DOWNLOADABLE PDF LIBRARY ====================
  function openPrintablePdf(title, sections) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: "Segoe UI", Arial, sans-serif; color: #111827; max-width: 780px; margin: 28px auto; padding: 0 22px; line-height: 1.55; }
  h1 { font-size: 22px; border-bottom: 2px solid #2563eb; padding-bottom: 8px; margin-bottom: 18px; }
  .sec { margin-bottom: 26px; page-break-inside: avoid; }
  .sec h2 { font-size: 16px; color: #1d4ed8; margin: 0 0 8px; }
  pre { white-space: pre-wrap; font-family: "Segoe UI", Arial, sans-serif; font-size: 13px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin: 0; }
  .meta { font-size: 11px; color: #64748b; margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 8px; }
  @media print { .no-print { display: none; } body { margin: 0; } }
</style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;padding:10px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;font-size:13px;">
    Click <strong>Print → Save as PDF</strong> to save this document cleanly.
    <button onclick="window.print()" style="margin-left:10px;padding:5px 12px;cursor:pointer;">Save as PDF</button>
  </div>
  <h1>${escapeHtml(title)}</h1>
  ${sections.map((s) => `<div class="sec"><h2>${escapeHtml(s.title)}</h2><pre>${escapeHtml(s.content)}</pre></div>`).join("")}
  <div class="meta">Generated by CodeAtlas_Hub • Placement &amp; Communication Notes</div>
  <script>setTimeout(() => window.print(), 350);<\/script>
</body>
</html>`;
    const win = window.open("", "_blank", "width=860,height=720");
    if (!win) {
      showToast("Popup blocked — allow popups or use Download .txt!");
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
  }

  function downloadTxtFile(filename, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderCareerNotes() {
    const grid = document.getElementById("careerNotesGrid");
    if (!grid || typeof CAREER_NOTES_DOCS === "undefined") return;
    grid.innerHTML = CAREER_NOTES_DOCS.map((doc) => {
      const status = engState.moduleProgress[doc.id] || "none";
      const meta = PROGRESS_META[status];
      return `
        <article class="note-doc-card">
          <div class="note-doc-head">
            <div class="note-doc-title-row">
              <span class="note-doc-icon">${doc.icon}</span>
              <div>
                <span class="lvl-badge lvl-important">${escapeHtml(doc.category)}</span>
                <h3>${escapeHtml(doc.title)}</h3>
              </div>
            </div>
          </div>
          <p class="note-doc-summary">${escapeHtml(doc.summary)}</p>
          <pre class="note-doc-preview">${escapeHtml(doc.content)}</pre>
          <div class="eng-module-prog" style="padding-top:0.4rem">
            <div class="card-prog-row"><span>${meta.label}</span><span>${meta.pct}%</span></div>
            <div class="card-prog-track" style="margin-bottom:0.45rem"><div class="card-prog-fill status-${status}" style="width:${meta.pct}%"></div></div>
            ${itemProgButtonsHtml("eng", doc.id, status)}
          </div>
          <div class="note-doc-actions">
            <button type="button" class="btn btn-primary btn-sm" data-pdf-doc="${doc.id}">📥 Download PDF</button>
            <button type="button" class="btn btn-ghost btn-sm" data-txt-doc="${doc.id}">⬇ .txt</button>
            <button type="button" class="btn btn-ghost btn-sm" data-copy-doc="${doc.id}">📋 Copy</button>
          </div>
        </article>
      `;
    }).join("");
  }

  const careerNotesGrid = document.getElementById("careerNotesGrid");
  if (careerNotesGrid) {
    careerNotesGrid.addEventListener("click", async (e) => {
      const pdfBtn = e.target.closest("[data-pdf-doc]");
      if (pdfBtn) {
        const doc = CAREER_NOTES_DOCS.find((d) => d.id === pdfBtn.dataset.pdfDoc);
        if (doc) openPrintablePdf(doc.title, [doc]);
        return;
      }
      const txtBtn = e.target.closest("[data-txt-doc]");
      if (txtBtn) {
        const doc = CAREER_NOTES_DOCS.find((d) => d.id === txtBtn.dataset.txtDoc);
        if (doc) {
          downloadTxtFile(`${doc.id}.txt`, `${doc.title}\n\n${doc.content}`);
          showToast(`Downloaded ${doc.title}.txt`);
        }
        return;
      }
      const copyBtn = e.target.closest("[data-copy-doc]");
      if (copyBtn) {
        const doc = CAREER_NOTES_DOCS.find((d) => d.id === copyBtn.dataset.copyDoc);
        if (doc) {
          try {
            await navigator.clipboard.writeText(doc.content);
            showToast(`Copied ${doc.title}!`);
          } catch {
            showToast("Copy failed — select text manually.");
          }
        }
      }
    });
  }

  const downloadAllPdfBtn = document.getElementById("downloadAllPdfBtn");
  if (downloadAllPdfBtn && typeof CAREER_NOTES_DOCS !== "undefined") {
    downloadAllPdfBtn.addEventListener("click", () => {
      openPrintablePdf("CodeAtlas_Hub — Complete English, Resume & Interview Notes", CAREER_NOTES_DOCS);
    });
  }

  // ==================== DEBATE, JAM & GROUP DISCUSSION TOPICS HUB ====================
  let speakingFilter = "All";

  function renderSpeakingHub() {
    const pillsEl = document.getElementById("speakingFilterPills");
    const gridEl = document.getElementById("speakingTopicsGrid");
    if (!pillsEl || !gridEl || typeof SPEAKING_TOPICS === "undefined") return;

    const tabs = [
      { key: "All", label: "All Topics", count: SPEAKING_TOPICS.length },
      { key: "Debate", label: "⚖️ Debate", count: SPEAKING_TOPICS.filter((t) => t.type === "Debate").length },
      { key: "JAM", label: "⏱ JAM (Just A Minute)", count: SPEAKING_TOPICS.filter((t) => t.type === "JAM").length },
      { key: "GD", label: "👥 Group Discussion", count: SPEAKING_TOPICS.filter((t) => t.type === "GD").length }
    ];

    pillsEl.innerHTML = tabs.map((t) =>
      `<button type="button" class="pill ${speakingFilter === t.key ? "active" : ""}" data-speak-tab="${t.key}">${t.label} <span class="pill-count">${t.count}</span></button>`
    ).join("");

    const filtered = speakingFilter === "All"
      ? SPEAKING_TOPICS
      : SPEAKING_TOPICS.filter((t) => t.type === speakingFilter);

    gridEl.innerHTML = filtered.map((item) => {
      const st = engState.moduleProgress[item.id] || "none";
      const meta = PROGRESS_META[st];
      const badgeCls = item.type === "Debate" ? "lvl-hard" : item.type === "JAM" ? "lvl-medium" : "lvl-easy";
      const typeLabel = item.type === "JAM" ? "JAM • 60s" : item.type === "GD" ? "Group Discussion" : "Debate";
      return `
        <article class="note-doc-card">
          <div class="note-doc-head">
            <span class="lvl-badge ${badgeCls}">${typeLabel}</span>
            ${item.type === "JAM" ? `<button type="button" class="btn btn-outline btn-sm" data-jam-timer="60">⏱ Start 60s</button>` : ""}
          </div>
          <h3 style="margin:0;font-size:1rem">${escapeHtml(item.title)}</h3>
          <pre class="note-doc-preview" style="max-height:130px">${escapeHtml(item.points)}</pre>
          <div class="eng-module-prog" style="padding-top:0.4rem">
            <div class="card-prog-row"><span>${meta.label}</span><span>${meta.pct}%</span></div>
            <div class="card-prog-track" style="margin-bottom:0.45rem"><div class="card-prog-fill status-${st}" style="width:${meta.pct}%"></div></div>
            ${itemProgButtonsHtml("eng", item.id, st)}
          </div>
        </article>
      `;
    }).join("");
  }

  const speakingFilterPills = document.getElementById("speakingFilterPills");
  if (speakingFilterPills) {
    speakingFilterPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-speak-tab]");
      if (!btn) return;
      speakingFilter = btn.dataset.speakTab;
      renderSpeakingHub();
    });
  }

  const speakingTopicsGrid = document.getElementById("speakingTopicsGrid");
  if (speakingTopicsGrid) {
    speakingTopicsGrid.addEventListener("click", (e) => {
      const jamBtn = e.target.closest("[data-jam-timer]");
      if (!jamBtn) return;
      stopTimerInterval();
      timerState.mode = "countdown";
      timerState.presetSeconds = 60;
      timerState.seconds = 60;
      const w = document.getElementById("aptTimerWidget");
      if (w) {
        w.hidden = false;
        w.classList.remove("done");
        const body = document.getElementById("aptTimerBody");
        if (body) body.hidden = false;
      }
      timerState.running = true;
      timerState.interval = setInterval(() => {
        timerState.seconds--;
        if (timerState.seconds <= 0) {
          timerState.seconds = 0;
          stopTimerInterval();
          if (w) w.classList.add("done");
          showToast("⏱ 60 seconds complete! Great JAM practice!");
          launchConfetti(24);
        }
        renderTimer();
      }, 1000);
      renderTimer();
      showToast("⏱ 60-second JAM timer started!");
    });
  }

  const downloadSpeakingPdfBtn = document.getElementById("downloadSpeakingPdfBtn");
  if (downloadSpeakingPdfBtn && typeof SPEAKING_TOPICS !== "undefined") {
    downloadSpeakingPdfBtn.addEventListener("click", () => {
      const sections = SPEAKING_TOPICS.map((t) => ({
        title: `[${t.type}] ${t.title}`,
        content: t.points
      }));
      openPrintablePdf("CodeAtlas_Hub — Debate, JAM & Group Discussion Topics (45)", sections);
    });
  }

  const _origRenderEnglish = renderEnglishPage;
  renderEnglishPage = function () {
    _origRenderEnglish();
    renderCareerNotes();
    renderSpeakingHub();
  };
  renderCareerNotes();
  renderSpeakingHub();

  // ==================== FEEDBACK FORM (jagratijha0095@gmail.com) & LEGAL TERMS ====================
  const OWNER_EMAIL = "jagratijha0095@gmail.com";
  let fbRating = 5;

  const fbStars = document.getElementById("fbStars");
  if (fbStars) {
    fbStars.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-star]");
      if (!btn) return;
      fbRating = Number(btn.dataset.star);
      fbStars.querySelectorAll(".fb-star").forEach((s) => {
        s.classList.toggle("active", Number(s.dataset.star) <= fbRating);
      });
    });
  }

  function buildFeedbackMailto() {
    const name = (document.getElementById("fbName")?.value || "").trim() || "CodeAtlas User";
    const email = (document.getElementById("fbEmail")?.value || "").trim() || "Not provided";
    const cat = document.getElementById("fbCategory")?.value || "Feedback";
    const msg = (document.getElementById("fbMessage")?.value || "").trim();
    const subject = encodeURIComponent(`[CodeAtlas_Hub] ${cat} (${fbRating}/5 Stars)`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nRating: ${fbRating}/5\nType: ${cat}\n\nMessage:\n${msg}`);
    return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
  }

  const fbMailtoBtn = document.getElementById("fbMailtoBtn");
  if (fbMailtoBtn) {
    fbMailtoBtn.addEventListener("click", () => {
      window.location.href = buildFeedbackMailto();
    });
  }

  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = document.getElementById("fbStatus");
      const submitBtn = document.getElementById("fbSubmitBtn");
      const payload = {
        name: document.getElementById("fbName").value.trim(),
        user_email: document.getElementById("fbEmail").value.trim() || "Not provided",
        category: document.getElementById("fbCategory").value,
        rating: `${fbRating} / 5 Stars`,
        message: document.getElementById("fbMessage").value.trim(),
        access_key: "ff02a57c-8f00-40e4-954e-dd343ca9c86e",
        subject: `[CodeAtlas_Hub] New Feedback Notification from ${document.getElementById("fbName").value.trim()}`
      };

      if (location.protocol === "file:") {
        if (statusEl) statusEl.textContent = `Local mode detected — opening your email app to send to ${OWNER_EMAIL}.`;
        showToast("To receive automatic form emails without opening Mail, deploy via DEPLOY.md!");
        window.location.href = buildFeedbackMailto();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      if (statusEl) statusEl.textContent = "";

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!data.success) throw new Error("Send failed");
        if (statusEl) statusEl.textContent = "✓ Sending Successfully!";
        feedbackForm.reset();
        fbRating = 5;
        if (fbStars) fbStars.querySelectorAll(".fb-star").forEach((s) => s.classList.add("active"));
        launchConfetti(28);
        showToast("✓ Sending Successfully!");
      } catch {
        if (statusEl) statusEl.textContent = "Offline or blocked — opening your Email app instead.";
        window.location.href = buildFeedbackMailto();
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Feedback to Mail";
      }
    });
  }

  // Terms & Copyright Modal
  const termsModal = document.getElementById("termsModal");
  const openTermsBtn = document.getElementById("openTermsBtn");
  const closeTermsBtn = document.getElementById("closeTermsBtn");
  if (openTermsBtn && termsModal) openTermsBtn.addEventListener("click", () => { termsModal.hidden = false; document.body.style.overflow = "hidden"; });
  if (closeTermsBtn && termsModal) closeTermsBtn.addEventListener("click", () => { termsModal.hidden = true; if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) document.body.style.overflow = ""; });
  if (termsModal) termsModal.addEventListener("click", (e) => { if (e.target === termsModal) { termsModal.hidden = true; if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) document.body.style.overflow = ""; } });

  // Polite copyright deterrent for non-input right-click & view-source shortcuts
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest("input, textarea, pre, code")) return;
    e.preventDefault();
    showToast("© CodeAtlas_Hub — Protected educational content. Use the Copy/PDF buttons inside cards.");
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["u", "s"].includes(e.key.toLowerCase())) {
      e.preventDefault();
      showToast("© CodeAtlas_Hub — Saving/source copy is discouraged. Personal study only.");
    }
  });

  // ==================== OWNER / PERSONAL ADMIN DASHBOARD ====================
  let adminUnlocked = false;
  const adminModal = document.getElementById("adminModal");
  const openAdminBtn = document.getElementById("openAdminBtn");
  const closeAdminBtn = document.getElementById("closeAdminBtn");

  function getAdminPin() {
    return "M_JB0095";
  }

  // Global eye toggle for ALL password fields across the app
  document.addEventListener("click", (e) => {
    const tBtn = e.target.closest("[data-toggle-pass]");
    if (!tBtn) return;
    const inp = document.getElementById(tBtn.dataset.togglePass);
    if (!inp) return;
    const showing = inp.type === "text";
    inp.type = showing ? "password" : "text";
    tBtn.textContent = showing ? "👁" : "🙈";
    tBtn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });

  function renderAdminDashboard() {
    const container = document.getElementById("adminModalContent");
    if (!container) return;

    if (!adminUnlocked) {
      container.innerHTML = `
        <div class="auth-header" style="padding-right:0">
          <span class="focus-badge">Owner Access Only</span>
          <h2 id="adminTitle">Personal Admin Dashboard</h2>
          <p>Enter your owner password to view all registered user profiles and activity stats.</p>
        </div>
        <form id="adminPinForm" class="auth-form" style="max-width:340px;margin:0 auto">
          <div class="auth-field">
            <label for="adminPinInput">Owner Password</label>
            <div class="pass-wrap">
              <input id="adminPinInput" type="password" required placeholder="Enter owner password" autocomplete="off" />
              <button type="button" class="pass-toggle" data-toggle-pass="adminPinInput" aria-label="Show or hide password">👁</button>
            </div>
            <p id="adminPinError" class="auth-error" hidden></p>
          </div>
          <button type="submit" class="btn btn-primary">Unlock Dashboard</button>
        </form>
      `;
      document.getElementById("adminPinForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const val = document.getElementById("adminPinInput").value.trim();
        const errEl = document.getElementById("adminPinError");
        if (val === getAdminPin()) {
          adminUnlocked = true;
          renderAdminDashboard();
          showToast("Owner Dashboard unlocked!");
        } else {
          if (errEl) {
            errEl.textContent = "Invalid password! Please check capitalization and try again.";
            errEl.hidden = false;
          }
          showToast("Invalid password. Access denied.");
        }
      });
      return;
    }

    const users = authState.accounts || [];
    const googleCount = users.filter((u) => u.provider === "google").length;
    const localCount = users.length - googleCount;
    const langStarted = Object.keys(state.progress).length;
    const aptSolved = Object.keys(aptState.solved).filter((k) => aptState.solved[k]).length;

    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;padding-right:2.5rem;margin-bottom:1rem">
        <div>
          <span class="focus-badge">Owner Analytics • jagratijha0095@gmail.com</span>
          <h2 id="adminTitle" style="margin:0.15rem 0 0">Personal Admin Dashboard</h2>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap">
          <button type="button" id="exportUsersCsvBtn" class="btn btn-outline btn-sm">⬇ Export Users CSV</button>
          <button type="button" id="lockAdminBtn" class="btn btn-ghost btn-sm">Lock</button>
        </div>
      </div>

      <div class="mini-tip" style="margin-bottom:1rem">
        ℹ️ Showing <strong>${users.length} profile(s)</strong> saved on this device. To see 50+ users across different phones/PCs in real time, connect a cloud SQL database (like Supabase Postgres) using <code>database/schema.sql</code>.
      </div>

      <div class="hero-stats" style="margin-top:0;margin-bottom:1rem">
        <div class="stat-card"><span class="stat-value">${users.length}</span><span class="stat-label">Registered Profiles</span></div>
        <div class="stat-card"><span class="stat-value">${googleCount}</span><span class="stat-label">Google Sign-Ins</span></div>
        <div class="stat-card"><span class="stat-value">${localCount}</span><span class="stat-label">Email Accounts</span></div>
        <div class="stat-card"><span class="stat-value">${langStarted} / ${aptSolved}</span><span class="stat-label">Langs / Apt Solved</span></div>
      </div>

      <div class="table-wrap">
        <table class="lang-table">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Email</th>
              <th>Sign-In Method</th>
              <th>Goal / Bio</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${users.length === 0
              ? `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.5rem">No profiles created on this device yet. Click Profile → Create Account to test!</td></tr>`
              : users.map((u, i) => `
                <tr>
                  <td><code>#${i + 1}</code></td>
                  <td><strong>${escapeHtml(u.sticker || "🚀")} ${escapeHtml(u.name)}</strong></td>
                  <td>${escapeHtml(u.email)}</td>
                  <td><span class="lvl-badge ${u.provider === "google" ? "lvl-easy" : "lvl-important"}">${u.provider === "google" ? "Google" : "Email"}</span></td>
                  <td>${escapeHtml(u.bio || "—")}</td>
                  <td><button type="button" class="btn btn-ghost btn-sm" data-del-user="${escapeHtml(u.email)}">Remove</button></td>
                </tr>
              `).join("")}
          </tbody>
        </table>
      </div>
    `;

    const lockBtn = document.getElementById("lockAdminBtn");
    if (lockBtn) lockBtn.addEventListener("click", () => { adminUnlocked = false; renderAdminDashboard(); });

    const csvBtn = document.getElementById("exportUsersCsvBtn");
    if (csvBtn) csvBtn.addEventListener("click", () => {
      const header = "Name,Email,Provider,Sticker,Bio\n";
      const rows = users.map((u) => `"${(u.name || "").replace(/"/g, '""')}","${u.email}","${u.provider || "local"}","${u.sticker || ""}","${(u.bio || "").replace(/"/g, '""')}"`).join("\n");
      downloadTxtFile("codeatlas-users.csv", header + rows);
      showToast("Exported codeatlas-users.csv!");
    });

    container.querySelectorAll("[data-del-user]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const em = btn.dataset.delUser;
        authState.accounts = authState.accounts.filter((a) => a.email !== em);
        localStorage.setItem("codeatlas-accounts", JSON.stringify(authState.accounts));
        if (authState.currentEmail === em) {
          authState.currentEmail = null;
          localStorage.removeItem("codeatlas-current-user");
          updateNavProfile();
        }
        renderAdminDashboard();
        showToast("Removed user profile.");
      });
    });
  }

  function openAdmin() {
    const modal = document.getElementById("adminModal");
    if (!modal) return;
    renderAdminDashboard();
    modal.hidden = false;
    modal.style.display = "grid";
    modal.style.zIndex = "999";
    document.body.style.overflow = "hidden";
  }

  function closeAdmin() {
    const modal = document.getElementById("adminModal");
    if (!modal) return;
    modal.hidden = true;
    modal.style.display = "";
    if (els.detailModal.hidden && els.compareModal.hidden && els.spinModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  if (openAdminBtn) {}
  document.addEventListener("click", (e) => {
    if (e.target.closest("#footerFeedbackBtn")) {
      showPage("projects");
      setTimeout(() => {
        const fb = document.getElementById("feedbackSection");
        if (fb) fb.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return;
    }
    if (e.target.closest("#openAdminBtn, #openAdminTopBtn, #homeOpenAdminBtn")) {
      e.preventDefault();
      openAdmin();
    } else if (e.target.closest("#closeAdminBtn")) {
      e.preventDefault();
      closeAdmin();
    }
  });
  if (adminModal) adminModal.addEventListener("click", (e) => { if (e.target === adminModal) closeAdmin(); });

  // Register Service Worker on HTTPS/localhost for smooth offline Android & Desktop caching
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // ==================== PAGE 5: WHITE FRAMED 100-LANGUAGE PROJECTS & FIELDS HANDBOOK ====================
  function initProjectsHandbook() {
    const catSel = document.getElementById("projCatSelect");
    if (catSel && typeof CATEGORIES !== "undefined") {
      CATEGORIES.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = String(c.id);
        opt.textContent = `${c.id}. ${c.name} (${c.count})`;
        catSel.appendChild(opt);
      });
      catSel.addEventListener("change", renderProjectsSheet);
    }
    const sIn = document.getElementById("projSearchInput");
    if (sIn) sIn.addEventListener("input", renderProjectsSheet);

    const pdfBtn = document.getElementById("downloadProjectsPdfBtn");
    if (pdfBtn) {
      pdfBtn.addEventListener("click", () => {
        const sections = LANGUAGES.map((l) => {
          const cat = catMap.get(l.categoryId);
          const cp = getLanguageCareerAndProjects(l);
          return {
            title: `#${String(l.id).padStart(2, "0")} ${l.name} (${cat ? cat.name : ""} • ${l.year})`,
            content:
              `Overview: ${l.summary}\n` +
              `Career Fields: ${cp.fields.join(", ")}\n` +
              `Important Big Projects:\n` +
              cp.projects.map((p, i) => `  ${i + 1}. ${p}`).join("\n")
          };
        });
        openPrintablePdf("CodeAtlas_Hub — 100 Programming Languages: Projects & Career Fields", sections);
      });
    }
    renderProjectsSheet();
  }

  function renderProjectsSheet() {
    const body = document.getElementById("projectsSheetBody");
    const countEl = document.getElementById("sheetCountText");
    if (!body || typeof getLanguageCareerAndProjects !== "function") return;

    const q = (document.getElementById("projSearchInput")?.value || "").trim().toLowerCase();
    const catVal = document.getElementById("projCatSelect")?.value || "all";

    const list = LANGUAGES.filter((l) => {
      if (catVal !== "all" && String(l.categoryId) !== catVal) return false;
      if (q) {
        const cp = getLanguageCareerAndProjects(l);
        const hay = [l.name, l.summary, cp.fields.join(" "), cp.projects.join(" "), l.type].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = `Showing ${list.length} of ${LANGUAGES.length} languages • Ready for PDF download`;

    body.innerHTML = list.length === 0
      ? `<p style="color:#475569;grid-column:1/-1;text-align:center;padding:2rem 0">No matching languages found. Try clearing your search.</p>`
      : list.map((l) => {
        const cat = catMap.get(l.categoryId);
        const cp = getLanguageCareerAndProjects(l);
        return `
          <article class="sheet-item" style="border-left-color:${cat ? cat.color : "#2563eb"}">
            <div class="sheet-item-head">
              <h3>#${String(l.id).padStart(2, "0")} ${escapeHtml(l.name)}</h3>
              <span class="sheet-item-meta">${l.year} • ${escapeHtml(l.type)}</span>
            </div>
            <p class="sheet-item-desc">${escapeHtml(l.summary)}</p>
            <div class="sheet-sublabel">Career Fields</div>
            <div class="sheet-fields">
              ${cp.fields.map((f) => `<span class="sheet-field-pill">${escapeHtml(f)}</span>`).join("")}
            </div>
            <div class="sheet-sublabel">Important Big Projects to Build</div>
            <ul class="sheet-list">
              ${cp.projects.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
            </ul>
          </article>
        `;
      }).join("");
  }

  renderFuturePredictions();
  renderAptitude();
  renderEnglishPage();
  initProjectsHandbook();
  renderMiniCalendars();
  initBgParticles();

  const initialHash = location.hash.replace("#", "").toLowerCase();
  showPage(validPages.includes(initialHash) ? initialHash : "home", false);
})();
