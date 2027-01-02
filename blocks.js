// Home blocks, quizzes and strategies. The transcripts screens live in index.html.
const STORE_SCORES = 'ca_inter_quiz_scores';
const STORE_STRAT_EDITS = 'ca_inter_strategy_edits_v1';
const STORE_CHECKS = 'ca_inter_checks_v1';
const CARD = 'rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800';
const PRESS = 'w-full text-left hover:border-indigo-400 dark:hover:border-indigo-500 active:scale-[0.99] transition';
const MUTED = 'text-xs text-slate-500 dark:text-slate-400';

const getChecks = () => loadJSON(STORE_CHECKS, {});
const isChecked = (key) => Boolean(getChecks()[key]);
const setCheck = (key, val) => {
  const map = getChecks();
  if (val) map[key] = true;
  else delete map[key];
  saveJSON(STORE_CHECKS, map);
  return Boolean(val);
};
const toggleCheck = (key) => setCheck(key, !isChecked(key));
const clearCheckPrefix = (prefix) => {
  const map = getChecks();
  for (const k of Object.keys(map)) {
    if (k === prefix || k.startsWith(prefix)) delete map[k];
  }
  saveJSON(STORE_CHECKS, map);
};
const checkSvg = () => '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
function checkBtnHtml(attr, val, checked, label, sizeCls = 'w-5 h-5 rounded-md') {
  const tone = checked
    ? 'bg-emerald-500 border-emerald-500 text-white'
    : 'border-stone-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-500 text-transparent';
  return `<button type="button" ${attr}="${esc(val)}" aria-label="${esc(label)}" aria-pressed="${checked ? 'true' : 'false'}" title="${esc(label)}" class="relative z-10 shrink-0 ${sizeCls} border-2 inline-flex items-center justify-center transition cursor-pointer ${tone}">${checked ? checkSvg() : ''}</button>`;
}

const cloneData = (v) => JSON.parse(JSON.stringify(v));
const getStrategyEdits = () => loadJSON(STORE_STRAT_EDITS, {});
const isStrategyEdited = (id) => Object.prototype.hasOwnProperty.call(getStrategyEdits(), id);
const getEffectiveStrategy = (base) => {
  const edited = getStrategyEdits()[base.id];
  return edited ? { ...cloneData(base), ...cloneData(edited), id: base.id, subject: base.subject } : cloneData(base);
};
const saveStrategyEdit = (id, data) => {
  const edits = getStrategyEdits();
  edits[id] = cloneData(data);
  saveJSON(STORE_STRAT_EDITS, edits);
};
const resetStrategyEdit = (id) => {
  const edits = getStrategyEdits();
  delete edits[id];
  saveJSON(STORE_STRAT_EDITS, edits);
};

const getStrategyCheckKeys = (s) => {
  const keys = [];
  if (Array.isArray(s.roadmap)) s.roadmap.forEach((_, i) => keys.push(`strat:${s.id}:rm:${i}`));
  if (Array.isArray(s.cheatSheet)) {
    s.cheatSheet.forEach((grp, gi) => {
      (grp.rows || []).forEach((_, ri) => keys.push(`strat:${s.id}:cs:${gi}:${ri}`));
    });
  }
  if (Array.isArray(s.sections)) {
    s.sections.forEach((sec, si) => {
      (sec.items || []).forEach((_, ii) => keys.push(`strat:${s.id}:sec:${si}:${ii}`));
    });
  }
  ['plan', 'resources', 'examDay'].forEach((k) => {
    if (Array.isArray(s[k])) s[k].forEach((_, i) => keys.push(`strat:${s.id}:${k}:${i}`));
  });
  return keys;
};
const isStrategyDone = (s) => isChecked(`strat:${s.id}:_done`);
const isQuizDone = (quiz) => {
  if (Array.isArray(quiz.hitlist)) {
    const storeKey = quiz.storageKey || `ca_inter_hitlist_${quiz.id}`;
    const saved = loadJSON(storeKey, {});
    return quiz.hitlist.length > 0 && quiz.hitlist.every(item => Boolean(saved[item.id]));
  }
  return isChecked(`quiz:${quiz.id}:_done`);
};

const BLOCKS = {
  quiz: { name: 'Quizzes', one: 'quiz', many: 'quizzes', items: () => window.QUIZZES || [] },
  strategies: { name: 'Strategies', one: 'strategy', many: 'strategies', items: () => (window.STRATEGIES || []).map(getEffectiveStrategy) }
};
const countLabel = (b, n) => `${n} ${n === 1 ? b.one : b.many}`;

function emptyCard(title, text) {
  return `<div class="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-stone-300 dark:border-slate-700 p-10 text-center space-y-2">
    <div class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${title}</div><p class="${MUTED}">${text}</p></div>`;
}
function rowButton(hash, title, sub, badge) {
  return `<button type="button" data-go="${esc(hash)}" class="${CARD} ${PRESS} p-4 flex items-center justify-between gap-3">
    <span class="min-w-0">${badge || ''}<span class="block text-base font-extrabold text-slate-900 dark:text-white">${title}</span><span class="block ${MUTED} mt-0.5">${sub}</span></span>
    <svg class="w-5 h-5 shrink-0 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
  </button>`;
}
function checkableRow(hash, checkType, checkId, checked, title, sub, badge) {
  const tone = checked
    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/25 dark:bg-emerald-950/15'
    : 'border-stone-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500';
  return `<div class="relative rounded-2xl bg-white dark:bg-slate-900 border ${tone} p-3.5 sm:p-4 flex items-center gap-3 active:scale-[0.995] transition">
    ${checkBtnHtml(checkType, checkId, checked, checked ? 'Mark unread' : 'Mark done', 'w-6 h-6 rounded-lg')}
    <button type="button" data-go="${esc(hash)}" class="flex-1 min-w-0 text-left flex items-center justify-between gap-3 cursor-pointer before:content-[''] before:absolute before:inset-0 before:rounded-2xl">
      <span class="min-w-0">${badge || ''}<span class="block text-[15px] sm:text-base font-extrabold leading-snug ${checked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${title}</span><span class="block ${MUTED} mt-0.5">${sub}</span></span>
      <svg class="w-5 h-5 shrink-0 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
    </button>
  </div>`;
}
function bindGo(app) {
  app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
}

function renderHub(app) {
  setHeader('CA Inter · Jan 2027', 'Transcripts · Quizzes · Strategies', false);
  const allTopics = SUBJECTS.flatMap(s => s.chapters.flatMap(c => c.topics.map(t => ({ s, t }))));
  const notesDone = allTopics.filter(e => isDone(e.s.id, e.t.id)).length;
  const allQuizzes = BLOCKS.quiz.items();
  const quizzesDone = allQuizzes.filter(isQuizDone).length;
  const allStrats = BLOCKS.strategies.items();
  const stratsDone = allStrats.filter(isStrategyDone).length;
  app.innerHTML = `<div class="space-y-3">
    ${rowButton('#/transcripts', 'Transcripts', `${allTopics.length} voice notes · ${notesDone}/${allTopics.length} done`)}
    ${rowButton('#/quiz', 'Quizzes', `${countLabel(BLOCKS.quiz, allQuizzes.length)} · ${quizzesDone}/${allQuizzes.length} done`)}
    ${rowButton('#/strategies', 'Strategies', `${countLabel(BLOCKS.strategies, allStrats.length)} · ${stratsDone}/${allStrats.length} read`)}
  </div>`;
  bindGo(app);
}

function renderBlock(app, key, subjectId, itemId) {
  const block = BLOCKS[key];
  const sub = subjectId && getSubject(subjectId);
  if (!sub) {
    setHeader(block.name, 'Choose a subject', true);
    app.innerHTML = `<div class="space-y-3">${SUBJECTS.map(s => {
      const subItems = block.items().filter(i => i.subject === s.id);
      const done = subItems.filter(i => key === 'quiz' ? isQuizDone(i) : isStrategyDone(i)).length;
      const meta = subItems.length
        ? `${countLabel(block, subItems.length)} · ${done}/${subItems.length} ${key === 'quiz' ? 'done' : 'read'}`
        : countLabel(block, 0);
      return rowButton(`#/${key}/${s.id}`, s.name, meta,
        `<span class="inline-block text-[10px] font-bold px-2 py-0.5 mb-1 rounded-full border ${s.accent}">${s.code}</span>`);
    }).join('')}</div>`;
    bindGo(app);
    return;
  }
  const items = block.items().filter(i => i.subject === sub.id);
  if (itemId) {
    const item = items.find(i => i.id === itemId);
    if (item) return key === 'quiz' ? renderQuiz(app, sub, item) : renderStrategy(app, sub, item);
  }
  setHeader(`${sub.name} ${block.name}`, `${sub.code} · ${sub.fullName}`, true);
  if (!items.length) {
    app.innerHTML = emptyCard(`No ${sub.name} ${block.many} yet`,
      key === 'quiz' ? 'Send Claude a chapter quiz and it will appear here.' : 'Send Claude your study plan and resources for a subject or chapter.');
    return;
  }
  const isAcToned = key === 'strategies' && sub.id === 'accounts' && items.length > 0 && items.every(i => Boolean(i.tone && CHAPTER_TONES[i.tone]));
  const rawAcMode = isAcToned ? getAcStratMode() : 'cheatsheet';
  const acMode = isAcToned ? ((rawAcMode === 'triage' || rawAcMode === 'myadjs') ? rawAcMode : 'cheatsheet') : 'cheatsheet';
  const triageMap = window.ACCOUNTS_TRIAGE || {};
  const visibleItems = (isAcToned && acMode === 'myadjs') ? items.filter(i => hasMyAdjsTabFor(i.id)) : items;
  const trackableItems = acMode === 'triage'
    ? items.filter(i => Boolean(triageMap[i.id]))
    : (acMode === 'myadjs' ? visibleItems : items);
  const doneCount = acMode === 'triage'
    ? trackableItems.filter(i => isTriageDone(i.id)).length
    : (acMode === 'myadjs'
      ? trackableItems.filter(i => isChecked(`myadj:${i.id}:_done`)).length
      : items.filter(i => key === 'quiz' ? isQuizDone(i) : isStrategyDone(i)).length);
  const totalCount = trackableItems.length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
  const allToned = key === 'strategies' && items.length > 0 && items.every(i => Boolean(i.tone && CHAPTER_TONES[i.tone]));
  const chapters = [...new Set(items.map(i => i.chapter || 'Whole subject'))];
  const bodyHtml = allToned
    ? `<div class="space-y-1.5">${visibleItems.map(i => tintedStrategyRow(sub, i, acMode)).join('')}</div>`
    : `<div class="space-y-5">${chapters.map(ch => `<section class="space-y-2.5">
      <h2 class="text-sm font-extrabold text-slate-900 dark:text-white">${esc(ch)}</h2>
      ${items.filter(i => (i.chapter || 'Whole subject') === ch).map(i => key === 'quiz' ? quizRow(sub, i) : strategyRow(sub, i)).join('')}
    </section>`).join('')}</div>`;
  const switcherHtml = isAcToned ? `
    <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-stone-100 dark:bg-slate-800/90 border border-stone-200/80 dark:border-slate-700/70" role="tablist" aria-label="Accounts strategy view">
      <button type="button" data-ac-mode="cheatsheet" role="tab" aria-selected="${acMode === 'cheatsheet' ? 'true' : 'false'}" class="px-2 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer truncate ${acMode === 'cheatsheet' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}">Cheat Sheets</button>
      <button type="button" data-ac-mode="triage" role="tab" aria-selected="${acMode === 'triage' ? 'true' : 'false'}" class="px-2 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer truncate ${acMode === 'triage' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}">LDR Triage</button>
      <button type="button" data-ac-mode="myadjs" role="tab" aria-selected="${acMode === 'myadjs' ? 'true' : 'false'}" class="px-2 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer truncate ${acMode === 'myadjs' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}">My Learnings</button>
    </div>` : '';
  const asGuideHtml = isAcToned ? `
    <details class="${CARD} group/outer overflow-hidden">
      <summary class="cursor-pointer select-none px-3.5 py-2.5 flex items-center justify-between gap-2.5 list-none">
        <div class="min-w-0">
          <div class="text-xs font-extrabold text-slate-900 dark:text-white">Suggestions from Gemini</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">4 saved notes · Rule vs Numerical · Autopilot · Battle Plan · Zero-Lecture Cards</div>
        </div>
        <svg class="w-4 h-4 shrink-0 text-slate-400 transition-transform group-open/outer:rotate-180" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </summary>
      <div class="px-3 pb-3 pt-2 border-t border-stone-200/80 dark:border-slate-800 space-y-2">

        <details class="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/50 group/s1 overflow-hidden">
          <summary class="cursor-pointer select-none px-3 py-2 flex items-center justify-between gap-2 list-none">
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-slate-900 dark:text-white">1. How to revise each AS (Rule vs Numerical)</div>
              <div class="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">Rule AS: Cheat sheet → book if foggy · Numerical AS: Skip book → Q&amp;A</div>
            </div>
            <svg class="w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform group-open/s1:rotate-180" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="px-3 pb-3 pt-2 border-t border-stone-200/70 dark:border-slate-800/80 space-y-2 text-[12.5px] leading-relaxed">
            <div class="rounded-xl border border-sky-200/80 dark:border-sky-500/20 bg-sky-50/55 dark:bg-sky-500/[0.06] p-3 space-y-1">
              <div class="text-[11px] font-extrabold uppercase tracking-wide text-sky-800 dark:text-sky-300">Concept / rule-based AS</div>
              <div class="font-mono text-[11px] font-semibold text-sky-900/90 dark:text-sky-200/90">AS 1, 4, 5, 9, 11, 12, 15, 17, 18, 24, 25, 26, 27</div>
              <p class="text-slate-700 dark:text-slate-200">Read your HTML cheat sheet first (2–3 min) — it already covers every threshold and trap (e.g., AS 17's 10%/75%/DTA rule, AS 18's non-RP exclusions). Open Abhishek Sir's concept book only for a specific rule that feels foggy (2 min max), then eye-skim the flagged Q&amp;A.</p>
            </div>
            <div class="rounded-xl border border-amber-200/80 dark:border-amber-500/20 bg-amber-50/55 dark:bg-amber-500/[0.06] p-3 space-y-1">
              <div class="text-[11px] font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">Numerical AS</div>
              <div class="font-mono text-[11px] font-semibold text-amber-900/90 dark:text-amber-200/90">AS 7, 10, 13, 16, 19, 20, 22, 28, 29</div>
              <p class="text-slate-700 dark:text-slate-200">Skip the concept book — go straight to Q&amp;A (1 written/WN drill + cheat sheet).</p>
            </div>
          </div>
        </details>

        <details class="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/50 group/s2 overflow-hidden">
          <summary class="cursor-pointer select-none px-3 py-2 flex items-center justify-between gap-2 list-none">
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-slate-900 dark:text-white">2. 6-Rule Autopilot Card (1 Jan Solo in Library)</div>
              <div class="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">Keypad alarms · 1 written sum max · 3-min stuck rule · buffer</div>
            </div>
            <svg class="w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform group-open/s2:rotate-180" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="px-3 pb-3 pt-2.5 border-t border-stone-200/70 dark:border-slate-800/80 space-y-2.5 text-[12.5px] leading-relaxed">
            <ol class="space-y-2 text-slate-700 dark:text-slate-200">
              <li class="flex items-start gap-2"><span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">1</span><span><strong class="text-slate-900 dark:text-white">Keypad alarm = exam bell:</strong> Set your keypad alarm for every block cutoff (9:50, 11:15, 12:30, 1:15, 3:30, 5:00, 6:45, 8:45, 9:45). When it rings, turn the page — no exceptions.</span></li>
              <li class="flex items-start gap-2"><span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">2</span><span><strong class="text-slate-900 dark:text-white">1 written sum max per chapter:</strong> Write only the 1 master sum; every other important Q is rough WN-only (skip BS/FS face, verify the bold checkpoint, flip).</span></li>
              <li class="flex items-start gap-2"><span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">3</span><span><strong class="text-slate-900 dark:text-white">3-minute stuck rule:</strong> If an adjustment doesn't click in 3 mins, check the printed solution, pink-highlight + 1-liner in your notebook, and move on.</span></li>
              <li class="flex items-start gap-2"><span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">4</span><span><strong class="text-slate-900 dark:text-white">Emergency buffer (if you slip &gt;30m):</strong> Never cut Pink or Branch / AS 16 / AS 2 / Buy Back. Instead, switch Orange (AS 7, 10, 13, 28) to cheat-sheet + calculator eye-audit only — saves 1.5 hours cleanly.</span></li>
              <li class="flex items-start gap-2"><span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">5</span><span><strong class="text-slate-900 dark:text-white">Energy guards:</strong> Light lunch + 15-min keypad-alarm rest max (1:15–2:00 PM), 15-min outdoor walk at 5:00 PM, and zero YouTube all day.</span></li>
              <li class="flex items-start gap-2"><span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">6</span><span><strong class="text-slate-900 dark:text-white">One check-in only:</strong> Open this chat once at 9:30–9:50 PM tomorrow night to clear any pink-highlighted doubts → lights out 10:00 PM.</span></li>
            </ol>
            <div class="rounded-lg border border-emerald-200/80 dark:border-emerald-500/25 bg-emerald-50/55 dark:bg-emerald-950/25 px-3 py-2 text-[11.5px] font-semibold text-emerald-900 dark:text-emerald-200">
              You've got the entire syllabus mapped to the exact page number — just execute one block at a time. 10:03 PM — lights out now, crush tomorrow!
            </div>
          </div>
        </details>

        <details class="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/50 group/s3 overflow-hidden">
          <summary class="cursor-pointer select-none px-3 py-2 flex items-center justify-between gap-2 list-none">
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-slate-900 dark:text-white">3. 1 Jan Battle Plan (Schedule Table)</div>
              <div class="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">9:30 AM – 9:45 PM + 2 Jan morning checklist</div>
            </div>
            <svg class="w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform group-open/s3:rotate-180" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="px-3 pb-3 pt-2 space-y-2.5 border-t border-stone-200/70 dark:border-slate-800/80">
            <p class="text-[11.5px] text-slate-600 dark:text-slate-300">Clean 1 Jan Battle Plan so you wake up with zero decisions to make (take keypad / pinned offline PWA + tiffins to the library):</p>
            <div class="overflow-x-auto rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <table class="w-full table-fixed min-w-[480px] border-collapse text-left text-[12px]">
                <thead class="bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  <tr>
                    <th class="w-[26%] px-2.5 py-2 text-[10.5px] font-extrabold uppercase tracking-wider border-b border-stone-200 dark:border-slate-700">Time (IST)</th>
                    <th class="w-[34%] px-2.5 py-2 text-[10.5px] font-extrabold uppercase tracking-wider border-b border-stone-200 dark:border-slate-700">Block</th>
                    <th class="px-2.5 py-2 text-[10.5px] font-extrabold uppercase tracking-wider border-b border-stone-200 dark:border-slate-700">Must-Do Only</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200/80 dark:divide-slate-800">
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">9:30 – 9:50 AM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Close Reconstruction (20m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">WN-only Q. 12 &amp; Q. 21 (Share Surrender)</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">9:50 – 11:15 AM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Amalgamation (1h 25m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">Write Q. 19 (or Q. 42) + WN Q. 23, 33, 34</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">11:15 – 12:30 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Cash Flow — AS 3 (1h 15m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">Write Q. 27 + WN Q. 17, 28, 22</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">12:30 – 1:15 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Schedule III (45m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">Write Q. 14 + WN Q. 4/19, 21 → <strong>All 5 Pink DONE</strong></td>
                  </tr>
                  <tr class="align-top bg-stone-50/90 dark:bg-slate-800/40">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">1:15 – 2:00 PM</td>
                    <td class="px-2.5 py-2 font-semibold text-slate-700 dark:text-slate-300">Lunch + 15m rest</td>
                    <td class="px-2.5 py-2 text-slate-600 dark:text-slate-400">Keypad alarm</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">2:00 – 3:30 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Branch Accounts (1h 30m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">Write Q. 16 &amp; Q. 12 + WN Q. 26, 38, 41</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">3:30 – 5:00 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">AS 16 + AS 2 + Buy Back (1h 30m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">AS 16 Q. 22 (35m) · AS 2 Q. 19 (30m) · Buy Back Q. 16 (25m)</td>
                  </tr>
                  <tr class="align-top bg-stone-50/90 dark:bg-slate-800/40">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">5:00 – 5:15 PM</td>
                    <td class="px-2.5 py-2 font-semibold text-slate-700 dark:text-slate-300">Walk outside reset</td>
                    <td class="px-2.5 py-2 text-slate-600 dark:text-slate-400">Sunlight + water</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">5:15 – 6:45 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">AS 19, 20, 22, 29 (1h 30m)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">1 master/WN per AS → <strong>All Yellow DONE</strong></td>
                  </tr>
                  <tr class="align-top bg-stone-50/90 dark:bg-slate-800/40">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">6:45 – 7:30 PM</td>
                    <td class="px-2.5 py-2 font-semibold text-slate-700 dark:text-slate-300">Dinner</td>
                    <td class="px-2.5 py-2 text-slate-600 dark:text-slate-400">Zero phone</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">7:30 – 8:45 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Orange Tier (AS 7, 10, 13, 28)</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">Cheat sheet + 1 WN drill each</td>
                  </tr>
                  <tr class="align-top">
                    <td class="px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">8:45 – 9:45 PM</td>
                    <td class="px-2.5 py-2 font-bold text-slate-900 dark:text-white">Green/Blue Skim + 8 New RTP Lines + Pink Mistakes</td>
                    <td class="px-2.5 py-2 text-slate-700 dark:text-slate-200">Cheat sheets only → <strong>Lights out 10:00 PM</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="rounded-lg border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-950/30 px-3 py-2 text-[12px] text-indigo-950 dark:text-indigo-200">
              <strong>2 Jan morning (9:30 AM – 1:00 PM):</strong> Only your 8 HTML cheat sheets + 8 RTP traps + pink highlights.
            </div>
          </div>
        </details>

        <details class="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/50 group/s4 overflow-hidden">
          <summary class="cursor-pointer select-none px-3 py-2 flex items-center justify-between gap-2 list-none">
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-slate-900 dark:text-white">4. Zero-Lecture Cheat Cards (6 Chapters)</div>
              <div class="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">AS 7 · AS 19 · Branch · AS 13 · AS 15 · AS 11</div>
            </div>
            <svg class="w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform group-open/s4:rotate-180" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="px-3 pb-3 pt-2 border-t border-stone-200/70 dark:border-slate-800/80 space-y-2.5 text-[12px] leading-relaxed">
            <p class="text-[11.5px] text-slate-600 dark:text-slate-300">Zero lectures needed tomorrow — pure plug-and-play core formulas and traps for all 6 chapters:</p>

            <div class="rounded-xl border border-orange-200/80 dark:border-orange-500/20 bg-orange-50/55 dark:bg-orange-500/[0.06] p-3 space-y-1.5">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="text-[11.5px] font-extrabold uppercase tracking-wide text-orange-800 dark:text-orange-300">AS 7 — Construction Contracts</div>
                <span class="text-[10.5px] font-mono font-semibold text-orange-700/90 dark:text-orange-200/80">25m · 3 formulas</span>
              </div>
              <ul class="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-200">
                <li><strong class="text-slate-900 dark:text-white">% Completion:</strong> Cost incurred till date ÷ Total estimated cost (<span class="font-bold text-rose-700 dark:text-rose-400">Trap:</span> strip out unused site material — <strong>Q. 11</strong>; ignore 80% architect cert / 20% retention — <strong>Q. 20</strong>).</li>
                <li><strong class="text-slate-900 dark:text-white">Current Year Revenue:</strong> (Total Contract Price × %) − Prior Years' Revenue.</li>
                <li><strong class="text-slate-900 dark:text-white">Foreseeable Loss (Q. 6):</strong> Whenever Total Est. Cost &gt; Contract Price, book 100% of total expected loss immediately (Extra Provision = Total Expected Loss − Actual Loss booked).</li>
              </ul>
              <div class="rounded-md bg-white/80 dark:bg-slate-900/70 border border-orange-200/70 dark:border-orange-500/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-slate-800 dark:text-slate-100">
                Execution: Write <strong>Q. 6 (Pg 8.3)</strong> (15m) + WN-only <strong>Q. 11 (Pg 8.6)</strong> (10m). Done.
              </div>
            </div>

            <div class="rounded-xl border border-yellow-300/80 dark:border-yellow-400/20 bg-yellow-50/60 dark:bg-yellow-400/[0.05] p-3 space-y-1.5">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="text-[11.5px] font-extrabold uppercase tracking-wide text-yellow-800 dark:text-yellow-300">AS 19 — Leases</div>
                <span class="text-[10.5px] font-mono font-semibold text-yellow-700/90 dark:text-yellow-200/80">35m · 3 formulas</span>
              </div>
              <ul class="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-200">
                <li><strong class="text-slate-900 dark:text-white">Lessee (Q. 4):</strong> Book Asset &amp; Liability at lower of FV or PV(MLP) (MLP = Rentals + GRV by lessee; ignore lessor's RV).</li>
                <li><strong class="text-slate-900 dark:text-white">Lessor (Q. 7):</strong> PV(MLP) = Cost − PV(URV) → Annual Rent = PV(MLP) ÷ PVAF → UFI = (Total MLP + URV) − Cost. (For IRR in <strong>Q. 10</strong>, try 10% &amp; 14% and interpolate.)</li>
                <li><strong class="text-slate-900 dark:text-white">Sale &amp; Leaseback (Q. 12 &amp; Q. 17):</strong>
                  <ul class="list-disc pl-4 mt-0.5 space-y-0.5">
                    <li><strong>Finance Lease (Q. 17):</strong> Always defer (SP − WDV) and amortise over lease term in depn ratio.</li>
                    <li><strong>Operating Lease (Q. 12):</strong> Profit/loss up to FV → immediate P&amp;L; excess (SP − FV) → defer; if FV &lt; WDV, book immediate loss (WDV − FV) + defer (SP − FV).</li>
                  </ul>
                </li>
              </ul>
              <div class="rounded-md bg-white/80 dark:bg-slate-900/70 border border-yellow-300/70 dark:border-yellow-400/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-slate-800 dark:text-slate-100">
                Execution: Write <strong>Q. 7 (Pg 18.4)</strong> (20m) + WN-only <strong>Q. 10 &amp; Q. 12</strong> (15m). Done.
              </div>
            </div>

            <div class="rounded-xl border border-yellow-300/80 dark:border-yellow-400/20 bg-yellow-50/50 dark:bg-yellow-400/[0.04] p-3 space-y-1.5">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="text-[11.5px] font-extrabold uppercase tracking-wide text-yellow-800 dark:text-yellow-300">Branch Accounts</div>
                <span class="text-[10.5px] font-mono font-semibold text-yellow-700/90 dark:text-yellow-200/80">Beyond Debtors &amp; Final A/cs · 3 rules</span>
              </div>
              <ul class="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-200">
                <li><strong class="text-slate-900 dark:text-white">Stock &amp; Debtors (Write Q. 12, Pg 34.16):</strong> Just 4 T-accounts — Branch Stock (at IP) · Branch Adjustment (only loading + 100% Normal Loss + Loading of Abnormal Loss → GP) · Branch P&amp;L (GP − expenses − Cost of Abnormal Loss) · Branch Debtors.</li>
                <li><strong class="text-slate-900 dark:text-white">Independent Branch (WN Q. 26, Pg 34.33):</strong> Transit items always go in the recipient's books (Cash in Transit → HO; Goods in Transit → Branch). Inter-branch (<strong>Q. 29</strong>): Dr. Receiver, Cr. Giver (branch sending BP acceptance is Credited).</li>
                <li><strong class="text-slate-900 dark:text-white">Foreign Branch (WN Q. 38 &amp; Q. 41):</strong> <strong>IFO</strong> = PPE/Depn @ Historical, Monetary/Cl. Stock @ Closing, Inc/Exp @ Avg → Exch. Diff to P&amp;L. <strong>NIFO</strong> = ALL Assets &amp; Liab (incl. PPE &amp; Acc. Depn) @ Closing, Inc/Exp @ Avg → Exch. Diff to <strong>FCTR (BS)</strong>, not P&amp;L.</li>
              </ul>
            </div>

            <div class="rounded-xl border border-orange-200/80 dark:border-orange-500/20 bg-orange-50/50 dark:bg-orange-500/[0.05] p-3 space-y-1.5">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="text-[11.5px] font-extrabold uppercase tracking-wide text-orange-800 dark:text-orange-300">AS 13 — Investments</div>
                <span class="text-[10.5px] font-mono font-semibold text-orange-700/90 dark:text-orange-200/80">1 Ledger: FV | Int/Div | Cost</span>
              </div>
              <ul class="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-200">
                <li><strong class="text-slate-900 dark:text-white">Fixed Income (Write Q. 31, Pg 13.26):</strong> Cum-int = includes accrued interest (subtract accrued int to get Cost). Ex-int = pure Cost (put accrued int separately in Int col). Brokerage is % of ex-int price (+ buy, − sell).</li>
                <li><strong class="text-slate-900 dark:text-white">Equity Shares (Write Q. 26, Pg 13.21):</strong> Bonus = qty in FV col, ₹0 Cost. Pre-acq dividend (on newly bought shares) = credit Cost col; on opening shares = Div col (P&amp;L). Rights sold = direct to P&amp;L (Exception <strong>Q. 34</strong>: cum-right buy where MV drops below cost → reduce Cost first).</li>
                <li><strong class="text-slate-900 dark:text-white">Reclassification (Q. 8):</strong> LT → Current = lower of Cost &amp; Carrying (ignore FV). Current → LT = lower of Cost &amp; FV on transfer date.</li>
              </ul>
            </div>

            <div class="rounded-xl border border-emerald-200/80 dark:border-emerald-500/20 bg-emerald-50/55 dark:bg-emerald-500/[0.05] p-3 space-y-1.5">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="text-[11.5px] font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">AS 15 — Employee Benefits</div>
                <span class="text-[10.5px] font-mono font-semibold text-emerald-700/90 dark:text-emerald-200/80">Green/Blue · 10m skim</span>
              </div>
              <ul class="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-200">
                <li><strong class="text-slate-900 dark:text-white">PUC (WN Q. 1, Pg 14.1):</strong> Grow salary (× 1.10⁵) → Total DBO → divide by service years (₹6L/yr) → discount each year (4, 3, 2, 1, 0 yrs). Interest Cost = Op. DBO × Discount Rate.</li>
                <li><strong class="text-slate-900 dark:text-white">Plan Assets (Q. 3, Q. 4):</strong> Actual Return = Cl − Op − Contrib + Benefits. Watch semi-annual compounding (<strong>Q. 3</strong>: 5% for 6m on net ₹30k).</li>
                <li><strong class="text-slate-900 dark:text-white">Curtailment (Q. 6):</strong> Gain = % cut in DBO − % cut in Unamortised PSC. <strong class="text-slate-900 dark:text-white">Asset Ceiling (Q. 16):</strong> Lower of DB Asset &amp; PV of refunds. <strong class="text-slate-900 dark:text-white">Leave (Q. 17):</strong> Provide only for unused accumulating days carried forward.</li>
              </ul>
            </div>

            <div class="rounded-xl border border-sky-200/80 dark:border-sky-500/20 bg-sky-50/55 dark:bg-sky-500/[0.06] p-3 space-y-2">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="text-[11.5px] font-extrabold uppercase tracking-wide text-sky-800 dark:text-sky-300">AS 11 — Complete 4-Block Summary</div>
                <span class="text-[10.5px] font-mono font-semibold text-sky-700/90 dark:text-sky-200/80">Blue · 5m skim</span>
              </div>
              <ol class="space-y-2 text-slate-700 dark:text-slate-200">
                <li>
                  <div class="font-bold text-slate-900 dark:text-white">1. Foreign Currency Transactions (Q. 4, 7, 8)</div>
                  <ul class="list-disc pl-4 mt-0.5 space-y-0.5">
                    <li><strong>Initial:</strong> Record at Spot Rate on transaction date.</li>
                    <li><strong>Year-end (BS date):</strong>
                      <ul class="list-disc pl-4 mt-0.5 space-y-0.5">
                        <li><strong>Monetary items</strong> (Debtors, Creditors, Loans, Cash/Bank) → restate at Closing Rate → Exchange diff to P&amp;L.</li>
                        <li><strong>Non-monetary @ Historical Cost</strong> (PPE, Share Capital — <strong>Q. 7</strong>) → stays at Historical Rate (no restatement).</li>
                        <li><strong>Non-monetary @ Fair Value / NRV</strong> (e.g., Inventory at NRV) → compare Cost × Purchase Rate vs. NRV × Closing Rate in INR (<strong>Branch Q. 43</strong>).</li>
                      </ul>
                    </li>
                    <li><strong>Settlement:</strong> Diff vs. booking/last BS rate → P&amp;L (<strong>Q. 4</strong>).</li>
                  </ul>
                </li>
                <li>
                  <div class="font-bold text-slate-900 dark:text-white">2. Foreign Operations — IFO vs. NIFO (Branch Q. 38, 41 + Jan'27 RTP Q. 3)</div>
                  <ul class="list-disc pl-4 mt-0.5 space-y-0.5">
                    <li><strong>IFO</strong> (extension of HO): PPE/Depn @ Historical, Monetary @ Closing, Inc/Exp @ Avg → Exch. diff to P&amp;L.</li>
                    <li><strong>NIFO</strong> (independent local ops): ALL Assets &amp; Liab (incl. PPE) @ Closing, Inc/Exp @ Avg → Exch. diff to <strong>FCTR (BS)</strong> until disposal.</li>
                  </ul>
                </li>
                <li>
                  <div class="font-bold text-slate-900 dark:text-white">3. Forward Exchange Contracts (Q. 13 vs. Q. 14 + Jan'27 RTP Q. 4)</div>
                  <ul class="list-disc pl-4 mt-0.5 space-y-0.5">
                    <li><strong>Hedging (Q. 13):</strong> Amortise (Forward Rate − Spot Rate) premium/discount over contract life; spot diff to P&amp;L.</li>
                    <li><strong>Speculation/Trading (Q. 14):</strong> Ignore premium; Mark-to-Market at closing forward rate directly to P&amp;L.</li>
                  </ul>
                </li>
                <li>
                  <div class="font-bold text-slate-900 dark:text-white">4. Para 46A Option — LT Foreign Currency Monetary Items (Q. 10, 12 + Jan'27 RTP Q. 13)</div>
                  <ul class="list-disc pl-4 mt-0.5 space-y-0.5">
                    <li><strong>Irrevocable</strong> (can't selectively opt in later).</li>
                    <li><strong>Depreciable asset loan:</strong> Capitalise FX diff (on <strong>both</strong> paid instalment &amp; closing loan — <strong>Q. 12</strong>) to PPE; depreciate prospectively.</li>
                    <li><strong>Other LT loans:</strong> Park in FCMITDA and amortise over remaining loan life.</li>
                  </ul>
                </li>
              </ol>
            </div>

          </div>
        </details>

      </div>
    </details>` : '';
  const autoListHtml = isAcToned ? `
    <div class="${CARD} px-3.5 py-2 text-[12px] leading-snug flex items-center justify-between gap-2">
      <span class="font-extrabold text-slate-900 dark:text-white">Autopilot</span>
      <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">AS 10 · AS 11 · AS 13 · Branch</span>
    </div>` : '';
  const presentationNoteHtml = isAcToned ? `
    <div class="${CARD} px-3.5 py-2 text-[12px] leading-snug text-slate-700 dark:text-slate-200">
      Even ICAI shows calc on BS face for simple additions &amp; <span class="font-mono font-semibold text-indigo-700 dark:text-indigo-300">(WN x)</span> ref (e.g. in Conso) — <span class="font-bold text-rose-700 dark:text-rose-300">don't do that in Sch III specific Qs.</span>
    </div>` : '';
  app.innerHTML = `<div class="space-y-4">
    ${switcherHtml}
    ${autoListHtml}
    <div class="${CARD} p-3.5 space-y-2">
      <div class="flex items-center justify-between gap-2 text-xs font-extrabold">
        <span class="text-slate-900 dark:text-white">${doneCount} / ${totalCount} ${key === 'quiz' ? 'done' : (acMode === 'triage' ? 'triaged' : (acMode === 'myadjs' ? 'reviewed' : 'read'))}</span>
        <span class="${MUTED}">${pct}%</span>
      </div>
      <div class="h-1.5 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
        <div class="h-full rounded-full bg-emerald-500 transition-all" style="width:${pct}%"></div>
      </div>
    </div>
    ${isAcToned ? `<div class="space-y-2">${asGuideHtml}${presentationNoteHtml}</div>` : ''}
    ${bodyHtml}
  </div>`;
  bindGo(app);
  app.querySelectorAll('[data-ac-mode]').forEach(btn => btn.addEventListener('click', () => {
    setAcStratMode(btn.dataset.acMode);
    renderBlock(app, key, subjectId, null);
  }));
  app.querySelectorAll('[data-row-check-strat]').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const id = btn.dataset.rowCheckStrat;
    toggleCheck(acMode === 'triage' ? `triage:${id}:_done` : (acMode === 'myadjs' ? `myadj:${id}:_done` : `strat:${id}:_done`));
    renderBlock(app, key, subjectId, null);
  }));
  app.querySelectorAll('[data-row-check-quiz]').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const qId = btn.dataset.rowCheckQuiz;
    const quiz = items.find(i => i.id === qId);
    if (!quiz) return;
    if (Array.isArray(quiz.hitlist)) {
      const storeKey = quiz.storageKey || `ca_inter_hitlist_${quiz.id}`;
      const saved = loadJSON(storeKey, {});
      const allDone = quiz.hitlist.length > 0 && quiz.hitlist.every(it => Boolean(saved[it.id]));
      const next = {};
      if (!allDone) quiz.hitlist.forEach(it => { next[it.id] = true; });
      saveJSON(storeKey, next);
      saveJSON(STORE_SCORES, { ...loadJSON(STORE_SCORES, {}), [quiz.id]: `${allDone ? 0 : quiz.hitlist.length}/${quiz.hitlist.length}` });
    } else {
      toggleCheck(`quiz:${qId}:_done`);
    }
    renderBlock(app, key, subjectId, null);
  }));
}

function quizRow(sub, quiz) {
  const last = loadJSON(STORE_SCORES, {})[quiz.id];
  const checked = isQuizDone(quiz);
  if (Array.isArray(quiz.hitlist)) {
    const storeKey = quiz.storageKey || `ca_inter_hitlist_${quiz.id}`;
    const saved = loadJSON(storeKey, {});
    const total = quiz.hitlist.length;
    const totalMins = quiz.hitlist.reduce((sum, item) => sum + (item.minutes || 0), 0);
    const done = quiz.hitlist.filter(item => Boolean(saved[item.id])).length;
    return checkableRow(`#/quiz/${sub.id}/${quiz.id}`, 'data-row-check-quiz', quiz.id, checked, esc(quiz.title),
      `${total} questions · ${totalMins} min · ${done}/${total} done`);
  }
  const checks = getChecks();
  const qIds = Array.isArray(quiz.blocks)
    ? quiz.blocks.flatMap(b => b.questions.map(q => `quiz:${quiz.id}:q:${q.id}`))
    : quiz.questions.map((_, i) => `quiz:${quiz.id}:q:${i}`);
  const qDone = qIds.filter(k => Boolean(checks[k])).length;
  const count = qIds.length;
  const blockText = Array.isArray(quiz.blocks) ? ` · ${quiz.blocks.length} blocks` : '';
  const doneText = qDone ? ` · ${qDone}/${count} checked` : '';
  return checkableRow(`#/quiz/${sub.id}/${quiz.id}`, 'data-row-check-quiz', quiz.id, checked, esc(quiz.title),
    `${count} question${count === 1 ? '' : 's'}${blockText}${doneText}${last ? ` · last score ${esc(last)}` : ''}`);
}

const CHAPTER_TONES = {
  pink: {
    block: 'bg-[#ff73e6] hover:bg-[#ff5ae0] border-[#d946be] text-slate-950 dark:bg-fuchsia-500/[0.16] dark:hover:bg-fuchsia-500/[0.25] dark:border-fuchsia-400/45 dark:border-l-4 dark:border-l-[#ff73e6] dark:text-fuchsia-50',
    chkOff: 'border-slate-900/50 bg-white/55 dark:border-fuchsia-300/60 dark:bg-fuchsia-950/50',
    pageBg: 'bg-fuchsia-100/55 dark:bg-slate-900/75 border-fuchsia-300/75 dark:border-fuchsia-400/18',
    groupBg: 'bg-fuchsia-200/65 dark:bg-fuchsia-500/[0.11] border-fuchsia-300/70 dark:border-fuchsia-400/18',
    groupText: 'text-fuchsia-900 dark:text-fuchsia-200',
    rowBg: 'bg-white/80 dark:bg-slate-950/55',
    rowBorder: 'border-fuchsia-200/75 dark:border-slate-800/80'
  },
  yellow: {
    block: 'bg-[#fff200] hover:bg-[#f2e500] border-[#cbbd00] text-slate-950 dark:bg-yellow-400/[0.14] dark:hover:bg-yellow-400/[0.23] dark:border-yellow-300/45 dark:border-l-4 dark:border-l-[#ffe600] dark:text-yellow-50',
    chkOff: 'border-slate-900/50 bg-white/60 dark:border-yellow-300/60 dark:bg-yellow-950/50',
    pageBg: 'bg-yellow-100/55 dark:bg-slate-900/75 border-yellow-300/80 dark:border-yellow-400/18',
    groupBg: 'bg-yellow-200/65 dark:bg-yellow-400/[0.10] border-yellow-300/75 dark:border-yellow-400/16',
    groupText: 'text-yellow-900 dark:text-yellow-200',
    rowBg: 'bg-white/80 dark:bg-slate-950/55',
    rowBorder: 'border-yellow-200/80 dark:border-slate-800/80'
  },
  orange: {
    block: 'bg-[#ffc000] hover:bg-[#edb300] border-[#c49200] text-slate-950 dark:bg-orange-500/[0.16] dark:hover:bg-orange-500/[0.25] dark:border-orange-400/45 dark:border-l-4 dark:border-l-[#ff9d00] dark:text-orange-50',
    chkOff: 'border-slate-900/50 bg-white/60 dark:border-orange-300/60 dark:bg-orange-950/50',
    pageBg: 'bg-orange-100/55 dark:bg-slate-900/75 border-orange-300/75 dark:border-orange-400/18',
    groupBg: 'bg-orange-200/65 dark:bg-orange-500/[0.11] border-orange-300/70 dark:border-orange-400/18',
    groupText: 'text-orange-900 dark:text-orange-200',
    rowBg: 'bg-white/80 dark:bg-slate-950/55',
    rowBorder: 'border-orange-200/80 dark:border-slate-800/80'
  },
  lime: {
    block: 'bg-[#92d050] hover:bg-[#84c241] border-[#6da335] text-slate-950 dark:bg-lime-400/[0.14] dark:hover:bg-lime-400/[0.23] dark:border-lime-400/45 dark:border-l-4 dark:border-l-[#92d050] dark:text-lime-50',
    chkOff: 'border-slate-900/50 bg-white/60 dark:border-lime-300/60 dark:bg-lime-950/50',
    pageBg: 'bg-lime-100/55 dark:bg-slate-900/75 border-lime-300/75 dark:border-lime-400/16',
    groupBg: 'bg-lime-200/65 dark:bg-lime-400/[0.10] border-lime-300/70 dark:border-lime-400/16',
    groupText: 'text-lime-900 dark:text-lime-200',
    rowBg: 'bg-white/80 dark:bg-slate-950/55',
    rowBorder: 'border-lime-200/80 dark:border-slate-800/80'
  },
  green: {
    block: 'bg-[#00b050] hover:bg-[#009c47] border-[#00823b] text-slate-950 dark:bg-emerald-500/[0.16] dark:hover:bg-emerald-500/[0.25] dark:border-emerald-400/45 dark:border-l-4 dark:border-l-[#00d060] dark:text-emerald-50',
    chkOff: 'border-slate-900/50 bg-white/55 dark:border-emerald-300/60 dark:bg-emerald-950/50',
    pageBg: 'bg-emerald-100/50 dark:bg-slate-900/75 border-emerald-300/75 dark:border-emerald-400/16',
    groupBg: 'bg-emerald-200/60 dark:bg-emerald-500/[0.10] border-emerald-300/70 dark:border-emerald-400/16',
    groupText: 'text-emerald-900 dark:text-emerald-200',
    rowBg: 'bg-white/80 dark:bg-slate-950/55',
    rowBorder: 'border-emerald-200/80 dark:border-slate-800/80'
  },
  blue: {
    block: 'bg-[#0070c0] hover:bg-[#0062a8] border-[#00528c] text-white dark:bg-sky-500/[0.18] dark:hover:bg-sky-500/[0.28] dark:border-sky-400/50 dark:border-l-4 dark:border-l-[#1e90ff] dark:text-sky-50',
    chkOff: 'border-white/75 bg-white/15 dark:border-sky-300/65 dark:bg-sky-950/50',
    pageBg: 'bg-sky-100/55 dark:bg-slate-900/75 border-sky-300/75 dark:border-sky-400/18',
    groupBg: 'bg-sky-200/65 dark:bg-sky-500/[0.11] border-sky-300/70 dark:border-sky-400/18',
    groupText: 'text-sky-900 dark:text-sky-200',
    rowBg: 'bg-white/80 dark:bg-slate-950/55',
    rowBorder: 'border-sky-200/80 dark:border-slate-800/80'
  }
};

const AC_STRAT_MODE_KEY = 'ca_inter_ac_strat_mode';
const MY_ADJS_CONFIG = {
  'ac-reconstruction-cheatsheet': {
    tabLabel: 'My Adjs',
    heading: 'My Exam-Eve Adjustments',
    subtitle: 'Your personal shortlist · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add adj',
    addMoreLabel: '+ Add another adjustment',
    formNewTitle: 'Add adjustment to watch before exam',
    formEditTitle: 'Edit adjustment',
    tagLabel: 'Adj # or short tag',
    tagPlaceholder: 'e.g. 10 or Director loan',
    notePlaceholder: 'Journal entry, trap, figure, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this adjustment.',
    emptyTitle: 'No adjustments saved yet',
    emptySub: 'Tap <strong>+ Add adj</strong> above to save tricky adjustments from your solved questions.'
  },
  'ac-amalgamation-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Gratuity Fund / WCR',
    notePlaceholder: 'Rule, ledger impact, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-as3-cfs-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Interim dividend base',
    notePlaceholder: 'Rule, ledger impact, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-schiii-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Related party loans',
    notePlaceholder: 'Classification rule, presentation trap, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-as17-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. 10% Materiality Test',
    notePlaceholder: 'Rule, threshold, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-as16-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Specific vs. General borrowings',
    notePlaceholder: 'Rule, formula, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-as19-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Finance Lease conditions',
    notePlaceholder: 'Rule, threshold, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-as10-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Demolition & Salvage',
    notePlaceholder: 'Rule, trap, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  },
  'ac-as13-cheatsheet': {
    tabLabel: 'My Learnings',
    heading: 'My Learnings',
    subtitle: 'Your personal key takeaways · Linked to LDR Triage & synced with your PIN',
    addLabel: '+ Add learning',
    addMoreLabel: '+ Add another learning',
    formNewTitle: 'Add learning to remember before exam',
    formEditTitle: 'Edit learning',
    tagLabel: 'Heading / topic tag',
    tagPlaceholder: 'e.g. Reclassification or Rights',
    notePlaceholder: 'Rule, column impact, or mistake to avoid...',
    emptyNoteHint: 'Tap Edit to write what you want to remember for this learning.',
    emptyTitle: 'No learnings saved yet',
    emptySub: 'Tap <strong>+ Add learning</strong> above to save key takeaways from your solved questions.'
  }
};
const MY_ADJS_CHAPTERS = new Set(Object.keys(MY_ADJS_CONFIG));
function getMyAdjsConfig(id) {
  return MY_ADJS_CONFIG[id] || MY_ADJS_CONFIG['ac-reconstruction-cheatsheet'];
}
const MY_ADJS_SEED = {
  'ac-reconstruction-cheatsheet': [
    {
      id: 'seed-q26-10',
      qRef: 'Q. 26',
      adj: '10',
      note: ''
    }
  ],
  'ac-amalgamation-cheatsheet': [
    {
      id: 'seed-q42-learnings',
      qRef: 'Q. 42',
      adj: '6 key learnings',
      note: [
        '1. Gratuity Fund / WCR: Transfer crystallised liability (₹35k) to Realisation A/c (Cr.) and excess provision/reserve (₹25k) to Equity Shareholders A/c (Cr.).',
        '2. Equity Shareholders A/c sign rule: Credit = payable to owners (Cap + Reserves + Realisation Profit); Debit = discharge (Shares + Cash), closing to ₹0.',
        '3. Retained & sale cash: All cash not taken over (₹60k op. cash + ₹55k asset sale) goes to Equity SH in addition to PC cash (₹1.80L + ₹60k + ₹55k = ₹2.95L).',
        '4. Pref SH premium/discount: Transfer any excess paid over Pref Capital (₹1.35L) to Realisation A/c (Dr.) so only Equity SH\'s net gain/loss flows to Equity SH A/c.',
        '5. Shares received in Selling Co.: Shares of Purchasing Co. are an Asset (Equity Shares in Foods Ltd. A/c, Dr.), never Share Capital — close it by crediting it to Equity SH A/c on distribution.',
        '6. Residual owner rule: Settle Preference SH for their fixed agreed amount first in every account (Realisation, Cash, Shares); transfer 100% of every remaining balance to Equity SH A/c to close all ledgers to ₹0.'
      ].join('\n\n')
    },
    {
      id: 'seed-q14-gw-cr-netting',
      qRef: 'Q. 14',
      adj: '2 key learnings',
      note: [
        '1. GW vs. Capital Reserve netting: When a new company amalgamates two previous companies, Goodwill and Capital Reserve arising from them are netted off.',
        '2. Eq shares count not given: If the number of equity shares to be given is not mentioned, use Net Assets Method (NAM).'
      ].join('\n\n')
    },
    {
      id: 'seed-q23-pref-sh-default',
      qRef: 'Q. 23',
      adj: 'Pref SH payment not given',
      note: 'If the amount paid to Preference SH is not given, assume par value. If there is a loss (shortfall), pay whatever is available to Preference SH first, and Equity SH get ₹0.'
    }
  ],
  'ac-as3-cfs-cheatsheet': [
    {
      id: 'seed-q27-interim-div',
      qRef: 'Q. 27',
      adj: '5 key learnings',
      highlightLines: ['3.', '4.', '5.'],
      note: [
        '1. Interim dividend base: Assume interim dividend is calculated on the closing capital balance unless otherwise specified.',
        '2. Short-term vs. Long-term: Refer to your notebook.',
        '3. Working Capital exclusions: NEVER put Provision for Tax, Dividend Payable, or Cash/Bank in Working Capital changes — they have already got their effect.',
        '4. Hidden adj — 9% interest on debentures & Adj (ii) IMP: Watch the hidden 9% debenture interest adjustment, and don\'t miss Adj (ii).',
        '5. Pre-acq dividend (Investment A/c): Watch the pre-acquisition dividend adjustment inside the Investment A/c.'
      ].join('\n\n')
    },
    {
      id: 'seed-cfs-general-rules',
      qRef: 'General',
      adj: '4 golden rules',
      highlightLines: ['4.'],
      note: [
        '1. When Reserves change — ask "Did it come out of P&L?": General Reserve ↑ normally (e.g., Q. 10, Q. 28) came out of P&L (P&L Dr. / To GR) → ADD back in PBT (just like dividend).',
        '2. Golden rule of Cash Flow Statement: Every Balance Sheet line gets used once and only once.',
        '3. Pref Shares vs. Debentures: 10% Preference Shares = Appropriation (not mandatory). 9% Debentures = Mandatory charge (debt).',
        '4. P&L Appropriation A/c format (IMP): Revise the format of the Profit & Loss Appropriation A/c carefully.'
      ].join('\n\n')
    }
  ],
  'ac-schiii-cheatsheet': [
    {
      id: 'seed-schiii-pnl-rules',
      qRef: 'P&L',
      adj: '6 key rules',
      highlightLines: ['3.', '5.'],
      note: [
        '1. Loss on sale of investments: Even if it is a loss, show under Other income in brackets ( ).',
        '2. Net closing stock (Change in inventories): Income → shown as negative ( ) in Expenses (and vice versa: net opening stock → positive expense).',
        '3. Consumables: Shown under Other expenses.',
        '4. Dealer aids (= free samples): Shown under Other expenses.',
        '5. Dividend paid is NOT an expense: Never show under P&L expenses — it is an appropriation of profit.',
        '6. Separate disclosure threshold: Disclose separately any item of income or expense exceeding 1% of revenue from operations OR ₹1,00,000, whichever is higher.'
      ].join('\n\n')
    },
    {
      id: 'seed-schiii-bs-class',
      qRef: 'BS',
      adj: 'Classification & order (7 rules)',
      note: [
        '1. Order of items: Arranged in the order of increasing liquidity in general.',
        '2. Loans from / to related parties: Long-term borrowings (from) / Long-term loans & advances (to).',
        '3. Current maturities of long-term borrowings: Shown under Short-term borrowings.',
        '4. PPE purchased on credit: Shown under Other long-term liabilities.',
        '5. PPE purchased (held for sale): Shown under Other current assets.',
        '6. Other current liabilities: Application money received due for refund, and unpaid matured loan.',
        '7. Provisions related to assets: Deduct directly from the asset, NOT presented in liabilities.'
      ].join('\n\n')
    },
    {
      id: 'seed-schiii-bs-notes',
      qRef: 'Notes',
      adj: 'Off-BS & Receivables (2 rules)',
      note: [
        '1. Contingent liabilities & commitments: NOT shown in the Balance Sheet — disclose in Notes to Accounts only.',
        '2. Trade Receivables — Bills Receivable: Show Bills Receivable — Less: Bills dishonoured.'
      ].join('\n\n')
    },
    {
      id: 'seed-schiii-cce-fd',
      qRef: 'Note 18',
      adj: 'Cash & Cash Equivalents & FD maturity',
      table: {
        headers: ['FD Maturity', 'CCE?', 'Where Shown'],
        rows: [
          ['< 3 months', 'Yes', 'Cash & Cash Equivalents (CCE)'],
          ['3–12 months', 'No (✗)', 'Current Investments / Other Bank Bal'],
          ['> 12 months', 'No (✗)', 'Non-Current Investments / Other Bank Bal (Non-Curr side)']
        ]
      },
      note: [
        '1. (a) Balance with Banks: With scheduled bank · With other than scheduled bank.',
        '2. (b) Cheques · (c) Cash in hand.',
        '3. (d) Earmarked Balances with Bank: e.g. unpaid dividend money kept in separate A/c.',
        '4. (e) Bank deposits > 12 months maturity: Disclosed separately (e.g. FD 2 yrs).'
      ].join('\n\n')
    },
    {
      id: 'seed-schiii-ppe-format',
      qRef: 'Format',
      adj: 'PPE Reconciliation (Gross & Net)',
      table: {
        headers: ['Particulars', 'Building', 'Land', 'Total'],
        boldRows: [0, 5],
        rows: [
          ['Gross Block', 'xx', 'xx', 'xx'],
          ['(−) Acc. Depn', '', '', ''],
          ['(+) Additions / Purchase', '', '', ''],
          ['(−) Disposals', '', '', ''],
          ['(+/−) Other Adj', '', '', ''],
          ['Net Block', '', '', '']
        ]
      },
      note: [
        '1. (a) PPE Classification: Land, Buildings, Plant & Equipment, Furniture & Fixtures, Vehicles, Office Equipment, Others (specify nature).',
        '2. (b) Reconciliation: Show a reconciliation of gross & net carrying amount for each class of PPE as above.',
        '3. (c) Loose Tools: Depn rate given → PPE · No depn rate → Inventory (mostly).'
      ].join('\n\n')
    },
    {
      id: 'seed-schiii-tr-ageing',
      qRef: 'Format',
      adj: 'Trade Receivables Ageing',
      table: {
        minWidth: 'min-w-[660px]',
        firstColWidth: 'w-[28%]',
        groupHeader: {
          label: 'Outstanding for following periods from due date of payment#',
          span: 5
        },
        headers: ['Particulars', 'Less than 6 months', '6 months – 1 year', '1–2 years', '2–3 years', 'More than 3 years', 'Total'],
        rows: [
          ['(i) Undisputed Trade Receivables – considered good', '', '', '', '', '', ''],
          ['(ii) Undisputed Trade Receivables – considered doubtful', '', '', '', '', '', ''],
          ['(iii) Disputed Trade Receivables – considered good', '', '', '', '', '', ''],
          ['(iv) Disputed Trade Receivables – considered doubtful', '', '', '', '', '', '']
        ]
      },
      note: [
        '1. Classification (i): (a) Secured, considered good · (b) Unsecured, considered good · (c) Doubtful.',
        '2. Allowance (ii): Allowance for bad and doubtful debts shall be disclosed under the relevant heads separately.',
        '3. Related parties / Directors (iii): Debts due by directors or other officers (severally or jointly with any other person), or by firms/private companies in which any director is a partner, director, or member, shall be separately stated.',
        '4. (b) ICAI module format (solved eg): Outstanding for less than 6m · Outstanding for more than 6m · Less: Provision for Bad debts (xx).',
        '# Where no due date of payment is specified, disclosure shall be given from the date of the transaction.'
      ].join('\n\n')
    },
    {
      id: 'seed-schiii-tp-ageing',
      qRef: 'Format',
      adj: 'Trade Payables Ageing (MSME)',
      table: {
        minWidth: 'min-w-[600px]',
        firstColWidth: 'w-[30%]',
        groupHeader: {
          label: 'Outstanding for following periods from due date of payment#',
          span: 4
        },
        headers: ['Particulars', 'Less than 1 year', '1–2 years', '2–3 years', 'More than 3 years', 'Total'],
        rows: [
          ['(i) MSME', '', '', '', '', ''],
          ['(ii) Others', '', '', '', '', ''],
          ['(iii) Disputed dues – MSME', '', '', '', '', ''],
          ['(iv) Disputed dues – Others', '', '', '', '', '']
        ]
      },
      note: '# Where no due date of payment is specified, disclosure shall be given from the date of the transaction.'
    }
  ],
  'ac-as17-cheatsheet': [
    {
      id: 'seed-as17-10pct-table',
      qRef: 'Step 1',
      adj: '10% Materiality Test',
      table: {
        headers: ['Test', 'Condition', 'Threshold'],
        rows: [
          [
            'Revenue Test',
            'Segment Revenue (External + Internal)',
            '≥ 10% of total revenue of all segments'
          ],
          [
            'Profit / Loss Test',
            'Case 1: All segments have profits — Segment profit ≥ 10% of total profit of all segments.\nCase 2: Some segments have profits & some have losses:\n1. Add profits of all profitable segments\n2. Add losses of all loss-making segments\n3. Take the greater absolute value of the two\n4. Segment with |profit/loss| ≥ 10% of this value is reportable\nSlide example: A 50 + B 30 = 80 · C (10) + D (40) = 50 → Take 80 × 10% = 8 → All 4 reportable.',
            '≥ 10% of total profit/loss (as per rule)'
          ],
          [
            'Asset Test',
            'Segment assets (exclude Deferred Tax Assets)',
            '≥ 10% of total assets of all segments'
          ]
        ]
      },
      note: [
        '1. OR Rule (Any 1 Test): The three 10% tests are OR conditions, not AND — if Segment A passes only one test (e.g. Revenue) and Segment B passes a different one (e.g. Assets), both A and B must still be reported.',
        '2. Second condition — 75% External Revenue rule: Total external revenue (outward sales etc.) of reportable segments must be at least 75% of total enterprise external revenue; else add more segments until ≥ 75% is covered.',
        '3. Key contrast: 10% Revenue test uses External + Inter-segment; 75% top-up uses External Revenue ONLY (and remember: exclude DTA from Segment Assets — Q. 10).',
        '4. Continuity & Comparative rule (no chain): If a segment was reportable last year by meeting the threshold limits (not merely carried forward from the year before that — no chain), keep reporting it this year even if it misses the limits. Conversely, if a segment becomes reportable this year by meeting the limits, present its previous-year figures as comparatives.'
      ].join('\n\n')
    },
    {
      id: 'seed-as17-result-format',
      qRef: 'Q. 17',
      adj: 'Segment result format',
      table: {
        headers: ['Segments', 'A (₹)', 'B (₹)', 'C (₹)', 'Total (₹)'],
        boldRows: [6, 13, 14],
        rows: [
          ['Directly attributed revenue', '', '', '', ''],
          ['Enterprise revenue (allocated on given basis)', '', '', '', ''],
          ['Revenue from transactions with other segments', '', '', '', ''],
          ['   Transaction from B', '', '—', '', ''],
          ['   Transaction from C', '', '', '—', ''],
          ['   Transaction from A', '—', '', '', ''],
          ['Total segment revenue as per AS 17 (A)', '', '', '', ''],
          ['Operating expenses', '', '', '', ''],
          ['Enterprise expenses (allocated on given basis)', '', '', '', ''],
          ['Expenses on transactions with other segments', '', '', '', ''],
          ['   Transaction from B', '', '—', '', ''],
          ['   Transaction from C', '', '', '—', ''],
          ['   Transaction from A', '—', '', '', ''],
          ['Total segment expenses as per AS 17 (B)', '', '', '', ''],
          ['Segment result (A − B)', '', '', '', '']
        ]
      },
      note: ''
    },
    {
      id: 'seed-as17-rev-exclusions',
      qRef: 'Exclusions',
      adj: 'Segment revenue excludes',
      note: [
        '1. Extraordinary items as defined under AS 5.',
        '2. Interest or dividend income, unless the segment is mainly financial in nature.',
        '3. Gains from investments or debt extinguishment, unless it\'s a financial segment.'
      ].join('\n\n')
    }
  ],
  'ac-as16-cheatsheet': [
    {
      id: 'seed-as16-borrowings-order',
      qRef: 'Rules',
      adj: '2 key learnings',
      note: [
        '1. Specific before general: First specific borrowings are used, and only then general borrowings.',
        '2. Single journal entry (Cost + Interest): Asset A/c Dr. → To Cash/Bank A/c (for Cost + Interest).'
      ].join('\n\n')
    },
    {
      id: 'seed-as16-qa-allocation-format',
      qRef: 'Format',
      adj: 'Interest allocation (Qualifying Asset vs. P&L)',
      table: {
        minWidth: 'min-w-[580px]',
        firstColWidth: 'w-[26%]',
        headers: [
          'Particulars',
          'Qualifying Asset',
          'Interest to be capitalized (₹)',
          'Interest to be charged to P&L A/c (₹)',
          'Working'
        ],
        boldRows: [2],
        rows: [
          ['', 'Yes / No', '', '', '[Total Int × (Fund / Total)]'],
          ['', '', '', '', ''],
          ['Total', '', '', '', '']
        ]
      },
      note: ''
    }
  ],
  'ac-as19-cheatsheet': [
    {
      id: 'seed-as19-finance-lease-test',
      qRef: 'Rule',
      adj: 'Finance Lease classification',
      note: '1. Major term OR PV of MLP vs. FMV: Even if ownership does NOT transfer, it is a Finance Lease if the lease covers the major part of the asset\'s economic life (major term) OR PV of MLP is substantially all / major part of Fair Value (FMV).'
    }
  ],
  'ac-as10-cheatsheet': [
    {
      id: 'seed-as10-8lines',
      qRef: 'AS 10',
      adj: 'Every Exam-Relevant Point in 8 Lines',
      note: [
        '1. Initial Cost: Purchase Price − Trade Disc − Recoverable GST/IGST + Non-refundable Duties + Directly Attributable Costs + PV of Dismantling Cost.',
        '2. Always Exclude (P&L): General admin overheads, inauguration, staff training, temporary relocation costs (Jan\'27 RTP Q. 12), pre-operating losses, internal profit on self-construction (Q. 12), deferred payment interest.',
        '3. Demolition & Salvage (Q. 11 + Jan\'27 RTP Q. 12): Add demolition cost, deduct net salvage (Trap: strip 5% GST from salvage × 100/105 first!).',
        '4. Exchange of Assets (Q. 7): With commercial substance → Fair Value of asset given up (gain/loss to P&L); Lacking commercial substance → Book Value given up ± cash (nil gain/loss).',
        '5. Component Replacement (Q. 18, Q. 24): Depreciate significant components separately; derecognise old component\'s BV on replacement (if unknown, discount replacement cost back & deduct past depn — Q. 24).',
        '6. Depn Start Date (Q. 37): Starts when asset is ready for intended use, NOT when production actually begins.',
        '7. Revaluation Rules (Jan\'27 RTP Q. 2): Upward after prior downward → credit P&L first (up to prior loss), excess to Revaluation Reserve; downward → debit Revaluation Reserve first, excess to P&L.',
        '8. Disposal of Revalued PPE (Q. 17): Book disposal gain/loss in P&L; transfer remaining Revaluation Surplus directly to Retained Earnings (never offset against P&L loss).'
      ].join('\n\n')
    }
  ],
  'ac-as13-cheatsheet': [
    {
      id: 'seed-as13-7lines',
      qRef: 'AS 13',
      adj: 'Every Exam-Relevant Point in 7 Lines',
      note: [
        '1. Valuation: Current = lower of Cost & Fair Value (individual/category-wise, never global); Long-Term = Cost (write down to P&L only for other-than-temporary decline — no 5-yr deferral, Q. 14).',
        '2. Investment Property (Sep\'26 RTP Q. 3): Accounted as a Long-Term Investment at Cost under AS 13 (never revalue to MV).',
        '3. Reclassification (Q. 8 + Sep\'26 RTP Q. 14): Current → LT = lower of Cost & FV on transfer date · LT → Current = lower of Cost & Carrying Amount (ignore Fair Value!).',
        '4. Fixed Income (FV | Int | Cost): Cum-int = deduct accrued interest to get Cost; Ex-int = pure Cost. Brokerage/stamp duty apply on ex-int price (+ buy, − sell). On conversion (Q. 31), credit accrued int to Int col & transfer Avg Cost to Equity A/c.',
        '5. Equity (FV | Div | Cost): Bonus = qty in FV col, ₹0 Cost. Pre-acq dividend (prior-FY div on newly bought shares) = credit Cost col; on opening shares = Div col (P&L).',
        '6. Rights Issue (Q. 26, 34): Subscribed = debit Cost col; Rights sold = credit P&L directly (Exception Q. 34: if bought cum-right & MV drops below cost, reduce Cost first, balance to P&L).',
        '7. Cost Formula on Sale: Weighted Average by default (use FIFO only when specified — Q. 15, 19).'
      ].join('\n\n')
    }
  ]
};
function normQKey(val) {
  return String(val || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
function hasMyAdjsTabFor(id) {
  return MY_ADJS_CHAPTERS.has(id);
}
const APPROACH_SEED = {
  'ac-schiii-cheatsheet': {
    bannerTitle: 'Golden Rule · Effects',
    bannerPrimary: 'Trial Balance (TB) has ONLY 1 effect.',
    bannerSecondary: 'Adjustments (outside TB) have 2 effects.',
    steps: [
      'P&L balance in Trial Balance = Opening balance (last year\'s). Add current year\'s profit from your Statement of P&L to it (under Reserves & Surplus).'
    ]
  }
};
function hasApproachTabFor(id) {
  return Object.prototype.hasOwnProperty.call(APPROACH_SEED, id);
}
function getAcStratMode() {
  try {
    const v = localStorage.getItem(AC_STRAT_MODE_KEY);
    if (v === 'triage' || v === 'myadjs' || v === 'approach') return v;
    return 'cheatsheet';
  } catch {
    return 'cheatsheet';
  }
}
function setAcStratMode(mode) {
  try {
    const clean = (mode === 'triage' || mode === 'myadjs' || mode === 'approach') ? mode : 'cheatsheet';
    localStorage.setItem(AC_STRAT_MODE_KEY, clean);
  } catch {}
}
function getMyAdjs(id) {
  const key = `__myadjs__:${id}`;
  const edits = getStrategyEdits();
  if (Object.prototype.hasOwnProperty.call(edits, key) && Array.isArray(edits[key])) {
    return cloneData(edits[key]);
  }
  return cloneData(MY_ADJS_SEED[id] || []);
}
function saveMyAdjs(id, list) {
  const key = `__myadjs__:${id}`;
  const edits = getStrategyEdits();
  edits[key] = cloneData(Array.isArray(list) ? list : []);
  saveJSON(STORE_STRAT_EDITS, edits);
}
function getMyAdjsCheckKeys(id) {
  return getMyAdjs(id).map(item => `myadj:${id}:${item.id}`);
}
function getTriageData(id) {
  const map = window.ACCOUNTS_TRIAGE || {};
  return map[id] || null;
}
function getTriageQuestions(id) {
  const t = getTriageData(id);
  if (!t || !Array.isArray(t.groups)) return [];
  const list = [];
  t.groups.forEach((g, gIdx) => {
    if (g.tier === 'skip') return;
    (g.items || []).forEach((item, iIdx) => {
      if (item && item.q) {
        list.push({
          q: item.q,
          key: normQKey(item.q),
          ref: item.ref || '',
          tier: g.tier,
          groupTitle: g.title || '',
          gIdx,
          iIdx,
          text: item.text || '',
          checkpoints: item.checkpoints || ''
        });
      }
    });
  });
  return list;
}
function findTriageQuestion(id, qRef) {
  const k = normQKey(qRef);
  if (!k) return null;
  return getTriageQuestions(id).find(item => item.key === k) || null;
}
function formatAdjHeading(adj) {
  const raw = String(adj || '').trim();
  if (!raw) return '';
  return /^\d+[a-z]?$/i.test(raw) ? `Adj ${raw}` : raw;
}
function getTriageCheckKeys(id) {
  const t = getTriageData(id);
  if (!t || !Array.isArray(t.groups)) return [];
  const keys = [];
  t.groups.forEach((g, gIdx) => {
    if (g.tier === 'skip') return;
    (g.items || []).forEach((_, iIdx) => keys.push(`triage:${id}:g:${gIdx}:${iIdx}`));
  });
  return keys;
}
function isTriageDone(id) {
  return isChecked(`triage:${id}:_done`);
}

function tintedStrategyRow(sub, s, mode = 'cheatsheet') {
  const tone = CHAPTER_TONES[s.tone];
  const isTriage = mode === 'triage';
  const isMyAdjs = mode === 'myadjs';
  const triageData = isTriage ? getTriageData(s.id) : null;
  const hasTriage = !isTriage || Boolean(triageData);
  const checked = isTriage ? isTriageDone(s.id) : (isMyAdjs ? isChecked(`myadj:${s.id}:_done`) : isStrategyDone(s));
  const innerKeys = isTriage ? getTriageCheckKeys(s.id) : (isMyAdjs ? getMyAdjsCheckKeys(s.id) : getStrategyCheckKeys(s));
  const checks = getChecks();
  const innerDone = innerKeys.filter(k => Boolean(checks[k])).length;
  const label = s.label || s.chapter || s.title;
  const metaText = isTriage
    ? (triageData ? (innerKeys.length ? `${innerDone}/${innerKeys.length}` : 'View') : '—')
    : (innerKeys.length ? `${innerDone}/${innerKeys.length}` : (isMyAdjs ? 'View' : ''));
  const chkCls = checked
    ? 'bg-emerald-600 border-emerald-700 text-white'
    : tone.chkOff;
  return `<div class="relative rounded-xl border px-3 py-2.5 flex items-center gap-3 active:scale-[0.995] transition ${tone.block} ${checked ? 'opacity-70' : (!hasTriage ? 'opacity-45' : '')}">
    ${hasTriage
      ? `<button type="button" data-row-check-strat="${esc(s.id)}" aria-label="${esc(checked ? 'Mark unread' : 'Mark done')}" aria-pressed="${checked ? 'true' : 'false'}" class="relative z-10 shrink-0 w-5 h-5 rounded-md border-2 inline-flex items-center justify-center transition cursor-pointer ${chkCls}">${checked ? checkSvg() : ''}</button>`
      : `<span class="shrink-0 w-5 h-5 rounded-md border border-dashed border-current opacity-35 inline-flex items-center justify-center"></span>`}
    <button type="button" data-go="#/strategies/${esc(sub.id)}/${esc(s.id)}" class="flex-1 min-w-0 flex items-center justify-between gap-2 text-left cursor-pointer before:content-[''] before:absolute before:inset-0 before:rounded-xl">
      <span class="text-[15px] font-bold tracking-tight leading-snug truncate ${checked ? 'line-through' : ''}">${esc(label)}</span>
      <span class="flex items-center gap-1.5 shrink-0">
        ${metaText ? `<span class="text-[11px] font-bold tabular-nums opacity-85">${esc(metaText)}</span>` : ''}
        <svg class="w-4 h-4 opacity-75 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
      </span>
    </button>
  </div>`;
}

function strategyRow(sub, s) {
  const checked = isStrategyDone(s);
  const innerKeys = getStrategyCheckKeys(s);
  const checks = getChecks();
  const innerDone = innerKeys.filter(k => Boolean(checks[k])).length;
  const secCount = s.sections && s.sections.length
    ? `${s.sections.length} section${s.sections.length === 1 ? '' : 's'} · ${s.sections.reduce((n, sec) => n + (sec.items ? sec.items.length : 0), 0)} points`
    : '';
  const csCount = s.cheatSheet && s.cheatSheet.length
    ? `${s.cheatSheet.length} groups · ${s.cheatSheet.reduce((n, g) => n + (g.rows ? g.rows.length : 0), 0)} adjustments`
    : '';
  const baseMeta = s.roadmap && s.roadmap.length
    ? `${s.roadmap.length} chapters${s.resourceOverview && s.resourceOverview.length ? ` · ${s.resourceOverview.length} resources` : ''}`
    : csCount || secCount || s.subtitle || 'Tap to view strategy';
  const progText = innerKeys.length ? ` · ${innerDone}/${innerKeys.length} read` : '';
  return checkableRow(`#/strategies/${sub.id}/${s.id}`, 'data-row-check-strat', s.id, checked, esc(s.title), esc(`${baseMeta}${progText}`));
}

function renderStrategy(app, sub, initial) {
  let editing = false;
  let confirmingReset = false;
  let confirmingClearChecks = false;
  let notice = '';
  let draft = null;
  let myAdjEditingId = null; // null | 'new' | entry.id
  let myAdjConfirmDelId = null;
  let myAdjDraft = null;
  let highlightTriageKey = null;

  const getCurrent = () => {
    const base = (window.STRATEGIES || []).find(x => x.id === initial.id) || initial;
    return getEffectiveStrategy(base);
  };

  const linesToList = (text) => String(text || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);

  const CELL = 'w-full block bg-transparent border-0 outline-none resize-none overflow-hidden text-[13px] leading-relaxed text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-indigo-50/70 dark:focus:bg-indigo-950/35 focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition-colors';

  const autoResize = (el) => {
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };

  const syncDraftFromDom = () => {
    if (!draft) return;
    const titleEl = document.getElementById('stratTitle');
    const subEl = document.getElementById('stratSub');
    if (titleEl) draft.title = titleEl.value;
    if (subEl) draft.subtitle = subEl.value;
    const princEl = document.getElementById('stratPrinciple');
    if (princEl) draft.principle = princEl.value;
    app.querySelectorAll('[data-rm-idx]').forEach((rowEl) => {
      const idx = Number(rowEl.dataset.rmIdx);
      if (!draft.roadmap || !draft.roadmap[idx]) return;
      draft.roadmap[idx].chapter = rowEl.querySelector('[data-rm-ch]').value;
      draft.roadmap[idx].steps = rowEl.querySelector('[data-rm-steps]').value.split(/\r?\n/);
      draft.roadmap[idx].note = rowEl.querySelector('[data-rm-note]').value;
    });
    app.querySelectorAll('[data-res-idx]').forEach((card) => {
      const idx = Number(card.dataset.resIdx);
      if (!draft.resourceOverview || !draft.resourceOverview[idx]) return;
      draft.resourceOverview[idx].name = card.querySelector('[data-res-name]').value;
      draft.resourceOverview[idx].detail = card.querySelector('[data-res-detail]').value;
    });
    app.querySelectorAll('[data-sec-idx]').forEach((secEl) => {
      const sIdx = Number(secEl.dataset.secIdx);
      if (!draft.sections || !draft.sections[sIdx]) return;
      const headEl = secEl.querySelector('[data-sec-head]');
      if (headEl) draft.sections[sIdx].heading = headEl.value;
      secEl.querySelectorAll('[data-sec-item-idx]').forEach((itemEl) => {
        const iIdx = Number(itemEl.dataset.secItemIdx);
        if (!draft.sections[sIdx].items || !draft.sections[sIdx].items[iIdx]) return;
        draft.sections[sIdx].items[iIdx].title = itemEl.querySelector('[data-sec-item-title]').value;
        draft.sections[sIdx].items[iIdx].body = itemEl.querySelector('[data-sec-item-body]').value;
        const subEl = itemEl.querySelector('[data-sec-item-sub]');
        if (subEl) draft.sections[sIdx].items[iIdx].subItems = subEl.value.split(/\r?\n/);
      });
    });
    ['plan', 'resources', 'examDay'].forEach((k) => {
      const el = document.getElementById(`strat_${k}`);
      if (el) draft[k] = el.value.split(/\r?\n/);
    });
  };

  const draw = () => {
    const current = getCurrent();
    const edited = isStrategyEdited(current.id);
    if (current.tone && CHAPTER_TONES[current.tone]) {
      document.documentElement.dataset.chapterTone = current.tone;
    } else {
      delete document.documentElement.dataset.chapterTone;
    }
    setHeader(current.title, `${sub.name}${current.chapter ? ` · ${current.chapter}` : ''}`, true);

    const hasTone = Boolean(current.tone && CHAPTER_TONES[current.tone]);
    const isAcChapter = sub.id === 'accounts' && hasTone;
    const hasMyAdjs = isAcChapter && hasMyAdjsTabFor(current.id);
    const hasApproach = isAcChapter && hasApproachTabFor(current.id);
    const myAdjsCfg = hasMyAdjs ? getMyAdjsConfig(current.id) : null;
    const rawMode = isAcChapter ? getAcStratMode() : 'cheatsheet';
    const activeTab = ((rawMode === 'myadjs' && !hasMyAdjs) || (rawMode === 'approach' && !hasApproach)) ? 'cheatsheet' : rawMode;
    const triageData = isAcChapter ? getTriageData(current.id) : null;
    const tabCount = 2 + (hasMyAdjs ? 1 : 0) + (hasApproach ? 1 : 0);
    const tabGridCls = tabCount === 4 ? 'grid-cols-4' : (tabCount === 3 ? 'grid-cols-3' : 'grid-cols-2');

    if (!editing) {
      const checks = getChecks();
      const innerKeys = activeTab === 'triage'
        ? getTriageCheckKeys(current.id)
        : (activeTab === 'myadjs' ? getMyAdjsCheckKeys(current.id) : (activeTab === 'approach' ? [] : getStrategyCheckKeys(current)));
      const innerDone = innerKeys.filter(k => Boolean(checks[k])).length;
      const pct = innerKeys.length ? Math.round((innerDone / innerKeys.length) * 100) : 0;
      const hasAnyChecks = innerDone > 0;
      const trackerCardCls = hasTone ? `${CARD} tone-surface` : CARD;
      const tabBtnCls = (on) => `${tabCount === 4 ? 'px-1.5 text-[11px] sm:text-xs sm:px-2.5' : 'px-2.5 text-xs'} py-1.5 rounded-lg font-extrabold transition cursor-pointer truncate ${on ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`;
      const tabSwitcherHtml = isAcChapter ? `
        <div class="grid ${tabGridCls} gap-1 p-1 rounded-xl tone-surface bg-stone-100/80 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-700/70" role="tablist" aria-label="Chapter view">
          <button type="button" data-ac-tab="cheatsheet" role="tab" aria-selected="${activeTab === 'cheatsheet' ? 'true' : 'false'}" class="${tabBtnCls(activeTab === 'cheatsheet')}">Cheat Sheet</button>
          <button type="button" data-ac-tab="triage" role="tab" aria-selected="${activeTab === 'triage' ? 'true' : 'false'}" class="${tabBtnCls(activeTab === 'triage')}">LDR Triage</button>
          ${hasMyAdjs ? `<button type="button" data-ac-tab="myadjs" role="tab" aria-selected="${activeTab === 'myadjs' ? 'true' : 'false'}" class="${tabBtnCls(activeTab === 'myadjs')}">${esc(myAdjsCfg.tabLabel)}</button>` : ''}
          ${hasApproach ? `<button type="button" data-ac-tab="approach" role="tab" aria-selected="${activeTab === 'approach' ? 'true' : 'false'}" class="${tabBtnCls(activeTab === 'approach')}">Approach</button>` : ''}
        </div>` : '';
      const clearPrefix = activeTab === 'triage'
        ? `triage:${current.id}:`
        : (activeTab === 'myadjs' ? `myadj:${current.id}:` : `strat:${current.id}:`);
      const bodyView = activeTab === 'triage'
        ? triageCard(current, triageData, checks)
        : (activeTab === 'myadjs'
          ? myAdjsCard(current, checks, {
              editingId: myAdjEditingId,
              confirmDelId: myAdjConfirmDelId,
              draft: myAdjDraft
            })
          : (activeTab === 'approach'
            ? approachCard(current)
            : strategyCard(current, checks)));

      if (activeTab === 'triage' && triageData) {
        setHeader(triageData.title, `${sub.name}${current.chapter ? ` · ${current.chapter}` : ''}`, true);
      } else if (activeTab === 'myadjs') {
        setHeader(`${current.title} — ${myAdjsCfg.tabLabel}`, `${sub.name}${current.chapter ? ` · ${current.chapter}` : ''}`, true);
      } else if (activeTab === 'approach') {
        setHeader(`${current.title} — Approach`, `${sub.name}${current.chapter ? ` · ${current.chapter}` : ''}`, true);
      }

      app.innerHTML = `<div class="space-y-3">
        ${tabSwitcherHtml}
        ${innerKeys.length ? `
        <div class="${trackerCardCls} px-3.5 py-2.5 space-y-2">
          <div class="flex items-center justify-between gap-2.5">
            <div class="${MUTED} font-semibold tabular-nums">${innerDone} / ${innerKeys.length} items checked</div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${hasAnyChecks && !confirmingClearChecks ? '<button type="button" id="stratClearChecksBtn" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-400 transition">Clear ticks</button>' : ''}
              ${hasAnyChecks && confirmingClearChecks ? '<span class="text-[11px] font-bold text-rose-600 dark:text-rose-400">Clear?</span><button type="button" id="stratClearChecksYes" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-rose-600 text-white hover:bg-rose-700 transition">Yes</button><button type="button" id="stratClearChecksNo" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-stone-200 dark:bg-slate-800 transition">No</button>' : ''}
            </div>
          </div>
          <div class="h-1.5 w-full rounded-full ${hasTone ? 'tone-track ' : ''}bg-stone-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-emerald-500 transition-all" style="width:${pct}%"></div></div>
        </div>` : ''}

        ${activeTab === 'cheatsheet' && (current.roadmap || current.sections || current.resourceOverview || current.plan || current.resources || current.examDay || typeof current.principle === 'string') ? `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            ${edited ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">Customized</span>' : `<span class="${MUTED}">Tap Edit to modify cells directly</span>`}
          </div>
          <div class="flex items-center gap-2">
            ${edited && !confirmingReset ? '<button type="button" id="stratResetBtn" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-400 transition">Reset</button>' : ''}
            ${edited && confirmingReset ? '<span class="text-xs font-semibold text-rose-600 dark:text-rose-400">Restore original?</span><button type="button" id="stratResetYes" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 transition">Yes</button><button type="button" id="stratResetNo" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-stone-200 dark:bg-slate-800">No</button>' : ''}
            <button type="button" id="stratEditBtn" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z"/></svg>
              Edit
            </button>
          </div>
        </div>` : ''}
        ${notice ? `<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">${esc(notice)}</div>` : ''}
        ${bodyView}
      </div>`;

      app.querySelectorAll('[data-ac-tab]').forEach(btn => btn.addEventListener('click', () => {
        setAcStratMode(btn.dataset.acTab);
        confirmingClearChecks = false;
        myAdjEditingId = null;
        myAdjConfirmDelId = null;
        myAdjDraft = null;
        notice = '';
        draw();
      }));

      if (activeTab === 'triage' && highlightTriageKey) {
        const keyToFocus = highlightTriageKey;
        highlightTriageKey = null;
        requestAnimationFrame(() => {
          const target = app.querySelector(`[data-triage-q="${CSS && CSS.escape ? CSS.escape(keyToFocus) : keyToFocus}"]`);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.add('ring-2', 'ring-indigo-500', 'ring-offset-2', 'dark:ring-offset-slate-900');
            setTimeout(() => {
              target.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2', 'dark:ring-offset-slate-900');
            }, 2200);
          }
        });
      }

      if (activeTab === 'myadjs') {
        const syncMyAdjForm = () => {
          const form = app.querySelector('[data-myadj-form]');
          if (!form || !myAdjDraft) return;
          const qSel = form.querySelector('#myAdjQSelect');
          const qCustom = form.querySelector('#myAdjQCustom');
          const adjEl = form.querySelector('#myAdjNum');
          const noteEl = form.querySelector('#myAdjNote');
          if (qSel) myAdjDraft.qMode = qSel.value;
          if (qCustom) myAdjDraft.qCustom = qCustom.value;
          if (adjEl) myAdjDraft.adj = adjEl.value;
          if (noteEl) myAdjDraft.note = noteEl.value;
        };
        const focusNoteArea = () => {
          const noteEl = app.querySelector('#myAdjNote');
          if (noteEl) {
            autoResize(noteEl);
            noteEl.addEventListener('input', () => autoResize(noteEl));
          }
        };
        focusNoteArea();

        const qSel = app.querySelector('#myAdjQSelect');
        const qCustomWrap = app.querySelector('#myAdjQCustomWrap');
        if (qSel && qCustomWrap) {
          qSel.addEventListener('change', () => {
            const isCustom = qSel.value === '__custom__';
            qCustomWrap.classList.toggle('hidden', !isCustom);
            if (isCustom) {
              const inp = qCustomWrap.querySelector('#myAdjQCustom');
              if (inp) inp.focus();
            }
          });
        }

        const openNew = () => {
          const tQs = getTriageQuestions(current.id);
          myAdjEditingId = 'new';
          myAdjConfirmDelId = null;
          myAdjDraft = {
            qMode: tQs[0] ? tQs[0].q : '__custom__',
            qCustom: '',
            adj: '',
            note: ''
          };
          notice = '';
          draw();
          const adjInp = app.querySelector('#myAdjNum');
          if (adjInp) adjInp.focus();
        };
        app.querySelectorAll('[data-myadj-add]').forEach(btn => btn.addEventListener('click', openNew));

        app.querySelectorAll('[data-myadj-jump]').forEach(btn => btn.addEventListener('click', () => {
          highlightTriageKey = normQKey(btn.dataset.myadjJump);
          setAcStratMode('triage');
          confirmingClearChecks = false;
          myAdjEditingId = null;
          myAdjConfirmDelId = null;
          myAdjDraft = null;
          draw();
        }));

        app.querySelectorAll('[data-myadj-edit]').forEach(btn => btn.addEventListener('click', () => {
          const id = btn.dataset.myadjEdit;
          const item = getMyAdjs(current.id).find(x => x.id === id);
          if (!item) return;
          const matched = findTriageQuestion(current.id, item.qRef);
          myAdjEditingId = id;
          myAdjConfirmDelId = null;
          myAdjDraft = {
            qMode: matched ? matched.q : '__custom__',
            qCustom: matched ? '' : (item.qRef || ''),
            adj: item.adj || '',
            note: item.note || ''
          };
          notice = '';
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
          const noteEl = app.querySelector('#myAdjNote');
          if (noteEl) noteEl.focus();
        }));

        const cancelBtn = app.querySelector('#myAdjCancelBtn');
        if (cancelBtn) cancelBtn.addEventListener('click', () => {
          myAdjEditingId = null;
          myAdjDraft = null;
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
        });

        const form = app.querySelector('[data-myadj-form]');
        if (form) form.addEventListener('submit', (e) => {
          e.preventDefault();
          syncMyAdjForm();
          const qRef = (myAdjDraft.qMode === '__custom__' ? myAdjDraft.qCustom : myAdjDraft.qMode).trim();
          const adj = String(myAdjDraft.adj || '').trim();
          const note = String(myAdjDraft.note || '').trim();
          if (!qRef && !adj && !note) {
            const adjInp = app.querySelector('#myAdjNum');
            if (adjInp) adjInp.focus();
            return;
          }
          const list = getMyAdjs(current.id);
          if (myAdjEditingId === 'new') {
            list.push({
              id: `ma-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
              qRef,
              adj,
              note
            });
          } else {
            const idx = list.findIndex(x => x.id === myAdjEditingId);
            if (idx !== -1) list[idx] = { ...list[idx], qRef, adj, note };
          }
          saveMyAdjs(current.id, list);
          myAdjEditingId = null;
          myAdjDraft = null;
          notice = '';
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
        });

        app.querySelectorAll('[data-myadj-move]').forEach(btn => btn.addEventListener('click', () => {
          const [dir, id] = btn.dataset.myadjMove.split(':');
          const list = getMyAdjs(current.id);
          const idx = list.findIndex(x => x.id === id);
          if (idx === -1) return;
          const target = dir === 'up' ? idx - 1 : idx + 1;
          if (target < 0 || target >= list.length) return;
          [list[idx], list[target]] = [list[target], list[idx]];
          saveMyAdjs(current.id, list);
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
        }));

        app.querySelectorAll('[data-myadj-del]').forEach(btn => btn.addEventListener('click', () => {
          myAdjConfirmDelId = btn.dataset.myadjDel;
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
        }));
        app.querySelectorAll('[data-myadj-del-no]').forEach(btn => btn.addEventListener('click', () => {
          myAdjConfirmDelId = null;
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
        }));
        app.querySelectorAll('[data-myadj-del-yes]').forEach(btn => btn.addEventListener('click', () => {
          const id = btn.dataset.myadjDelYes;
          const list = getMyAdjs(current.id).filter(x => x.id !== id);
          saveMyAdjs(current.id, list);
          const checksMap = getChecks();
          const ck = `myadj:${current.id}:${id}`;
          if (checksMap[ck]) {
            delete checksMap[ck];
            saveJSON(STORE_CHECKS, checksMap);
          }
          myAdjConfirmDelId = null;
          const y = window.scrollY;
          draw();
          window.scrollTo({ top: y, behavior: 'instant' });
        }));
      }

      app.querySelectorAll('details[data-pdf-preview]').forEach(det => det.addEventListener('toggle', () => {
        if (!det.open) return;
        const slot = det.querySelector('[data-pdf-slot]');
        if (!slot || slot.dataset.loaded) return;
        const url = det.dataset.pdfPreview;
        const title = det.dataset.pdfTitle || 'PDF Preview';
        slot.innerHTML = `<iframe src="${esc(url)}#view=FitH" title="${esc(title)}" class="w-full h-[70vh] min-h-[420px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white"></iframe>`;
        slot.dataset.loaded = '1';
      }));
      app.querySelectorAll('[data-strat-check]').forEach(btn => btn.addEventListener('click', () => {
        const y = window.scrollY;
        toggleCheck(btn.dataset.stratCheck);
        confirmingClearChecks = false;
        draw();
        window.scrollTo({ top: y, behavior: 'instant' });
      }));
      const clearBtn = document.getElementById('stratClearChecksBtn');
      if (clearBtn) clearBtn.addEventListener('click', () => { confirmingClearChecks = true; const y = window.scrollY; draw(); window.scrollTo({ top: y, behavior: 'instant' }); });
      const clearNo = document.getElementById('stratClearChecksNo');
      if (clearNo) clearNo.addEventListener('click', () => { confirmingClearChecks = false; const y = window.scrollY; draw(); window.scrollTo({ top: y, behavior: 'instant' }); });
      const clearYes = document.getElementById('stratClearChecksYes');
      if (clearYes) clearYes.addEventListener('click', () => {
        const y = window.scrollY;
        clearCheckPrefix(clearPrefix);
        confirmingClearChecks = false;
        draw();
        window.scrollTo({ top: y, behavior: 'instant' });
      });

      const editBtn = document.getElementById('stratEditBtn');
      if (editBtn) editBtn.addEventListener('click', () => {
        draft = cloneData(current);
        editing = true;
        confirmingReset = false;
        confirmingClearChecks = false;
        notice = '';
        draw();
      });
      const resetBtn = document.getElementById('stratResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', () => { confirmingReset = true; draw(); });
      const resetNo = document.getElementById('stratResetNo');
      if (resetNo) resetNo.addEventListener('click', () => { confirmingReset = false; draw(); });
      const resetYes = document.getElementById('stratResetYes');
      if (resetYes) resetYes.addEventListener('click', () => {
        resetStrategyEdit(current.id);
        confirmingReset = false;
        notice = 'Restored to the original roadmap.';
        draw();
      });
      return;
    }

    const roadmapRows = draft.roadmap || [];
    const resourceRows = draft.resourceOverview || [];
    const hasClassicList = (k) => Array.isArray(draft[k]);

    app.innerHTML = `<div class="space-y-3">
      <div class="sticky top-14 z-20 -mx-4 px-4 py-2 bg-stone-50/95 dark:bg-slate-950/95 backdrop-blur border-b border-stone-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <span class="text-xs font-bold text-slate-600 dark:text-slate-300">Tap any cell to edit · One step per line</span>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" id="stratCancelBtn" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900">Cancel</button>
          <button type="button" id="stratSaveBtn" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">Save</button>
        </div>
      </div>

      <article class="${CARD} p-4 space-y-4">
        <div class="rounded-lg overflow-hidden -mx-1">
          <input id="stratTitle" type="text" class="${CELL} px-1.5 py-0.5 text-base font-extrabold rounded-md" placeholder="Title" value="${esc(draft.title || '')}" />
          <input id="stratSub" type="text" class="${CELL} px-1.5 py-0.5 text-xs text-slate-500 dark:text-slate-400 rounded-md" placeholder="Subtitle" value="${esc(draft.subtitle || '')}" />
        </div>

        ${Array.isArray(draft.roadmap) ? `
        <div class="overflow-x-auto rounded-xl border border-indigo-300 dark:border-indigo-700/80">
          <table class="w-full border-collapse text-left text-[13px]">
            <thead class="bg-stone-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300">
              <tr>
                <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider w-[35%] sm:w-[34%] border-b border-r border-stone-200 dark:border-slate-700">Chapter</th>
                <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider border-b border-stone-200 dark:border-slate-700">Revision sequence &amp; resources</th>
                <th class="w-8 border-b border-stone-200 dark:border-slate-700" aria-label="Remove"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-slate-800">
              ${roadmapRows.map((row, idx) => `
                <tr data-rm-idx="${idx}" class="align-top">
                  <td class="p-0 border-r border-stone-200 dark:border-slate-800">
                    <textarea data-rm-ch rows="1" class="${CELL} px-3 py-2.5 font-bold leading-snug" placeholder="Chapter name">${esc(row.chapter || '')}</textarea>
                  </td>
                  <td class="p-0">
                    <textarea data-rm-steps rows="1" class="${CELL} px-3 pt-2.5 pb-1 text-slate-700 dark:text-slate-200" placeholder="One step per line">${esc((row.steps || []).join('\n'))}</textarea>
                    <input data-rm-note type="text" class="${CELL} px-3 pb-2 pt-0.5 text-[11px] italic text-slate-500 dark:text-slate-400" placeholder="Optional note…" value="${esc(row.note || '')}" />
                  </td>
                  <td class="p-1.5 text-center align-top">
                    <button type="button" data-rm-del="${idx}" class="w-6 h-6 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/40 text-sm font-bold leading-none transition" title="Delete row" aria-label="Delete row">×</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <button type="button" id="addChapterBtn" class="w-full py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-stone-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border-t border-stone-200 dark:border-slate-700 transition">+ Add row</button>
        </div>` : ''}

        ${Array.isArray(draft.resourceOverview) ? `
        <div class="space-y-2.5 pt-1">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">Resource Overview</h4>
            <button type="button" id="addResBtn" class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition">+ Add resource</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${resourceRows.map((r, idx) => `
              <div data-res-idx="${idx}" class="relative rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-stone-50 dark:bg-slate-800/50 overflow-hidden">
                <button type="button" data-res-del="${idx}" class="absolute top-1.5 right-1.5 w-6 h-6 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/40 text-sm font-bold leading-none transition z-10" title="Remove resource" aria-label="Remove resource">×</button>
                <input data-res-name type="text" class="${CELL} pl-3 pr-8 pt-2.5 pb-1 text-[13px] font-bold" placeholder="Resource name" value="${esc(r.name || '')}" />
                <textarea data-res-detail rows="1" class="${CELL} px-3 pb-2.5 pt-0.5 text-xs text-slate-600 dark:text-slate-300" placeholder="Chapters using this resource">${esc(r.detail || '')}</textarea>
              </div>
            `).join('')}
          </div>
        </div>` : ''}

        ${typeof draft.principle === 'string' ? `
        <div class="rounded-r-xl border-l-4 border-indigo-500 bg-stone-50 dark:bg-slate-800/60 overflow-hidden">
          <div class="px-3.5 pt-2.5 text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">${esc(draft.principleTitle || 'Revision principle')}</div>
          <textarea id="stratPrinciple" rows="1" class="${CELL} px-3.5 pt-1 pb-3 text-[13px] text-slate-700 dark:text-slate-200">${esc(draft.principle)}</textarea>
        </div>` : ''}

        ${Array.isArray(draft.sections) ? draft.sections.map((sec, sIdx) => `
        <div data-sec-idx="${sIdx}" class="space-y-2.5 pt-1">
          <div class="flex items-center justify-between gap-2 rounded-lg bg-stone-100 dark:bg-slate-800/80 border border-stone-200 dark:border-slate-700 overflow-hidden">
            <input data-sec-head type="text" class="${CELL} px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300" placeholder="Section heading" value="${esc(sec.heading || '')}" />
            <button type="button" data-sec-add-item="${sIdx}" class="shrink-0 mr-2 px-2.5 py-1 rounded-lg text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition">+ Add point</button>
          </div>
          <div class="space-y-2">
            ${(sec.items || []).map((item, iIdx) => `
              <div data-sec-item-idx="${iIdx}" class="relative rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-stone-50 dark:bg-slate-800/50 overflow-hidden">
                <button type="button" data-sec-del-item="${sIdx}:${iIdx}" class="absolute top-1.5 right-1.5 w-6 h-6 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/40 text-sm font-bold leading-none transition z-10" title="Delete point" aria-label="Delete point">×</button>
                <input data-sec-item-title type="text" class="${CELL} pl-3 pr-8 pt-2.5 pb-0.5 text-[13px] font-bold" placeholder="Point title" value="${esc(item.title || '')}" />
                <textarea data-sec-item-body rows="1" class="${CELL} px-3 py-0.5 text-[13px] text-slate-700 dark:text-slate-200" placeholder="Details">${esc(item.body || '')}</textarea>
                <textarea data-sec-item-sub rows="1" class="${CELL} px-3 pt-0.5 pb-2.5 text-xs text-slate-500 dark:text-slate-400" placeholder="Optional sub-bullets (one per line)">${esc((item.subItems || []).join('\n'))}</textarea>
              </div>
            `).join('')}
          </div>
        </div>`).join('') : ''}

        ${['plan', 'resources', 'examDay'].filter(hasClassicList).map(k => {
          const label = k === 'plan' ? 'How I will study' : k === 'resources' ? 'Resources' : 'Exam day';
          return `<div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-stone-50 dark:bg-slate-800/50 overflow-hidden">
            <label for="strat_${k}" class="block px-3 pt-2 text-xs font-bold text-indigo-700 dark:text-indigo-300">${label} (one per line)</label>
            <textarea id="strat_${k}" rows="2" class="${CELL} px-3 pt-1 pb-2.5">${esc((draft[k] || []).join('\n'))}</textarea>
          </div>`;
        }).join('')}
      </article>
    </div>`;

    app.querySelectorAll('textarea').forEach((ta) => {
      autoResize(ta);
      ta.addEventListener('input', () => autoResize(ta));
    });

    document.getElementById('stratCancelBtn').addEventListener('click', () => {
      editing = false;
      draft = null;
      draw();
    });

    document.getElementById('stratSaveBtn').addEventListener('click', () => {
      syncDraftFromDom();
      const cleaned = {
        title: (draft.title || '').trim() || current.title,
        subtitle: (draft.subtitle || '').trim()
      };
      if (Array.isArray(draft.roadmap)) {
        cleaned.roadmap = draft.roadmap
          .map(r => ({
            chapter: (r.chapter || '').trim(),
            steps: linesToList((r.steps || []).join('\n')),
            ...(r.note && r.note.trim() ? { note: r.note.trim() } : {})
          }))
          .filter(r => r.chapter || r.steps.length);
      }
      if (Array.isArray(draft.resourceOverview)) {
        cleaned.resourceOverview = draft.resourceOverview
          .map(r => ({ name: (r.name || '').trim(), detail: (r.detail || '').trim() }))
          .filter(r => r.name || r.detail);
      }
      if (Array.isArray(draft.sections)) {
        cleaned.sections = draft.sections
          .map(sec => ({
            heading: (sec.heading || '').trim(),
            ...(sec.tone ? { tone: sec.tone } : {}),
            items: (sec.items || [])
              .map(it => {
                const subItems = linesToList((it.subItems || []).join('\n'));
                return {
                  title: (it.title || '').trim(),
                  body: (it.body || '').trim(),
                  ...(subItems.length ? { subItems } : {})
                };
              })
              .filter(it => it.title || it.body || (it.subItems && it.subItems.length))
          }))
          .filter(sec => sec.heading || sec.items.length);
      }
      if (typeof draft.principle === 'string') cleaned.principle = draft.principle.trim();
      ['plan', 'resources', 'examDay'].forEach((k) => {
        if (Array.isArray(draft[k])) cleaned[k] = linesToList(draft[k].join('\n'));
      });
      saveStrategyEdit(current.id, cleaned);
      editing = false;
      draft = null;
      notice = 'Changes saved on this device.';
      draw();
    });

    const addChapterBtn = document.getElementById('addChapterBtn');
    if (addChapterBtn) addChapterBtn.addEventListener('click', () => {
      syncDraftFromDom();
      draft.roadmap.push({ chapter: '', steps: [], note: '' });
      const y = window.scrollY;
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
      const inputs = app.querySelectorAll('[data-rm-ch]');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });

    app.querySelectorAll('[data-rm-del]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.rmDel);
      syncDraftFromDom();
      const y = window.scrollY;
      draft.roadmap.splice(idx, 1);
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
    }));

    const addResBtn = document.getElementById('addResBtn');
    if (addResBtn) addResBtn.addEventListener('click', () => {
      syncDraftFromDom();
      draft.resourceOverview.push({ name: '', detail: '' });
      const y = window.scrollY;
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
      const inputs = app.querySelectorAll('[data-res-name]');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });

    app.querySelectorAll('[data-res-del]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.resDel);
      syncDraftFromDom();
      const y = window.scrollY;
      draft.resourceOverview.splice(idx, 1);
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
    }));

    app.querySelectorAll('[data-sec-add-item]').forEach(b => b.addEventListener('click', () => {
      const sIdx = Number(b.dataset.secAddItem);
      syncDraftFromDom();
      draft.sections[sIdx].items.push({ title: '', body: '', subItems: [] });
      const y = window.scrollY;
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
      const secEl = app.querySelector(`[data-sec-idx="${sIdx}"]`);
      if (secEl) {
        const inputs = secEl.querySelectorAll('[data-sec-item-title]');
        if (inputs.length) inputs[inputs.length - 1].focus();
      }
    }));

    app.querySelectorAll('[data-sec-del-item]').forEach(b => b.addEventListener('click', () => {
      const [sIdx, iIdx] = b.dataset.secDelItem.split(':').map(Number);
      syncDraftFromDom();
      const y = window.scrollY;
      draft.sections[sIdx].items.splice(iIdx, 1);
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
    }));
  };

  draw();
  window.scrollTo(0, 0);
}

function strategyCard(s, checks = getChecks()) {
  const part = (key, label, list) => list && list.length ? `<div class="space-y-2"><h4 class="text-xs font-bold text-indigo-700 dark:text-indigo-300">${label}</h4>
    <ul class="space-y-1.5 text-[13px] leading-relaxed">${list.map((x, idx) => {
      const ck = `strat:${s.id}:${key}:${idx}`;
      const done = Boolean(checks[ck]);
      return `<li class="flex items-start gap-2.5 rounded-xl border p-2.5 transition ${done ? 'border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/30 dark:bg-emerald-950/15' : 'border-stone-200 dark:border-slate-800 bg-stone-50/60 dark:bg-slate-800/30'}">
        <span class="pt-0.5 shrink-0">${checkBtnHtml('data-strat-check', ck, done, done ? 'Mark unread' : 'Mark read')}</span>
        <span class="min-w-0 flex-1 whitespace-pre-line ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}">${esc(x)}</span>
      </li>`;
    }).join('')}</ul></div>` : '';
  const roadmap = s.roadmap && s.roadmap.length ? `
    <div class="overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
      <table class="w-full border-collapse text-left text-[13px]">
        <thead class="bg-stone-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300">
          <tr>
            <th class="w-10 px-2.5 py-2.5 border-b border-stone-200 dark:border-slate-700 text-center" aria-label="Done">✓</th>
            <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider w-[35%] sm:w-[34%] border-b border-stone-200 dark:border-slate-700">Chapter</th>
            <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider border-b border-stone-200 dark:border-slate-700">Revision sequence &amp; resources</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-200 dark:divide-slate-800">
          ${s.roadmap.map((row, idx) => {
            const ck = `strat:${s.id}:rm:${idx}`;
            const done = Boolean(checks[ck]);
            return `
            <tr class="transition-colors ${done ? 'bg-emerald-50/35 dark:bg-emerald-950/20' : 'hover:bg-stone-50 dark:hover:bg-slate-800/40'}">
              <td class="px-2.5 py-2.5 align-top text-center">${checkBtnHtml('data-strat-check', ck, done, done ? `Mark ${row.chapter} unread` : `Mark ${row.chapter} done`)}</td>
              <td class="px-3 py-2.5 align-top font-bold leading-snug ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${esc(row.chapter)}</td>
              <td class="px-3 py-2.5 align-top leading-relaxed ${done ? 'text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}">
                <ol class="list-decimal pl-4 space-y-0.5">${row.steps.map(step => `<li class="${done ? 'line-through' : ''}">${esc(step)}</li>`).join('')}</ol>
                ${row.note ? `<p class="mt-1 text-[11px] italic text-slate-500 dark:text-slate-400">${esc(row.note)}</p>` : ''}
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>` : '';
  const overview = s.resourceOverview && s.resourceOverview.length ? `
    <div class="space-y-2.5 pt-1">
      <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">Resource Overview</h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${s.resourceOverview.map((r) => `
          <div class="rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/50 p-3">
            <div class="text-[13px] font-bold text-slate-900 dark:text-white">${esc(r.name)}</div>
            <p class="text-xs mt-1 leading-relaxed text-slate-600 dark:text-slate-300">${esc(r.detail)}</p>
          </div>`).join('')}
      </div>
    </div>` : '';
  const principle = s.principle ? `
    <div class="rounded-r-xl border-l-4 border-indigo-500 bg-stone-50 dark:bg-slate-800/60 px-3.5 py-3 text-[13px] leading-relaxed">
      <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 mb-1">${esc(s.principleTitle || 'Revision principle')}</div>
      <p class="text-slate-700 dark:text-slate-200">${esc(s.principle)}</p>
    </div>` : '';
  const sections = s.sections && s.sections.length ? s.sections.map((sec, sIdx) => {
    const isTeal = sec.tone === 'teal';
    const banner = isTeal
      ? 'bg-teal-50 dark:bg-teal-950/50 border-l-4 border-teal-600 text-teal-900 dark:text-teal-200'
      : 'bg-indigo-50 dark:bg-indigo-950/50 border-l-4 border-indigo-600 text-indigo-900 dark:text-indigo-200';
    const numTone = isTeal
      ? 'bg-teal-600 text-white'
      : 'bg-indigo-600 text-white';
    return `<section class="space-y-2.5 pt-1">
      <div class="rounded-r-xl px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide ${banner}">${esc(sec.heading)}</div>
      <ol class="space-y-2">
        ${(sec.items || []).map((item, idx) => {
          const ck = `strat:${s.id}:sec:${sIdx}:${idx}`;
          const done = Boolean(checks[ck]);
          return `
          <li class="rounded-xl border p-3 flex items-start gap-2.5 transition ${done ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/30 dark:bg-emerald-950/20' : 'border-stone-200 dark:border-slate-700/80 bg-stone-50/70 dark:bg-slate-800/40'}">
            <span class="pt-0.5 shrink-0">${checkBtnHtml('data-strat-check', ck, done, done ? 'Mark point unread' : 'Mark point read')}</span>
            <span class="shrink-0 w-5 h-5 mt-0.5 rounded-full text-[11px] font-extrabold inline-flex items-center justify-center ${done ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : numTone}">${idx + 1}</span>
            <div class="min-w-0 flex-1 space-y-1 text-[13px] leading-relaxed">
              <p class="${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}">
                ${item.title ? `<strong class="${done ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-white'}">${esc(item.title)}${item.body ? ':' : ''}</strong> ` : ''}${item.body ? esc(item.body) : ''}
              </p>
              ${item.subItems && item.subItems.length ? `<ul class="list-disc pl-4 space-y-1 pt-0.5 text-xs leading-relaxed ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}">
                ${item.subItems.map(subItem => `<li>${esc(subItem)}</li>`).join('')}
              </ul>` : ''}
            </div>
          </li>`;
        }).join('')}
      </ol>
    </section>`;
  }).join('') : '';
  const toneObj = s.tone && CHAPTER_TONES[s.tone] ? CHAPTER_TONES[s.tone] : null;
  const groupRowCls = toneObj
    ? `${toneObj.groupBg} border-y`
    : 'bg-indigo-50/80 dark:bg-indigo-950/40 border-y border-stone-200 dark:border-slate-700';
  const groupTextCls = toneObj ? toneObj.groupText : 'text-indigo-800 dark:text-indigo-300';
  const rowBorderCls = toneObj ? toneObj.rowBorder : 'border-stone-200/80 dark:border-slate-800';
  const rowBgCls = toneObj ? toneObj.rowBg : 'bg-white/75 dark:bg-slate-900/55';
  const formatQCell = (row, done) => {
    const qCls = done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-indigo-700 dark:text-indigo-300';
    const pgCls = done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400';
    const stripPg = (val) => String(val || '').trim().replace(/^pg\.?\s+/i, '').trim();
    const rawQ = String(row.q || '').trim();
    const rawPg = stripPg(row.pg);
    const hasInlinePg = /\(\d+(?:\.\d+)*(?:\s*[–-]\s*\d+(?:\.\d+)*)?\)/.test(rawQ);
    if (!hasInlinePg) {
      return `<div class="leading-snug"><span class="font-semibold ${qCls}">${esc(rawQ)}</span>${rawPg ? ` <span class="font-normal text-[10.5px] ${pgCls} whitespace-nowrap">(${esc(rawPg)})</span>` : ''}</div>`;
    }
    const parts = rawQ.split(/\s*·\s*/).flatMap((seg) => {
      const s = seg.trim();
      if (!s) return [];
      if (s.startsWith('[')) return [s];
      return s.split(/\s*,\s*(?=Q\.)/i).map(p => p.trim()).filter(Boolean);
    });
    const items = [];
    let usedRowPg = false;
    for (const part of parts) {
      const m = part.match(/^(.*?)\s*\((\d+(?:\.\d+)*(?:\s*[–-]\s*\d+(?:\.\d+)*)?)\)\s*$/);
      if (m) {
        items.push({ q: m[1].trim(), pg: m[2].trim(), note: false });
      } else if (/^\[/.test(part)) {
        items.push({ q: part, pg: '', note: true });
      } else {
        const usePg = (!usedRowPg && rawPg) ? rawPg : '';
        if (usePg) usedRowPg = true;
        items.push({ q: part, pg: usePg, note: false });
      }
    }
    if (!usedRowPg && rawPg) {
      items[items.length - 1].pg = items[items.length - 1].pg
        ? `${items[items.length - 1].pg}, ${rawPg}`
        : rawPg;
    }
    return items.map((it, idx) => `
      <div class="${idx > 0 ? 'mt-1 ' : ''}leading-snug">
        <span class="${it.note ? `font-normal text-[10.5px] ${pgCls}` : `font-semibold ${qCls}`}">${esc(it.q)}</span>${it.pg ? ` <span class="font-normal text-[10.5px] ${pgCls} whitespace-nowrap">(${esc(it.pg)})</span>` : ''}
      </div>`).join('');
  };
  const cheatSheet = s.cheatSheet && s.cheatSheet.length ? `
    <div class="overflow-x-auto rounded-xl border ${toneObj ? 'tone-table-wrap ' : ''}border-stone-200 dark:border-slate-700">
      <table class="w-full table-fixed text-left border-collapse text-[13px] min-w-[560px]">
        <thead>
          <tr class="${toneObj ? 'tone-thead ' : ''}bg-stone-100/95 dark:bg-slate-800 text-slate-900 dark:text-white">
            <th class="w-9 px-2 py-2.5 text-center text-[11px] font-bold border-b-2 border-slate-900 dark:border-slate-600">✓</th>
            <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider border-b-2 border-slate-900 dark:border-slate-600 w-[22%]">Adjustment</th>
            <th class="px-2 py-2.5 text-[11px] font-bold uppercase tracking-wider border-b-2 border-slate-900 dark:border-slate-600 w-[20%]">Q. No. (Pg)</th>
            <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider border-b-2 border-slate-900 dark:border-slate-600">Short Critical Note / Exam Trap</th>
          </tr>
        </thead>
        <tbody>
          ${s.cheatSheet.map((grp, gIdx) => `
            <tr class="${groupRowCls}">
              <td colspan="4" class="px-3 py-2 text-xs font-extrabold tracking-wide ${groupTextCls}">${esc(grp.group)}</td>
            </tr>
            ${(grp.rows || []).map((row, rIdx) => {
              const ck = `strat:${s.id}:cs:${gIdx}:${rIdx}`;
              const done = Boolean(checks[ck]);
              const noteFormatted = String(row.noteHtml || '')
                .replace(/class="cs-mono"/g, 'class="font-mono text-[12px] px-1 py-0.5 rounded bg-stone-100/90 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100"')
                .replace(/class="cs-trap"/g, 'class="font-bold text-rose-700 dark:text-rose-400"');
              return `
              <tr class="border-b ${rowBorderCls} align-top transition ${done ? 'bg-emerald-50/45 dark:bg-emerald-950/25' : rowBgCls}">
                <td class="px-2 py-2.5 text-center align-top">${checkBtnHtml('data-strat-check', ck, done, done ? `Mark ${row.adj} unread` : `Mark ${row.adj} done`)}</td>
                <td class="px-3 py-2.5 font-semibold leading-snug break-words ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${esc(row.adj)}</td>
                <td class="px-2 py-2.5 font-mono text-[11px] leading-snug break-words">${formatQCell(row, done)}</td>
                <td class="cs-note px-3 py-2.5 leading-relaxed break-words ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300'} [&_strong]:text-slate-900 dark:[&_strong]:text-white">${noteFormatted}</td>
              </tr>`;
            }).join('')}
          `).join('')}
        </tbody>
      </table>
    </div>` : '';
  const footnote = s.footnote ? `
    <div class="rounded-xl border ${rowBorderCls} bg-white/75 dark:bg-slate-900/45 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">${esc(s.footnote)}</div>` : '';
  const articleCls = toneObj
    ? `rounded-2xl border p-4 space-y-4 ${toneObj.pageBg}`
    : `${CARD} p-4 space-y-4`;
  const pdfCards = renderPdfAttachments(s, rowBorderCls);
  return `<article class="${articleCls}">
    <div>
      <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${esc(s.title)}</h3>
      ${s.subtitle ? `<p class="${MUTED} mt-0.5">${esc(s.subtitle)}</p>` : ''}
    </div>
    ${pdfCards}${roadmap}${cheatSheet}${overview}${principle}${sections}${footnote}
    ${part('plan', 'How I will study', s.plan)}${part('resources', 'Resources', s.resources)}${part('examDay', 'Exam day', s.examDay)}
  </article>`;
}

function renderPdfAttachments(s, rowBorderCls) {
  const list = s && Array.isArray(s.pdfs) ? s.pdfs : [];
  if (!list.length) return '';
  return `<div class="space-y-2">
    ${list.map(pdf => {
      const url = String(pdf.url || '');
      const title = String(pdf.title || 'Attached PDF');
      const dl = String(pdf.filename || 'notes.pdf');
      return `<div class="rounded-xl border ${rowBorderCls || 'border-stone-200 dark:border-slate-700'} bg-white/80 dark:bg-slate-900/60 p-3 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="shrink-0 w-9 h-9 rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300 flex items-center justify-center text-[10px] font-extrabold tracking-wide">PDF</span>
            <div class="min-w-0">
              <div class="text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white truncate">${esc(title)}</div>
              ${pdf.meta ? `<div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${esc(pdf.meta)}</div>` : ''}
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <a href="${esc(url)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition whitespace-nowrap">Open PDF</a>
            <a href="${esc(url)}" download="${esc(dl)}" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition whitespace-nowrap">Download</a>
          </div>
        </div>
        <details data-pdf-preview="${esc(url)}" data-pdf-title="${esc(title)}" class="group">
          <summary class="cursor-pointer select-none text-[11px] font-bold text-indigo-700 dark:text-indigo-300 hover:underline list-none inline-flex items-center gap-1">
            <span>Preview inside app</span>
            <svg class="w-3.5 h-3.5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div data-pdf-slot class="mt-2.5">
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Loading PDF preview…</p>
          </div>
          <p class="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1.5">On phones, tap <strong>Open PDF</strong> or <strong>Download</strong> above for smooth pinch-to-zoom across all pages.</p>
        </details>
      </div>`;
    }).join('')}
  </div>`;
}

const TRIAGE_TIER_STYLES = {
  write: {
    badge: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25',
    tag: 'WRITE',
    box: 'border-rose-200/80 dark:border-rose-500/20 bg-rose-50/45 dark:bg-rose-500/[0.05]'
  },
  drill: {
    badge: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
    tag: 'WN DRILL',
    box: 'border-amber-200/80 dark:border-amber-500/20 bg-amber-50/45 dark:bg-amber-500/[0.05]'
  },
  audit: {
    badge: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/25',
    tag: 'AUDIT',
    box: 'border-sky-200/80 dark:border-sky-500/20 bg-sky-50/40 dark:bg-sky-500/[0.04]'
  },
  skip: {
    badge: 'bg-stone-200/80 text-slate-600 border-stone-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    tag: 'SKIP',
    box: 'border-stone-200/80 dark:border-slate-800 bg-stone-100/60 dark:bg-slate-900/40'
  }
};

function triageCard(s, triage, checks) {
  const toneObj = s.tone && CHAPTER_TONES[s.tone] ? CHAPTER_TONES[s.tone] : null;
  const articleCls = toneObj
    ? `rounded-2xl border p-4 space-y-4 ${toneObj.pageBg}`
    : `${CARD} p-4 space-y-4`;
  if (!triage) {
    return `<article class="${articleCls}">
      <div class="text-center py-8 space-y-1.5">
        <div class="text-sm font-extrabold text-slate-900 dark:text-white">No LDR triage added for ${esc(s.label || s.chapter || s.title)} yet</div>
        <p class="${MUTED}">Switch to Cheat Sheet above to review this chapter.</p>
      </div>
    </article>`;
  }
  const rowBg = toneObj ? toneObj.rowBg : 'bg-white/80 dark:bg-slate-950/55';
  const rowBorder = toneObj ? toneObj.rowBorder : 'border-stone-200/80 dark:border-slate-800';
  const groupsHtml = (triage.groups || []).map((grp, gIdx) => {
    const st = TRIAGE_TIER_STYLES[grp.tier] || TRIAGE_TIER_STYLES.audit;
    const isSkip = grp.tier === 'skip';
    return `<section class="rounded-xl border p-3 space-y-2.5 ${st.box}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider border ${st.badge}">${st.tag}</span>
          <h4 class="text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white">${esc(grp.title)}</h4>
        </div>
        ${grp.subtitle ? `<span class="text-[11px] font-medium text-slate-500 dark:text-slate-400">${esc(grp.subtitle)}</span>` : ''}
      </div>
      <div class="space-y-2">
        ${(grp.items || []).map((item, iIdx) => {
          const ck = `triage:${s.id}:g:${gIdx}:${iIdx}`;
          const done = !isSkip && Boolean(checks[ck]);
          return `<div ${item.q ? `data-triage-q="${esc(normQKey(item.q))}"` : ''} class="rounded-lg border px-3 py-2.5 flex items-start gap-2.5 transition ${done ? 'border-emerald-300/70 dark:border-emerald-700/60 bg-emerald-50/45 dark:bg-emerald-950/20' : `${rowBorder} ${rowBg}`}">
            ${isSkip ? '' : `<span class="pt-0.5 shrink-0">${checkBtnHtml('data-strat-check', ck, done, done ? `Mark ${item.q || 'item'} unread` : `Mark ${item.q || 'item'} done`)}</span>`}
            <div class="min-w-0 flex-1 space-y-1">
              ${(item.q || item.ref || item.label) ? `
                <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  ${item.q ? `<span class="text-[13px] font-extrabold ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${esc(item.q)}</span>` : ''}
                  ${item.ref ? `<span class="font-mono text-[11px] font-semibold ${done ? 'text-slate-400 dark:text-slate-500' : 'text-indigo-700 dark:text-indigo-300'}">${esc(item.ref)}</span>` : ''}
                  ${item.label ? `<span class="text-[11px] font-bold ${done ? 'text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}">— ${esc(item.label)}</span>` : ''}
                </div>` : ''}
              <p class="text-[13px] leading-relaxed ${done ? 'line-through text-slate-400 dark:text-slate-500' : (isSkip ? 'text-slate-600 dark:text-slate-300' : 'text-slate-700 dark:text-slate-200')}">${esc(item.text)}</p>
              ${item.checkpoints ? `
                <div class="mt-1 rounded-md border border-stone-200/80 dark:border-slate-700/80 bg-stone-50/90 dark:bg-slate-900/80 px-2.5 py-1.5 text-[11.5px] font-mono leading-snug ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}">
                  <span class="font-sans text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1.5">Checkpoints:</span>${esc(item.checkpoints)}
                </div>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>
      ${grp.note ? `<div class="rounded-lg border border-dashed border-stone-300 dark:border-slate-700 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">${esc(grp.note)}</div>` : ''}
    </section>`;
  }).join('');
  const bonus = triage.bonusNote ? `
    <div class="rounded-xl border border-amber-200/90 dark:border-amber-500/25 bg-amber-50/75 dark:bg-amber-950/25 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200">${esc(triage.bonusNote)}</div>` : '';
  const pdfCards = renderPdfAttachments(s, rowBorder);
  return `<article class="${articleCls}">
    <div>
      <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${esc(triage.title)}</h3>
      ${triage.meta ? `<p class="${MUTED} mt-0.5">${esc(triage.meta)}</p>` : ''}
    </div>
    ${pdfCards}${groupsHtml}
    ${bonus}
  </article>`;
}

function myAdjsEditorForm(s, draft, triageQuestions, isNew) {
  const cfg = getMyAdjsConfig(s.id);
  const rowBorder = s.tone && CHAPTER_TONES[s.tone] ? CHAPTER_TONES[s.tone].rowBorder : 'border-stone-200 dark:border-slate-700';
  const isCustom = !triageQuestions.length || draft.qMode === '__custom__';
  return `<form data-myadj-form class="rounded-xl border-2 border-indigo-400/70 dark:border-indigo-500/60 bg-white dark:bg-slate-900 p-3.5 space-y-3">
    <div class="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">${esc(isNew ? cfg.formNewTitle : cfg.formEditTitle)}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <div class="space-y-1">
        <label for="myAdjQSelect" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">Question (links to LDR Triage)</label>
        <select id="myAdjQSelect" class="w-full rounded-lg border ${rowBorder} bg-stone-50 dark:bg-slate-950 px-2.5 py-2 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
          ${triageQuestions.map(tq => `<option value="${esc(tq.q)}" ${draft.qMode === tq.q ? 'selected' : ''}>${esc(tq.q)}${tq.ref ? ` — ${esc(tq.ref)}` : ''}</option>`).join('')}
          <option value="__custom__" ${isCustom ? 'selected' : ''}>Other / Custom question</option>
        </select>
      </div>
      <div class="space-y-1">
        <label for="myAdjNum" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">${esc(cfg.tagLabel)}</label>
        <input id="myAdjNum" type="text" value="${esc(draft.adj || '')}" placeholder="${esc(cfg.tagPlaceholder)}" class="w-full rounded-lg border ${rowBorder} bg-stone-50 dark:bg-slate-950 px-2.5 py-2 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>
    </div>
    <div id="myAdjQCustomWrap" class="${isCustom ? '' : 'hidden'} space-y-1">
      <label for="myAdjQCustom" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">Custom question label</label>
      <input id="myAdjQCustom" type="text" value="${esc(draft.qCustom || '')}" placeholder="e.g. Q. 14 or RTP Jan'27" class="w-full rounded-lg border ${rowBorder} bg-stone-50 dark:bg-slate-950 px-2.5 py-2 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </div>
    <div class="space-y-1">
      <label for="myAdjNote" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300">What to check before exam (optional)</label>
      <textarea id="myAdjNote" rows="3" placeholder="${esc(cfg.notePlaceholder)}" class="w-full rounded-lg border ${rowBorder} bg-stone-50 dark:bg-slate-950 px-2.5 py-2 text-[13px] leading-relaxed text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none overflow-hidden">${esc(draft.note || '')}</textarea>
    </div>
    <div class="flex items-center justify-end gap-2 pt-0.5">
      <button type="button" id="myAdjCancelBtn" class="px-3 py-1.5 rounded-lg text-xs font-bold border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 transition">Cancel</button>
      <button type="submit" class="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">Save</button>
    </div>
  </form>`;
}

function approachCard(s) {
  const data = APPROACH_SEED[s.id];
  if (!data) return emptyCard('No approach notes yet', 'Send steps to add here.');
  const toneObj = s.tone && CHAPTER_TONES[s.tone];
  const cardCls = toneObj ? `${CARD} tone-surface` : CARD;
  return `<div class="space-y-3">
    <div class="rounded-2xl border-2 border-amber-400 dark:border-amber-400/60 border-l-[6px] border-l-amber-500 dark:border-l-amber-400 bg-amber-100/95 dark:bg-amber-400/15 px-4 py-3.5 shadow-sm space-y-1">
      <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">${esc(data.bannerTitle)}</div>
      <div class="text-[15px] sm:text-base font-extrabold leading-snug text-amber-950 dark:text-amber-50">${esc(data.bannerPrimary)}</div>
      <div class="text-[15px] sm:text-base font-extrabold leading-snug text-amber-950 dark:text-amber-50">${esc(data.bannerSecondary)}</div>
    </div>
    ${data.steps && data.steps.length ? `<div class="${cardCls} p-4 space-y-2.5">${data.steps.map((st, idx) => `
      <div class="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
        <span class="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center">${idx + 1}</span>
        <span class="whitespace-pre-line">${esc(st)}</span>
      </div>`).join('')}</div>` : ''}
  </div>`;
}

function myAdjsCard(s, checks, ui) {
  const cfg = getMyAdjsConfig(s.id);
  const toneObj = s.tone && CHAPTER_TONES[s.tone] ? CHAPTER_TONES[s.tone] : null;
  const articleCls = toneObj
    ? `rounded-2xl border p-4 space-y-4 ${toneObj.pageBg}`
    : `${CARD} p-4 space-y-4`;
  const rowBg = toneObj ? toneObj.rowBg : 'bg-white/80 dark:bg-slate-950/55';
  const rowBorder = toneObj ? toneObj.rowBorder : 'border-stone-200/80 dark:border-slate-800';
  const list = getMyAdjs(s.id);
  const triageQuestions = getTriageQuestions(s.id);
  const editingId = ui && ui.editingId;
  const confirmDelId = ui && ui.confirmDelId;
  const draft = ui && ui.draft;

  const listHtml = list.map((item, idx) => {
    if (editingId === item.id && draft) {
      return myAdjsEditorForm(s, draft, triageQuestions, false);
    }
    const ck = `myadj:${s.id}:${item.id}`;
    const done = Boolean(checks[ck]);
    const linked = findTriageQuestion(s.id, item.qRef);
    const tierStyle = linked ? (TRIAGE_TIER_STYLES[linked.tier] || TRIAGE_TIER_STYLES.audit) : null;
    const adjHeading = formatAdjHeading(item.adj);
    const isConfirmDel = confirmDelId === item.id;
    return `<div class="rounded-xl border px-3 py-3 transition space-y-2 ${done ? 'border-emerald-300/70 dark:border-emerald-700/60 bg-emerald-50/45 dark:bg-emerald-950/20' : `${rowBorder} ${rowBg}`}">
      <div class="flex items-start gap-2.5">
        <span class="pt-0.5 shrink-0">${checkBtnHtml('data-strat-check', ck, done, done ? 'Mark unread' : 'Mark revised')}</span>
        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
            ${item.qRef ? `<span class="text-sm font-extrabold ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${esc(item.qRef)}</span>` : ''}
            ${adjHeading ? `<span class="text-xs font-bold px-2 py-0.5 rounded-md border ${done ? 'border-stone-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 line-through' : 'border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'}">${esc(adjHeading)}</span>` : ''}
            ${tierStyle ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider border ${tierStyle.badge}">${tierStyle.tag}</span>` : ''}
          </div>
          ${linked ? `
            <button type="button" data-myadj-jump="${esc(linked.q)}" class="inline-flex items-center gap-1 text-left text-[11.5px] font-mono font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer">
              <span>${esc(linked.q)}${linked.ref ? ` · ${esc(linked.ref)}` : ''}</span>
              <span class="font-sans text-[10.5px] font-bold opacity-85">↗ Triage</span>
            </button>` : ''}
          ${item.table && Array.isArray(item.table.headers) && Array.isArray(item.table.rows) ? (() => {
            const colCount = item.table.headers.length;
            const gh = item.table.groupHeader;
            const isWideFmt = colCount >= 4;
            const boldSet = new Set(Array.isArray(item.table.boldRows) ? item.table.boldRows : []);
            const minWCls = item.table.minWidth || 'min-w-[460px]';
            const firstW = item.table.firstColWidth || (isWideFmt ? 'w-[44%]' : 'w-[22%]');
            const thCls = (hi) => isWideFmt
              ? (hi === 0 ? firstW : 'text-center')
              : (hi === 0 ? firstW : (hi === 2 ? 'w-[24%]' : ''));
            const cellBdr = gh ? 'border-r border-stone-200/90 dark:border-slate-700/80 last:border-r-0' : '';
            const theadHtml = gh
              ? `<tr>
                  <th rowspan="2" class="${firstW} px-2.5 py-2 text-[10.5px] font-extrabold uppercase tracking-wider border-b-2 border-slate-900 dark:border-slate-600 align-bottom ${cellBdr}">${esc(item.table.headers[0])}</th>
                  <th colspan="${gh.span}" class="px-2.5 py-1.5 text-[10.5px] font-extrabold tracking-wide text-center border-b border-slate-400/70 dark:border-slate-600 ${cellBdr}">${esc(gh.label)}</th>
                  <th rowspan="2" class="w-[11%] px-2 py-2 text-[10.5px] font-extrabold uppercase tracking-wider text-center border-b-2 border-slate-900 dark:border-slate-600 align-bottom">${esc(item.table.headers[colCount - 1])}</th>
                </tr>
                <tr>
                  ${item.table.headers.slice(1, 1 + gh.span).map(h => `<th class="px-2 py-1.5 text-[10px] font-bold text-center border-b-2 border-slate-900 dark:border-slate-600 align-top leading-tight ${cellBdr}">${esc(h)}</th>`).join('')}
                </tr>`
              : `<tr>
                  ${item.table.headers.map((h, hi) => `<th class="${thCls(hi)} px-2.5 py-2 text-[10.5px] font-extrabold uppercase tracking-wider border-b-2 border-slate-900 dark:border-slate-600">${esc(h)}</th>`).join('')}
                </tr>`;
            return `
            <div class="overflow-x-auto rounded-lg border ${toneObj ? 'tone-table-wrap ' : ''}border-stone-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/80 ${done ? 'opacity-50' : ''}">
              <table class="w-full table-fixed ${minWCls} border-collapse text-left text-[12px]">
                <thead class="${toneObj ? 'tone-thead ' : ''}bg-stone-100/95 dark:bg-slate-800 text-slate-900 dark:text-white">
                  ${theadHtml}
                </thead>
                <tbody class="divide-y divide-stone-200/80 dark:divide-slate-800">
                  ${item.table.rows.map((cells, rIdx) => {
                    const isBoldRow = boldSet.has(rIdx);
                    return `
                    <tr class="align-top ${isBoldRow ? 'bg-stone-100/75 dark:bg-slate-800/60 font-bold' : ''}">
                      ${cells.map((c, ci) => `<td class="px-2.5 py-2 whitespace-pre-line leading-relaxed ${cellBdr} ${isWideFmt && ci > 0 ? 'text-center text-slate-400 dark:text-slate-500' : ''} ${(ci === 0 || isBoldRow) ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}">${esc(c)}</td>`).join('')}
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>`;
          })() : ''}
          ${(() => {
            if (!item.note) return item.table ? '' : `<p class="text-xs italic text-slate-400 dark:text-slate-500">${esc(cfg.emptyNoteHint)}</p>`;
            if (done) return `<p class="text-[13px] leading-relaxed whitespace-pre-line line-through text-slate-400 dark:text-slate-500">${esc(item.note)}</p>`;
            const hlPrefixes = Array.isArray(item.highlightLines) ? item.highlightLines.filter(Boolean) : [];
            const fmtLead = (txt, strongCls) => esc(txt).replace(/^(\d+\.\s+[^:\n]{1,90}:)/gm, `<strong class="font-bold ${strongCls}">$1</strong>`);
            if (!hlPrefixes.length) {
              return `<p class="text-[13px] leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-200">${fmtLead(item.note, 'text-slate-900 dark:text-white')}</p>`;
            }
            const blocks = String(item.note).split(/\n\n+/).map(blk => {
              const trimmed = blk.trim();
              const isHl = hlPrefixes.some(p => trimmed.startsWith(p));
              if (isHl) {
                return `<div class="rounded-lg border border-amber-300 dark:border-amber-400/50 border-l-4 border-l-amber-500 dark:border-l-amber-400 bg-amber-100/90 dark:bg-amber-400/15 px-2.5 py-2 text-slate-950 dark:text-amber-50 font-semibold whitespace-pre-line">${fmtLead(blk, 'text-amber-950 dark:text-amber-200')}</div>`;
              }
              return `<p class="whitespace-pre-line text-slate-700 dark:text-slate-200">${fmtLead(blk, 'text-slate-900 dark:text-white')}</p>`;
            }).join('');
            return `<div class="space-y-2 text-[13px] leading-relaxed">${blocks}</div>`;
          })()}
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-end gap-1 pt-1 border-t border-stone-200/60 dark:border-slate-800/70">
        ${isConfirmDel ? `
          <span class="text-[11px] font-bold text-rose-600 dark:text-rose-400 mr-1">Remove?</span>
          <button type="button" data-myadj-del-yes="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-rose-600 text-white hover:bg-rose-700 transition">Yes</button>
          <button type="button" data-myadj-del-no class="px-2 py-1 rounded-lg text-[11px] font-bold bg-stone-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 transition">No</button>
        ` : `
          <button type="button" data-myadj-move="up:${esc(item.id)}" ${idx === 0 ? 'disabled' : ''} aria-label="Move up" class="w-7 h-7 rounded-lg text-xs font-bold border ${rowBorder} bg-white/70 dark:bg-slate-900/70 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 transition">↑</button>
          <button type="button" data-myadj-move="down:${esc(item.id)}" ${idx === list.length - 1 ? 'disabled' : ''} aria-label="Move down" class="w-7 h-7 rounded-lg text-xs font-bold border ${rowBorder} bg-white/70 dark:bg-slate-900/70 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 transition">↓</button>
          <button type="button" data-myadj-edit="${esc(item.id)}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${rowBorder} bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition">Edit</button>
          <button type="button" data-myadj-del="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition">Delete</button>
        `}
      </div>
    </div>`;
  }).join('');

  return `<article class="${articleCls}">
    <div class="flex flex-wrap items-start justify-between gap-2.5">
      <div class="min-w-0">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${esc(cfg.heading)}</h3>
        <p class="${MUTED} mt-0.5">${esc(cfg.subtitle)}</p>
      </div>
      ${editingId === 'new' ? '' : `<button type="button" data-myadj-add class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition cursor-pointer">${esc(cfg.addLabel)}</button>`}
    </div>
    ${editingId === 'new' && draft ? myAdjsEditorForm(s, draft, triageQuestions, true) : ''}
    ${list.length
      ? `<div class="space-y-2.5">${listHtml}</div>`
      : (editingId === 'new' ? '' : `<div class="rounded-xl border border-dashed ${rowBorder} py-8 px-4 text-center space-y-2">
          <p class="text-sm font-bold text-slate-700 dark:text-slate-200">${esc(cfg.emptyTitle)}</p>
          <p class="${MUTED}">${cfg.emptySub}</p>
        </div>`)}
    ${list.length && editingId !== 'new' ? `
      <button type="button" data-myadj-add class="w-full py-2.5 rounded-xl border border-dashed ${rowBorder} text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 hover:bg-white/60 dark:hover:bg-slate-900/50 transition cursor-pointer">${esc(cfg.addMoreLabel)}</button>` : ''}
  </article>`;
}

function renderBlockQuiz(app, sub, quiz) {
  setHeader(quiz.title, `${sub.name}${quiz.chapter ? ` · ${quiz.chapter}` : ''}`, true);
  const draftKey = `ca_inter_quiz_draft_${quiz.id}`;
  const draft = loadJSON(draftKey, {});
  const totalQuestions = quiz.blocks.reduce((sum, b) => sum + b.questions.length, 0);
  const blockScores = {};
  const checkedBlocks = {};

  const normStr = s => String(s || '').toLowerCase().replace(/[,₹%\s]/g, '');
  const parseNum = s => {
    const c = String(s || '').toLowerCase().replace(/[,₹%\s-]/g, '');
    if (c === '') return NaN;
    if (c.endsWith('cr')) return parseFloat(c) * 10000000;
    if (c.endsWith('l')) return parseFloat(c) * 100000;
    if (c.endsWith('k')) return parseFloat(c) * 1000;
    return parseFloat(c);
  };
  const checkField = (f, raw) => {
    if (f.type === 'select') return raw === f.expect;
    if (f.type === 'date') {
      const d = normStr(raw);
      return d.includes(f.day) && f.months.some(m => d.includes(m)) && d.includes(f.year);
    }
    const val = parseNum(raw);
    if (Number.isNaN(val)) return false;
    return typeof f.tol === 'number' ? Math.abs(val - f.expect) <= f.tol : val === f.expect;
  };
  const saveDraft = () => saveJSON(draftKey, draft);
  const updateTotalBadge = () => {
    const anyChecked = Object.keys(checkedBlocks).length > 0;
    const total = Object.values(blockScores).reduce((a, b) => a + b, 0);
    const el = document.getElementById('bqTotalScore');
    if (el) el.textContent = anyChecked ? `Total: ${total} / ${totalQuestions}` : `Total: — / ${totalQuestions}`;
    if (Object.keys(checkedBlocks).length === quiz.blocks.length) {
      saveJSON(STORE_SCORES, { ...loadJSON(STORE_SCORES, {}), [quiz.id]: `${total}/${totalQuestions}` });
    }
  };
  const FIELD_CLS = 'w-full px-3 py-2 text-[13px] rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500';

  const quizWholeKey = `quiz:${quiz.id}:_done`;
  const checksNow = getChecks();
  const wholeDoneNow = Boolean(checksNow[quizWholeKey]);
  const allQKeys = quiz.blocks.flatMap(b => b.questions.map(q => `quiz:${quiz.id}:q:${q.id}`));
  const qDoneCountNow = allQKeys.filter(k => Boolean(checksNow[k])).length;

  app.innerHTML = `<div class="space-y-4">
    ${quiz.subtitle ? `<div class="rounded-2xl bg-indigo-600 text-white p-4 space-y-1">
      <div class="text-sm font-extrabold">${esc(quiz.title)}</div>
      <p class="text-xs text-indigo-100 leading-relaxed">${esc(quiz.subtitle)}</p>
    </div>` : ''}

    <div id="bqWholeBar" class="${CARD} p-3.5 flex flex-wrap items-center justify-between gap-2.5 ${wholeDoneNow ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/25 dark:bg-emerald-950/15' : ''}">
      <div class="flex items-center gap-2.5 min-w-0">
        ${checkBtnHtml('data-bq-check', quizWholeKey, wholeDoneNow, wholeDoneNow ? 'Mark quiz not done' : 'Mark entire quiz done', 'w-6 h-6 rounded-lg')}
        <div class="min-w-0">
          <div id="bqWholeLabel" class="text-xs sm:text-[13px] font-extrabold ${wholeDoneNow ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'}">${wholeDoneNow ? 'Quiz marked done' : 'Mark entire quiz done'}</div>
          <div id="bqCheckedMeta" class="${MUTED}">${qDoneCountNow} / ${totalQuestions} questions checked</div>
        </div>
      </div>
    </div>

    <div class="sticky top-14 z-20 -mx-4 px-4 py-2.5 bg-stone-50/95 dark:bg-slate-950/95 backdrop-blur border-b border-stone-200 dark:border-slate-800 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${quiz.blocks.map(b => `<button type="button" data-jump="blk-${esc(b.id)}" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition">${esc(b.pill || b.title)}</button>`).join('')}
        </div>
        <span id="bqTotalScore" class="shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">Total: — / ${totalQuestions}</span>
      </div>
    </div>

    ${quiz.blocks.map((b, bi) => {
      const blkKey = `quiz:${quiz.id}:blk:${b.id}`;
      const blkDone = Boolean(checksNow[blkKey]);
      return `
      <section id="blk-${esc(b.id)}" class="${CARD} scroll-mt-32 overflow-hidden ${blkDone ? 'border-emerald-300 dark:border-emerald-800' : ''}">
        <div class="px-4 py-3 ${blkDone ? 'bg-emerald-50/50 dark:bg-emerald-950/30' : 'bg-stone-50 dark:bg-slate-800/70'} border-b border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 transition-colors">
          <div class="flex items-start gap-2.5 min-w-0">
            <span class="pt-0.5 shrink-0">${checkBtnHtml('data-bq-check', blkKey, blkDone, blkDone ? 'Mark block not done' : 'Mark block done')}</span>
            <div class="min-w-0">
              <h3 data-bq-blk-title class="text-sm font-extrabold ${blkDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${esc(b.title)}</h3>
              ${b.subtitle ? `<p class="${MUTED} mt-0.5">${esc(b.subtitle)}</p>` : ''}
            </div>
          </div>
          <span id="sc-${esc(b.id)}" class="shrink-0 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">0 / ${b.questions.length}</span>
        </div>

        ${b.pointers && b.pointers.length ? `
        <details class="mx-4 mt-3 rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/30 px-3.5 py-2.5">
          <summary class="cursor-pointer text-xs font-extrabold text-amber-800 dark:text-amber-300 select-none">▸ Quick Revision Key Pointers (tap to expand/hide)</summary>
          <ul class="mt-2 list-disc pl-4 space-y-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100/90">
            ${b.pointers.map(p => `<li>${esc(p)}</li>`).join('')}
          </ul>
        </details>` : ''}

        <div class="p-4 space-y-3">
          ${b.questions.map(q => {
            const qKey = `quiz:${quiz.id}:q:${q.id}`;
            const qDone = Boolean(checksNow[qKey]);
            return `
            <div id="bq-card-${esc(q.id)}" class="rounded-xl border border-stone-200 dark:border-slate-800 ${qDone ? 'bg-emerald-50/25 dark:bg-emerald-950/15' : 'bg-white dark:bg-slate-900/60'} p-3.5 space-y-2.5 transition-colors">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="inline-flex items-center justify-center min-w-[26px] h-5 px-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold">${esc(q.num)}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">${esc(q.tag)}</span>
                  ${q.trap ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full badge-trap">★ Trap</span>' : ''}
                </div>
                ${checkBtnHtml('data-bq-check', qKey, qDone, qDone ? 'Mark question not done' : 'Mark question done')}
              </div>
              <p class="text-[13px] ${qDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-100'} whitespace-pre-line leading-relaxed" data-bq-qtext>${esc(q.q)}</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${q.fields.map(f => f.type === 'select' ? `
                  <div>
                    <label for="f-${esc(f.key)}" class="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">${esc(f.label)}</label>
                    <select id="f-${esc(f.key)}" data-bq-key="${esc(f.key)}" class="${FIELD_CLS}">
                      <option value="">— Select —</option>
                      ${f.options.map(o => `<option value="${esc(o.value)}" ${draft[f.key] === o.value ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
                    </select>
                  </div>` : `
                  <div>
                    <label for="f-${esc(f.key)}" class="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">${esc(f.label)}</label>
                    <input id="f-${esc(f.key)}" data-bq-key="${esc(f.key)}" type="text" placeholder="${esc(f.placeholder || '')}" value="${esc(draft[f.key] || '')}" class="${FIELD_CLS}" />
                  </div>`).join('')}
              </div>
              <div id="bq-fb-${esc(q.id)}" class="hidden rounded-lg border px-3 py-2 text-xs leading-relaxed"></div>
            </div>`;
          }).join('')}
        </div>

        <div class="px-4 pb-4 flex flex-wrap items-center gap-2">
          <button type="button" data-check-blk="${bi}" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">Check Block ${bi + 1}</button>
          <button type="button" data-reset-blk="${bi}" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 transition">Reset Block ${bi + 1}</button>
        </div>
      </section>`;
    }).join('')}

    <div class="${CARD} p-4 flex flex-wrap items-center justify-center gap-2.5">
      <button type="button" id="bqCheckAll" class="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white hover:bg-indigo-700 transition">Check All ${quiz.blocks.length} Blocks (${totalQuestions} Qs)</button>
      <button type="button" id="bqResetAll" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 transition">Reset Entire Quiz</button>
    </div>
  </div>`;

  const checkBlock = (bi) => {
    const b = quiz.blocks[bi];
    let score = 0;
    b.questions.forEach(q => {
      const ok = q.fields.every(f => {
        const el = document.getElementById(`f-${f.key}`);
        return checkField(f, el ? el.value : '');
      });
      if (ok) score++;
      const card = document.getElementById(`bq-card-${q.id}`);
      const fb = document.getElementById(`bq-fb-${q.id}`);
      card.classList.remove('border-stone-200', 'dark:border-slate-800', 'border-emerald-500', 'border-rose-500', 'bg-emerald-50/25', 'dark:bg-emerald-950/20', 'bg-rose-50/25', 'dark:bg-rose-950/20');
      if (ok) card.classList.add('border-emerald-500', 'bg-emerald-50/25', 'dark:bg-emerald-950/20');
      else card.classList.add('border-rose-500', 'bg-rose-50/25', 'dark:bg-rose-950/20');
      fb.className = `rounded-lg border px-3 py-2 text-xs leading-relaxed ${ok ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200' : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'}`;
      fb.innerHTML = `<strong>${ok ? 'Correct!' : 'Fix this:'}</strong> ${esc(q.explain)}`;
    });
    blockScores[b.id] = score;
    checkedBlocks[b.id] = true;
    const scEl = document.getElementById(`sc-${b.id}`);
    if (scEl) scEl.textContent = `${score} / ${b.questions.length}`;
    updateTotalBadge();
  };

  const resetBlock = (bi) => {
    const b = quiz.blocks[bi];
    b.questions.forEach(q => {
      q.fields.forEach(f => {
        delete draft[f.key];
        const el = document.getElementById(`f-${f.key}`);
        if (el) el.value = '';
      });
      const card = document.getElementById(`bq-card-${q.id}`);
      const fb = document.getElementById(`bq-fb-${q.id}`);
      card.classList.remove('border-emerald-500', 'border-rose-500', 'bg-emerald-50/25', 'dark:bg-emerald-950/20', 'bg-rose-50/25', 'dark:bg-rose-950/20');
      card.classList.add('border-stone-200', 'dark:border-slate-800');
      fb.className = 'hidden rounded-lg border px-3 py-2 text-xs leading-relaxed';
      fb.innerHTML = '';
    });
    delete blockScores[b.id];
    delete checkedBlocks[b.id];
    saveDraft();
    const scEl = document.getElementById(`sc-${b.id}`);
    if (scEl) scEl.textContent = `0 / ${b.questions.length}`;
    updateTotalBadge();
  };

  app.querySelectorAll('[data-bq-check]').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.bqCheck;
    const nowDone = toggleCheck(key);
    btn.setAttribute('aria-pressed', nowDone ? 'true' : 'false');
    btn.innerHTML = nowDone ? checkSvg() : '';
    btn.className = `shrink-0 ${key === quizWholeKey ? 'w-6 h-6 rounded-lg' : 'w-5 h-5 rounded-md'} border-2 inline-flex items-center justify-center transition cursor-pointer ${nowDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-stone-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-500 text-transparent'}`;
    if (key === quizWholeKey) {
      const bar = document.getElementById('bqWholeBar');
      const lbl = document.getElementById('bqWholeLabel');
      if (bar) bar.className = `${CARD} p-3.5 flex flex-wrap items-center justify-between gap-2.5 ${nowDone ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/25 dark:bg-emerald-950/15' : ''}`;
      if (lbl) {
        lbl.textContent = nowDone ? 'Quiz marked done' : 'Mark entire quiz done';
        lbl.className = `text-xs sm:text-[13px] font-extrabold ${nowDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'}`;
      }
    } else if (key.includes(':blk:')) {
      const sec = btn.closest('section');
      const hdr = sec && sec.firstElementChild;
      const titleEl = sec && sec.querySelector('[data-bq-blk-title]');
      if (sec) sec.classList.toggle('border-emerald-300', nowDone);
      if (sec) sec.classList.toggle('dark:border-emerald-800', nowDone);
      if (hdr) {
        hdr.classList.toggle('bg-emerald-50/50', nowDone);
        hdr.classList.toggle('dark:bg-emerald-950/30', nowDone);
        hdr.classList.toggle('bg-stone-50', !nowDone);
        hdr.classList.toggle('dark:bg-slate-800/70', !nowDone);
      }
      if (titleEl) {
        titleEl.classList.toggle('line-through', nowDone);
        titleEl.classList.toggle('text-slate-400', nowDone);
        titleEl.classList.toggle('dark:text-slate-500', nowDone);
        titleEl.classList.toggle('text-slate-900', !nowDone);
        titleEl.classList.toggle('dark:text-white', !nowDone);
      }
    } else {
      const card = btn.closest('[id^="bq-card-"]');
      const qText = card && card.querySelector('[data-bq-qtext]');
      if (card) {
        card.classList.toggle('bg-emerald-50/25', nowDone);
        card.classList.toggle('dark:bg-emerald-950/15', nowDone);
        card.classList.toggle('bg-white', !nowDone);
        card.classList.toggle('dark:bg-slate-900/60', !nowDone);
      }
      if (qText) {
        qText.classList.toggle('line-through', nowDone);
        qText.classList.toggle('text-slate-400', nowDone);
        qText.classList.toggle('dark:text-slate-500', nowDone);
        qText.classList.toggle('text-slate-900', !nowDone);
        qText.classList.toggle('dark:text-slate-100', !nowDone);
      }
      const latest = getChecks();
      const cnt = allQKeys.filter(k => Boolean(latest[k])).length;
      const metaEl = document.getElementById('bqCheckedMeta');
      if (metaEl) metaEl.textContent = `${cnt} / ${totalQuestions} questions checked`;
    }
  }));
  app.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.jump);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  app.querySelectorAll('[data-bq-key]').forEach(el => {
    const onSave = () => {
      if (el.value) draft[el.dataset.bqKey] = el.value;
      else delete draft[el.dataset.bqKey];
      saveDraft();
    };
    el.addEventListener('input', onSave);
    el.addEventListener('change', onSave);
  });
  app.querySelectorAll('[data-check-blk]').forEach(btn => btn.addEventListener('click', () => checkBlock(Number(btn.dataset.checkBlk))));
  app.querySelectorAll('[data-reset-blk]').forEach(btn => btn.addEventListener('click', () => resetBlock(Number(btn.dataset.resetBlk))));
  document.getElementById('bqCheckAll').addEventListener('click', () => quiz.blocks.forEach((_, i) => checkBlock(i)));
  document.getElementById('bqResetAll').addEventListener('click', () => quiz.blocks.forEach((_, i) => resetBlock(i)));
  window.scrollTo(0, 0);
}

function renderHitlistQuiz(app, sub, quiz) {
  setHeader(quiz.title, `${sub.name}${quiz.chapter ? ` · ${quiz.chapter}` : ''}`, true);
  const storeKey = quiz.storageKey || `ca_inter_hitlist_${quiz.id}`;
  const items = quiz.hitlist || [];
  const state = loadJSON(storeKey, {});
  const coreItems = items.filter(x => x.category === 'core');
  const bonusItems = items.filter(x => x.category === 'bonus');
  let activeFilter = 'all';
  let confirmingReset = false;

  const badgeTone = {
    src: 'bg-stone-100 text-slate-600 border-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    write: 'badge-trap border border-rose-200 dark:border-rose-800/70',
    audit: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
    bonus: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70',
    amber: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70'
  };

  const renderTable = (t) => {
    const rightCols = new Set(t.rightCols || []);
    const align = (i) => rightCols.has(i) ? 'text-right tabular-nums whitespace-nowrap' : 'text-left';
    return `<div class="overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
      <table class="w-full border-collapse text-xs">
        <thead class="bg-stone-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200">
          <tr>${(t.headers || []).map((h, i) => `<th class="px-2.5 py-2 font-bold border-b border-stone-200 dark:border-slate-700 ${align(i)}">${esc(h)}</th>`).join('')}</tr>
        </thead>
        <tbody class="divide-y divide-stone-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
          ${(t.rows || []).map(row => `<tr>${row.map((cell, i) => `<td class="px-2.5 py-1.5 align-top text-slate-700 dark:text-slate-200 ${align(i)}">${esc(cell)}</td>`).join('')}</tr>`).join('')}
          ${t.totalRow ? `<tr class="bg-stone-50 dark:bg-slate-800/70 font-extrabold text-slate-900 dark:text-white">${t.totalRow.map((cell, i) => `<td class="px-2.5 py-2 border-t border-stone-300 dark:border-slate-600 ${align(i)}">${esc(cell)}</td>`).join('')}</tr>` : ''}
        </tbody>
      </table>
    </div>`;
  };

  const renderSectionBlock = (sec) => {
    if (sec.type === 'heading') return `<div class="text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 pt-1">${esc(sec.text)}</div>`;
    if (sec.type === 'table') return renderTable(sec);
    if (sec.type === 'list') {
      const tag = sec.ordered ? 'ol' : 'ul';
      const listCls = sec.ordered ? 'list-decimal' : 'list-disc';
      return `<${tag} class="${listCls} pl-5 space-y-1 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">${(sec.items || []).map(x => `<li>${esc(x)}</li>`).join('')}</${tag}>`;
    }
    if (sec.type === 'ask') {
      return `<div class="rounded-xl bg-stone-100 dark:bg-slate-800/80 border border-stone-200 dark:border-slate-700 px-3 py-2 text-[13px] font-bold text-slate-900 dark:text-white">${esc(sec.text)}</div>`;
    }
    return '';
  };

  const renderCard = (item) => {
    const done = Boolean(state[item.id]);
    const sol = item.solution || {};
    return `<article data-hl-card="${esc(item.id)}" data-hl-cat="${esc(item.category)}" class="${CARD} p-4 space-y-3 transition-colors ${done ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/20 dark:bg-emerald-950/10' : ''}">
      <div class="flex items-start gap-3">
        <label class="pt-0.5 shrink-0 cursor-pointer" aria-label="Mark ${esc(item.title)} done">
          <input type="checkbox" data-hl-check="${esc(item.id)}" ${done ? 'checked' : ''} class="w-5 h-5 accent-emerald-600 rounded cursor-pointer" />
        </label>
        <div class="flex-1 min-w-0 flex flex-wrap items-center gap-1.5">
          <h3 data-hl-title class="text-[15px] font-extrabold leading-snug ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${esc(item.title)}</h3>
          ${(item.badges || []).map(b => `<span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${badgeTone[b.tone] || badgeTone.src}">${esc(b.text)}</span>`).join('')}
        </div>
      </div>

      <div class="space-y-2.5">${(item.sections || []).map(renderSectionBlock).join('')}</div>

      <details data-hl-sol class="rounded-xl border border-indigo-200/80 dark:border-indigo-900/70 bg-stone-50/80 dark:bg-slate-950/50 overflow-hidden">
        <summary class="cursor-pointer select-none px-3.5 py-2.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 transition">▸ View Key Traps &amp; Solution Working</summary>
        <div class="px-3.5 pb-3.5 pt-2 border-t border-stone-200 dark:border-slate-800 space-y-2.5">
          ${sol.traps && sol.traps.length ? `<div class="space-y-1.5">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">Key Exam Traps</div>
            <div class="flex flex-wrap gap-1.5">
              ${sol.traps.map(t => `<span class="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-lg badge-trap leading-snug">${esc(t)}</span>`).join('')}
            </div>
          </div>` : ''}
          ${(sol.blocks || []).map(renderSectionBlock).join('')}
          ${sol.verdict ? `<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-bold text-emerald-900 dark:text-emerald-200">✓ ${esc(sol.verdict)}</div>` : ''}
        </div>
      </details>
    </article>`;
  };

  const syncScores = () => {
    const doneCount = items.filter(x => Boolean(state[x.id])).length;
    const total = items.length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const minsLeft = items.reduce((sum, x) => sum + (state[x.id] ? 0 : (x.minutes || 0)), 0);
    const progText = document.getElementById('hlProgressText');
    const progBar = document.getElementById('hlProgressBar');
    const timeEl = document.getElementById('hlTimeLeft');
    if (progText) progText.textContent = `${doneCount} / ${total} Done`;
    if (progBar) progBar.style.width = `${pct}%`;
    if (timeEl) timeEl.textContent = `${minsLeft} min left`;
    saveJSON(STORE_SCORES, { ...loadJSON(STORE_SCORES, {}), [quiz.id]: `${doneCount}/${total}` });
  };

  const applyFilter = () => {
    let shownCore = 0;
    let shownBonus = 0;
    app.querySelectorAll('[data-hl-card]').forEach(card => {
      const id = card.dataset.hlCard;
      const cat = card.dataset.hlCat;
      const done = Boolean(state[id]);
      const show = activeFilter === 'all'
        || (activeFilter === 'core' && cat === 'core')
        || (activeFilter === 'bonus' && cat === 'bonus')
        || (activeFilter === 'unchecked' && !done);
      card.classList.toggle('hidden', !show);
      if (show && cat === 'core') shownCore++;
      if (show && cat === 'bonus') shownBonus++;
    });
    const coreBanner = document.getElementById('hlBannerCore');
    const bonusBanner = document.getElementById('hlBannerBonus');
    const emptyEl = document.getElementById('hlEmptyState');
    if (coreBanner) coreBanner.classList.toggle('hidden', shownCore === 0);
    if (bonusBanner) bonusBanner.classList.toggle('hidden', shownBonus === 0);
    if (emptyEl) emptyEl.classList.toggle('hidden', (shownCore + shownBonus) > 0);
    app.querySelectorAll('[data-hl-filter]').forEach(btn => {
      const active = btn.dataset.hlFilter === activeFilter;
      btn.className = active
        ? 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-indigo-600 text-white border border-indigo-600 transition'
        : 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 transition';
    });
  };

  app.innerHTML = `<div class="space-y-4">
    ${quiz.subtitle ? `<div class="rounded-2xl bg-indigo-600 text-white p-4 space-y-1">
      <div class="text-sm font-extrabold">${esc(quiz.title)}</div>
      <p class="text-xs text-indigo-100 leading-relaxed">${esc(quiz.subtitle)}</p>
    </div>` : ''}

    <div class="sticky top-14 z-20 -mx-4 px-4 py-2.5 bg-stone-50/95 dark:bg-slate-950/95 backdrop-blur border-b border-stone-200 dark:border-slate-800 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-xs font-bold">
          <span id="hlProgressText" class="text-slate-900 dark:text-white tabular-nums">0 / ${items.length} Done</span>
          <span class="w-16 h-1.5 rounded-full bg-stone-200 dark:bg-slate-700 overflow-hidden inline-block">
            <span id="hlProgressBar" class="block h-full bg-emerald-500 transition-all" style="width:0%"></span>
          </span>
          <span class="text-stone-300 dark:text-slate-600">|</span>
          <span id="hlTimeLeft" class="text-indigo-700 dark:text-indigo-300 tabular-nums">0 min left</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" id="hlExpandAll" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 transition">Expand All</button>
          <button type="button" id="hlCollapseAll" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 transition">Collapse All</button>
          <span id="hlResetWrap" class="inline-flex items-center gap-1"></span>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" data-hl-filter="all">All (${items.length})</button>
        <button type="button" data-hl-filter="core">Core Hitlist (${coreItems.length})</button>
        <button type="button" data-hl-filter="bonus">Bonus Skim (${bonusItems.length})</button>
        <button type="button" data-hl-filter="unchecked">Unchecked Only</button>
      </div>
    </div>

    <div id="hlBannerCore" class="rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border-l-4 border-indigo-600 px-3.5 py-2 text-xs font-extrabold text-indigo-900 dark:text-indigo-200">${esc((quiz.banners && quiz.banners.core) || `Core Hitlist (${coreItems.length})`)}</div>
    <div class="space-y-3">${coreItems.map(renderCard).join('')}</div>

    <div id="hlBannerBonus" class="rounded-xl bg-teal-50 dark:bg-teal-950/50 border-l-4 border-teal-600 px-3.5 py-2 text-xs font-extrabold text-teal-900 dark:text-teal-200 mt-2">${esc((quiz.banners && quiz.banners.bonus) || `Bonus Skim (${bonusItems.length})`)}</div>
    <div class="space-y-3">${bonusItems.map(renderCard).join('')}</div>

    <div id="hlEmptyState" class="hidden">${emptyCard('All caught up!', 'Every question in this hitlist is checked off. Switch back to All to review any solution.')}</div>
  </div>`;

  const renderResetControl = () => {
    const wrap = document.getElementById('hlResetWrap');
    if (!wrap) return;
    if (!confirmingReset) {
      wrap.innerHTML = '<button type="button" id="hlResetBtn" class="px-2.5 py-1 rounded-lg text-[11px] font-bold badge-trap border border-rose-200 dark:border-rose-800/70 hover:opacity-90 transition">Reset Progress</button>';
      document.getElementById('hlResetBtn').addEventListener('click', () => {
        confirmingReset = true;
        renderResetControl();
      });
    } else {
      wrap.innerHTML = '<span class="text-[11px] font-bold text-rose-600 dark:text-rose-400">Clear all?</span><button type="button" id="hlResetYes" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-rose-600 text-white hover:bg-rose-700 transition">Yes</button><button type="button" id="hlResetNo" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-stone-200 dark:bg-slate-800 transition">No</button>';
      document.getElementById('hlResetNo').addEventListener('click', () => {
        confirmingReset = false;
        renderResetControl();
      });
      document.getElementById('hlResetYes').addEventListener('click', () => {
        for (const k of Object.keys(state)) delete state[k];
        saveJSON(storeKey, state);
        app.querySelectorAll('[data-hl-check]').forEach(cb => {
          cb.checked = false;
          const card = cb.closest('[data-hl-card]');
          const titleEl = card.querySelector('[data-hl-title]');
          card.classList.remove('border-emerald-300', 'dark:border-emerald-800/80', 'bg-emerald-50/20', 'dark:bg-emerald-950/10');
          titleEl.classList.remove('line-through', 'text-slate-400', 'dark:text-slate-500');
          titleEl.classList.add('text-slate-900', 'dark:text-white');
        });
        confirmingReset = false;
        renderResetControl();
        syncScores();
        applyFilter();
      });
    }
  };

  app.querySelectorAll('[data-hl-check]').forEach(cb => cb.addEventListener('change', () => {
    const id = cb.dataset.hlCheck;
    if (cb.checked) state[id] = true;
    else delete state[id];
    saveJSON(storeKey, state);
    const card = cb.closest('[data-hl-card]');
    const titleEl = card.querySelector('[data-hl-title]');
    if (cb.checked) {
      card.classList.add('border-emerald-300', 'dark:border-emerald-800/80', 'bg-emerald-50/20', 'dark:bg-emerald-950/10');
      titleEl.classList.add('line-through', 'text-slate-400', 'dark:text-slate-500');
      titleEl.classList.remove('text-slate-900', 'dark:text-white');
    } else {
      card.classList.remove('border-emerald-300', 'dark:border-emerald-800/80', 'bg-emerald-50/20', 'dark:bg-emerald-950/10');
      titleEl.classList.remove('line-through', 'text-slate-400', 'dark:text-slate-500');
      titleEl.classList.add('text-slate-900', 'dark:text-white');
    }
    syncScores();
    if (activeFilter === 'unchecked') applyFilter();
  }));

  app.querySelectorAll('[data-hl-filter]').forEach(btn => btn.addEventListener('click', () => {
    activeFilter = btn.dataset.hlFilter;
    applyFilter();
  }));

  document.getElementById('hlExpandAll').addEventListener('click', () => {
    app.querySelectorAll('[data-hl-sol]').forEach(d => { d.open = true; });
  });
  document.getElementById('hlCollapseAll').addEventListener('click', () => {
    app.querySelectorAll('[data-hl-sol]').forEach(d => { d.open = false; });
  });

  renderResetControl();
  syncScores();
  applyFilter();
  window.scrollTo(0, 0);
}

function renderQuiz(app, sub, quiz) {
  if (Array.isArray(quiz.hitlist)) return renderHitlistQuiz(app, sub, quiz);
  if (Array.isArray(quiz.blocks)) return renderBlockQuiz(app, sub, quiz);
  setHeader(quiz.title, `${sub.name}${quiz.chapter ? ` · ${quiz.chapter}` : ''}`, true);
  let visible = quiz.questions.map((_, i) => i);
  const picked = {};
  const allMcqs = quiz.questions.filter(q => q.options).length;
  const quizWholeKey = `quiz:${quiz.id}:_done`;
  const draw = () => {
    const checks = getChecks();
    const wholeDone = Boolean(checks[quizWholeKey]);
    const qCheckedCount = quiz.questions.filter((_, idx) => Boolean(checks[`quiz:${quiz.id}:q:${idx}`])).length;
    const shownMcqs = visible.filter(i => quiz.questions[i].options);
    const answered = shownMcqs.filter(i => i in picked).length;
    const score = shownMcqs.filter(i => picked[i] === quiz.questions[i].answer).length;
    const wrong = shownMcqs.filter(i => i in picked && picked[i] !== quiz.questions[i].answer);
    if (visible.length === quiz.questions.length && allMcqs && answered === allMcqs) {
      saveJSON(STORE_SCORES, { ...loadJSON(STORE_SCORES, {}), [quiz.id]: `${score}/${allMcqs}` });
    }
    app.innerHTML = `<div class="space-y-3">
      <div class="${CARD} p-3.5 flex flex-wrap items-center justify-between gap-2.5 ${wholeDone ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/25 dark:bg-emerald-950/15' : ''}">
        <div class="flex items-center gap-2.5 min-w-0">
          ${checkBtnHtml('data-q-check', quizWholeKey, wholeDone, wholeDone ? 'Mark quiz not done' : 'Mark entire quiz done', 'w-6 h-6 rounded-lg')}
          <div class="min-w-0">
            <div class="text-xs sm:text-[13px] font-extrabold ${wholeDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'}">${wholeDone ? 'Quiz marked done' : 'Mark entire quiz done'}</div>
            <div class="${MUTED}">${qCheckedCount} / ${quiz.questions.length} questions checked</div>
          </div>
        </div>
      </div>
      ${visible.map((i) => {
      const q = quiz.questions[i];
      const qKey = `quiz:${quiz.id}:q:${i}`;
      const qDone = Boolean(checks[qKey]);
      const tag = q.tag ? `<span class="inline-block text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">${esc(q.tag)}</span>` : '';
      const head = `<div class="flex items-start justify-between gap-2.5">
        <div class="space-y-1.5 min-w-0 flex-1">${tag}<p class="text-sm font-bold whitespace-pre-line leading-relaxed ${qDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}">${i + 1}. ${esc(q.q)}</p></div>
        <span class="pt-0.5 shrink-0">${checkBtnHtml('data-q-check', qKey, qDone, qDone ? 'Mark question not done' : 'Mark question done')}</span>
      </div>`;
      const trap = q.trap ? `<p class="mt-2 px-2.5 py-2 rounded-lg badge-trap text-xs font-semibold leading-snug">${esc(q.trap)}</p>` : '';
      const why = (ok) => (q.explain || q.trap) ? `<div class="mt-2 rounded-xl border p-3 text-[13px] leading-relaxed ${ok === null ? 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200' : ok ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-slate-700 dark:text-slate-200' : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40 text-slate-700 dark:text-slate-200'}">
        ${ok !== null ? `<div class="text-xs font-extrabold mb-1 ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">${ok ? '✓ Correct' : `✗ Not quite — Answer: ${String.fromCharCode(65 + q.answer)}`}</div>` : ''}
        ${q.explain ? `<p class="whitespace-pre-line">${esc(q.explain)}</p>` : ''}${trap}</div>` : '';
      const cardTone = qDone ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/20 dark:bg-emerald-950/10' : 'border-stone-200 dark:border-slate-800';
      if (!q.options) return `<div class="rounded-2xl bg-white dark:bg-slate-900 border ${cardTone} p-4 space-y-2 transition-colors">${head}<details><summary class="text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer py-1">Show answer</summary>
        <p class="text-[13px] leading-relaxed py-2 whitespace-pre-line">${esc(q.a)}</p>${why(null)}</details></div>`;
      const done = i in picked;
      const isRight = done && picked[i] === q.answer;
      return `<div class="rounded-2xl bg-white dark:bg-slate-900 border ${cardTone} p-4 space-y-2 transition-colors">${head}<div class="space-y-2 pt-1">${q.options.map((o, j) => {
        const tone = !done ? 'border-stone-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500'
          : j === q.answer ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 font-semibold'
          : j === picked[i] ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50' : 'border-stone-200 dark:border-slate-700 opacity-60';
        const mark = done && j === q.answer ? ' ✓' : done && j === picked[i] ? ' ✗' : '';
        return `<button type="button" data-q="${i}" data-o="${j}" ${done ? 'disabled' : ''} class="w-full text-left text-[13px] px-3 py-2.5 rounded-xl border transition flex items-start gap-2.5 ${tone}">
          <span class="shrink-0 w-5 h-5 rounded-md border border-current/25 inline-flex items-center justify-center text-[11px] font-bold mt-0.5">${String.fromCharCode(65 + j)}</span>
          <span class="flex-1">${esc(o)}${mark}</span></button>`;
      }).join('')}</div>${done ? why(isRight) : ''}</div>`;
    }).join('')}
    ${shownMcqs.length ? `<div class="${CARD} p-4 flex flex-wrap items-center justify-between gap-2.5">
      <span class="text-sm font-extrabold">Score ${score} / ${shownMcqs.length} <span class="${MUTED}">(${answered} answered)</span></span>
      <div class="flex items-center gap-2">
        ${wrong.length && answered === shownMcqs.length ? `<button type="button" id="retryWrong" class="px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">Retry missed (${wrong.length})</button>` : ''}
        <button type="button" id="retake" class="px-3 py-2 rounded-xl text-xs font-bold bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 transition">${visible.length === quiz.questions.length ? 'Retake' : 'Retake all'}</button>
      </div></div>` : ''}</div>`;
    app.querySelectorAll('[data-q-check]').forEach(b => b.addEventListener('click', () => {
      const y = window.scrollY;
      toggleCheck(b.dataset.qCheck);
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
    }));
    app.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      const y = window.scrollY;
      picked[b.dataset.q] = Number(b.dataset.o);
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
    }));
    const retryWrong = document.getElementById('retryWrong');
    if (retryWrong) retryWrong.addEventListener('click', () => {
      visible = [...wrong];
      for (const k of wrong) delete picked[k];
      draw();
      window.scrollTo(0, 0);
    });
    const retake = document.getElementById('retake');
    if (retake) retake.addEventListener('click', () => {
      visible = quiz.questions.map((_, i) => i);
      for (const k in picked) delete picked[k];
      draw();
      window.scrollTo(0, 0);
    });
  };
  draw();
  window.scrollTo(0, 0);
}
