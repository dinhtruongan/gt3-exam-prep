(function () {
  const DATA = window.GT3_DATA;
  const STORAGE_KEY = "gt3_mat2503_progress_v1";
  const THEME_KEY = "gt3_mat2503_theme_v1";
  const TRAPS_KEY = "gt3_mat2503_traps_v1";

  let progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  let checkedTraps = JSON.parse(localStorage.getItem(TRAPS_KEY) || "{}");

  let currentExam = "dm1";
  let currentCat = "all";
  let currentFcIndex = 0;
  let fcFlipped = false;

  // Timer state
  let timerSeconds = 90 * 60;
  let timerInterval = null;

  function renderMath(el) {
    if (!el || typeof renderMathInElement !== "function") return;
    renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = DATA.exercises.length;
    const doneCount = DATA.exercises.filter(e => progress[e.id] === "done").length;
    const pct = Math.round((doneCount / total) * 100);
    document.getElementById("globalProgressPill").textContent = `${doneCount} / ${total} bài đã làm`;
    const summary = document.getElementById("progressSummaryText");
    if (summary) summary.textContent = `Tiến độ: ${doneCount} / ${total} bài (${pct}%)`;
    const fill = document.getElementById("progressFill");
    if (fill) fill.style.width = `${pct}%`;
  }

  // ===== SVG DIAGRAMS =====
  function getDiagramSVG(key) {
    if (!key) return "";
    const diagrams = {
      dm1_q1a: {
        caption: "Miền lấy tích phân D: 0 ≤ x ≤ 1, 0 ≤ y ≤ x (mũi tên dọc: đổi thứ tự sang dy dx)",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200" aria-label="Miền tích phân Câu 1a Đề 1">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
            </marker>
          </defs>
          <g stroke="currentColor" stroke-width="1.3" fill="none">
            <line x1="35" y1="165" x2="215" y2="165" marker-end="url(#arr)"/>
            <line x1="35" y1="165" x2="35" y2="20" marker-end="url(#arr)"/>
          </g>
          <polygon points="35,165 175,165 175,45" fill="rgba(29,78,216,0.16)" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="115" y1="165" x2="115" y2="100" stroke="#0f766e" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arr)"/>
          <g font-size="12" fill="currentColor" font-family="Inter, sans-serif">
            <text x="210" y="182">x</text>
            <text x="20" y="26">y</text>
            <text x="22" y="180">O</text>
            <text x="170" y="182">1</text>
            <text x="18" y="50">1</text>
            <text x="86" y="88" fill="#1d4ed8" font-weight="600">y = x</text>
            <text x="122" y="140" fill="#0f766e" font-weight="600">dy</text>
          </g>
        </svg>`
      },
      dm2_q1a: {
        caption: "Miền lấy tích phân D: 0 ≤ x ≤ 1, 0 ≤ y ≤ x² (nằm dưới parabol y = x²)",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200" aria-label="Miền tích phân Câu 1a Đề 2">
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
            </marker>
          </defs>
          <g stroke="currentColor" stroke-width="1.3" fill="none">
            <line x1="35" y1="165" x2="215" y2="165" marker-end="url(#arr2)"/>
            <line x1="35" y1="165" x2="35" y2="20" marker-end="url(#arr2)"/>
          </g>
          <path d="M 35 165 Q 115 165 175 45 L 175 165 Z" fill="rgba(29,78,216,0.16)" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="125" y1="165" x2="125" y2="120" stroke="#0f766e" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arr2)"/>
          <g font-size="12" fill="currentColor" font-family="Inter, sans-serif">
            <text x="210" y="182">x</text>
            <text x="20" y="26">y</text>
            <text x="22" y="180">O</text>
            <text x="170" y="182">1</text>
            <text x="18" y="50">1</text>
            <text x="102" y="88" fill="#1d4ed8" font-weight="600">y = x²</text>
            <text x="132" y="150" fill="#0f766e" font-weight="600">dy</text>
          </g>
        </svg>`
      },
      dm1_q2: {
        caption: "Tam giác A(0,0) → B(1,0) → C(0,1) → A (ngược chiều kim đồng hồ = định hướng dương)",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200" aria-label="Tam giác Green Đề 1">
          <defs>
            <marker id="arrG1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
            </marker>
          </defs>
          <g stroke="currentColor" stroke-width="1.2" fill="none">
            <line x1="35" y1="165" x2="210" y2="165"/>
            <line x1="35" y1="165" x2="35" y2="20"/>
          </g>
          <polygon points="35,165 175,165 35,45" fill="rgba(15,118,110,0.14)" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="85" y1="165" x2="120" y2="165" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrG1)"/>
          <line x1="120" y1="118" x2="90" y2="92" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrG1)"/>
          <line x1="35" y1="90" x2="35" y2="125" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrG1)"/>
          <g font-size="12" fill="currentColor" font-family="Inter, sans-serif">
            <text x="12" y="182">A(0,0)</text>
            <text x="160" y="184">B(1,0)</text>
            <text x="42" y="42">C(0,1)</text>
            <text x="65" y="138" fill="#0f766e" font-weight="700">D (+)</text>
          </g>
        </svg>`
      },
      dm2_q2: {
        caption: "Tam giác A(0,0) → B(1,1) → C(0,1) → A (ngược chiều kim đồng hồ = định hướng dương)",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200" aria-label="Tam giác Green Đề 2">
          <defs>
            <marker id="arrG2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
            </marker>
          </defs>
          <g stroke="currentColor" stroke-width="1.2" fill="none">
            <line x1="35" y1="165" x2="210" y2="165"/>
            <line x1="35" y1="165" x2="35" y2="20"/>
          </g>
          <polygon points="35,165 175,45 35,45" fill="rgba(15,118,110,0.14)" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="90" y1="118" x2="125" y2="88" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrG2)"/>
          <line x1="125" y1="45" x2="85" y2="45" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrG2)"/>
          <line x1="35" y1="85" x2="35" y2="125" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrG2)"/>
          <g font-size="12" fill="currentColor" font-family="Inter, sans-serif">
            <text x="12" y="182">A(0,0)</text>
            <text x="178" y="48">B(1,1)</text>
            <text x="40" y="34">C(0,1)</text>
            <text x="65" y="88" fill="#0f766e" font-weight="700">D (+)</text>
          </g>
        </svg>`
      },
      gauss_hemi: {
        caption: "Đóng kín mặt bán cầu S₁ (z ≥ 0) bằng mặt đáy phụ S₂ (z = 0, pháp tuyến n₂ = (0,0,-1) hướng xuống)",
        svg: `<svg width="260" height="190" viewBox="0 0 260 190" aria-label="Bán cầu và mặt đáy phụ Gauss">
          <defs>
            <marker id="arrN1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
            </marker>
            <marker id="arrN2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
            </marker>
          </defs>
          <path d="M 45 120 A 85 85 0 0 1 215 120" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-width="2"/>
          <ellipse cx="130" cy="120" rx="85" ry="22" fill="rgba(185,28,28,0.10)" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="5,3"/>
          <line x1="130" y1="35" x2="130" y2="10" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrN1)"/>
          <line x1="188" y1="58" x2="210" y2="38" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrN1)"/>
          <line x1="130" y1="128" x2="130" y2="174" stroke="#b91c1c" stroke-width="2.2" marker-end="url(#arrN2)"/>
          <g font-size="12" fill="currentColor" font-family="Inter, sans-serif">
            <text x="138" y="20" fill="#1d4ed8" font-weight="600">n₁ (ra ngoài)</text>
            <text x="64" y="72" fill="#1d4ed8" font-weight="700">S₁ (z ≥ 0)</text>
            <text x="142" y="168" fill="#b91c1c" font-weight="600">n₂ = (0,0,-1)</text>
            <text x="58" y="124" fill="#b91c1c" font-weight="700">S₂ (z = 0)</text>
          </g>
        </svg>`
      }
    };
    const item = diagrams[key];
    if (!item) return "";
    return `<div class="svg-diagram">${item.svg}<div class="svg-caption">${item.caption}</div></div>`;
  }

  // ===== RENDER THEORY =====
  function renderTheory() {
    const tc = document.getElementById("theoryContainer");
    tc.innerHTML = DATA.theoryCards.map(c => `
      <article class="card">
        <h2>${c.title} <span class="badge badge-primary">${c.tag}</span></h2>
        ${c.html}
      </article>
    `).join("");

    const tl = document.getElementById("trapsList");
    tl.innerHTML = DATA.traps.map((t, idx) => `
      <li class="trap-item">
        <input type="checkbox" id="trap_${idx}" ${checkedTraps[idx] ? "checked" : ""} />
        <label for="trap_${idx}">${t}</label>
      </li>
    `).join("");

    tl.querySelectorAll("input[type=checkbox]").forEach((cb, idx) => {
      cb.addEventListener("change", () => {
        checkedTraps[idx] = cb.checked;
        localStorage.setItem(TRAPS_KEY, JSON.stringify(checkedTraps));
      });
    });

    renderMath(tc);
    renderMath(tl);
  }

  // ===== RENDER MOCK EXAMS =====
  function renderExam(examKey) {
    currentExam = examKey;
    const exam = DATA.mockExams[examKey];
    const container = document.getElementById("examContainer");
    container.innerHTML = `
      <div class="card" style="padding:0.9rem 1.25rem; background:var(--primary-soft); border-color:var(--primary);">
        <strong>${exam.title}</strong> — Thời gian chuẩn: 90 phút.
      </div>
      ${exam.questions.map(q => `
        <article class="question-card" data-qid="${q.id}">
          <div class="question-head">
            <div class="question-title">${q.label}</div>
          </div>
          <div class="question-body">${q.prompt}</div>
          ${getDiagramSVG(q.diagram)}
          <div class="question-actions">
            <button class="btn btn-primary btn-sm toggle-sol-btn">Hiện lời giải chi tiết</button>
          </div>
          <div class="reveal-box sol-box">${q.solution}</div>
        </article>
      `).join("")}
    `;

    container.querySelectorAll(".toggle-sol-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".question-card").querySelector(".sol-box");
        const isOpen = box.classList.toggle("open");
        btn.textContent = isOpen ? "Ẩn lời giải" : "Hiện lời giải chi tiết";
      });
    });

    renderMath(container);
  }

  // ===== RENDER 56 EXERCISES =====
  function renderExercises() {
    const query = (document.getElementById("exerciseSearch").value || "").trim().toLowerCase();
    const statusF = document.getElementById("statusFilter").value;
    const container = document.getElementById("exercisesContainer");

    const filtered = DATA.exercises.filter(ex => {
      if (currentCat !== "all" && ex.cat !== currentCat) return false;
      const st = progress[ex.id] || "todo";
      if (statusF !== "all" && st !== statusF) return false;
      if (query) {
        const hay = `${ex.num} ${ex.title} ${ex.prompt} ${ex.hint}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="card"><p style="color:var(--text-muted)">Không có bài tập nào khớp bộ lọc hiện tại.</p></div>`;
      return;
    }

    container.innerHTML = filtered.map(ex => {
      const st = progress[ex.id] || "todo";
      return `
        <article class="question-card" data-exid="${ex.id}">
          <div class="question-head">
            <div>
              <span class="badge badge-primary">${ex.num}</span>
              <strong style="margin-left:0.4rem;">${ex.title}</strong>
            </div>
            <div style="display:flex; gap:0.35rem;">
              <button class="btn btn-sm mark-done ${st === "done" ? "done-active" : ""}">Đã làm</button>
              <button class="btn btn-sm mark-review ${st === "review" ? "review-active" : ""}">Ôn lại</button>
            </div>
          </div>
          <div class="question-body">${ex.prompt}</div>
          <div class="question-actions">
            <button class="btn btn-sm btn-hint">Gợi ý</button>
            <button class="btn btn-sm btn-ans">Đáp số</button>
            <button class="btn btn-sm btn-steps">Các bước giải</button>
          </div>
          <div class="reveal-box hint-box"><strong>Gợi ý:</strong> ${ex.hint}</div>
          <div class="reveal-box answer-box"><strong>Đáp số chính xác:</strong> ${ex.answer}</div>
          <div class="reveal-box steps-box"><strong>Hướng dẫn giải:</strong> ${ex.steps}</div>
        </article>
      `;
    }).join("");

    container.querySelectorAll(".question-card").forEach(card => {
      const id = card.dataset.exid;
      const bindToggle = (btnCls, boxCls) => {
        card.querySelector(btnCls).addEventListener("click", () => {
          card.querySelector(boxCls).classList.toggle("open");
        });
      };
      bindToggle(".btn-hint", ".hint-box");
      bindToggle(".btn-ans", ".answer-box");
      bindToggle(".btn-steps", ".steps-box");

      card.querySelector(".mark-done").addEventListener("click", () => {
        progress[id] = progress[id] === "done" ? "todo" : "done";
        saveProgress();
        renderExercises();
      });
      card.querySelector(".mark-review").addEventListener("click", () => {
        progress[id] = progress[id] === "review" ? "todo" : "review";
        saveProgress();
        renderExercises();
      });
    });

    renderMath(container);
  }

  // ===== FLASHCARDS =====
  function renderFlashcard() {
    const fc = DATA.flashcards[currentFcIndex];
    const total = DATA.flashcards.length;
    document.getElementById("fcLabel").textContent = fcFlipped
      ? `ĐÁP ÁN (${currentFcIndex + 1} / ${total})`
      : `CÂU HỎI (${currentFcIndex + 1} / ${total}) — BẤM ĐỂ LẬT`;
    const contentEl = document.getElementById("fcContent");
    contentEl.innerHTML = fcFlipped ? fc.a : fc.q;
    document.getElementById("fcCounter").textContent = `${currentFcIndex + 1} / ${total}`;
    renderMath(contentEl);
  }

  // ===== SIMULATED 90-MIN EXAM =====
  function updateTimerDisplay() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const s = String(timerSeconds % 60).padStart(2, "0");
    const el = document.getElementById("timerDisplay");
    el.textContent = `${m}:${s}`;
    el.classList.toggle("urgent", timerSeconds <= 600);
  }

  function renderSimQuestions(title, questions) {
    const container = document.getElementById("simExamContainer");
    container.innerHTML = `
      <div class="card" style="padding:0.9rem 1.25rem; background:var(--accent-soft); border-color:var(--accent);">
        <strong>${title}</strong> — Làm ra giấy rồi đối chiếu đáp án bên dưới.
      </div>
      ${questions.map((q, i) => `
        <article class="question-card">
          <div class="question-head">
            <div class="question-title">Câu ${i + 1}: ${q.label}</div>
          </div>
          <div class="question-body">${q.prompt}</div>
          <div class="question-actions">
            <button class="btn btn-sm sim-toggle-btn">Hiện đáp án / lời giải</button>
          </div>
          <div class="reveal-box sim-ans-box">${q.solution}</div>
        </article>
      `).join("")}
    `;
    container.querySelectorAll(".sim-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".question-card").querySelector(".sim-ans-box");
        const isOpen = box.classList.toggle("open");
        btn.textContent = isOpen ? "Ẩn đáp án" : "Hiện đáp án / lời giải";
      });
    });
    renderMath(container);
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generateRandomExam() {
    const q1 = pickRandom([DATA.mockExams.dm1.questions[0], DATA.mockExams.dm2.questions[0]]);
    const greenEx = pickRandom(DATA.exercises.filter(e => e.cat === "green"));
    const surf1Ex = pickRandom(DATA.exercises.filter(e => e.cat === "surf1"));
    const gaussEx = pickRandom(DATA.exercises.filter(e => e.cat === "surf2_a" || e.cat === "surf2_b"));

    renderSimQuestions("Đề thi thử ngẫu nhiên (Chuẩn cấu trúc 4 câu MAT2503)", [
      { label: "Tích phân 2 lớp (Đổi thứ tự & Thể tích)", prompt: q1.prompt, solution: q1.solution },
      { label: `Định lý Green (${greenEx.num})`, prompt: `<p>Phát biểu Định lý Green và giải bài toán sau:</p><p>${greenEx.prompt}</p>`,
        solution: `<p><strong>Gợi ý:</strong> ${greenEx.hint}</p><p><strong>Lời giải:</strong> ${greenEx.steps}</p><p><strong>Đáp số:</strong> ${greenEx.answer}</p>` },
      { label: `Tích phân mặt loại I (${surf1Ex.num})`, prompt: `<p>Thiết lập công thức diện tích mặt $z = f(x,y)$ và giải bài toán sau:</p><p>${surf1Ex.prompt}</p>`,
        solution: `<p><strong>Gợi ý:</strong> ${surf1Ex.hint}</p><p><strong>Lời giải:</strong> ${surf1Ex.steps}</p><p><strong>Đáp số:</strong> ${surf1Ex.answer}</p>` },
      { label: `Tích phân mặt loại II / Gauss (${gaussEx.num})`, prompt: `<p>Phát biểu Định lý Gauss và giải bài toán sau:</p><p>${gaussEx.prompt}</p>`,
        solution: `<p><strong>Gợi ý:</strong> ${gaussEx.hint}</p><p><strong>Lời giải:</strong> ${gaussEx.steps}</p><p><strong>Đáp số:</strong> ${gaussEx.answer}</p>` }
    ]);
  }

  // ===== INIT EVENTS =====
  function init() {
    // Theme
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.textContent = savedTheme === "dark" ? "Light mode" : "Dark mode";
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
      localStorage.setItem(THEME_KEY, isDark ? "light" : "dark");
      themeBtn.textContent = isDark ? "Dark mode" : "Light mode";
    });

    // Main Tabs
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      });
    });

    // Exam selector
    document.querySelectorAll("[data-exam]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-exam]").forEach(b => b.classList.remove("active-toggle"));
        btn.classList.add("active-toggle");
        renderExam(btn.dataset.exam);
      });
    });
    document.getElementById("btnShowAllExam").addEventListener("click", () => {
      document.querySelectorAll("#examContainer .sol-box").forEach(b => b.classList.add("open"));
      document.querySelectorAll("#examContainer .toggle-sol-btn").forEach(b => b.textContent = "Ẩn lời giải");
    });
    document.getElementById("btnHideAllExam").addEventListener("click", () => {
      document.querySelectorAll("#examContainer .sol-box").forEach(b => b.classList.remove("open"));
      document.querySelectorAll("#examContainer .toggle-sol-btn").forEach(b => b.textContent = "Hiện lời giải chi tiết");
    });

    // Exercise filters
    document.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cat]").forEach(b => b.classList.remove("active-toggle"));
        btn.classList.add("active-toggle");
        currentCat = btn.dataset.cat;
        renderExercises();
      });
    });
    document.getElementById("exerciseSearch").addEventListener("input", renderExercises);
    document.getElementById("statusFilter").addEventListener("change", renderExercises);
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("Đặt lại toàn bộ trạng thái đã làm của 56 bài tập?")) {
        progress = {};
        saveProgress();
        renderExercises();
      }
    });

    // Flashcards
    const fcEl = document.getElementById("flashcard");
    fcEl.addEventListener("click", () => { fcFlipped = !fcFlipped; renderFlashcard(); });
    fcEl.addEventListener("keydown", e => {
      if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); fcFlipped = !fcFlipped; renderFlashcard(); }
    });
    document.getElementById("fcPrev").addEventListener("click", () => {
      currentFcIndex = (currentFcIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
      fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById("fcNext").addEventListener("click", () => {
      currentFcIndex = (currentFcIndex + 1) % DATA.flashcards.length;
      fcFlipped = false;
      renderFlashcard();
    });

    // Timer
    document.getElementById("timerStart").addEventListener("click", () => {
      if (timerInterval) return;
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          alert("Hết 90 phút làm bài! Hãy đối chiếu đáp án.");
        }
      }, 1000);
    });
    document.getElementById("timerPause").addEventListener("click", () => {
      clearInterval(timerInterval);
      timerInterval = null;
    });
    document.getElementById("timerReset").addEventListener("click", () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerSeconds = 90 * 60;
      updateTimerDisplay();
    });

    // Sim exam generators
    document.getElementById("genExam1").addEventListener("click", () => {
      renderSimQuestions("Thi thử: Đề mẫu 1 (MAT2503)", DATA.mockExams.dm1.questions);
    });
    document.getElementById("genExam2").addEventListener("click", () => {
      renderSimQuestions("Thi thử: Đề mẫu 2 (MAT2503)", DATA.mockExams.dm2.questions);
    });
    document.getElementById("genRandom").addEventListener("click", generateRandomExam);
    let simShown = false;
    document.getElementById("toggleSimAnswers").addEventListener("click", () => {
      simShown = !simShown;
      document.querySelectorAll("#simExamContainer .sim-ans-box").forEach(b => b.classList.toggle("open", simShown));
      document.querySelectorAll("#simExamContainer .sim-toggle-btn").forEach(b => b.textContent = simShown ? "Ẩn đáp án" : "Hiện đáp án / lời giải");
    });

    // Initial renders
    renderTheory();
    renderExam("dm1");
    renderExercises();
    renderFlashcard();
    updateProgressUI();
    updateTimerDisplay();
    generateRandomExam();
  }

  window.addEventListener("DOMContentLoaded", () => {
    // Wait briefly if KaTeX defer script is still initializing
    const waitKaTeX = setInterval(() => {
      if (typeof renderMathInElement === "function") {
        clearInterval(waitKaTeX);
        init();
      }
    }, 50);
    setTimeout(() => {
      clearInterval(waitKaTeX);
      if (!document.getElementById("theoryContainer").innerHTML) init();
    }, 2500);
  });
})();
