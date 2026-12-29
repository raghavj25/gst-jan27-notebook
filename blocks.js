// Home blocks, quizzes and strategies. The transcripts screens live in index.html.
const STORE_SCORES = 'ca_inter_quiz_scores';
const STORE_STRAT_EDITS = 'ca_inter_strategy_edits_v1';
const CARD = 'rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800';
const PRESS = 'w-full text-left hover:border-indigo-400 dark:hover:border-indigo-500 active:scale-[0.99] transition';
const MUTED = 'text-xs text-slate-500 dark:text-slate-400';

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
function bindGo(app) {
  app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
}

function renderHub(app) {
  setHeader('CA Inter · Jan 2027', 'Transcripts · Quizzes · Strategies', false);
  const notes = SUBJECTS.flatMap(s => s.chapters.flatMap(c => c.topics)).length;
  app.innerHTML = `<div class="space-y-3">
    ${rowButton('#/transcripts', 'Transcripts', `${notes} voice notes to read along`)}
    ${rowButton('#/quiz', 'Quizzes', `${countLabel(BLOCKS.quiz, BLOCKS.quiz.items().length)} saved`)}
    ${rowButton('#/strategies', 'Strategies', `${countLabel(BLOCKS.strategies, BLOCKS.strategies.items().length)} saved`)}
  </div>`;
  bindGo(app);
}

function renderBlock(app, key, subjectId, itemId) {
  const block = BLOCKS[key];
  const sub = subjectId && getSubject(subjectId);
  if (!sub) {
    setHeader(block.name, 'Choose a subject', true);
    app.innerHTML = `<div class="space-y-3">${SUBJECTS.map(s => rowButton(`#/${key}/${s.id}`, s.name,
      countLabel(block, block.items().filter(i => i.subject === s.id).length),
      `<span class="inline-block text-[10px] font-bold px-2 py-0.5 mb-1 rounded-full border ${s.accent}">${s.code}</span>`)).join('')}</div>`;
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
  const chapters = [...new Set(items.map(i => i.chapter || 'Whole subject'))];
  app.innerHTML = `<div class="space-y-5">${chapters.map(ch => `<section class="space-y-2.5">
    <h2 class="text-sm font-extrabold text-slate-900 dark:text-white">${esc(ch)}</h2>
    ${items.filter(i => (i.chapter || 'Whole subject') === ch).map(i => key === 'quiz' ? quizRow(sub, i) : strategyRow(sub, i)).join('')}
  </section>`).join('')}</div>`;
  bindGo(app);
}

function quizRow(sub, quiz) {
  const last = loadJSON(STORE_SCORES, {})[quiz.id];
  const count = Array.isArray(quiz.blocks)
    ? quiz.blocks.reduce((sum, b) => sum + b.questions.length, 0)
    : quiz.questions.length;
  const blockText = Array.isArray(quiz.blocks) ? ` · ${quiz.blocks.length} blocks` : '';
  return rowButton(`#/quiz/${sub.id}/${quiz.id}`, esc(quiz.title),
    `${count} question${count === 1 ? '' : 's'}${blockText}${last ? ` · last score ${esc(last)}` : ''}`);
}

function strategyRow(sub, s) {
  const meta = s.roadmap && s.roadmap.length
    ? `${s.roadmap.length} chapters${s.resourceOverview && s.resourceOverview.length ? ` · ${s.resourceOverview.length} resources` : ''}`
    : s.subtitle || 'Tap to view strategy';
  return rowButton(`#/strategies/${sub.id}/${s.id}`, esc(s.title), esc(meta));
}

function renderStrategy(app, sub, initial) {
  let editing = false;
  let confirmingReset = false;
  let notice = '';
  let draft = null;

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
    ['plan', 'resources', 'examDay'].forEach((k) => {
      const el = document.getElementById(`strat_${k}`);
      if (el) draft[k] = el.value.split(/\r?\n/);
    });
  };

  const draw = () => {
    const current = getCurrent();
    const edited = isStrategyEdited(current.id);
    setHeader(current.title, `${sub.name}${current.chapter ? ` · ${current.chapter}` : ''}`, true);

    if (!editing) {
      app.innerHTML = `<div class="space-y-3">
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
        </div>
        ${notice ? `<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">${esc(notice)}</div>` : ''}
        ${strategyCard(current)}
      </div>`;

      document.getElementById('stratEditBtn').addEventListener('click', () => {
        draft = cloneData(current);
        editing = true;
        confirmingReset = false;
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
  };

  draw();
  window.scrollTo(0, 0);
}

function strategyCard(s) {
  const part = (label, list) => list && list.length ? `<div><h4 class="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">${label}</h4>
    <ul class="list-disc pl-4 space-y-1 text-[13px] leading-relaxed">${list.map(x => `<li class="whitespace-pre-line">${esc(x)}</li>`).join('')}</ul></div>` : '';
  const roadmap = s.roadmap && s.roadmap.length ? `
    <div class="overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
      <table class="w-full border-collapse text-left text-[13px]">
        <thead class="bg-stone-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300">
          <tr>
            <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider w-[38%] sm:w-[36%] border-b border-stone-200 dark:border-slate-700">Chapter</th>
            <th class="px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider border-b border-stone-200 dark:border-slate-700">Revision sequence &amp; resources</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-200 dark:divide-slate-800">
          ${s.roadmap.map(row => `
            <tr class="hover:bg-stone-50 dark:hover:bg-slate-800/40 transition-colors">
              <td class="px-3 py-2.5 align-top font-bold text-slate-900 dark:text-white leading-snug">${esc(row.chapter)}</td>
              <td class="px-3 py-2.5 align-top text-slate-700 dark:text-slate-200 leading-relaxed">
                <ol class="list-decimal pl-4 space-y-0.5">${row.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
                ${row.note ? `<p class="mt-1 text-[11px] italic text-slate-500 dark:text-slate-400">${esc(row.note)}</p>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>` : '';
  const overview = s.resourceOverview && s.resourceOverview.length ? `
    <div class="space-y-2.5 pt-1">
      <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">Resource Overview</h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${s.resourceOverview.map(r => `
          <div class="rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/50 p-3">
            <div class="text-[13px] font-bold text-slate-900 dark:text-white">${esc(r.name)}</div>
            <p class="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">${esc(r.detail)}</p>
          </div>
        `).join('')}
      </div>
    </div>` : '';
  const principle = s.principle ? `
    <div class="rounded-r-xl border-l-4 border-indigo-500 bg-stone-50 dark:bg-slate-800/60 px-3.5 py-3 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
      <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 mb-1">${esc(s.principleTitle || 'Revision principle')}</div>
      <p>${esc(s.principle)}</p>
    </div>` : '';
  return `<article class="${CARD} p-4 space-y-4">
    <div>
      <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${esc(s.title)}</h3>
      ${s.subtitle ? `<p class="${MUTED} mt-0.5">${esc(s.subtitle)}</p>` : ''}
    </div>
    ${roadmap}${overview}${principle}
    ${part('How I will study', s.plan)}${part('Resources', s.resources)}${part('Exam day', s.examDay)}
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

  app.innerHTML = `<div class="space-y-4">
    ${quiz.subtitle ? `<div class="rounded-2xl bg-indigo-600 text-white p-4 space-y-1">
      <div class="text-sm font-extrabold">${esc(quiz.title)}</div>
      <p class="text-xs text-indigo-100 leading-relaxed">${esc(quiz.subtitle)}</p>
    </div>` : ''}

    <div class="sticky top-14 z-20 -mx-4 px-4 py-2.5 bg-stone-50/95 dark:bg-slate-950/95 backdrop-blur border-b border-stone-200 dark:border-slate-800 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${quiz.blocks.map(b => `<button type="button" data-jump="blk-${esc(b.id)}" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition">${esc(b.pill || b.title)}</button>`).join('')}
        </div>
        <span id="bqTotalScore" class="shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">Total: — / ${totalQuestions}</span>
      </div>
    </div>

    ${quiz.blocks.map((b, bi) => `
      <section id="blk-${esc(b.id)}" class="${CARD} scroll-mt-32 overflow-hidden">
        <div class="px-4 py-3 bg-stone-50 dark:bg-slate-800/70 border-b border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${esc(b.title)}</h3>
            ${b.subtitle ? `<p class="${MUTED} mt-0.5">${esc(b.subtitle)}</p>` : ''}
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
          ${b.questions.map(q => `
            <div id="bq-card-${esc(q.id)}" class="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5 space-y-2.5 transition-colors">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="inline-flex items-center justify-center min-w-[26px] h-5 px-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold">${esc(q.num)}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">${esc(q.tag)}</span>
                ${q.trap ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full badge-trap">★ Trap</span>' : ''}
              </div>
              <p class="text-[13px] text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">${esc(q.q)}</p>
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
            </div>
          `).join('')}
        </div>

        <div class="px-4 pb-4 flex flex-wrap items-center gap-2">
          <button type="button" data-check-blk="${bi}" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">Check Block ${bi + 1}</button>
          <button type="button" data-reset-blk="${bi}" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 transition">Reset Block ${bi + 1}</button>
        </div>
      </section>
    `).join('')}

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

function renderQuiz(app, sub, quiz) {
  if (Array.isArray(quiz.blocks)) return renderBlockQuiz(app, sub, quiz);
  setHeader(quiz.title, `${sub.name}${quiz.chapter ? ` · ${quiz.chapter}` : ''}`, true);
  let visible = quiz.questions.map((_, i) => i);
  const picked = {};
  const allMcqs = quiz.questions.filter(q => q.options).length;
  const draw = () => {
    const shownMcqs = visible.filter(i => quiz.questions[i].options);
    const answered = shownMcqs.filter(i => i in picked).length;
    const score = shownMcqs.filter(i => picked[i] === quiz.questions[i].answer).length;
    const wrong = shownMcqs.filter(i => i in picked && picked[i] !== quiz.questions[i].answer);
    if (visible.length === quiz.questions.length && allMcqs && answered === allMcqs) {
      saveJSON(STORE_SCORES, { ...loadJSON(STORE_SCORES, {}), [quiz.id]: `${score}/${allMcqs}` });
    }
    app.innerHTML = `<div class="space-y-3">${visible.map((i) => {
      const q = quiz.questions[i];
      const tag = q.tag ? `<span class="inline-block text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">${esc(q.tag)}</span>` : '';
      const head = `<div class="space-y-1.5">${tag}<p class="text-sm font-bold text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">${i + 1}. ${esc(q.q)}</p></div>`;
      const trap = q.trap ? `<p class="mt-2 px-2.5 py-2 rounded-lg badge-trap text-xs font-semibold leading-snug">${esc(q.trap)}</p>` : '';
      const why = (ok) => (q.explain || q.trap) ? `<div class="mt-2 rounded-xl border p-3 text-[13px] leading-relaxed ${ok === null ? 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200' : ok ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-slate-700 dark:text-slate-200' : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40 text-slate-700 dark:text-slate-200'}">
        ${ok !== null ? `<div class="text-xs font-extrabold mb-1 ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">${ok ? '✓ Correct' : `✗ Not quite — Answer: ${String.fromCharCode(65 + q.answer)}`}</div>` : ''}
        ${q.explain ? `<p class="whitespace-pre-line">${esc(q.explain)}</p>` : ''}${trap}</div>` : '';
      if (!q.options) return `<div class="${CARD} p-4 space-y-2">${head}<details><summary class="text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer py-1">Show answer</summary>
        <p class="text-[13px] leading-relaxed py-2 whitespace-pre-line">${esc(q.a)}</p>${why(null)}</details></div>`;
      const done = i in picked;
      const isRight = done && picked[i] === q.answer;
      return `<div class="${CARD} p-4 space-y-2">${head}<div class="space-y-2 pt-1">${q.options.map((o, j) => {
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
