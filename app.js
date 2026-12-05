/* ==========================================================================
   ドイツ語＆ドイツ文化アトラス（Deutsch Atlas）— インタラクティブ制御
   ========================================================================== */

(function () {
  "use strict";

  const LANG = window.DEUTSCH_LANG_DATA;
  const CULT = window.DEUTSCH_CULTURE_DATA;

  if (!LANG || !CULT) return;

  /* ------------------------------------------------------------------------
     Utilities & German Speech Synthesis Engine (Web Speech API de-DE)
     ------------------------------------------------------------------------ */
  let slowMode = false;
  let cachedGermanVoice = null;
  let toastTimer = null;

  const SPEAKER_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function genderBadgeHtml(article) {
    if (!article) return '<span class="gender-pill gender-none">動詞/形容詞</span>';
    const cls =
      article === "der"
        ? "gender-der"
        : article === "die"
        ? "gender-die"
        : article === "das"
        ? "gender-das"
        : "gender-pl";
    return `<span class="gender-pill ${cls}">${escHtml(article)}</span>`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast-msg");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2600);
  }

  function pickGermanVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const preferred =
      voices.find((v) => /^de[-_]DE$/i.test(v.lang) && /google|anna|helena|katja|markus|petra|yannick/i.test(v.name)) ||
      voices.find((v) => /^de[-_]DE$/i.test(v.lang)) ||
      voices.find((v) => /^de\b/i.test(v.lang));
    cachedGermanVoice = preferred || null;
    return cachedGermanVoice;
  }

  if ("speechSynthesis" in window) {
    pickGermanVoice();
    window.speechSynthesis.onvoiceschanged = pickGermanVoice;
  }

  function speakGerman(text, triggerBtn) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("お使いのブラウザは音声読み上げに非対応です");
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "de-DE";
      utter.rate = slowMode ? 0.72 : 0.96;
      const voice = cachedGermanVoice || pickGermanVoice();
      if (voice) utter.voice = voice;

      document.querySelectorAll(".speak-btn.is-speaking").forEach((b) => b.classList.remove("is-speaking"));
      if (triggerBtn) triggerBtn.classList.add("is-speaking");

      utter.onend = () => {
        if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      };
      utter.onerror = () => {
        if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      };

      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast("音声再生を開始できませんでした");
    }
  }

  // Global delegated click listener for [data-speak]
  function initGlobalSpeakDelegation() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-speak]");
      if (!btn) return;
      const text = btn.getAttribute("data-speak");
      speakGerman(text, btn.classList.contains("speak-btn") ? btn : null);
    });

    const speedBtn = document.getElementById("speech-speed-toggle");
    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        slowMode = !slowMode;
        speedBtn.classList.toggle("is-slow", slowMode);
        speedBtn.setAttribute("aria-pressed", String(slowMode));
        const valSpan = speedBtn.querySelector(".speed-val");
        if (valSpan) valSpan.textContent = slowMode ? "0.7x ゆっくり" : "1.0x 標準";
        showToast(slowMode ? "ドイツ語音声を「ゆっくり（0.7倍速）」に設定しました" : "ドイツ語音声を「標準速度」に戻しました");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Header Navigation & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active section highlight
    const links = Array.from(document.querySelectorAll("#site-nav a[href^='#']"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
          });
        },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      sections.forEach((sec) => io.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Hero: Word of the Day (Wort des Tages)
     ------------------------------------------------------------------------ */
  function initWordOfDay() {
    const words = LANG.wordsOfDay;
    if (!words || !words.length) return;

    // Pick initial index deterministically by JST day
    const daySeed = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
    let idx = daySeed % words.length;

    const badgeEl = document.getElementById("wotd-gender");
    const wordEl = document.getElementById("wotd-word");
    const readingEl = document.getElementById("wotd-reading");
    const meaningEl = document.getElementById("wotd-meaning");
    const noteEl = document.getElementById("wotd-note");
    const speakBtn = document.getElementById("wotd-speak-btn");
    const nextBtn = document.getElementById("wotd-next-btn");

    function render() {
      const item = words[idx];
      if (badgeEl) badgeEl.innerHTML = genderBadgeHtml(item.article);
      if (wordEl) wordEl.textContent = item.word;
      if (readingEl) readingEl.textContent = `${item.kana} ${item.ipa}`;
      if (meaningEl) meaningEl.textContent = item.meaning;
      if (noteEl) noteEl.textContent = item.note;
      if (speakBtn) speakBtn.setAttribute("data-speak", `${item.article} ${item.word}`);
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        idx = (idx + 1) % words.length;
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Section 1: Alphabet 30 Letters & 10 Pronunciation Rules
     ------------------------------------------------------------------------ */
  function initPronunciationSection() {
    const grid = document.getElementById("alphabet-grid");
    const inspector = document.getElementById("alpha-inspector");
    const rulesGrid = document.getElementById("pron-rules-grid");

    let selectedIdx = 26; // Start focused on Ä (signature German letter) or A -> let's start on Ä? Let's start on index 26 (Ä) or 0 (A)? Start on 0 (A) or 26 (Ä) - A is intuitive, let's highlight special letters visibly and start on Ä (index 26) or A (index 0). Actually starting on Ä (26) immediately shows German's uniqueness, or A (0) is clean. Let's start on 26 (Ä) or 29 (ß)? Let's start on 27 (Ö) or 0 (A). Let's start on 0 (A) so the inspector matches the first tile!
    selectedIdx = 0;

    function renderInspector(index) {
      const item = LANG.alphabet[index];
      if (!item || !inspector) return;
      const exFull = `${item.exArt} ${item.exWord}`;
      const letterOnly = item.glyph.split(" ")[0];
      inspector.innerHTML = `
        <div class="alpha-big-row">
          <div>
            <div class="alpha-big-glyph">${escHtml(item.glyph)}</div>
            <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:4px;">
              文字名：<strong>${escHtml(item.name)}</strong> ${escHtml(item.ipa)}
            </div>
          </div>
          <button type="button" class="speak-btn" data-speak="${escHtml(letterOnly)}">
            ${SPEAKER_ICON}<span>文字を聴く</span>
          </button>
        </div>

        <div class="alpha-example-box">
          <div class="alpha-example-top">
            <div>
              ${genderBadgeHtml(item.exArt)}
              <span class="alpha-example-word">${escHtml(item.exWord)}</span>
            </div>
            <button type="button" class="speak-btn" data-speak="${escHtml(exFull)}">
              ${SPEAKER_ICON}<span>単語を聴く</span>
            </button>
          </div>
          <div style="font-size:0.86rem; color:var(--ink-secondary);">
            読み：<strong>${escHtml(item.exKana)}</strong> ／ 意味：<strong>${escHtml(item.exJp)}</strong>
          </div>
        </div>

        <div class="alpha-tip-box">
          <strong>日本人向け発音のコツ：</strong>${escHtml(item.tip)}
        </div>
      `;
    }

    if (grid) {
      grid.innerHTML = LANG.alphabet
        .map(
          (item, i) => `
          <button
            type="button"
            class="alpha-tile ${item.special ? "is-special" : ""} ${i === selectedIdx ? "is-selected" : ""}"
            data-alpha-idx="${i}"
            aria-pressed="${i === selectedIdx ? "true" : "false"}"
          >
            <span class="alpha-char">${escHtml(item.glyph.split(" ")[0])}</span>
            <span class="alpha-kana">${escHtml(item.name.replace("・ウムラウト", ""))}</span>
          </button>
        `
        )
        .join("");

      grid.addEventListener("click", (e) => {
        const tile = e.target.closest("[data-alpha-idx]");
        if (!tile) return;
        selectedIdx = Number(tile.getAttribute("data-alpha-idx"));
        grid.querySelectorAll(".alpha-tile").forEach((t, idx) => {
          const active = idx === selectedIdx;
          t.classList.toggle("is-selected", active);
          t.setAttribute("aria-pressed", String(active));
        });
        renderInspector(selectedIdx);
        const item = LANG.alphabet[selectedIdx];
        if (item) speakGerman(`${item.exArt} ${item.exWord}`);
      });

      renderInspector(selectedIdx);
    }

    if (rulesGrid) {
      rulesGrid.innerHTML = LANG.pronRules
        .map(
          (rule) => `
          <article class="pron-rule-card">
            <div class="pron-rule-top">
              <span class="pron-pattern">${escHtml(rule.pattern)}</span>
              <span class="pron-sound">${escHtml(rule.sound)}</span>
            </div>
            <p class="pron-rule-desc">${escHtml(rule.desc)}</p>
            <div class="pron-examples">
              ${rule.examples
                .map(
                  (ex) => `
                  <button type="button" class="pron-chip" data-speak="${escHtml(ex.de)}" title="クリックして発音を聴く">
                    <strong>${escHtml(ex.de)}</strong>
                    <span>${escHtml(ex.kana)}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 2: Interactive Grammar Lab (4 Tabs)
     ------------------------------------------------------------------------ */
  function initGrammarLab() {
    // 1) Main Tabs
    const tabBtns = Array.from(document.querySelectorAll("[data-grammar-tab]"));
    const panels = Array.from(document.querySelectorAll("[data-grammar-panel]"));

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-grammar-tab");
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.getAttribute("data-grammar-panel") !== target;
        });
      });
    });

    // 2) Case Declension Simulator
    let currentArticleType = "def";
    let currentCase = "akk";

    const typeWrap = document.getElementById("case-type-buttons");
    const caseDescEl = document.getElementById("case-type-desc");
    const caseTbody = document.getElementById("case-table-body");
    const caseExBox = document.getElementById("case-example-panel");

    function formatDeclCell(str) {
      return escHtml(str).replace(/\[([^\]]+)\]/g, '<span class="case-ending">$1</span>');
    }

    function renderCaseSim() {
      const cfg = LANG.caseTypes[currentArticleType];
      if (!cfg) return;

      if (typeWrap) {
        typeWrap.querySelectorAll("[data-case-type]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-case-type") === currentArticleType);
        });
      }
      if (caseDescEl) caseDescEl.textContent = cfg.desc;

      if (caseTbody) {
        caseTbody.innerHTML = cfg.rows
          .map(
            (r) => `
            <tr data-case-key="${r.k}" class="${r.k === currentCase ? "is-highlighted" : ""}" tabindex="0">
              <td><strong>${escHtml(r.name)}</strong><br><span style="font-size:0.78rem; color:var(--ink-muted);">${escHtml(r.jp)}</span></td>
              <td class="case-form-cell" style="color:var(--gender-der);">${formatDeclCell(r.m)}</td>
              <td class="case-form-cell" style="color:var(--gender-die);">${formatDeclCell(r.f)}</td>
              <td class="case-form-cell" style="color:var(--gender-das);">${formatDeclCell(r.n)}</td>
              <td class="case-form-cell" style="color:var(--gender-pl);">${formatDeclCell(r.p)}</td>
            </tr>
          `
          )
          .join("");
      }

      const ex = LANG.caseExamples[currentCase];
      if (caseExBox && ex) {
        caseExBox.innerHTML = `
          <div class="case-example-head">
            <strong style="color:var(--accent-crimson); font-size:0.9rem;">${escHtml(ex.title)}</strong>
            <button type="button" class="speak-btn" data-speak="${escHtml(ex.dePlain)}">
              ${SPEAKER_ICON}<span>例文を聴く</span>
            </button>
          </div>
          <p class="case-example-de">${ex.deHtml}</p>
          <p style="font-size:0.8rem; color:var(--ink-muted); margin:0 0 6px;">${escHtml(ex.kana)}</p>
          <p style="font-size:0.95rem; margin:0 0 8px;">${ex.jp}</p>
          <p style="font-size:0.85rem; color:var(--ink-secondary); margin:0; line-height:1.65;">${escHtml(ex.note)}</p>
        `;
      }
    }

    if (typeWrap) {
      typeWrap.innerHTML = Object.entries(LANG.caseTypes)
        .map(
          ([key, obj]) =>
            `<button type="button" class="pill-btn ${key === currentArticleType ? "is-active" : ""}" data-case-type="${key}">${escHtml(obj.label)}</button>`
        )
        .join("");

      typeWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-case-type]");
        if (!b) return;
        currentArticleType = b.getAttribute("data-case-type");
        renderCaseSim();
      });
    }

    if (caseTbody) {
      const selectRow = (el) => {
        const tr = el.closest("[data-case-key]");
        if (!tr) return;
        currentCase = tr.getAttribute("data-case-key");
        renderCaseSim();
      };
      caseTbody.addEventListener("click", (e) => selectRow(e.target));
      caseTbody.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectRow(e.target);
        }
      });
    }

    renderCaseSim();

    // 3) Verb Conjugator & Word Order Lab
    let currentVerbIdx = 0;
    let currentWoIdx = 0;

    const verbSelector = document.getElementById("verb-selector");
    const verbDisplay = document.getElementById("verb-display");
    const woSelector = document.getElementById("word-order-selector");
    const woDisplay = document.getElementById("word-order-display");

    function renderVerb() {
      const v = LANG.verbs[currentVerbIdx];
      if (!v || !verbDisplay) return;
      if (verbSelector) {
        verbSelector.querySelectorAll("[data-verb-idx]").forEach((b, i) => {
          b.classList.toggle("is-active", i === currentVerbIdx);
        });
      }
      verbDisplay.innerHTML = `
        <div class="verb-summary-row">
          <div>
            <span class="verb-infinitive">${escHtml(v.inf)}</span>
            <span style="margin-left:8px; font-weight:700; color:var(--ink-primary);">${escHtml(v.jp)}</span>
            <div style="font-size:0.78rem; color:var(--ink-muted); margin-top:2px;">
              分類：${escHtml(v.type)} ／ 現在完了形：<strong>${escHtml(v.perfekt)}</strong>
            </div>
          </div>
          <button type="button" class="speak-btn" data-speak="${escHtml(v.inf)}">
            ${SPEAKER_ICON}<span>原形</span>
          </button>
        </div>

        <div class="conj-grid">
          ${v.forms
            .map((f) => {
              const pron = f.p.split("（")[0].split(" / ")[0];
              const fullWord = `${f.stem}${f.end}`;
              return `
                <button type="button" class="conj-item" data-speak="${escHtml(pron + " " + fullWord)}" title="クリックして発音を聴く">
                  <div>
                    <span class="conj-pronoun">${escHtml(f.p)}</span>
                    <span class="conj-form">${escHtml(f.stem)}<span class="conj-ending">${escHtml(f.end)}</span></span>
                  </div>
                  <span style="font-size:0.75rem; color:var(--accent-navy);">🔊</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="alpha-example-box" style="margin-bottom:10px;">
          <div class="alpha-example-top">
            <strong style="font-family:var(--font-serif-de); font-size:1.05rem;">${escHtml(v.exampleDe)}</strong>
            <button type="button" class="speak-btn" data-speak="${escHtml(v.exampleDe)}">${SPEAKER_ICON}<span>例文</span></button>
          </div>
          <div style="font-size:0.86rem; color:var(--ink-secondary);">${escHtml(v.exampleJp)}</div>
        </div>
        <p style="font-size:0.84rem; color:var(--ink-secondary); margin:0; line-height:1.65;"><strong>ポイント：</strong>${escHtml(v.tip)}</p>
      `;
    }

    if (verbSelector) {
      verbSelector.innerHTML = LANG.verbs
        .map(
          (v, i) =>
            `<button type="button" class="pill-btn ${i === 0 ? "is-active" : ""}" data-verb-idx="${i}">${escHtml(v.inf)}</button>`
        )
        .join("");

      verbSelector.addEventListener("click", (e) => {
        const b = e.target.closest("[data-verb-idx]");
        if (!b) return;
        currentVerbIdx = Number(b.getAttribute("data-verb-idx"));
        renderVerb();
      });
      renderVerb();
    }

    function renderWordOrder() {
      const m = LANG.wordOrderModels[currentWoIdx];
      if (!m || !woDisplay) return;
      if (woSelector) {
        woSelector.querySelectorAll("[data-wo-idx]").forEach((b, i) => {
          b.classList.toggle("is-active", i === currentWoIdx);
        });
      }
      woDisplay.innerHTML = `
        <div class="word-order-slots">
          ${m.slots
            .map(
              (s) => `
              <div class="wo-slot ${s.role === "v2" ? "is-v2" : s.role === "end" ? "is-end" : ""}">
                <span class="wo-pos">${escHtml(s.pos)}</span>
                <span class="wo-token">${escHtml(s.token)}</span>
              </div>
            `
            )
            .join("")}
        </div>
        <div class="alpha-example-box" style="margin-bottom:10px;">
          <div class="alpha-example-top">
            <strong style="font-family:var(--font-serif-de); font-size:1.1rem;">${escHtml(m.sentence)}</strong>
            <button type="button" class="speak-btn" data-speak="${escHtml(m.sentence)}">${SPEAKER_ICON}<span>聴く</span></button>
          </div>
          <div style="font-size:0.88rem; color:var(--ink-secondary);">${escHtml(m.jp)}</div>
        </div>
        <div class="alpha-tip-box">${escHtml(m.rule)}</div>
      `;
    }

    if (woSelector) {
      woSelector.innerHTML = LANG.wordOrderModels
        .map(
          (m, i) =>
            `<button type="button" class="pill-btn ${i === 0 ? "is-active" : ""}" data-wo-idx="${i}">${escHtml(m.label)}</button>`
        )
        .join("");

      woSelector.addEventListener("click", (e) => {
        const b = e.target.closest("[data-wo-idx]");
        if (!b) return;
        currentWoIdx = Number(b.getAttribute("data-wo-idx"));
        renderWordOrder();
      });
      renderWordOrder();
    }

    // 4) Loanwords & English Cognates
    const loanGrid = document.getElementById("loanword-grid");
    if (loanGrid) {
      loanGrid.innerHTML = LANG.loanwords
        .map(
          (lw) => `
          <article class="loanword-card">
            <div class="loanword-top">
              <span class="loanword-jp">${escHtml(lw.jp)}</span>
              <button type="button" class="speak-btn" data-speak="${escHtml(lw.de)}">${SPEAKER_ICON}</button>
            </div>
            <div class="loanword-de">${escHtml(lw.de)}</div>
            <p class="loanword-note">${escHtml(lw.note)}</p>
          </article>
        `
        )
        .join("");
    }

    const cogTbody = document.getElementById("cognates-tbody");
    if (cogTbody) {
      cogTbody.innerHTML = LANG.cognates
        .map(
          (c) => `
          <tr>
            <td>
              <strong style="font-family:var(--font-serif-de); font-size:1.02rem;">${escHtml(c.de)}</strong>
              <button type="button" class="speak-btn" style="margin-left:8px; padding:3px 8px;" data-speak="${escHtml(c.de)}">${SPEAKER_ICON}</button>
            </td>
            <td style="font-family:var(--font-serif-de);">${escHtml(c.en)}</td>
            <td><strong>${escHtml(c.jp)}</strong></td>
            <td style="font-size:0.85rem; color:var(--ink-secondary);">${escHtml(c.shift)}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 3: Phrasebook & Vocabulary Flashcards
     ------------------------------------------------------------------------ */
  function initPhrasebook() {
    const filterWrap = document.getElementById("phrase-filter-pills");
    const searchInput = document.getElementById("phrase-search");
    const grid = document.getElementById("phrase-grid");
    if (!grid) return;

    let currentCat = "all";
    let query = "";

    function render() {
      const q = query.trim().toLowerCase();
      const filtered = LANG.phrases.filter((p) => {
        if (currentCat !== "all" && p.cat !== currentCat) return false;
        if (!q) return true;
        return (
          p.de.toLowerCase().includes(q) ||
          p.jp.toLowerCase().includes(q) ||
          p.kana.toLowerCase().includes(q) ||
          p.tip.toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        grid.innerHTML = `<p style="grid-column:1/-1; color:var(--ink-muted); padding:20px 0;">該当するフレーズが見つかりませんでした。検索語を変えてお試しください。</p>`;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (p) => `
          <article class="phrase-card">
            <div>
              <div class="phrase-top">
                <span class="phrase-cat-tag">${escHtml(p.catLabel)}</span>
                <button type="button" class="speak-btn" data-speak="${escHtml(p.de)}">
                  ${SPEAKER_ICON}<span>聴く</span>
                </button>
              </div>
              <p class="phrase-de">${escHtml(p.de)}</p>
              <p class="phrase-kana">${escHtml(p.kana)}</p>
              <p class="phrase-jp">${escHtml(p.jp)}</p>
            </div>
            <p class="phrase-tip">${escHtml(p.tip)}</p>
          </article>
        `
        )
        .join("");
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-phrase-cat]");
        if (!b) return;
        currentCat = b.getAttribute("data-phrase-cat");
        filterWrap.querySelectorAll("[data-phrase-cat]").forEach((btn) => {
          btn.classList.toggle("is-active", btn === b);
        });
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        render();
      });
    }

    render();
  }

  function initVocabFlashcards() {
    const STORAGE_KEY = "german_atlas_mastered_vocab_v1";
    const filterWrap = document.getElementById("vocab-filter-pills");
    const grid = document.getElementById("vocab-grid");
    const countEl = document.getElementById("vocab-mastery-count");
    const fillEl = document.getElementById("vocab-mastery-fill");
    const revealAllBtn = document.getElementById("vocab-reveal-all");
    const resetBtn = document.getElementById("vocab-reset-btn");
    if (!grid) return;

    let currentCat = "all";
    let revealAll = false;
    const revealedIds = new Set();
    let mastered = new Set();

    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) mastered = new Set(saved);
    } catch (_) {}

    function saveMastered() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(mastered)));
      } catch (_) {}
    }

    function updateProgress() {
      const total = LANG.vocabCards.length;
      const done = mastered.size;
      if (countEl) countEl.textContent = `${done} / ${total} 語習得`;
      if (fillEl) fillEl.style.width = `${Math.round((done / total) * 100)}%`;
    }

    function render() {
      const list = LANG.vocabCards.filter((v) => currentCat === "all" || v.cat === currentCat);
      grid.innerHTML = list
        .map((v) => {
          const isDone = mastered.has(v.id);
          const isShown = revealAll || revealedIds.has(v.id);
          const speakTarget = v.article ? `${v.article} ${v.word}` : v.word;
          return `
            <article class="vocab-card ${isDone ? "is-mastered" : ""}" data-vocab-id="${v.id}">
              <div class="vocab-card-top">
                ${genderBadgeHtml(v.article)}
                <button type="button" class="speak-btn" data-speak="${escHtml(speakTarget)}">
                  ${SPEAKER_ICON}<span>発音</span>
                </button>
              </div>
              <div>
                <h4 class="vocab-word">${escHtml(v.word)}</h4>
                <div class="vocab-plural">${escHtml(v.kana)} ／ ${escHtml(v.plural)}</div>
              </div>
              <div class="vocab-answer-box">
                <button type="button" class="vocab-meaning-toggle" data-toggle-meaning="${v.id}">
                  ${
                    isShown
                      ? `<div class="vocab-meaning-shown"><strong>${escHtml(v.jp)}</strong><span>${escHtml(v.ex)}</span></div>`
                      : `<span class="vocab-meaning-hidden">タップして意味・例文を表示 ▾</span>`
                  }
                </button>
              </div>
              <div class="vocab-card-actions">
                <button type="button" class="master-check-btn ${isDone ? "is-done" : ""}" data-toggle-master="${v.id}">
                  ${isDone ? "✓ 覚えた！" : "○ 覚えたにする"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      updateProgress();
    }

    grid.addEventListener("click", (e) => {
      const mBtn = e.target.closest("[data-toggle-meaning]");
      if (mBtn) {
        const id = mBtn.getAttribute("data-toggle-meaning");
        if (revealedIds.has(id)) revealedIds.delete(id);
        else revealedIds.add(id);
        render();
        return;
      }

      const doneBtn = e.target.closest("[data-toggle-master]");
      if (doneBtn) {
        const id = doneBtn.getAttribute("data-toggle-master");
        if (mastered.has(id)) mastered.delete(id);
        else mastered.add(id);
        saveMastered();
        render();
      }
    });

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-vocab-cat]");
        if (!b) return;
        currentCat = b.getAttribute("data-vocab-cat");
        filterWrap.querySelectorAll("[data-vocab-cat]").forEach((btn) => {
          btn.classList.toggle("is-active", btn === b);
        });
        render();
      });
    }

    if (revealAllBtn) {
      revealAllBtn.addEventListener("click", () => {
        revealAll = !revealAll;
        if (!revealAll) revealedIds.clear();
        revealAllBtn.textContent = revealAll ? "意味を隠す（テストモード）" : "すべての意味を表示";
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        mastered.clear();
        saveMastered();
        render();
        showToast("単語帳の学習記録をリセットしました");
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Section 4: German Culture & Japan-Germany Comparison
     ------------------------------------------------------------------------ */
  function initCultureSection() {
    const filterWrap = document.getElementById("culture-filter-pills");
    const grid = document.getElementById("culture-grid");
    const compareTbody = document.getElementById("compare-tbody");

    let currentCat = "all";

    function renderCulture() {
      if (!grid) return;
      const list = CULT.cultureTopics.filter((t) => currentCat === "all" || t.cat === currentCat);
      grid.innerHTML = list
        .map(
          (t) => `
          <article class="culture-card">
            <div class="culture-card-meta">
              <span class="culture-tag">${escHtml(t.catLabel)}</span>
              <span class="culture-de-sub">${escHtml(t.deSub)}</span>
            </div>
            <h3>${escHtml(t.title)}</h3>
            <p class="culture-summary">${escHtml(t.summary)}</p>
            <p class="culture-summary">${escHtml(t.detail)}</p>
            <div class="culture-tip">
              <strong>知っておきたい現地ポイント：</strong>${escHtml(t.tip)}
            </div>
            <div class="culture-terms">
              ${t.terms
                .map(
                  (term) => `
                  <button type="button" class="pron-chip" data-speak="${escHtml(term.de)}" title="クリックして発音を聴く">
                    <strong>${escHtml(term.de)}</strong>
                    <span>${escHtml(term.jp)}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          </article>
        `
        )
        .join("");
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-culture-cat]");
        if (!b) return;
        currentCat = b.getAttribute("data-culture-cat");
        filterWrap.querySelectorAll("[data-culture-cat]").forEach((btn) => {
          btn.classList.toggle("is-active", btn === b);
        });
        renderCulture();
      });
    }

    renderCulture();

    if (compareTbody) {
      compareTbody.innerHTML = CULT.jpDeComparison
        .map(
          (row) => `
          <tr>
            <td class="compare-axis">${escHtml(row.axis)}</td>
            <td>${escHtml(row.jp)}</td>
            <td>${escHtml(row.de)}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 5: Interactive Germany SVG Map & Major 12 Cities Dossier
     ------------------------------------------------------------------------ */
  function initCitiesExplorer() {
    const pinsLayer = document.getElementById("germany-map-pins");
    const regionWrap = document.getElementById("city-region-pills");
    const cityPillsWrap = document.getElementById("city-selector-grid");
    const dossierEl = document.getElementById("city-dossier");
    if (!pinsLayer || !dossierEl) return;

    let currentRegion = "all";
    let activeCityId = "berlin";

    function renderMapPins() {
      const svgNS = "http://www.w3.org/2000/svg";
      pinsLayer.innerHTML = "";

      CULT.cities.forEach((city) => {
        const isActive = city.id === activeCityId;
        const inRegion = currentRegion === "all" || city.region === currentRegion;
        const g = document.createElementNS(svgNS, "g");
        g.setAttribute("class", `map-city-pin ${isActive ? "is-active" : ""}`);
        g.setAttribute("data-city-id", city.id);
        g.setAttribute("role", "button");
        g.setAttribute("tabindex", "0");
        g.setAttribute("aria-label", `${city.nameJp}（${city.nameDe}）の詳細を見る`);
        g.style.opacity = inRegion || isActive ? "1" : "0.35";

        const halo = document.createElementNS(svgNS, "circle");
        halo.setAttribute("cx", city.x);
        halo.setAttribute("cy", city.y);
        halo.setAttribute("r", isActive ? "15" : "12");
        halo.setAttribute("class", "map-pin-halo");

        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("cx", city.x);
        dot.setAttribute("cy", city.y);
        dot.setAttribute("r", isActive ? "7" : "5.2");
        dot.setAttribute("class", "map-pin-dot");

        const label = document.createElementNS(svgNS, "text");
        label.setAttribute("x", city.x + city.labelDx);
        label.setAttribute("y", city.y + city.labelDy);
        label.setAttribute("text-anchor", city.anchor);
        label.setAttribute("class", "map-pin-label");
        label.textContent = city.nameJp;

        g.appendChild(halo);
        g.appendChild(dot);
        g.appendChild(label);
        pinsLayer.appendChild(g);
      });
    }

    function renderCityPills() {
      if (!cityPillsWrap) return;
      const list = CULT.cities.filter((c) => currentRegion === "all" || c.region === currentRegion);
      cityPillsWrap.innerHTML = list
        .map(
          (c) => `
          <button
            type="button"
            class="pill-btn ${c.id === activeCityId ? "is-active" : ""}"
            data-city-select="${c.id}"
          >
            ${escHtml(c.nameJp)}
          </button>
        `
        )
        .join("");
    }

    function renderDossier() {
      const c = CULT.cities.find((x) => x.id === activeCityId) || CULT.cities[0];
      dossierEl.innerHTML = `
        <div class="city-dossier-head">
          <div>
            <span class="city-region-tag">${escHtml(c.regionLabel)} ／ ${escHtml(c.state)}</span>
            <h3 class="city-name-jp">
              ${escHtml(c.nameJp)}
              <span class="city-name-de">${escHtml(c.nameDe)}</span>
            </h3>
            <p style="font-size:0.9rem; font-weight:600; color:var(--accent-navy); margin:6px 0 0;">${escHtml(c.tagline)}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="speak-btn" data-speak="${escHtml(c.nameDe)}">
              ${SPEAKER_ICON}<span>都市名</span>
            </button>
            <button type="button" class="speak-btn" data-speak="${escHtml(c.greeting.split(" / ")[0])}">
              ${SPEAKER_ICON}<span>地元の挨拶</span>
            </button>
          </div>
        </div>

        <div class="city-quick-facts">
          <div class="city-fact-box">
            <span class="city-fact-label">所属州</span>
            <span class="city-fact-val">${escHtml(c.state)}</span>
          </div>
          <div class="city-fact-box">
            <span class="city-fact-label">人口規模</span>
            <span class="city-fact-val">${escHtml(c.population)}</span>
          </div>
          <div class="city-fact-box">
            <span class="city-fact-label">地元の挨拶</span>
            <span class="city-fact-val" style="font-family:var(--font-serif-de); color:var(--accent-crimson);">${escHtml(c.greeting)}</span>
          </div>
        </div>

        <p class="city-overview">${escHtml(c.overview)}</p>

        <div class="city-subgrid">
          <div class="city-subblock">
            <h4>必見スポット（Sehenswürdigkeiten）</h4>
            <ul>
              ${c.landmarks
                .map((lm) => `<li><strong>${escHtml(lm.name)}</strong>：${escHtml(lm.desc)}</li>`)
                .join("")}
            </ul>
          </div>
          <div class="city-subblock">
            <h4>名物グルメ（Spezialitäten）</h4>
            <ul>
              ${c.foods
                .map((fd) => `<li><strong>${escHtml(fd.name)}</strong>：${escHtml(fd.desc)}</li>`)
                .join("")}
            </ul>
          </div>
        </div>

        <div class="city-travel-tip">
          <strong>旅とアクセスの豆知識：</strong>${escHtml(c.travelTip)}
        </div>
      `;
    }

    function selectCity(id) {
      activeCityId = id;
      renderMapPins();
      renderCityPills();
      renderDossier();
    }

    pinsLayer.addEventListener("click", (e) => {
      const pin = e.target.closest("[data-city-id]");
      if (!pin) return;
      selectCity(pin.getAttribute("data-city-id"));
    });

    pinsLayer.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const pin = e.target.closest("[data-city-id]");
      if (!pin) return;
      e.preventDefault();
      selectCity(pin.getAttribute("data-city-id"));
    });

    if (cityPillsWrap) {
      cityPillsWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-city-select]");
        if (!b) return;
        selectCity(b.getAttribute("data-city-select"));
      });
    }

    if (regionWrap) {
      regionWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-region]");
        if (!b) return;
        currentRegion = b.getAttribute("data-region");
        regionWrap.querySelectorAll("[data-region]").forEach((btn) => {
          btn.classList.toggle("is-active", btn === b);
        });
        const visible = CULT.cities.filter((c) => currentRegion === "all" || c.region === currentRegion);
        if (visible.length && !visible.some((c) => c.id === activeCityId)) {
          activeCityId = visible[0].id;
        }
        renderMapPins();
        renderCityPills();
        renderDossier();
      });
    }

    selectCity(activeCityId);
  }

  /* ------------------------------------------------------------------------
     Section 6: Interactive German & Culture Challenge Quiz
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const modeWrap = document.getElementById("quiz-mode-pills");
    const stage = document.getElementById("quiz-stage");
    const scoreBadge = document.getElementById("quiz-score-badge");
    const progressFill = document.getElementById("quiz-progress-fill");
    if (!stage) return;

    let currentMode = "all";
    let questions = [];
    let qIndex = 0;
    let score = 0;
    let answered = false;

    function shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function startQuiz(mode) {
      currentMode = mode;
      const pool =
        mode === "all"
          ? CULT.quizQuestions
          : CULT.quizQuestions.filter((q) => q.cat === mode);
      const count = mode === "all" ? 10 : Math.min(8, pool.length);
      questions = shuffle(pool).slice(0, count).map((q) => {
        const indexedOpts = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
        return { ...q, shuffledOpts: shuffle(indexedOpts) };
      });
      qIndex = 0;
      score = 0;
      answered = false;
      renderQuestion();
    }

    function updateMeta() {
      if (scoreBadge) scoreBadge.textContent = `スコア：${score} / ${questions.length}`;
      if (progressFill) {
        const pct = questions.length ? Math.round((qIndex / questions.length) * 100) : 0;
        progressFill.style.width = `${pct}%`;
      }
    }

    function renderQuestion() {
      updateMeta();
      if (qIndex >= questions.length) {
        renderResult();
        return;
      }

      const q = questions[qIndex];
      const letters = ["A", "B", "C", "D"];
      stage.innerHTML = `
        <div class="quiz-question-meta">
          <span class="culture-tag">第 ${qIndex + 1} 問 / 全 ${questions.length} 問 ・ ${escHtml(q.catLabel)}</span>
          ${
            q.speak
              ? `<button type="button" class="speak-btn" data-speak="${escHtml(q.speak)}">${SPEAKER_ICON}<span>発音を聴く</span></button>`
              : ""
          }
        </div>
        <h3 class="quiz-q-text">${escHtml(q.question).replace(/\n/g, "<br>")}</h3>
        <div class="quiz-options" id="quiz-options">
          ${q.shuffledOpts
            .map(
              (opt, idx) => `
              <button type="button" class="quiz-opt-btn" data-opt-idx="${idx}">
                <span class="quiz-opt-letter">${letters[idx]}</span>
                <span>${escHtml(opt.text)}</span>
              </button>
            `
            )
            .join("")}
        </div>
        <div id="quiz-feedback-slot"></div>
      `;

      const optsWrap = document.getElementById("quiz-options");
      const fbSlot = document.getElementById("quiz-feedback-slot");
      if (!optsWrap) return;

      optsWrap.addEventListener("click", (e) => {
        if (answered) return;
        const btn = e.target.closest("[data-opt-idx]");
        if (!btn) return;
        answered = true;

        const chosenIdx = Number(btn.getAttribute("data-opt-idx"));
        const chosen = q.shuffledOpts[chosenIdx];
        if (chosen.isCorrect) score += 1;

        optsWrap.querySelectorAll(".quiz-opt-btn").forEach((b, idx) => {
          b.disabled = true;
          if (q.shuffledOpts[idx].isCorrect) b.classList.add("is-correct");
          else if (idx === chosenIdx) b.classList.add("is-wrong");
        });

        updateMeta();

        if (fbSlot) {
          fbSlot.innerHTML = `
            <div class="quiz-feedback ${chosen.isCorrect ? "is-right" : "is-wrong"}">
              <strong>${chosen.isCorrect ? "正解！（Richtig!）" : "惜しい！（Leider falsch）"}</strong><br>
              ${escHtml(q.explanation)}
            </div>
            <div style="text-align:right;">
              <button type="button" class="btn btn-primary" id="quiz-next-btn">
                ${qIndex + 1 < questions.length ? "次の問題へ →" : "結果を見る →"}
              </button>
            </div>
          `;
          const nextBtn = document.getElementById("quiz-next-btn");
          if (nextBtn) {
            nextBtn.addEventListener("click", () => {
              qIndex += 1;
              answered = false;
              renderQuestion();
            });
          }
        }
      });
    }

    function renderResult() {
      if (progressFill) progressFill.style.width = "100%";
      const ratio = questions.length ? score / questions.length : 0;
      let rank = "A1 入門トラベラー（Anfänger）";
      let comment = "素晴らしいスタートです！上の発音ボードや文法ラボを見ながら、もう一度挑戦してみましょう。";
      if (ratio >= 0.9) {
        rank = "C1 ドイツ語マイスター（Meisterklasse）";
        comment = "圧倒的な正解率！言語のルールもドイツ文化・都市の知識もプロ顔負けです（Ausgezeichnet!）。";
      } else if (ratio >= 0.7) {
        rank = "B1 欧州旅の達人（Fortgeschritten）";
        comment = "とても優秀です！ドイツ旅行でも現地の人との会話や街歩きを存分に楽しめます（Sehr gut!）。";
      } else if (ratio >= 0.5) {
        rank = "A2 ステップアップ学習者（Aufsteiger）";
        comment = "基礎がしっかり身についてきています！格変化や都市ガイドをおさらいすると一気に伸びます。";
      }

      stage.innerHTML = `
        <div class="quiz-result-box">
          <span class="quiz-rank-badge">${escHtml(rank)}</span>
          <div class="quiz-score-big">${score} / ${questions.length}</div>
          <p style="max-width:52ch; margin:0 auto 22px; color:var(--ink-secondary);">${escHtml(comment)}</p>
          <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:10px;">
            <button type="button" class="btn btn-primary" id="quiz-retry-btn">同じモードでもう一度挑戦</button>
            <button type="button" class="btn btn-secondary" id="quiz-all-btn">総合10問にチャレンジ</button>
          </div>
        </div>
      `;

      const retryBtn = document.getElementById("quiz-retry-btn");
      if (retryBtn) retryBtn.addEventListener("click", () => startQuiz(currentMode));
      const allBtn = document.getElementById("quiz-all-btn");
      if (allBtn) {
        allBtn.addEventListener("click", () => {
          if (modeWrap) {
            modeWrap.querySelectorAll("[data-quiz-mode]").forEach((b) => {
              b.classList.toggle("is-active", b.getAttribute("data-quiz-mode") === "all");
            });
          }
          startQuiz("all");
        });
      }
    }

    if (modeWrap) {
      modeWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-quiz-mode]");
        if (!b) return;
        const mode = b.getAttribute("data-quiz-mode");
        modeWrap.querySelectorAll("[data-quiz-mode]").forEach((btn) => {
          btn.classList.toggle("is-active", btn === b);
        });
        startQuiz(mode);
      });
    }

    startQuiz("all");
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initGlobalSpeakDelegation();
    initNavigation();
    initWordOfDay();
    initPronunciationSection();
    initGrammarLab();
    initPhrasebook();
    initVocabFlashcards();
    initCultureSection();
    initCitiesExplorer();
    initQuiz();

    if (typeof window.initGermanVisitorCounter === "function") {
      window.initGermanVisitorCounter();
    }
  });
})();
