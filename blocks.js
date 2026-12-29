// Home blocks, quizzes and strategies. The transcripts screens live in index.html.
const STORE_SCORES = 'ca_inter_quiz_scores';
const CARD = 'rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800';
const PRESS = 'w-full text-left hover:border-indigo-400 dark:hover:border-indigo-500 active:scale-[0.99] transition';
const MUTED = 'text-xs text-slate-500 dark:text-slate-400';

const BLOCKS = {
  quiz: { name: 'Quizzes', one: 'quiz', many: 'quizzes', items: () => window.QUIZZES || [] },
  strategies: { name: 'Strategies', one: 'strategy', many: 'strategies', items: () => window.STRATEGIES || [] }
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
  if (key === 'quiz' && itemId) {
    const quiz = items.find(q => q.id === itemId);
    if (quiz) return renderQuiz(app, sub, quiz);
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
    ${items.filter(i => (i.chapter || 'Whole subject') === ch).map(i => key === 'quiz' ? quizRow(sub, i) : strategyCard(i)).join('')}
  </section>`).join('')}</div>`;
  bindGo(app);
}

function quizRow(sub, quiz) {
  const last = loadJSON(STORE_SCORES, {})[quiz.id];
  return rowButton(`#/quiz/${sub.id}/${quiz.id}`, esc(quiz.title),
    `${quiz.questions.length} question${quiz.questions.length === 1 ? '' : 's'}${last ? ` · last score ${esc(last)}` : ''}`);
}

function strategyCard(s) {
  const part = (label, list) => list && list.length ? `<div><h4 class="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">${label}</h4>
    <ul class="list-disc pl-4 space-y-1 text-[13px] leading-relaxed">${list.map(x => `<li class="whitespace-pre-line">${esc(x)}</li>`).join('')}</ul></div>` : '';
  return `<article class="${CARD} p-4 space-y-3"><h3 class="text-[15px] font-extrabold text-slate-900 dark:text-white">${esc(s.title)}</h3>
    ${part('How I will study', s.plan)}${part('Resources', s.resources)}${part('Exam day', s.examDay)}</article>`;
}

function renderQuiz(app, sub, quiz) {
  setHeader(quiz.title, `${sub.name}${quiz.chapter ? ` · ${quiz.chapter}` : ''}`, true);
  const picked = {};
  const mcqs = quiz.questions.filter(q => q.options).length;
  const draw = () => {
    const answered = Object.keys(picked).length;
    const score = Object.entries(picked).filter(([i, o]) => quiz.questions[i].answer === o).length;
    if (mcqs && answered === mcqs) saveJSON(STORE_SCORES, { ...loadJSON(STORE_SCORES, {}), [quiz.id]: `${score}/${mcqs}` });
    app.innerHTML = `<div class="space-y-3">${quiz.questions.map((q, i) => {
      const head = `<p class="text-sm font-bold text-slate-900 dark:text-white whitespace-pre-line">${i + 1}. ${esc(q.q)}</p>`;
      const why = q.explain ? `<p class="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 whitespace-pre-line">${esc(q.explain)}</p>` : '';
      if (!q.options) return `<div class="${CARD} p-4 space-y-2">${head}<details><summary class="text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer py-1">Show answer</summary>
        <p class="text-[13px] leading-relaxed py-2 whitespace-pre-line">${esc(q.a)}</p>${why}</details></div>`;
      const done = i in picked;
      return `<div class="${CARD} p-4 space-y-2">${head}${q.options.map((o, j) => {
        const tone = !done ? 'border-stone-200 dark:border-slate-700'
          : j === q.answer ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
          : j === picked[i] ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50' : 'border-stone-200 dark:border-slate-700 opacity-60';
        const mark = done && j === q.answer ? ' ✓' : done && j === picked[i] ? ' ✗' : '';
        return `<button type="button" data-q="${i}" data-o="${j}" ${done ? 'disabled' : ''} class="w-full text-left text-[13px] px-3 py-2.5 rounded-xl border ${tone}">${esc(o)}${mark}</button>`;
      }).join('')}${done ? why : ''}</div>`;
    }).join('')}
    ${mcqs ? `<div class="${CARD} p-4 flex items-center justify-between gap-3">
      <span class="text-sm font-extrabold">Score ${score} / ${mcqs} <span class="${MUTED}">(${answered} answered)</span></span>
      <button type="button" id="retake" class="px-3 py-2 rounded-xl text-xs font-bold bg-stone-100 dark:bg-slate-800">Retake</button></div>` : ''}</div>`;
    app.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      const y = window.scrollY;
      picked[b.dataset.q] = Number(b.dataset.o);
      draw();
      window.scrollTo({ top: y, behavior: 'instant' });
    }));
    const retake = document.getElementById('retake');
    if (retake) retake.addEventListener('click', () => { for (const k in picked) delete picked[k]; draw(); window.scrollTo(0, 0); });
  };
  draw();
  window.scrollTo(0, 0);
}
