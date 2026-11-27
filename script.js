/**
 * DevTrack: software development tracker.
 * Data loads from data/*.json; if that fails (for example when index.html is opened
 * directly from disk) built-in sample data is used so the app still works.
 * All user-supplied text is escaped before insertion into HTML.
 */
(function () {
  'use strict';
  const FALLBACK = {"team":[{"id":1,"name":"Aarav Sharma","team":"Frontend","role":"Frontend Engineer","status":"Active","hoursLogged":142},{"id":2,"name":"Meera Iyer","team":"Design","role":"Product Designer","status":"Active","hoursLogged":118},{"id":3,"name":"Rohan Patel","team":"Backend","role":"Backend Engineer","status":"Active","hoursLogged":156},{"id":4,"name":"Sara Khan","team":"Marketing","role":"Content Strategist","status":"On leave","hoursLogged":64},{"id":5,"name":"Daniel Osei","team":"Quality Assurance","role":"QA Engineer","status":"Active","hoursLogged":131},{"id":6,"name":"Priya Nair","team":"Design","role":"UX Researcher","status":"Active","hoursLogged":97},{"id":7,"name":"Liam Carter","team":"Marketing","role":"Growth Manager","status":"Active","hoursLogged":109},{"id":8,"name":"Ana Silva","team":"DevOps","role":"DevOps Engineer","status":"Active","hoursLogged":150}],"projects":[{"id":1,"name":"Customer Portal Redesign","team":"Frontend","owner":"Aarav Sharma","priority":"High","dueDate":"2026-12-15","updatedAt":"2026-11-25","tasks":[{"id":"t1","title":"Audit existing screens","status":"Done","assignee":"Aarav Sharma"},{"id":"t2","title":"Build responsive layout","status":"Done","assignee":"Aarav Sharma"},{"id":"t3","title":"Implement account dashboard","status":"In progress","assignee":"Aarav Sharma"},{"id":"t4","title":"Accessibility review","status":"To do","assignee":"Priya Nair"}],"milestones":[{"title":"Design sign-off","date":"2026-11-10","done":true},{"title":"Beta release","date":"2026-12-05","done":false}]},{"id":2,"name":"Mobile App Accessibility Audit","team":"Design","owner":"Meera Iyer","priority":"Critical","dueDate":"2026-11-24","updatedAt":"2026-11-22","tasks":[{"id":"t1","title":"Run automated scans","status":"Done","assignee":"Daniel Osei"},{"id":"t2","title":"Fix colour contrast issues","status":"In progress","assignee":"Meera Iyer"},{"id":"t3","title":"Publish audit report","status":"To do","assignee":"Meera Iyer"}],"milestones":[{"title":"Audit scope agreed","date":"2026-11-05","done":true},{"title":"Final report","date":"2026-11-24","done":false}]},{"id":3,"name":"API Performance Optimization","team":"Backend","owner":"Rohan Patel","priority":"High","dueDate":"2026-11-20","updatedAt":"2026-11-19","tasks":[{"id":"t1","title":"Profile slow endpoints","status":"Done","assignee":"Rohan Patel"},{"id":"t2","title":"Add response caching","status":"Done","assignee":"Rohan Patel"}],"milestones":[{"title":"Release","date":"2026-11-20","done":true}]},{"id":4,"name":"Automated Testing Pipeline","team":"Quality Assurance","owner":"Daniel Osei","priority":"Medium","dueDate":"2026-12-22","updatedAt":"2026-11-26","tasks":[{"id":"t1","title":"Set up CI workflow","status":"Done","assignee":"Ana Silva"},{"id":"t2","title":"Add regression suite","status":"Done","assignee":"Daniel Osei"},{"id":"t3","title":"Document test strategy","status":"To do","assignee":"Daniel Osei"}],"milestones":[{"title":"CI running","date":"2026-11-15","done":true}]},{"id":5,"name":"Marketing Campaign Dashboard","team":"Marketing","owner":"Liam Carter","priority":"Low","dueDate":"2027-01-10","updatedAt":"2026-11-18","tasks":[{"id":"t1","title":"Define campaign metrics","status":"In progress","assignee":"Liam Carter"},{"id":"t2","title":"Plan launch announcement","status":"To do","assignee":"Liam Carter"}],"milestones":[]},{"id":6,"name":"Cloud Infrastructure Migration","team":"DevOps","owner":"Ana Silva","priority":"Critical","dueDate":"2026-11-20","updatedAt":"2026-11-24","tasks":[{"id":"t1","title":"Create staging environment","status":"Done","assignee":"Ana Silva"},{"id":"t2","title":"Configure monitoring","status":"In progress","assignee":"Ana Silva"},{"id":"t3","title":"Switch production traffic","status":"To do","assignee":"Ana Silva"}],"milestones":[{"title":"Staging ready","date":"2026-11-08","done":true},{"title":"Production cut-over","date":"2026-11-20","done":false}]},{"id":7,"name":"Design System Documentation","team":"Design","owner":"Priya Nair","priority":"Medium","dueDate":"2026-11-05","updatedAt":"2026-11-04","tasks":[{"id":"t1","title":"Document colour tokens","status":"Done","assignee":"Priya Nair"},{"id":"t2","title":"Publish guidelines site","status":"Done","assignee":"Priya Nair"}],"milestones":[{"title":"Documentation published","date":"2026-11-05","done":true}]},{"id":8,"name":"A very long internal project name created to test responsive layout wrapping and accessible table behaviour across smaller screens","team":"Frontend","owner":"Aarav Sharma","priority":"Medium","dueDate":"2027-02-01","updatedAt":"2026-11-10","tasks":[],"milestones":[]},{"id":9,"name":"Security Review and Dependency Updates","team":"Backend","owner":"Rohan Patel","priority":"High","dueDate":"2026-12-01","updatedAt":"2026-11-26","tasks":[{"id":"t1","title":"Scan dependencies","status":"Done","assignee":"Rohan Patel"},{"id":"t2","title":"Upgrade vulnerable packages","status":"In progress","assignee":"Aarav Sharma"},{"id":"t3","title":"Review authentication flow","status":"To do","assignee":"Rohan Patel"}],"milestones":[{"title":"Scan complete","date":"2026-11-20","done":true}]},{"id":10,"name":"Release Notes Automation","team":"DevOps","owner":"Ana Silva","priority":"Low","dueDate":"2026-11-27","updatedAt":"2026-11-26","tasks":[{"id":"t1","title":"Define changelog format","status":"Done","assignee":"Ana Silva"},{"id":"t2","title":"Generate notes from commits","status":"Done","assignee":"Rohan Patel"},{"id":"t3","title":"Publish to documentation site","status":"In progress","assignee":"Ana Silva"}],"milestones":[{"title":"Prototype","date":"2026-11-20","done":true}]}],"faqs":[{"id":1,"question":"What is DevTrack?","answer":"DevTrack is a responsive software development management dashboard for projects, tasks, milestones, and team workload.","category":"General","helpfulCount":24},{"id":2,"question":"Can I filter and sort projects?","answer":"Yes. Filter by team, status, or priority, search by project or owner, and sort by name, progress, due date, or priority.","category":"Projects","helpfulCount":31},{"id":3,"question":"How do I view project details?","answer":"Select View details to open an accessible dialog with tasks, milestones, owner, and last update.","category":"Projects","helpfulCount":18},{"id":4,"question":"Does the dashboard work without a local server?","answer":"Yes. If JSON cannot be loaded, DevTrack uses built-in sample data so the dashboard remains usable.","category":"Accessibility","helpfulCount":27}]};
  const STORAGE_KEY = 'devtrack.v1';
  const STATUSES = ['To do', 'In progress', 'Done'];
  const PRIORITY_ORDER = ['Low', 'Medium', 'High', 'Critical'];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const todayStart = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const isoToday = () => { const t = todayStart(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
  const daysBetween = (a, b) => Math.round((b - a) / 86400000);
  const fmtDate = (s) => parseDate(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const isValidIso = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parseDate(s).getTime());

  let announceTimer;
  function announce(msg) { const el = $('announce'); el.textContent = ''; clearTimeout(announceTimer); announceTimer = setTimeout(() => { el.textContent = msg; }, 60); }

  const state = { projects: [], team: [], faqs: [], search: '', teamFilter: 'all', statusFilter: 'all', priorityFilter: 'all', sort: 'name-asc', memberSort: 'name', memberDir: 'asc', memberTeam: 'all', memberStatus: 'all', openId: null, lastTrigger: null, faqBuilt: false };

  function readStorage() { try { const d = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(d) ? d : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.projects)); return true; } catch (e) { announce('Your changes could not be saved in this browser.'); return false; } }

  /* ---- derived values ---- */
  function health(due, status) {
    if (status === 'Completed') return { key: 'done', icon: '\u2714', text: 'Completed' };
    const diff = daysBetween(todayStart(), parseDate(due));
    if (diff < 0) return { key: 'overdue', icon: '\u26A0', text: `${plural(-diff, 'day')} overdue` };
    if (diff === 0) return { key: 'soon', icon: '\u23F1', text: 'Due today' };
    if (diff <= 7) return { key: 'soon', icon: '\u23F1', text: `Due in ${plural(diff, 'day')}` };
    return { key: 'ok', icon: '\u25CF', text: 'On track' };
  }
  function view(p) {
    const total = p.tasks.length, done = p.tasks.filter((t) => t.status === 'Done').length, doing = p.tasks.filter((t) => t.status === 'In progress').length;
    const progress = total ? Math.round((done / total) * 100) : 0;
    const status = total && done === total ? 'Completed' : (done > 0 || doing > 0 ? 'In progress' : 'Planned');
    return Object.assign({}, p, { total, done, doing, progress, status, health: health(p.dueDate, status) });
  }
  const badge = (h) => `<span class="badge h-${h.key}"><span aria-hidden="true">${h.icon}</span> ${esc(h.text)}</span>`;
  const progressBar = (v) => `<div class="progress"><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v.progress}" aria-label="${esc(v.name)} progress"><div class="progress-fill" style="width:${v.progress}%"></div></div><span class="progress-text">${v.progress}%</span></div>`;

  function filteredViews() {
    const q = state.search.trim().toLowerCase();
    const rows = state.projects.map(view).filter((v) => (state.teamFilter === 'all' || v.team === state.teamFilter) && (state.statusFilter === 'all' || v.status === state.statusFilter) && (state.priorityFilter === 'all' || v.priority === state.priorityFilter) && (!q || v.name.toLowerCase().includes(q) || v.owner.toLowerCase().includes(q)));
    const by = {
      'name-asc': (a, b) => a.name.localeCompare(b.name),
      'due-asc': (a, b) => parseDate(a.dueDate) - parseDate(b.dueDate),
      'progress-desc': (a, b) => b.progress - a.progress,
      'priority-desc': (a, b) => PRIORITY_ORDER.indexOf(b.priority) - PRIORITY_ORDER.indexOf(a.priority),
      'updated-desc': (a, b) => parseDate(b.updatedAt) - parseDate(a.updatedAt)
    };
    return rows.sort(by[state.sort] || by['name-asc']);
  }

  /* ---- rendering ---- */
  function renderMetrics() {
    const vs = state.projects.map(view);
    $('m-projects').textContent = vs.length;
    $('m-progress').textContent = vs.filter((v) => v.status === 'In progress').length;
    $('m-overdue').textContent = vs.filter((v) => v.health.key === 'overdue').length;
    $('m-tasks').textContent = `${vs.reduce((s, v) => s + v.done, 0)} / ${vs.reduce((s, v) => s + v.total, 0)}`;
  }
  function renderChart() {
    const vs = state.projects.map(view);
    const rows = [...new Set(vs.map((v) => v.team))].sort().map((name) => {
      const g = vs.filter((v) => v.team === name), done = g.reduce((s, v) => s + v.done, 0), total = g.reduce((s, v) => s + v.total, 0);
      return { name, projects: g.length, overdue: g.filter((v) => v.health.key === 'overdue').length, done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    });
    $('chart-table-body').innerHTML = rows.map((r) => `<tr><th scope="row">${esc(r.name)}</th><td>${r.projects}</td><td>${r.overdue ? '\u26A0 ' : ''}${r.overdue}</td><td>${r.done} / ${r.total}</td><td>${r.pct}%</td></tr>`).join('');
    if (!rows.length) { $('chart-container').innerHTML = ''; $('chart-summary').textContent = 'No data to chart.'; return; }
    const rowH = 40, left = 150, W = 640, bw = W - left - 60, H = rows.length * rowH + 30;
    const bars = rows.map((r, i) => { const y = 10 + i * rowH; return `<g><text x="${left - 10}" y="${y + 20}" text-anchor="end" font-size="13" fill="#172033">${esc(r.name)}</text><rect x="${left}" y="${y + 4}" width="${bw}" height="22" rx="4" fill="#fff" stroke="#4338ca" stroke-width="2"/><rect x="${left}" y="${y + 4}" width="${(r.pct / 100) * bw}" height="22" rx="4" fill="#4338ca"/><text x="${left + bw + 8}" y="${y + 20}" font-size="13" font-weight="700" fill="#172033">${r.pct}%</text></g>`; }).join('');
    $('chart-container').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Task completion by team: ${esc(rows.map((r) => `${r.name} ${r.pct}%`).join('; '))}">${bars}</svg>`;
    const best = rows.reduce((a, b) => (b.pct > a.pct ? b : a));
    $('chart-summary').textContent = `${best.name} has the highest completion at ${best.pct}%. Full figures are in the table beside the chart.`;
  }
  function renderProjects() {
    const rows = filteredViews(), total = state.projects.length;
    $('project-count').textContent = `Showing ${rows.length} of ${plural(total, 'project')}`;
    $('project-empty').hidden = rows.length !== 0;
    $('project-table-wrap').hidden = rows.length === 0;
    $('project-body').innerHTML = rows.map((v) => `<tr>
      <th scope="row" data-label="Project">${esc(v.name)}<span class="sub">Owner: ${esc(v.owner)} &middot; Updated ${esc(fmtDate(v.updatedAt))}</span></th>
      <td data-label="Team">${esc(v.team)}</td><td data-label="Status">${esc(v.status)}</td><td data-label="Health">${badge(v.health)}</td>
      <td data-label="Progress">${progressBar(v)}<span class="sub">${v.done} of ${plural(v.total, 'task')} done</span></td>
      <td data-label="Due">${esc(fmtDate(v.dueDate))}</td>
      <td data-label="Details"><button type="button" class="details-button" data-project="${v.id}" aria-label="View details for ${esc(v.name)}">View details</button></td></tr>`).join('');
  }
  function renderTeam() {
    const open = {}, done = {};
    state.projects.forEach((p) => p.tasks.forEach((t) => { const m = t.status === 'Done' ? done : open; m[t.assignee] = (m[t.assignee] || 0) + 1; }));
    const all = state.team.map((m) => Object.assign({}, m, { open: open[m.name] || 0, done: done[m.name] || 0 }));
    const rows = all.filter((m) => (state.memberTeam === 'all' || m.team === state.memberTeam) && (state.memberStatus === 'all' || m.status === state.memberStatus));
    const dir = state.memberDir === 'asc' ? 1 : -1, k = state.memberSort;
    rows.sort((a, b) => (typeof a[k] === 'number' ? a[k] - b[k] : String(a[k]).localeCompare(String(b[k]))) * dir);
    $('team-count').textContent = `Showing ${rows.length} of ${plural(all.length, 'team member')}`;
    $('team-body').innerHTML = rows.length ? rows.map((m) => `<tr><th scope="row">${esc(m.name)}</th><td>${esc(m.team)}</td><td>${esc(m.role)}</td><td>${m.status === 'On leave' ? '\u23F8 ' : ''}${esc(m.status)}</td><td>${m.open}</td><td>${m.done}</td><td>${m.hoursLogged}</td></tr>`).join('') : '<tr><td colspan="7">No team members match the selected filters.</td></tr>';
    document.querySelectorAll('#team-table .sort-button').forEach((b) => {
      const th = b.closest('th'), icon = b.querySelector('.sort-icon');
      if (b.dataset.sort === k) { th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending'); icon.textContent = dir === 1 ? '\u25B2' : '\u25BC'; }
      else { th.setAttribute('aria-sort', 'none'); icon.textContent = ''; }
    });
  }
  function renderFaq() {
    if (state.faqBuilt) return; state.faqBuilt = true;
    const box = $('faq-accordion');
    box.innerHTML = state.faqs.map((f) => `<div class="accordion-item"><h3><button class="accordion-trigger" type="button" aria-expanded="false" aria-controls="faq-${f.id}">${esc(f.question)}<span aria-hidden="true">+</span></button></h3><div class="accordion-panel" id="faq-${f.id}" hidden><p>${esc(f.answer)}</p></div></div>`).join('');
    box.addEventListener('click', (e) => { const b = e.target.closest('.accordion-trigger'); if (!b) return; const p = $(b.getAttribute('aria-controls')), open = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!open)); p.hidden = open; b.querySelector('span').textContent = open ? '+' : '\u2212'; });
  }
  function renderAll() { renderMetrics(); renderChart(); renderProjects(); renderTeam(); renderFaq(); if (state.openId !== null) renderModal(); }

  function fillSelect(sel, values, first) { const cur = sel.value; sel.innerHTML = first + values.map((v) => `<option>${esc(v)}</option>`).join(''); if ([...sel.options].some((o) => o.value === cur)) sel.value = cur; }
  function populateSelects() {
    const teams = [...new Set([...state.team.map((m) => m.team), ...state.projects.map((p) => p.team)])].sort();
    fillSelect($('team-filter'), teams, '<option value="all">All teams</option>');
    fillSelect($('member-team'), teams, '<option value="all">All teams</option>');
    fillSelect($('np-team'), teams, '<option value="">Select a team</option>');
    fillSelect($('np-owner'), state.team.map((m) => m.name), '<option value="">Select an owner</option>');
  }

  /* ---- details dialog ---- */
  const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
  function renderModal(focusSel) {
    const p = state.projects.find((x) => x.id === state.openId); if (!p) return;
    const v = view(p), assignees = ['Unassigned', ...state.team.map((m) => m.name)];
    $('modal-title').textContent = p.name;
    const cols = STATUSES.map((s) => {
      const items = p.tasks.filter((t) => t.status === s);
      const list = items.length ? `<ul class="task-list">${items.map((t) => `<li><span>${esc(t.title)}</span><span class="task-assignee">Assigned to: ${esc(t.assignee)}</span><label class="visually-hidden" for="ts-${esc(t.id)}">Status for ${esc(t.title)}</label><select id="ts-${esc(t.id)}" data-task="${esc(t.id)}">${STATUSES.map((o) => `<option${o === t.status ? ' selected' : ''}>${o}</option>`).join('')}</select></li>`).join('')}</ul>` : '<p class="muted">No tasks</p>';
      return `<section class="task-col" aria-labelledby="col-${slug(s)}"><h4 id="col-${slug(s)}">${s} (${items.length})</h4>${list}</section>`;
    }).join('');
    const ms = p.milestones.length ? `<ul class="ms-list">${p.milestones.map((m, i) => { const late = !m.done && daysBetween(todayStart(), parseDate(m.date)) < 0; return `<li><input type="checkbox" id="ms-${i}" data-milestone="${i}"${m.done ? ' checked' : ''}><label for="ms-${i}">${esc(m.title)}</label><span class="muted">${esc(fmtDate(m.date))} &middot; ${m.done ? '\u2714 Done' : late ? '\u26A0 Overdue' : 'Upcoming'}</span></li>`; }).join('')}</ul>` : '<p class="muted">No milestones yet.</p>';
    $('modal-body').innerHTML = `<dl class="detail-grid"><div><dt>Owner</dt><dd>${esc(p.owner)}</dd></div><div><dt>Team</dt><dd>${esc(p.team)}</dd></div><div><dt>Status</dt><dd>${esc(v.status)}</dd></div><div><dt>Priority</dt><dd>${esc(p.priority)}</dd></div><div><dt>Due</dt><dd>${esc(fmtDate(p.dueDate))}</dd></div><div><dt>Last updated</dt><dd>${esc(fmtDate(p.updatedAt))}</dd></div><div><dt>Health</dt><dd>${badge(v.health)}</dd></div></dl>${progressBar(v)}<h3>Tasks</h3><div class="task-cols">${cols}</div>
      <form id="task-form" class="add-task" novalidate><div><label for="nt-title">New task</label><input id="nt-title" type="text" maxlength="120" aria-describedby="nt-title-error" autocomplete="off"><p class="field-error" id="nt-title-error"></p></div><div><label for="nt-status">Status</label><select id="nt-status">${STATUSES.map((s) => `<option>${s}</option>`).join('')}</select></div><div><label for="nt-assignee">Assignee</label><select id="nt-assignee">${assignees.map((a) => `<option>${esc(a)}</option>`).join('')}</select></div><div><button type="submit" class="button">Add task</button></div></form>
      <h3>Milestones</h3>${ms}`;
    if (focusSel) { const el = $('modal-body').querySelector(focusSel); if (el) el.focus(); }
  }
  const PAGE_PARTS = ['site-header', 'main-content', 'site-footer'];
  const setInert = (on) => PAGE_PARTS.forEach((id) => { const el = $(id); if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
  function openModal(id, trigger) {
    state.openId = id; state.lastTrigger = trigger || null; renderModal();
    $('project-modal').hidden = false; document.body.classList.add('modal-open'); setInert(true);
    document.addEventListener('keydown', modalKeys); $('modal-title').focus();
  }
  function closeModal() {
    const id = state.openId;
    $('project-modal').hidden = true; document.body.classList.remove('modal-open'); setInert(false);
    document.removeEventListener('keydown', modalKeys); state.openId = null;
    const btn = document.querySelector(`[data-project="${id}"]`) || state.lastTrigger;
    if (btn && document.contains(btn)) btn.focus(); else $('main-content').focus();
  }
  function modalKeys(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const f = [...$('project-modal').querySelectorAll('button, [href], input, select, textarea')].filter((el) => !el.disabled && el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === first || a === $('modal-title'))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }
  function touch(p) { p.updatedAt = isoToday(); save(); }
  function onModalChange(e) {
    const p = state.projects.find((x) => x.id === state.openId), t = e.target; if (!p) return;
    if (t.dataset.task) {
      const task = p.tasks.find((x) => x.id === t.dataset.task); if (!task) return;
      task.status = t.value; touch(p); renderAll(); renderModal(`[data-task="${task.id}"]`);
      announce(`Task "${task.title}" moved to ${task.status}. Project is now ${view(p).progress}% complete.`);
    } else if (t.dataset.milestone !== undefined) {
      const m = p.milestones[Number(t.dataset.milestone)]; if (!m) return;
      m.done = t.checked; touch(p); renderAll(); renderModal(`[data-milestone="${t.dataset.milestone}"]`);
      announce(`Milestone "${m.title}" marked ${m.done ? 'done' : 'not done'}.`);
    }
  }
  function onModalSubmit(e) {
    if (e.target.id !== 'task-form') return; e.preventDefault();
    const p = state.projects.find((x) => x.id === state.openId), title = $('nt-title').value.trim();
    if (!title || title.length > 120) { setError('nt-title', title ? 'Task title must be 120 characters or fewer.' : 'Enter a task title.'); $('nt-title').focus(); announce('The task could not be added. Check the task title.'); return; }
    const task = { id: 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, status: $('nt-status').value, assignee: $('nt-assignee').value };
    p.tasks.push(task); touch(p); renderAll(); renderModal('#nt-title'); announce(`Task "${title}" added to ${task.status}.`);
  }

  /* ---- add project ---- */
  function setError(id, msg) { const input = $(id), err = $(id + '-error'); if (err) err.textContent = msg || ''; if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
  function onProjectSubmit(e) {
    e.preventDefault();
    const name = $('np-name').value.trim(), due = $('np-due').value, errors = {};
    if (!name) errors['np-name'] = 'Enter a project name.';
    else if (name.length > 100) errors['np-name'] = 'Project name must be 100 characters or fewer.';
    else if (state.projects.some((p) => p.name.toLowerCase() === name.toLowerCase())) errors['np-name'] = 'A project with this name already exists.';
    if (!$('np-owner').value) errors['np-owner'] = 'Select an owner.';
    if (!$('np-team').value) errors['np-team'] = 'Select a team.';
    if (!due) errors['np-due'] = 'Enter a due date.'; else if (!isValidIso(due) || parseDate(due).getFullYear() < 2020) errors['np-due'] = 'Enter a valid due date.';
    ['np-name', 'np-owner', 'np-team', 'np-due'].forEach((id) => setError(id, errors[id]));
    const keys = Object.keys(errors);
    if (keys.length) { $(keys[0]).focus(); announce(`The form has ${plural(keys.length, 'error')}. ${errors[keys[0]]}`); return; }
    state.projects.push({ id: state.projects.reduce((m, p) => Math.max(m, p.id), 0) + 1, name, team: $('np-team').value, owner: $('np-owner').value, priority: $('np-priority').value, dueDate: due, updatedAt: isoToday(), tasks: [], milestones: [] });
    const saved = save(); e.target.reset(); populateSelects(); renderAll();
    announce(`Project "${name}" added${saved ? ' and saved in this browser' : ''}. Open its details to add tasks.`);
  }

  /* ---- CSV export ---- */
  function csvCell(v) { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function exportCsv() {
    const rows = filteredViews(); if (!rows.length) { announce('There are no projects to export.'); return; }
    const head = ['Project', 'Team', 'Owner', 'Status', 'Priority', 'Due date', 'Health', 'Progress %', 'Tasks done', 'Tasks total', 'Last updated'];
    const lines = [head.map(csvCell).join(',')].concat(rows.map((v) => [v.name, v.team, v.owner, v.status, v.priority, v.dueDate, v.health.text, v.progress, v.done, v.total, v.updatedAt].map(csvCell).join(',')));
    const url = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
    a.href = url; a.download = `devtrack-projects-${isoToday()}.csv`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    announce(`Exported ${plural(rows.length, 'project')} to CSV.`);
  }

  /* ---- events ---- */
  function resetFilters() {
    Object.assign(state, { search: '', teamFilter: 'all', statusFilter: 'all', priorityFilter: 'all', sort: 'name-asc' });
    $('project-search').value = ''; $('team-filter').value = 'all'; $('status-filter').value = 'all'; $('priority-filter').value = 'all'; $('sort-filter').value = 'name-asc'; renderProjects();
  }
  function bind() {
    const toggle = document.querySelector('.menu-toggle'), list = document.querySelector('.nav-list');
    toggle.addEventListener('click', () => { const o = list.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(o)); });
    list.addEventListener('click', (e) => { if (e.target.closest('a')) { list.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); } });
    $('project-search').addEventListener('input', (e) => { state.search = e.target.value; renderProjects(); });
    [['team-filter', 'teamFilter'], ['status-filter', 'statusFilter'], ['priority-filter', 'priorityFilter'], ['sort-filter', 'sort']].forEach(([id, key]) => $(id).addEventListener('change', (e) => { state[key] = e.target.value; renderProjects(); }));
    $('project-filters').addEventListener('submit', (e) => e.preventDefault());
    $('clear-filters').addEventListener('click', resetFilters);
    $('empty-clear').addEventListener('click', () => { resetFilters(); $('project-search').focus(); });
    $('project-body').addEventListener('click', (e) => { const b = e.target.closest('[data-project]'); if (b) openModal(Number(b.dataset.project), b); });
    document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
    $('modal-body').addEventListener('change', onModalChange); $('modal-body').addEventListener('submit', onModalSubmit);
    $('modal-body').addEventListener('input', (e) => { if (e.target.id === 'nt-title') setError('nt-title', ''); });
    $('project-form').addEventListener('submit', onProjectSubmit);
    $('export-csv').addEventListener('click', exportCsv);
    $('reset-data').addEventListener('click', () => { if (!window.confirm('Discard your changes and restore the sample data?')) return; try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ } load(true).then(() => announce('Sample data restored.')); });
    $('retry-btn').addEventListener('click', () => { announce('Retrying'); load(true); });
    $('member-team').addEventListener('change', (e) => { state.memberTeam = e.target.value; renderTeam(); });
    $('member-status').addEventListener('change', (e) => { state.memberStatus = e.target.value; renderTeam(); });
    document.querySelectorAll('#team-table .sort-button').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.sort;
      if (state.memberSort === k) state.memberDir = state.memberDir === 'asc' ? 'desc' : 'asc'; else { state.memberSort = k; state.memberDir = 'asc'; }
      renderTeam(); announce(`Team table sorted by ${b.textContent.trim()}, ${state.memberDir === 'asc' ? 'ascending' : 'descending'}.`); document.querySelector(`#team-table [data-sort="${k}"]`).focus();
    }));
  }

  /* ---- loading ---- */
  async function getJson(url) {
    if (window.location.protocol === 'file:') throw new Error('Browsers block fetch() of local files when a page is opened from disk.');
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
    return r.json();
  }
  async function load(forceNetwork) {
    $('load-error').hidden = true;
    let usedFallback = false, team, projects, faqs;
    try {
      [team, faqs] = await Promise.all([getJson('data/team-members.json'), getJson('data/faqs.json')]);
      projects = (!forceNetwork && readStorage()) || await getJson('data/projects.json');
      if (![team, projects, faqs].every(Array.isArray)) throw new Error('Unexpected data format');
    } catch (err) {
      console.warn('Using built-in sample data:', err.message);
      usedFallback = true; team = FALLBACK.team; faqs = FALLBACK.faqs;
      projects = (!forceNetwork && readStorage()) || JSON.parse(JSON.stringify(FALLBACK.projects));
    }
    state.team = team; state.projects = projects; state.faqs = faqs;
    populateSelects(); renderAll();
    if (forceNetwork) save();
    if (usedFallback) { $('load-error').hidden = false; $('load-error').querySelector('h2').textContent = 'Showing built-in sample data'; }
  }
  document.addEventListener('DOMContentLoaded', () => { bind(); load(false); });
})();
