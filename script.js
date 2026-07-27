// ── State ──────────────────────────────────────────────────────────
let examData = {};

// Difficulty weights (how much time per unit)
const DIFF_WEIGHT = { Easy: 1, Medium: 1.8, Hard: 3 };
const DIFF_CLASS  = { Easy: "easy", Medium: "medium", Hard: "hard" };

// ── Step Navigation ────────────────────────────────────────────────
function nextStep() {
  const chapCount  = parseInt(document.getElementById("chapCount").value);
  const totalHours = parseFloat(document.getElementById("totalHours").value);
  const examName   = document.getElementById("examName").value.trim();
  const daysLeft   = parseInt(document.getElementById("daysLeft").value);

  if (!examName || !chapCount || !totalHours || !daysLeft || chapCount < 1) {
    alert("Please fill all fields before continuing.");
    return;
  }

  examData = {
    name: examName,
    chapCount,
    totalHours,
    daysLeft,
    chances: parseInt(document.getElementById("chances").value)
  };

  buildChapterForm();
  document.getElementById("step1").classList.add("hidden");
  document.getElementById("step2").classList.remove("hidden");
}

function prevStep() {
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("step1").classList.remove("hidden");
}

// ── Build Chapter Input Rows ────────────────────────────────────────
function buildChapterForm() {
  const n = parseInt(document.getElementById("chapCount").value) || 0;
  const container = document.getElementById("chaptersForm");
  container.innerHTML = "";

  for (let i = 1; i <= n; i++) {
    const row = document.createElement("div");
    row.className = "chapter-row";
    row.innerHTML = `
      <div class="chap-num">${i}</div>
      <div class="chap-name">
        <input type="text" id="chapName_${i}" placeholder="Chapter ${i} name..." />
      </div>
      <div class="diff-select">
        <select id="chapDiff_${i}">
          <option value="Easy">🟢 Easy</option>
          <option value="Medium" selected>🟡 Medium</option>
          <option value="Hard">🔴 Hard</option>
        </select>
      </div>
    `;
    container.appendChild(row);
  }
}

// ── Generate Strategy ──────────────────────────────────────────────
function generateStrategy() {
  const n = examData.chapCount;
  const chapters = [];

  for (let i = 1; i <= n; i++) {
    const name = document.getElementById(`chapName_${i}`).value.trim() || `Chapter ${i}`;
    const diff = document.getElementById(`chapDiff_${i}`).value;
    chapters.push({ name, diff, weight: DIFF_WEIGHT[diff] });
  }

  // Calculate time allocation proportionally by weight
  const totalWeight = chapters.reduce((s, c) => s + c.weight, 0);
  chapters.forEach(c => {
    c.hours = parseFloat(((c.weight / totalWeight) * examData.totalHours).toFixed(1));
  });

  // Sort by difficulty for priority (Hard first)
  const priorityOrder = [...chapters].sort((a, b) => b.weight - a.weight);

  // Success probability
  const hardCount   = chapters.filter(c => c.diff === "Hard").length;
  const hoursPerChap= examData.totalHours / n;
  let successRate   = 70;
  if (hoursPerChap >= 4) successRate += 15;
  if (hoursPerChap >= 6) successRate += 10;
  if (hardCount / n > 0.5) successRate -= 15;
  if (examData.chances >= 2) successRate += 8;
  if (examData.daysLeft >= 7) successRate += 7;
  successRate = Math.min(98, Math.max(30, Math.round(successRate)));

  // Daily plan
  const hoursPerDay = parseFloat((examData.totalHours / examData.daysLeft).toFixed(1));

  // ── Render Everything ──────────────────────────────────────────────
  renderStats(chapters, successRate, hoursPerDay);
  renderBarChart(chapters);
  renderPriority(priorityOrder);
  renderDailyPlan(priorityOrder, hoursPerDay);
  renderTips(chapters, examData, successRate);

  document.getElementById("resultTitle").textContent = `Strategy for ${examData.name}`;
  document.getElementById("resultSub").textContent =
    `${n} chapters · ${examData.totalHours}h total · ${examData.daysLeft} days left · ${examData.chances} chance${examData.chances > 1 ? "s" : ""}`;

  document.getElementById("step2").classList.add("hidden");
  document.getElementById("results").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Render Overview Stats ──────────────────────────────────────────
function renderStats(chapters, successRate, hoursPerDay) {
  const hardCount = chapters.filter(c => c.diff === "Hard").length;
  const grid = document.getElementById("overviewStats");

  const items = [
    { num: examData.chapCount,                 label: "Chapters",       color: "#a78bfa" },
    { num: examData.totalHours + "h",          label: "Total Hours",    color: "#22d3ee" },
    { num: hoursPerDay + "h",                  label: "Hours / Day",    color: "#34d399" },
    { num: successRate + "%",                  label: "Success Rate",   color: successRate >= 70 ? "#34d399" : successRate >= 50 ? "#fbbf24" : "#f87171" },
  ];

  grid.innerHTML = items.map(item => `
    <div class="stat-card">
      <span class="stat-num" style="color:${item.color}">${item.num}</span>
      <span class="stat-lbl">${item.label}</span>
    </div>
  `).join("");
}

// ── Render Bar Chart ───────────────────────────────────────────────
function renderBarChart(chapters) {
  const chart = document.getElementById("barChart");
  chart.innerHTML = "";

  const maxH = Math.max(...chapters.map(c => c.hours));

  chapters.forEach(c => {
    const heightPct = Math.max(8, (c.hours / maxH) * 100);
    const wrap = document.createElement("div");
    wrap.className = "bar-wrap";
    wrap.innerHTML = `
      <div class="bar ${DIFF_CLASS[c.diff]}"
           style="height:0%;transition:height 0.9s cubic-bezier(0.34,1.56,0.64,1)"
           data-hours="${c.hours}"
           data-target="${heightPct}">
      </div>
      <div class="bar-label" title="${c.name}">${c.name}</div>
    `;
    chart.appendChild(wrap);
  });

  // Animate bars after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll(".bar").forEach(bar => {
        bar.style.height = bar.dataset.target + "%";
      });
    });
  });
}

// ── Render Priority List ───────────────────────────────────────────
function renderPriority(sorted) {
  const list = document.getElementById("priorityList");
  list.innerHTML = sorted.map((c, i) => {
    const rankClass = i === 0 ? "rank-1" : i === 1 ? "rank-2" : i === 2 ? "rank-3" : "rank-other";
    const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1);
    return `
      <div class="priority-item">
        <div class="priority-rank ${rankClass}">${medal}</div>
        <div class="priority-name">${c.name}</div>
        <div class="priority-meta">
          <span class="diff-tag diff-${c.diff.toLowerCase()}">${c.diff}</span>
          <span class="hour-tag"><i class="fas fa-clock"></i> ${c.hours}h</span>
        </div>
      </div>
    `;
  }).join("");
}

// ── Render Daily Plan ──────────────────────────────────────────────
function renderDailyPlan(sorted, hoursPerDay) {
  const plan = document.getElementById("dailyPlan");
  const days = examData.daysLeft;
  plan.innerHTML = "";

  // Distribute chapters across days
  let schedule = [];
  let remaining = sorted.map(c => ({ ...c, hoursLeft: c.hours }));
  let dayHoursLeft = hoursPerDay;
  let dayChapters  = [];
  let dayHoursUsed = 0;

  remaining.forEach((chap, idx) => {
    let hNeeded = chap.hoursLeft;
    while (hNeeded > 0) {
      const canUse = Math.min(hNeeded, dayHoursLeft);
      dayChapters.push({ name: chap.name, diff: chap.diff, hours: parseFloat(canUse.toFixed(1)) });
      dayHoursUsed += canUse;
      hNeeded -= canUse;
      dayHoursLeft -= canUse;

      if (dayHoursLeft < 0.3 || idx === remaining.length - 1 && hNeeded <= 0) {
        if (dayChapters.length) {
          schedule.push({ chapters: [...dayChapters], totalH: parseFloat(dayHoursUsed.toFixed(1)) });
          dayChapters = [];
          dayHoursLeft = hoursPerDay;
          dayHoursUsed = 0;
        }
      }
    }
  });

  // Cap at daysLeft
  const shown = Math.min(schedule.length, days);
  for (let d = 0; d < shown; d++) {
    const entry = schedule[d];
    const chapNames = entry.chapters.map(c =>
      `<span class="diff-tag diff-${c.diff.toLowerCase()}" style="margin-right:4px">${c.name} (${c.hours}h)</span>`
    ).join("");

    const row = document.createElement("div");
    row.className = "day-row";
    row.innerHTML = `
      <div class="day-label">Day ${d + 1}</div>
      <div class="day-content">
        <div class="day-chapters">${chapNames}</div>
        <div class="day-hours"><i class="fas fa-clock"></i> ${entry.totalH}h planned</div>
      </div>
    `;
    plan.appendChild(row);
  }

  if (days > shown) {
    const row = document.createElement("div");
    row.className = "day-row";
    row.innerHTML = `
      <div class="day-label">Day ${shown + 1}+</div>
      <div class="day-content">
        <div class="day-chapters">📝 Revision + Mock tests for all chapters</div>
        <div class="day-hours"><i class="fas fa-clock"></i> ${hoursPerDay}h revision daily</div>
      </div>
    `;
    plan.appendChild(row);
  }
}

// ── Render Tips ────────────────────────────────────────────────────
function renderTips(chapters, data, successRate) {
  const hardCount   = chapters.filter(c => c.diff === "Hard").length;
  const easyCount   = chapters.filter(c => c.diff === "Easy").length;
  const hoursPerDay = data.totalHours / data.daysLeft;

  const tips = [
    {
      icon: "🔴",
      color: "rgba(239,68,68,0.1)",
      title: "Hard Chapters First",
      text: `You have ${hardCount} hard chapter${hardCount !== 1 ? "s" : ""}. Tackle them in the morning when focus is highest.`
    },
    {
      icon: "⏱️",
      color: "rgba(6,182,212,0.1)",
      title: `${hoursPerDay.toFixed(1)}h Per Day`,
      text: hoursPerDay >= 4
        ? "Great daily commitment! Stick to this schedule consistently."
        : "Low daily hours. Try to squeeze 1–2 extra hours if possible."
    },
    {
      icon: data.chances > 1 ? "✅" : "⚠️",
      color: data.chances > 1 ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
      title: data.chances > 1 ? `${data.chances} Chances Available` : "Only 1 Chance!",
      text: data.chances > 1
        ? "You have backup chances — still aim for your best in the first attempt."
        : "No second chance. Be thorough, don't leave any chapter half-done."
    },
    {
      icon: "🟢",
      color: "rgba(16,185,129,0.1)",
      title: "Leverage Easy Chapters",
      text: easyCount > 0
        ? `${easyCount} easy chapter${easyCount !== 1 ? "s" : ""} can be revised quickly before exam — great for confidence.`
        : "No easy chapters — take short breaks to avoid burnout during tough topics."
    },
    {
      icon: successRate >= 70 ? "🏆" : "📈",
      color: "rgba(139,92,246,0.1)",
      title: `${successRate}% Success Rate`,
      text: successRate >= 80
        ? "Excellent outlook! Follow the plan and you're well set."
        : successRate >= 60
        ? "Good chance — focus on hard chapters and stay consistent."
        : "Tight! Increase daily hours and reduce distractions."
    },
    {
      icon: "📅",
      color: "rgba(251,191,36,0.1)",
      title: `${data.daysLeft} Days to Exam`,
      text: data.daysLeft >= 7
        ? "Enough time if you follow the daily plan without skipping."
        : "Short timeline! Cut distractions and follow the plan strictly."
    }
  ];

  document.getElementById("tipsGrid").innerHTML = tips.map(t => `
    <div class="tip-item" style="background:${t.color}">
      <div class="tip-icon">${t.icon}</div>
      <div>
        <div class="tip-title">${t.title}</div>
        <div class="tip-text">${t.text}</div>
      </div>
    </div>
  `).join("");
}

// ── Reset ──────────────────────────────────────────────────────────
function resetAll() {
  document.getElementById("results").classList.add("hidden");
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("step1").classList.remove("hidden");
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.getElementById("chaptersForm").innerHTML = "";
  examData = {};
  window.scrollTo({ top: 0, behavior: "smooth" });
}
