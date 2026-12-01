// ============================================================================
// 微分積分III テスト対策 — Application Logic
// ============================================================================

(function () {
  "use strict";

  const STORAGE_KEY = "calc3_mastery_v1";
  const DATA = window.CALC3_DATA;
  const EXPLAINS = window.CALC3_EXPLANATIONS || {};

  const defaultState = () => ({
    theme: "light",
    classifyStatus: {},
    stepsSolved: {},
    cardsMastered: {},
    examBest: {},
    examScores: {},
    examMemos: {},
    infiniteSerial: 0,
    infiniteExam: null,
    infiniteCompleted: 0
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  // ---------- KaTeX Math Rendering ----------
  function renderMath(el, latex, displayMode = false) {
    if (!el) return;
    if (!latex) {
      el.textContent = "";
      return;
    }
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(latex, el, {
          displayMode,
          throwOnError: false,
          strict: false
        });
        return;
      } catch {
        // fallback below
      }
    }
    el.textContent = latex
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
      .replace(/\\int/g, "∫")
      .replace(/\\pm/g, "±")
      .replace(/\\implies/g, "⇒")
      .replace(/\\iff/g, "⇔")
      .replace(/\\neq/g, "≠")
      .replace(/\\infty/g, "∞")
      .replace(/\\pi/g, "π")
      .replace(/\\cdot/g, "·")
      .replace(/\\left|\\right|\\quad|\\,|\\!/g, " ")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\(log|sin|cos|tan|cot|lim)/g, "$1");
  }

  function renderInlineMathNodes(root = document) {
    root.querySelectorAll(".inline-math[data-math]").forEach((node) => {
      renderMath(node, node.getAttribute("data-math"), false);
    });
  }

  function renderRichText(container, text) {
    container.textContent = "";
    if (!text) return;
    const parts = text.split(/\$([^$]+)\$/g);
    parts.forEach((part, idx) => {
      if (!part) return;
      if (idx % 2 === 1) {
        const span = document.createElement("span");
        renderMath(span, part, false);
        container.appendChild(span);
      } else {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll(".btn-theme").forEach((btn) => {
      btn.textContent = theme === "dark" ? "ライト" : "ダーク";
    });
    saveState();
    drawCoolingChart();
    drawDragChart();
  }

  // ---------- Navigation ----------
  let currentView = "dashboard";

  function switchView(viewId) {
    currentView = viewId;
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewId}`);
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewId);
    });
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewId === "dashboard") updateDashboard();
    if (viewId === "classify") renderClassifyCard();
    if (viewId === "tools") {
      drawCoolingChart();
      drawDragChart();
    }
  }

  // ---------- Readiness & Home ----------
  function computeReadiness() {
    const totalCls = DATA.classificationDrills.length;
    const solvedCls = DATA.classificationDrills.filter((d) => state.classifyStatus[d.id] === "solved").length;

    const totalSteps = DATA.stepProblems.length;
    const solvedSteps = DATA.stepProblems.filter((p) => state.stepsSolved[p.id]).length;

    const totalCards = DATA.flashcards.length;
    const solvedCards = DATA.flashcards.filter((c) => state.cardsMastered[c.id]).length;

    const r3Best = state.examBest["exam-r3"] ?? null;
    const examPct = r3Best !== null ? r3Best : 0;

    const pct = Math.round(
      (solvedCls / totalCls) * 25 +
      (solvedSteps / totalSteps) * 35 +
      (solvedCards / totalCards) * 15 +
      (examPct / 100) * 25
    );

    return { pct, solvedCls, totalCls, solvedSteps, totalSteps, solvedCards, totalCards, r3Best };
  }

  function updateDashboard() {
    const r = computeReadiness();

    document.getElementById("dash-readiness").textContent = `${r.pct}%`;
    document.getElementById("dash-progress-bar").style.width = `${r.pct}%`;
    document.getElementById("kpi-classify").textContent = `${r.solvedCls} / ${r.totalCls}`;
    document.getElementById("kpi-steps").textContent = `${r.solvedSteps} / ${r.totalSteps}`;
    document.getElementById("kpi-cards").textContent = `${r.solvedCards}/${r.totalCards}`;
    document.getElementById("kpi-exam-r3").textContent = r.r3Best !== null ? `${r.r3Best}点` : "未受験";

    const list = document.getElementById("dashboard-unit-grid");
    list.innerHTML = "";

    DATA.units.forEach((u) => {
      const unitProbs = DATA.stepProblems.filter((p) => p.unitId === u.id);
      const unitSolved = unitProbs.filter((p) => state.stepsSolved[p.id]).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "unit-row-btn";
      btn.innerHTML = `
        <span class="unit-row-left">
          <span class="unit-num-pill">${u.code}</span>
          <span class="unit-row-text">
            <strong>${u.title}</strong>
            <span>${u.subtitle}（${u.source}）</span>
          </span>
        </span>
        <span class="unit-row-right">
          <span>${unitSolved} / ${unitProbs.length}</span>
          <span class="unit-row-arrow" aria-hidden="true">›</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        selectedStepUnit = u.id;
        const first = DATA.stepProblems.find((p) => p.unitId === selectedStepUnit);
        if (first) selectedStepProblemId = first.id;
        renderStepView();
        switchView("steps");
      });
      list.appendChild(btn);
    });
  }

  // ==========================================================================
  // MODULE 2: 型判別ドリル
  // ==========================================================================
  let clsFilter = "all";
  let clsIndex = 0;
  let clsStreak = 0;
  let clsAnswered = false;

  function getFilteredClassifications() {
    if (clsFilter === "past") return DATA.classificationDrills.filter((d) => d.isPastExam);
    if (clsFilter === "weak") {
      const weak = DATA.classificationDrills.filter((d) => state.classifyStatus[d.id] !== "solved");
      return weak.length ? weak : DATA.classificationDrills;
    }
    return DATA.classificationDrills;
  }

  function renderClassifyCard() {
    const list = getFilteredClassifications();
    if (clsIndex >= list.length) clsIndex = 0;
    const item = list[clsIndex];
    clsAnswered = false;

    document.getElementById("cls-counter").textContent = `${clsIndex + 1} / ${list.length}`;
    document.getElementById("cls-streak").textContent = String(clsStreak);
    document.getElementById("cls-progress-bar").style.width = `${Math.round(((clsIndex + 1) / list.length) * 100)}%`;

    const tagEl = document.getElementById("cls-tag");
    tagEl.textContent = item.tag;
    tagEl.className = item.isPastExam ? "quiz-tag past-exam" : "quiz-tag";

    renderMath(document.getElementById("cls-math"), item.latex, true);

    const fb = document.getElementById("cls-feedback");
    fb.hidden = true;
    fb.className = "result-banner";

    document.querySelectorAll(".big-choices .big-choice").forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("correct", "wrong");
    });

    const dots = document.getElementById("cls-dots");
    dots.innerHTML = "";
    list.forEach((d, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "num-dot";
      if (idx === clsIndex) b.classList.add("current");
      if (state.classifyStatus[d.id] === "solved") b.classList.add("solved");
      else if (state.classifyStatus[d.id] === "missed") b.classList.add("missed");
      b.textContent = String(idx + 1);
      b.title = d.tag;
      b.addEventListener("click", () => {
        clsIndex = idx;
        renderClassifyCard();
      });
      dots.appendChild(b);
    });
  }

  function handleClassifyChoice(choice) {
    if (clsAnswered) return;
    const list = getFilteredClassifications();
    const item = list[clsIndex];
    clsAnswered = true;

    const isCorrect = choice === item.answer;
    if (isCorrect) {
      clsStreak += 1;
      state.classifyStatus[item.id] = "solved";
    } else {
      clsStreak = 0;
      state.classifyStatus[item.id] = "missed";
    }
    saveState();
    updateDashboard();

    document.getElementById("cls-streak").textContent = String(clsStreak);

    document.querySelectorAll(".big-choices .big-choice").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.choice === item.answer) btn.classList.add("correct");
      else if (btn.dataset.choice === choice && !isCorrect) btn.classList.add("wrong");
    });

    const labels = {
      separable: "変数分離形",
      homogeneous: "同次形",
      neither: "どちらでもない"
    };

    const fb = document.getElementById("cls-feedback");
    fb.hidden = false;
    fb.classList.add(isCorrect ? "is-correct" : "is-wrong");
    document.getElementById("cls-fb-title").textContent = isCorrect
      ? `○ 正解（${labels[item.answer]}）`
      : `× 不正解 — 正解は「${labels[item.answer]}」`;

    renderMath(document.getElementById("cls-fb-transform"), item.transformLatex, true);
    renderRichText(document.getElementById("cls-fb-reason"), item.reason);

    const checksBox = document.getElementById("cls-fb-checks");
    const chk = EXPLAINS.classifyChecks && EXPLAINS.classifyChecks[item.id];
    if (checksBox && chk) {
      checksBox.innerHTML = "";
      const row1 = document.createElement("div");
      row1.className = "check-item";
      const lbl1 = document.createElement("strong");
      lbl1.textContent = "① 変数分離チェック：";
      const sp1 = document.createElement("span");
      renderRichText(sp1, chk.sepCheck);
      row1.append(lbl1, sp1);

      const row2 = document.createElement("div");
      row2.className = "check-item";
      const lbl2 = document.createElement("strong");
      lbl2.textContent = "② 同次形チェック（x=ut）：";
      const sp2 = document.createElement("span");
      renderRichText(sp2, chk.homCheck);
      row2.append(lbl2, sp2);

      checksBox.append(row1, row2);
      checksBox.hidden = false;
    } else if (checksBox) {
      checksBox.hidden = true;
    }

    const currentDot = document.querySelectorAll("#cls-dots .num-dot")[clsIndex];
    if (currentDot) {
      currentDot.classList.remove("solved", "missed");
      currentDot.classList.add(isCorrect ? "solved" : "missed");
    }
  }

  // ==========================================================================
  // MODULE 3: 単元演習
  // ==========================================================================
  let selectedStepUnit = "all";
  let selectedStepProblemId = DATA.stepProblems[0].id;
  const stepOptionOrders = {};
  const stepProgress = {};

  function getShuffledOptions(probId, stepIdx, options) {
    const key = `${probId}_${stepIdx}`;
    if (!stepOptionOrders[key]) {
      const idxs = options.map((_, i) => i);
      for (let i = idxs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
      }
      stepOptionOrders[key] = idxs;
    }
    return stepOptionOrders[key].map((i) => options[i]);
  }

  function getFilteredStepProblems() {
    if (selectedStepUnit === "all") return DATA.stepProblems;
    return DATA.stepProblems.filter((p) => p.unitId === selectedStepUnit);
  }

  function renderStepView() {
    const tabsEl = document.getElementById("step-unit-tabs");
    tabsEl.innerHTML = "";
    const allUnits = [{ id: "all", code: "すべて", title: "" }, ...DATA.units];

    allUnits.forEach((u) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill-btn ${selectedStepUnit === u.id ? "active" : ""}`;
      btn.textContent = u.id === "all" ? `すべて (${DATA.stepProblems.length})` : `${u.code} ${u.title}`;
      btn.addEventListener("click", () => {
        selectedStepUnit = u.id;
        const filtered = getFilteredStepProblems();
        if (filtered.length && !filtered.some((p) => p.id === selectedStepProblemId)) {
          selectedStepProblemId = filtered[0].id;
        }
        renderStepView();
      });
      tabsEl.appendChild(btn);
    });

    const listEl = document.getElementById("step-problem-list");
    const probs = getFilteredStepProblems();
    listEl.innerHTML = "";

    probs.forEach((p) => {
      const done = Boolean(state.stepsSolved[p.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `prob-item-btn ${p.id === selectedStepProblemId ? "active" : ""}`;
      btn.innerHTML = `
        <div class="prob-item-top">
          <span>${p.source}</span>
          <span class="${done ? "done-pill" : ""}">${done ? "クリア済" : "未解答"}</span>
        </div>
        <strong>${p.title}</strong>
      `;
      btn.addEventListener("click", () => {
        selectedStepProblemId = p.id;
        renderStepView();
      });
      listEl.appendChild(btn);
    });

    renderStepWorkspace();
  }

  function renderStepWorkspace() {
    const ws = document.getElementById("step-workspace");
    const prob = DATA.stepProblems.find((p) => p.id === selectedStepProblemId) || DATA.stepProblems[0];
    if (!stepProgress[prob.id]) {
      stepProgress[prob.id] = { completedSteps: 0, showModel: Boolean(state.stepsSolved[prob.id]) };
    }
    const prog = stepProgress[prob.id];

    ws.innerHTML = `
      <div class="quiz-progress-row" style="margin-bottom:14px">
        <span class="quiz-tag">${prob.source}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm btn-secondary" id="step-reset-btn">解き直す</button>
          <button type="button" class="btn btn-sm btn-secondary" id="step-peek-btn">${prog.showModel ? "解答例を閉じる" : "解答例をみる"}</button>
        </div>
      </div>
      <h2 class="card-h2" style="margin-bottom:8px">${prob.title}</h2>
      <p style="margin:0 0 16px;color:var(--text-2)">${prob.prompt}</p>
      <div class="math-box" id="step-prob-math"></div>
      <div class="caution-strip">
        <strong>減点に注意：</strong>${prob.deductionTrap}
      </div>
      <div id="step-cards-container"></div>
      <div id="step-model-container"></div>
    `;

    renderMath(document.getElementById("step-prob-math"), prob.problemLatex, true);

    document.getElementById("step-reset-btn").addEventListener("click", () => {
      prob.steps.forEach((_, idx) => {
        delete stepOptionOrders[`${prob.id}_${idx}`];
      });
      stepProgress[prob.id] = { completedSteps: 0, showModel: false };
      renderStepWorkspace();
    });

    document.getElementById("step-peek-btn").addEventListener("click", () => {
      prog.showModel = !prog.showModel;
      renderStepWorkspace();
    });

    const stepsContainer = document.getElementById("step-cards-container");
    const detail = EXPLAINS.stepDetails && EXPLAINS.stepDetails[prob.id];
    prob.steps.forEach((st, idx) => {
      if (idx > prog.completedSteps) return;
      const isDone = idx < prog.completedSteps;
      const card = document.createElement("div");
      card.className = `step-card ${isDone ? "completed" : ""}`;

      const h3 = document.createElement("h3");
      h3.textContent = st.question;
      card.appendChild(h3);

      // Step Hint toggle
      const hintStr = detail && detail.hints && detail.hints[idx];
      if (hintStr) {
        const hintDetails = document.createElement("details");
        hintDetails.className = "hint-box";
        const sum = document.createElement("summary");
        sum.textContent = "ヒント（考え方）をみる ▾";
        const body = document.createElement("div");
        body.className = "hint-text";
        renderRichText(body, hintStr);
        hintDetails.append(sum, body);
        card.appendChild(hintDetails);
      }

      const optWrap = document.createElement("div");
      optWrap.className = "step-choices";

      const fb = document.createElement("div");
      fb.className = "step-msg";

      const shuffled = getShuffledOptions(prob.id, idx, st.options);
      shuffled.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "step-choice-btn";
        renderMath(btn, opt.latex, false);

        if (isDone) {
          btn.disabled = true;
          if (opt.correct) {
            btn.classList.add("correct");
            fb.className = "step-msg ok";
            fb.textContent = `○ ${opt.feedback}`;
          }
        } else {
          btn.addEventListener("click", () => {
            if (opt.correct) {
              btn.classList.add("correct");
              prog.completedSteps = idx + 1;
              if (prog.completedSteps === prob.steps.length) {
                prog.showModel = true;
                state.stepsSolved[prob.id] = true;
                saveState();
                updateDashboard();
                showToast("クリア！下の記述解答例もチェックしよう");
                renderStepView();
                return;
              }
              renderStepWorkspace();
            } else {
              btn.classList.add("wrong");
              fb.className = "step-msg ng";
              fb.textContent = `× ${opt.feedback}`;
            }
          });
        }
        optWrap.appendChild(btn);
      });

      card.appendChild(optWrap);
      card.appendChild(fb);
      stepsContainer.appendChild(card);
    });

    const modelWrap = document.getElementById("step-model-container");
    if (prog.showModel) {
      const box = document.createElement("div");
      box.className = "model-box";
      box.innerHTML = `<h3>くわしい解説つき 記述の解答例</h3>`;
      prob.modelAnswer.forEach((line, lineIdx) => {
        const row = document.createElement("div");
        row.className = "sol-row";
        if (line.text) {
          const t = document.createElement("div");
          renderRichText(t, line.text);
          row.appendChild(t);
        }
        if (line.latex) {
          const m = document.createElement("div");
          m.className = "sol-math";
          renderMath(m, line.latex, true);
          row.appendChild(m);
        }
        const whyStr = detail && detail.lineExplains && detail.lineExplains[lineIdx];
        if (whyStr) {
          const why = document.createElement("div");
          why.className = "why-note";
          const lbl = document.createElement("span");
          lbl.className = "why-label";
          lbl.textContent = "なぜこうなる？：";
          const sp = document.createElement("span");
          renderRichText(sp, whyStr);
          why.append(lbl, sp);
          row.appendChild(why);
        }
        box.appendChild(row);
      });
      modelWrap.appendChild(box);
    }
  }

  // ==========================================================================
  // MODULE 4: 過去問・予想模試・無限模擬テスト
  // ==========================================================================
  let currentExamId = DATA.exams[0].id;
  let examSecondsLeft = 60 * 60;
  let examTimerInterval = null;

  function ensureInfiniteExam(forceNew = false) {
    if (forceNew || !state.infiniteExam) {
      state.infiniteSerial = (state.infiniteSerial || 0) + 1;
      state.infiniteExam = window.generateInfiniteExam(state.infiniteSerial);
      state.examScores["exam-infinite"] = {};
      state.examMemos["exam-infinite"] = {};
      saveState();
    }
    return state.infiniteExam;
  }

  function getActiveExam() {
    if (currentExamId === "exam-infinite") return ensureInfiniteExam(false);
    return DATA.exams.find((e) => e.id === currentExamId) || DATA.exams[0];
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateExamScoreDisplay() {
    const scores = state.examScores[currentExamId] || {};
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    document.getElementById("exam-score-now").textContent = String(total);
  }

  function renderExamView() {
    const sw = document.getElementById("exam-switcher");
    sw.innerHTML = "";
    const examTabs = [
      ...DATA.exams.map((ex) => ({
        id: ex.id,
        label: ex.id === "exam-r3"
          ? `令和3年度 過去問${state.examBest[ex.id] !== undefined ? ` (${state.examBest[ex.id]}点)` : ""}`
          : `予想模試${state.examBest[ex.id] !== undefined ? ` (${state.examBest[ex.id]}点)` : ""}`
      })),
      {
        id: "exam-infinite",
        label: `無限模試${state.examBest["exam-infinite"] !== undefined ? ` (最高${state.examBest["exam-infinite"]}点)` : "（自動生成）"}`
      }
    ];

    examTabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill-btn ${tab.id === currentExamId ? "active" : ""}`;
      btn.textContent = tab.label;
      btn.addEventListener("click", () => {
        currentExamId = tab.id;
        if (currentExamId === "exam-infinite") ensureInfiniteExam(false);
        stopExamTimer();
        examSecondsLeft = getActiveExam().timeLimitMin * 60;
        document.getElementById("exam-timer").textContent = formatMMSS(examSecondsLeft);
        renderExamView();
      });
      sw.appendChild(btn);
    });

    const exam = getActiveExam();
    if (!state.examScores[currentExamId]) state.examScores[currentExamId] = {};
    if (!state.examMemos[currentExamId]) state.examMemos[currentExamId] = {};
    const scores = state.examScores[currentExamId];
    const memos = state.examMemos[currentExamId];

    const paper = document.getElementById("exam-paper");
    paper.innerHTML = "";

    const intro = document.createElement("div");
    intro.className = "exam-card";
    intro.innerHTML = `
      <h2 class="card-h2" style="margin-bottom:6px">${exam.title}</h2>
      <p style="margin:0;color:var(--text-2)">${exam.description}</p>
      <p style="margin:8px 0 0;color:var(--red);font-weight:700">注意：全ての問題で途中式・図・言葉を入れること（答えのみは不正解になる場合あり）</p>
    `;

    if (currentExamId === "exam-infinite") {
      const infBar = document.createElement("div");
      infBar.className = "infinite-banner";
      infBar.innerHTML = `
        <div class="infinite-meta">
          <strong>第 ${state.infiniteSerial} 回 オリジナル100点模試（全問成立検証済み）</strong>
          <span>これまでに採点した無限模試：${state.infiniteCompleted || 0} 回${state.examBest["exam-infinite"] !== undefined ? ` ／ 最高点 ${state.examBest["exam-infinite"]} 点` : ""}</span>
        </div>
        <button type="button" class="btn btn-primary btn-lg" id="gen-new-exam-btn">新しい模試を作る ↻</button>
      `;
      intro.appendChild(infBar);
    }

    paper.appendChild(intro);

    const genBtn = document.getElementById("gen-new-exam-btn");
    if (genBtn) {
      genBtn.addEventListener("click", () => {
        ensureInfiniteExam(true);
        stopExamTimer();
        examSecondsLeft = 60 * 60;
        document.getElementById("exam-timer").textContent = formatMMSS(examSecondsLeft);
        renderExamView();
        showToast(`新しい「無限模擬テスト #${state.infiniteSerial}」を作成しました！`);
      });
    }

    exam.questions.forEach((q, qIdx) => {
      const card = document.createElement("section");
      card.className = "exam-card";

      const head = document.createElement("div");
      head.className = "exam-card-head";
      head.innerHTML = `<h2>${q.num}：${q.title}</h2><span class="badge-soft">${q.points}点</span>`;
      card.appendChild(head);

      if (q.introText) {
        const p = document.createElement("p");
        p.style.margin = "0 0 14px";
        p.textContent = q.introText;
        card.appendChild(p);
      }
      if (q.introLatex) {
        const m = document.createElement("div");
        m.className = "math-box";
        renderMath(m, q.introLatex, true);
        card.appendChild(m);
      }

      q.subQuestions.forEach((sq, sqIdx) => {
        const subKey = `${qIdx}_${sqIdx}`;
        const subBox = document.createElement("div");
        subBox.className = "exam-sub";

        subBox.innerHTML = `
          <div class="exam-sub-head">
            <div><strong>${sq.label}</strong> ${sq.prompt}</div>
            <span class="quiz-tag">${sq.points}点</span>
          </div>
          <div class="exam-sub-math"></div>
          <input type="text" class="exam-memo" placeholder="答えのメモ（紙に途中式を書いてから下のボタンを押そう）" aria-label="${q.num} ${sq.label} メモ" />
          <details class="exam-answer-toggle">
            <summary>解答と採点基準をみる ▾</summary>
            <div class="rubric-card">
              <div class="rubric-solution"></div>
              <div style="margin-top:12px;font-weight:800;color:var(--green)">採点ポイント：</div>
              <ul class="rubric-list"></ul>
              <div class="score-row">
                <span>点数を選ぶ：</span>
              </div>
            </div>
          </details>
        `;

        const subMathEl = subBox.querySelector(".exam-sub-math");
        if (sq.latex) {
          renderMath(subMathEl, sq.latex, true);
        } else {
          subMathEl.remove();
        }

        const rubUl = subBox.querySelector(".rubric-list");
        sq.rubric.forEach((r) => {
          const li = document.createElement("li");
          renderRichText(li, r);
          rubUl.appendChild(li);
        });

        const memoInput = subBox.querySelector(".exam-memo");
        memoInput.value = memos[subKey] || "";
        memoInput.addEventListener("input", () => {
          memos[subKey] = memoInput.value;
          saveState();
        });

        const solWrap = subBox.querySelector(".rubric-solution");
        const exExp = EXPLAINS.examExplains && EXPLAINS.examExplains[currentExamId] && EXPLAINS.examExplains[currentExamId][subKey];
        const overviewStr = sq.overview || (exExp && exExp.overview);
        if (overviewStr) {
          const ov = document.createElement("div");
          ov.className = "exam-overview";
          const lbl = document.createElement("strong");
          lbl.textContent = "解き方の方針：";
          const sp = document.createElement("span");
          renderRichText(sp, overviewStr);
          ov.append(lbl, sp);
          solWrap.appendChild(ov);
        }
        sq.solutionSteps.forEach((step, sIdx) => {
          const line = document.createElement("div");
          line.className = "sol-row";
          if (step.text) {
            const t = document.createElement("div");
            renderRichText(t, step.text);
            line.appendChild(t);
          }
          if (step.latex) {
            const m = document.createElement("div");
            m.className = "sol-math";
            renderMath(m, step.latex, true);
            line.appendChild(m);
          }
          const noteStr = (sq.lineNotes && sq.lineNotes[sIdx]) || (exExp && exExp.lineNotes && exExp.lineNotes[sIdx]);
          if (noteStr) {
            const why = document.createElement("div");
            why.className = "why-note";
            const lbl = document.createElement("span");
            lbl.className = "why-label";
            lbl.textContent = "解説：";
            const sp = document.createElement("span");
            renderRichText(sp, noteStr);
            why.append(lbl, sp);
            line.appendChild(why);
          }
          solWrap.appendChild(line);
        });

        const picker = subBox.querySelector(".score-row");
        const scoreOptions = sq.points === 10 ? [0, 3, 5, 7, 10] : [0, 2, 3, 5];
        scoreOptions.forEach((pt) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = `score-pill ${scores[subKey] === pt ? "selected" : ""}`;
          b.textContent = pt === sq.points ? `満点 ${pt}点` : `${pt}点`;
          b.addEventListener("click", () => {
            scores[subKey] = pt;
            saveState();
            picker.querySelectorAll(".score-pill").forEach((c) => c.classList.remove("selected"));
            b.classList.add("selected");
            updateExamScoreDisplay();
          });
          picker.appendChild(b);
        });

        card.appendChild(subBox);
      });

      paper.appendChild(card);
    });

    updateExamScoreDisplay();
  }

  function stopExamTimer() {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
    const btn = document.getElementById("exam-timer-toggle");
    if (btn) btn.textContent = "スタート";
  }

  // ==========================================================================
  // MODULE 5: 公式カード・瞬間部分積分・グラフ
  // ==========================================================================
  let currentTabularId = DATA.tabularIntegrals[0].id;
  let tabularRevealStep = 1;

  function renderTabularLab() {
    const sel = document.getElementById("tabular-selector");
    sel.innerHTML = "";
    DATA.tabularIntegrals.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill-btn ${t.id === currentTabularId ? "active" : ""}`;
      btn.textContent = t.title;
      btn.addEventListener("click", () => {
        currentTabularId = t.id;
        tabularRevealStep = 1;
        renderTabularLab();
      });
      sel.appendChild(btn);
    });

    const item = DATA.tabularIntegrals.find((t) => t.id === currentTabularId);
    const stage = document.getElementById("tabular-stage");
    const allShown = tabularRevealStep >= item.rows.length;

    stage.innerHTML = `
      <div class="quiz-progress-row" style="margin-bottom:14px">
        <span class="quiz-tag">${item.source}</span>
        <span class="badge-soft">${item.type === "terminating" ? "左列が 0 になるまで微分" : "途中で横にかけて積分"}</span>
      </div>
      <div class="math-box" id="tab-main-math"></div>
      <p style="margin:0 0 14px;color:var(--text-2)"><strong>ポイント：</strong>${item.note}</p>

      <table class="tab-table">
        <thead>
          <tr>
            <th style="width:82px">符号</th>
            <th>微分する側（↓）</th>
            <th>積分する側（↑）</th>
            <th>斜め（↘）に掛けた項</th>
          </tr>
        </thead>
        <tbody id="tab-tbody"></tbody>
      </table>

      <div class="tab-btns">
        <button type="button" class="btn btn-primary btn-lg" id="tab-next-row" ${allShown ? "disabled" : ""}>次の段をみる ↓</button>
        <button type="button" class="btn btn-secondary btn-lg" id="tab-show-all">全部みる</button>
        <button type="button" class="btn btn-ghost btn-lg" id="tab-reset">最初に戻す</button>
      </div>

      <div id="tab-final-box"></div>
    `;

    renderMath(document.getElementById("tab-main-math"), item.integralLatex, true);

    const tbody = document.getElementById("tab-tbody");
    item.rows.forEach((row, idx) => {
      const visible = idx < tabularRevealStep;
      const tr = document.createElement("tr");
      tr.className = visible ? "tab-row-visible" : "tab-row-hidden";

      const tdSign = document.createElement("td");
      tdSign.innerHTML = `<span class="sign-pill ${row.sign === "+" ? "sign-plus" : "sign-minus"}">${row.sign === "+" ? "+" : "−"}</span>`;

      const tdLeft = document.createElement("td");
      renderMath(tdLeft, row.left, false);

      const tdRight = document.createElement("td");
      renderMath(tdRight, row.right, false);

      const tdProd = document.createElement("td");
      if (row.product) {
        const div1 = document.createElement("div");
        renderMath(div1, row.product, false);
        tdProd.appendChild(div1);
      } else {
        tdProd.innerHTML = `<span style="color:var(--text-3);font-size:0.86rem">（次の段と斜め↘）</span>`;
      }
      if (row.horizontal) {
        const div2 = document.createElement("div");
        div2.style.marginTop = "8px";
        div2.style.color = "var(--red)";
        renderMath(div2, row.horizontal, false);
        tdProd.appendChild(div2);
      }

      tr.append(tdSign, tdLeft, tdRight, tdProd);
      tbody.appendChild(tr);
    });

    if (allShown) {
      const fBox = document.getElementById("tab-final-box");
      fBox.innerHTML = `<div class="model-box"><h3>最終結果</h3><div class="sol-row"><div class="sol-math" id="tab-result-math"></div></div></div>`;
      renderMath(document.getElementById("tab-result-math"), item.resultLatex, true);
    }

    document.getElementById("tab-next-row").addEventListener("click", () => {
      if (tabularRevealStep < item.rows.length) {
        tabularRevealStep += 1;
        renderTabularLab();
      }
    });
    document.getElementById("tab-show-all").addEventListener("click", () => {
      tabularRevealStep = item.rows.length;
      renderTabularLab();
    });
    document.getElementById("tab-reset").addEventListener("click", () => {
      tabularRevealStep = 1;
      renderTabularLab();
    });
  }

  // Flashcards
  let fcIndex = 0;

  function renderFlashcard() {
    const card = DATA.flashcards[fcIndex];
    const el = document.getElementById("flashcard-el");
    el.classList.remove("flipped");

    document.getElementById("fc-counter").textContent = `${fcIndex + 1} / ${DATA.flashcards.length}`;
    document.getElementById("fc-category").textContent = card.category;
    document.getElementById("fc-front-title").textContent = card.frontTitle;
    renderMath(document.getElementById("fc-front-math"), card.frontLatex, true);
    renderMath(document.getElementById("fc-back-math"), card.backLatex, true);
    document.getElementById("fc-tip").textContent = card.tip;
    const fcExEl = document.getElementById("fc-example");
    const fcExStr = EXPLAINS.flashcardExamples && EXPLAINS.flashcardExamples[card.id];
    if (fcExEl && fcExStr) {
      renderRichText(fcExEl, fcExStr);
      fcExEl.hidden = false;
    } else if (fcExEl) {
      fcExEl.hidden = true;
    }

    const markBtn = document.getElementById("fc-mark-mastered");
    const mastered = Boolean(state.cardsMastered[card.id]);
    markBtn.textContent = mastered ? "覚えた済（解除）" : "覚えた！";
  }

  // Physics Charts
  function getCanvasColors() {
    const dark = state.theme === "dark";
    return {
      bg: dark ? "#1f2937" : "#f7f9fc",
      grid: dark ? "rgba(255,255,255,0.08)" : "rgba(17,24,39,0.07)",
      axis: dark ? "#64748b" : "#94a3b8",
      text: dark ? "#cbd5e1" : "#374151",
      curve: dark ? "#4d94ff" : "#1a73e8",
      asymptote: dark ? "#fb7185" : "#e11d48",
      probe: dark ? "#22c55e" : "#16a34a",
      halfDot: dark ? "#94a3b8" : "#64748b"
    };
  }

  function drawCoolingChart() {
    const canvas = document.getElementById("cooling-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const x0 = Number(document.getElementById("sl-x0").value);
    const tRoom = Number(document.getElementById("sl-troom").value);
    const halfTime = Number(document.getElementById("sl-half").value);
    const tProbe = Number(document.getElementById("sl-tprobe").value);

    document.getElementById("val-x0").textContent = String(x0);
    document.getElementById("val-troom").textContent = String(tRoom);
    document.getElementById("val-half").textContent = halfTime.toFixed(1);
    document.getElementById("val-tprobe").textContent = tProbe.toFixed(1);

    const k = Math.LN2 / halfTime;
    const A = x0 - tRoom;
    const xAt = (t) => tRoom + A * Math.exp(-k * t);
    const xProbe = xAt(tProbe);

    const isCooling = x0 >= tRoom;
    const eqSignText = isCooling
      ? `\\frac{dx}{dt} = -k(x - ${tRoom})`
      : `\\frac{dx}{dt} = k(${tRoom} - x)`;
    const solText = `x(t) = ${A >= 0 ? A : `(${A})`}e^{-kt} + ${tRoom}`;

    const eqBox = document.getElementById("cool-eq-box");
    eqBox.innerHTML = `<div style="font-size:0.86rem;font-weight:700;color:var(--text-2);margin-bottom:6px">${isCooling ? "温度下降（dx/dt < 0）" : "温度上昇（dx/dt > 0）"}</div><div id="cool-eq-1"></div><div id="cool-eq-2" style="margin-top:8px"></div>`;
    renderMath(document.getElementById("cool-eq-1"), eqSignText, true);
    renderMath(document.getElementById("cool-eq-2"), solText, true);

    document.getElementById("cool-probe-readout").textContent = `t = ${tProbe.toFixed(1)}分 → ${xProbe.toFixed(2)}°`;

    const ratios = tProbe / halfTime;
    document.getElementById("cool-insight").innerHTML =
      `初期の温度差 <strong>${Math.abs(A)}°</strong> は ${halfTime.toFixed(1)}分ごとに半分になります。${tProbe.toFixed(1)}分後は半減 ${ratios.toFixed(1)}回分（${Math.pow(0.5, ratios).toFixed(4)}倍）なので <strong>${xProbe.toFixed(2)}°</strong> です。`;

    const W = canvas.width;
    const H = canvas.height;
    const pad = { l: 56, r: 24, t: 24, b: 42 };
    const plotW = W - pad.l - pad.r;
    const plotH = H - pad.t - pad.b;
    const tMax = 12;
    const yMax = 100;
    const c = getCanvasColors();

    const toX = (t) => pad.l + (t / tMax) * plotW;
    const toY = (y) => pad.t + plotH - (y / yMax) * plotH;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1;
    for (let y = 0; y <= 100; y += 20) {
      ctx.beginPath();
      ctx.moveTo(pad.l, toY(y));
      ctx.lineTo(W - pad.r, toY(y));
      ctx.stroke();
    }
    for (let t = 0; t <= tMax; t += 2) {
      ctx.beginPath();
      ctx.moveTo(toX(t), pad.t);
      ctx.lineTo(toX(t), H - pad.b);
      ctx.stroke();
    }

    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, H - pad.b);
    ctx.lineTo(W - pad.r, H - pad.b);
    ctx.stroke();

    ctx.fillStyle = c.text;
    ctx.font = "bold 12px 'Noto Sans JP', sans-serif";
    ctx.textAlign = "right";
    for (let y = 0; y <= 100; y += 20) {
      ctx.fillText(`${y}°`, pad.l - 8, toY(y) + 4);
    }
    ctx.textAlign = "center";
    for (let t = 0; t <= tMax; t += 2) {
      ctx.fillText(`${t}分`, toX(t), H - pad.b + 22);
    }

    ctx.save();
    ctx.strokeStyle = c.asymptote;
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(pad.l, toY(tRoom));
    ctx.lineTo(W - pad.r, toY(tRoom));
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = c.asymptote;
    ctx.textAlign = "right";
    ctx.fillText(`室温 ${tRoom}°`, W - pad.r - 4, toY(tRoom) - 8);

    ctx.strokeStyle = c.curve;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * tMax;
      const y = xAt(t);
      if (i === 0) ctx.moveTo(toX(t), toY(y));
      else ctx.lineTo(toX(t), toY(y));
    }
    ctx.stroke();

    for (let n = 1; n <= 4; n++) {
      const tn = halfTime * n;
      if (tn > tMax) break;
      const yn = xAt(tn);
      ctx.fillStyle = c.halfDot;
      ctx.beginPath();
      ctx.arc(toX(tn), toY(yn), 4, 0, Math.PI * 2);
      ctx.fill();
    }

    const px = toX(tProbe);
    const py = toY(xProbe);
    ctx.save();
    ctx.strokeStyle = c.probe;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px, H - pad.b);
    ctx.lineTo(px, py);
    ctx.lineTo(pad.l, py);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = c.probe;
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function drawDragChart() {
    const canvas = document.getElementById("drag-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const m = Number(document.getElementById("sl-mass").value);
    const k = Number(document.getElementById("sl-kdrag").value);
    const g = 9.8;
    const vTerm = (m * g) / k;

    document.getElementById("val-mass").textContent = m.toFixed(1);
    document.getElementById("val-kdrag").textContent = k.toFixed(1);
    document.getElementById("drag-term-readout").textContent = `終端速度 ${vTerm.toFixed(1)} m/s`;

    const eqBox = document.getElementById("drag-eq-box");
    eqBox.innerHTML = `<div id="drag-eq-1"></div><div id="drag-eq-1b" style="margin-top:6px"></div><div id="drag-eq-2" style="margin-top:8px"></div>`;
    renderMath(document.getElementById("drag-eq-1"), `v(t) = \\frac{mg}{k}\\left(1 - e^{-\\frac{k}{m}t}\\right)`, true);
    renderMath(document.getElementById("drag-eq-1b"), `= ${vTerm.toFixed(1)}\\left(1 - e^{-${(k / m).toFixed(2)}t}\\right)`, true);
    renderMath(document.getElementById("drag-eq-2"), `\\lim_{t\\to\\infty} v(t) = ${vTerm.toFixed(1)}\\text{ m/s}`, true);

    const W = canvas.width;
    const H = canvas.height;
    const pad = { l: 56, r: 24, t: 26, b: 42 };
    const plotW = W - pad.l - pad.r;
    const plotH = H - pad.t - pad.b;
    const tMax = 25;
    const yMax = Math.max(60, Math.ceil((vTerm * 1.2) / 10) * 10);
    const c = getCanvasColors();

    const toX = (t) => pad.l + (t / tMax) * plotW;
    const toY = (y) => pad.t + plotH - (y / yMax) * plotH;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1;
    ctx.font = "bold 12px 'Noto Sans JP', sans-serif";
    for (let i = 0; i <= 5; i++) {
      const y = (yMax / 5) * i;
      ctx.beginPath();
      ctx.moveTo(pad.l, toY(y));
      ctx.lineTo(W - pad.r, toY(y));
      ctx.stroke();
      ctx.fillStyle = c.text;
      ctx.textAlign = "right";
      ctx.fillText(`${Math.round(y)}`, pad.l - 8, toY(y) + 4);
    }
    for (let t = 0; t <= tMax; t += 5) {
      ctx.beginPath();
      ctx.moveTo(toX(t), pad.t);
      ctx.lineTo(toX(t), H - pad.b);
      ctx.stroke();
      ctx.fillStyle = c.text;
      ctx.textAlign = "center";
      ctx.fillText(`${t}秒`, toX(t), H - pad.b + 22);
    }

    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, H - pad.b);
    ctx.lineTo(W - pad.r, H - pad.b);
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = c.asymptote;
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(pad.l, toY(vTerm));
    ctx.lineTo(W - pad.r, toY(vTerm));
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = c.asymptote;
    ctx.textAlign = "right";
    ctx.fillText(`終端速度 ${vTerm.toFixed(1)} m/s`, W - pad.r - 4, toY(vTerm) - 8);

    ctx.strokeStyle = c.curve;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * tMax;
      const v = vTerm * (1 - Math.exp(-(k / m) * t));
      if (i === 0) ctx.moveTo(toX(t), toY(v));
      else ctx.lineTo(toX(t), toY(v));
    }
    ctx.stroke();
  }

  // ==========================================================================
  // INIT
  // ==========================================================================
  function init() {
    applyTheme(state.theme);

    document.querySelectorAll("[data-view]").forEach((el) => {
      el.addEventListener("click", () => switchView(el.dataset.view));
    });

    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });

    document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    });

    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      if (confirm("学習記録をすべてリセットしますか？")) {
        const theme = state.theme;
        state = defaultState();
        state.theme = theme;
        saveState();
        updateDashboard();
        renderClassifyCard();
        renderStepView();
        renderExamView();
        renderFlashcard();
        showToast("記録をリセットしました");
      }
    });

    // Cheat sheet dialog
    const dialog = document.getElementById("cheatsheet-dialog");
    document.getElementById("open-cheatsheet-btn").addEventListener("click", () => {
      renderInlineMathNodes(dialog);
      dialog.showModal();
    });
    document.getElementById("close-cheatsheet-btn").addEventListener("click", () => dialog.close());
    document.getElementById("close-cheatsheet-btn2").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    // Classify events
    document.querySelectorAll("[data-cls-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cls-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        clsFilter = btn.dataset.clsFilter;
        clsIndex = 0;
        if (clsFilter === "weak") {
          const weakCount = DATA.classificationDrills.filter((d) => state.classifyStatus[d.id] !== "solved").length;
          if (weakCount === 0) showToast("全16問正解済みのため全問を表示しています");
        }
        renderClassifyCard();
      });
    });
    document.querySelectorAll(".big-choices .big-choice").forEach((btn) => {
      btn.addEventListener("click", () => handleClassifyChoice(btn.dataset.choice));
    });
    document.getElementById("cls-next-btn").addEventListener("click", () => {
      const list = getFilteredClassifications();
      clsIndex = (clsIndex + 1) % list.length;
      renderClassifyCard();
    });

    // Exam events
    document.getElementById("exam-timer-toggle").addEventListener("click", () => {
      if (examTimerInterval) {
        stopExamTimer();
      } else {
        document.getElementById("exam-timer-toggle").textContent = "一時停止";
        examTimerInterval = setInterval(() => {
          if (examSecondsLeft > 0) {
            examSecondsLeft -= 1;
            document.getElementById("exam-timer").textContent = formatMMSS(examSecondsLeft);
          } else {
            stopExamTimer();
            showToast("時間終了！解答をひらいて採点しよう");
          }
        }, 1000);
      }
    });
    document.getElementById("exam-timer-reset").addEventListener("click", () => {
      stopExamTimer();
      const exam = getActiveExam();
      examSecondsLeft = exam.timeLimitMin * 60;
      document.getElementById("exam-timer").textContent = formatMMSS(examSecondsLeft);
    });
    document.getElementById("exam-save-score").addEventListener("click", () => {
      const scores = state.examScores[currentExamId] || {};
      const total = Object.values(scores).reduce((a, b) => a + b, 0);
      const prev = state.examBest[currentExamId] ?? -1;
      if (total >= prev) state.examBest[currentExamId] = total;
      if (currentExamId === "exam-infinite") {
        state.infiniteCompleted = (state.infiniteCompleted || 0) + 1;
      }
      saveState();
      updateDashboard();
      renderExamView();
      showToast(`${total} / 100 点を記録しました`);
    });

    // Tools 3-way tab switcher (cards / tabular / physics)
    document.querySelectorAll("[data-tool-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-tool-tab]").forEach((t) => {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        const target = tab.dataset.toolTab;
        document.getElementById("tool-panel-cards").hidden = target !== "cards";
        document.getElementById("tool-panel-tabular").hidden = target !== "tabular";
        document.getElementById("tool-panel-physics").hidden = target !== "physics";
        if (target === "physics") {
          drawCoolingChart();
          drawDragChart();
        }
      });
    });

    // Flashcard events
    const fcEl = document.getElementById("flashcard-el");
    fcEl.addEventListener("click", () => fcEl.classList.toggle("flipped"));
    fcEl.addEventListener("keydown", (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        fcEl.classList.toggle("flipped");
      }
    });
    document.getElementById("fc-prev").addEventListener("click", () => {
      fcIndex = (fcIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
      renderFlashcard();
    });
    document.getElementById("fc-next").addEventListener("click", () => {
      fcIndex = (fcIndex + 1) % DATA.flashcards.length;
      renderFlashcard();
    });
    document.getElementById("fc-mark-mastered").addEventListener("click", () => {
      const card = DATA.flashcards[fcIndex];
      if (state.cardsMastered[card.id]) delete state.cardsMastered[card.id];
      else state.cardsMastered[card.id] = true;
      saveState();
      updateDashboard();
      renderFlashcard();
      showToast(state.cardsMastered[card.id] ? "覚えた！に記録しました" : "解除しました");
    });

    // Physics sub-tabs & sliders
    document.querySelectorAll("[data-phys-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-phys-tab]").forEach((t) => {
          t.classList.toggle("active", t === tab);
        });
        const target = tab.dataset.physTab;
        document.getElementById("phys-panel-cooling").hidden = target !== "cooling";
        document.getElementById("phys-panel-drag").hidden = target !== "drag";
        if (target === "cooling") drawCoolingChart();
        else drawDragChart();
      });
    });

    document.querySelectorAll("[data-cool-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cool-preset]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const p = btn.dataset.coolPreset;
        if (p === "r3") {
          document.getElementById("sl-x0").value = "75";
          document.getElementById("sl-troom").value = "15";
          document.getElementById("sl-half").value = "2";
          document.getElementById("sl-tprobe").value = "8";
        } else if (p === "hw2") {
          document.getElementById("sl-x0").value = "50";
          document.getElementById("sl-troom").value = "15";
          document.getElementById("sl-half").value = "2";
          document.getElementById("sl-tprobe").value = "4";
        } else if (p === "hw1") {
          document.getElementById("sl-x0").value = "2";
          document.getElementById("sl-troom").value = "20";
          document.getElementById("sl-half").value = "3";
          document.getElementById("sl-tprobe").value = "6";
        }
        drawCoolingChart();
      });
    });

    ["sl-x0", "sl-troom", "sl-half", "sl-tprobe"].forEach((id) => {
      document.getElementById(id).addEventListener("input", drawCoolingChart);
    });
    ["sl-mass", "sl-kdrag"].forEach((id) => {
      document.getElementById(id).addEventListener("input", drawDragChart);
    });

    document.addEventListener("keydown", (e) => {
      const dlg = document.getElementById("cheatsheet-dialog");
      if (dlg && dlg.open) return;
      if (currentView === "classify" && !e.target.matches("input, textarea")) {
        if (e.key === "1") handleClassifyChoice("separable");
        else if (e.key === "2") handleClassifyChoice("homogeneous");
        else if (e.key === "3") handleClassifyChoice("neither");
        else if (e.key === "Enter" && clsAnswered) {
          const list = getFilteredClassifications();
          clsIndex = (clsIndex + 1) % list.length;
          renderClassifyCard();
        }
      }
    });

    renderInlineMathNodes(document);
    updateDashboard();
    renderClassifyCard();
    renderStepView();
    renderExamView();
    renderTabularLab();
    renderFlashcard();
    drawCoolingChart();
    drawDragChart();
  }

  window.addEventListener("load", init);
})();
