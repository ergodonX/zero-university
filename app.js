/* Zero University • Class of 2027 Application */
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, x => '&#' + x.charCodeAt(0) + ';');
  const pad = n => String(n).padStart(2, '0');
  const groups = ['All careers', 'Technology', 'Finance', 'Business', 'Creative'];

  const bank = [...window.tech, ...window.business, ...window.creative];
  const order = [15, 0, 16, 2, 3, 17, 35, 1, 36, 4, 24, 37, 5, 21, 30, ...bank.map((_, i) => i)];
  const tones = [
    'a22924', '173f78', 'b3531c', '205342', '563b70', '205a73', '87405a', '252931',
    '88521c', '762027', '384d83', '316462', '694638', '733252', '9f3921', '264432', '1e3966'
  ];

  const books = [...new Set(order)].map((idx, i) => {
    const [name, goal, course, url, repo, units] = bank[idx];
    return {
      id: i,
      name,
      goal,
      course,
      url,
      repo,
      units,
      group: idx < 15 ? 1 : idx >= 35 ? 4 : (idx === 16 || idx >= 23) ? 3 : 2,
      tone: '#' + tones[i % tones.length],
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    };
  });
  // Added tracks keep their own shelf category (appended after the original 50)
  const addedGroups = {
    'ai-researcher': 1,
    'digital-forensics': 1,
    'gtm-engineer': 3,
    'corporate-lawyer': 3,
    'behavioral-psychologist': 4
  };
  books.forEach(b => {
    if (Object.prototype.hasOwnProperty.call(addedGroups, b.slug)) b.group = addedGroups[b.slug];
  });
  const bySlug = new Map(books.map(b => [b.slug, b]));
  const byId = new Map(books.map(b => [b.id, b]));

  // Phonetic English indefinite article
  function articleFor(name) {
    if (/^(UX|UI|EU|Uni|User|One)/i.test(name)) return 'a';
    if (/^(AI|SEO|SRE|SQL|ML|LLM|iOS|HR|MBA|HTML|XML|R&D)\b/i.test(name)) return 'an';
    if (/^[AEIO]/i.test(name)) return 'an';
    return 'a';
  }

  // Safe localStorage wrapper with zero-v1 schema compatibility & temporary-mode fallback
  let storageAvailable = true;
  let state = { saved: [], done: {} };
  try {
    const probeKey = '__zero_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    const raw = window.localStorage.getItem('zero-v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state = {
          saved: Array.isArray(parsed.saved) ? parsed.saved.filter(Number.isInteger) : [],
          done: (parsed.done && typeof parsed.done === 'object') ? parsed.done : {}
        };
        if (parsed.unlocked === true) state.unlocked = true;
        if (parsed.honors === true) state.honors = true;
      }
    }
  } catch (_) {
    storageAvailable = false;
  }

  if (!storageAvailable) {
    $('#storage-banner').hidden = false;
  }

  function persist() {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem('zero-v1', JSON.stringify(state));
    } catch (_) {
      storageAvailable = false;
      $('#storage-banner').hidden = false;
    }
  }

  const completed = b => Array.isArray(state.done[b.id]) ? state.done[b.id] : [];
  const total = b => completed(b).length;

  let group = 0;
  let savedOnly = false;
  let usefulActionTaken = false;
  let followBarDismissed = false;
  let savedScrollY = 0;
  let lastTriggerEl = null;
  let activeModal = null; // { type: 'book', book } | { type: 'ticket', ... }
  let openMonths = new Set();

  // Toast helper
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function markUsefulAction() {
    if (usefulActionTaken) return;
    usefulActionTaken = true;
    if (!followBarDismissed) {
      $('#follow-bar').hidden = false;
    }
  }

  // Crest SVG helper
  function crestSvg(w, h) {
    return '<svg viewBox="0 0 50 54" width="' + w + '" height="' + h + '" fill="#822b21" aria-hidden="true">' +
      '<path d="M2 3Q13 5 25 0Q37 5 48 3V24Q47 42 25 53Q3 42 2 24Z"/>' +
      '<path stroke="#fff9ee" fill="none" d="M5 6Q15 8 25 3Q35 8 45 6V24Q44 40 25 49Q6 40 5 24Z"/>' +
      '<path fill="#fff9ee" d="M11 18Q17 16 24 20V35Q17 31 11 33ZM39 18Q33 16 26 20V35Q33 31 39 33ZM25 7L26 11 30 12 26 13 25 17 24 13 20 12 24 11Z"/>' +
      '</svg>';
  }

  function bookmarkIcon(on) {
    return '<svg width="18" height="20" viewBox="0 0 22 24" fill="' + (on ? 'currentColor' : 'none') +
      '" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 3 Q4 2 6 2 H16 Q18 2 18 3 V21 L11 16 L4 21 Z"/></svg>';
  }

  function artStyle(bookId) {
    const plate = Math.floor(bookId / 9);
    const col = bookId % 3;
    const row = Math.floor((bookId % 9) / 3);
    return 'background-image:url(plate' + plate + '.webp);background-position:' + (col * 50) + '% ' + (row * 50) + '%';
  }

  function coverMarkup(b, interactive) {
    const words = b.name.split(' ');
    const maxLen = Math.max(...words.map(w => w.length));
    const isThree = words.length >= 3;
    const sz = isThree ? Math.min(9.9, 128 / maxLen) : Math.min(13.0, 134 / maxLen);
    const lh = isThree ? '1.03' : '.99';
    const tag = interactive ? 'a' : 'div';
    const attrs = interactive
      ? 'href="#' + b.slug + '" data-open="' + b.slug + '" aria-label="' + esc(b.name) + ' 12-month roadmap"'
      : 'aria-hidden="true"';

    return '<' + tag + ' class="book" ' + attrs + ' style="--size:' + sz.toFixed(2) + 'cqw;--lh:' + lh + ';--tone:' + b.tone + '">' +
      '<div class="art" style="' + artStyle(b.id) + '"></div>' +
      '<div class="volume">VOL. ' + pad(b.id + 1) + '</div>' +
      '<div class="band">' +
        '<em>A Roadmap to Become ' + articleFor(b.name) + '</em>' +
        '<strong>' + words.map(esc).join('<br>') + '</strong>' +
        '<span>12 MONTHS <b>2027 EDITION</b></span>' +
      '</div>' +
    '</' + tag + '>';
  }

  function draw() {
    const savesBtn = $('#saves');
    savesBtn.classList.toggle('on', savedOnly);
    savesBtn.setAttribute('aria-pressed', String(savedOnly));
    savesBtn.setAttribute('aria-label', 'Saved books' + (state.saved.length ? ' (' + state.saved.length + ')' : ''));
    savesBtn.innerHTML = bookmarkIcon(savedOnly || state.saved.length > 0) +
      '<span class="saves-label">Saved</span>' +
      (state.saved.length ? '<span class="count-pill">' + state.saved.length + '</span>' : '');

    $('#tabs').innerHTML = groups.map((g, i) =>
      '<button type="button" role="tab" aria-selected="' + (group === i) + '" data-group="' + i + '" class="' + (group === i ? 'on' : '') + '">' + esc(g) + '</button>'
    ).join('');

    const qInput = $('#q');
    const term = qInput.value.trim().toLowerCase();
    $('#q-clear').hidden = !qInput.value.length;
    $('#q-kbd').hidden = !!qInput.value.length;

    let list = books.filter(b =>
      (!group || group === b.group) &&
      (!savedOnly || state.saved.includes(b.id)) &&
      (!term || [b.name, b.goal, b.course, b.repo, groups[b.group]].join(' ').toLowerCase().includes(term))
    );

    const sortVal = $('#sort').value;
    if (sortVal === 'az') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortVal === 'progress') {
      list.sort((a, b) => (total(b) - total(a)) || (a.id - b.id));
    }

    if (!list.length) {
      const heading = savedOnly ? 'No saved books yet' : 'No matching careers';
      const copy = savedOnly
        ? 'Tap the bookmark icon on any textbook cover to keep it in your reading shelf.'
        : 'Try a broader keyword or clear your active filters to browse all 55 career roadmaps.';
      $('#books').innerHTML = '<div class="empty"><h3>' + heading + '</h3><p>' + copy + '</p><button type="button" class="light" id="empty-reset">Browse all 55 careers</button></div>';
      const resetBtn = $('#empty-reset');
      if (resetBtn) resetBtn.onclick = resetFilters;
      return;
    }

    $('#books').innerHTML = list.map(b => {
      const isSaved = state.saved.includes(b.id);
      const doneCount = total(b);
      return '<div class="item" style="--tone:' + b.tone + '">' +
        coverMarkup(b, true) +
        '<button type="button" class="mark" data-save="' + b.id + '" aria-label="' + (isSaved ? 'Remove ' : 'Save ') + esc(b.name) + '" aria-pressed="' + isSaved + '">' +
          bookmarkIcon(isSaved) +
        '</button>' +
        (doneCount
          ? '<div class="progress"><div style="width:' + (doneCount / 12 * 100).toFixed(1) + '%"></div></div>' +
            '<div class="item-meta"><small>' + doneCount + ' OF 12 COMPLETE</small></div>'
          : '') +
      '</div>';
    }).join('');
  }

  function resetFilters() {
    savedOnly = false;
    group = 0;
    $('#q').value = '';
    $('#sort').value = 'featured';
    draw();
  }

  function toggleSave(bookId) {
    const idx = state.saved.indexOf(bookId);
    if (idx >= 0) {
      state.saved.splice(idx, 1);
      toast('Removed from Saved');
    } else {
      state.saved.push(bookId);
      markUsefulAction();
      toast('Saved to your reading shelf');
    }
    persist();
    draw();
  }

  function toggleMonthDone(book, monthIdx) {
    const arr = new Set(completed(book));
    let added = false;
    if (arr.has(monthIdx)) {
      arr.delete(monthIdx);
    } else {
      arr.add(monthIdx);
      added = true;
      markUsefulAction();
    }
    const next = [...arr].sort((a, b) => a - b);
    if (next.length) {
      state.done[book.id] = next;
    } else {
      delete state.done[book.id];
    }
    persist();
    draw();
    if (added) {
      toast('Month ' + pad(monthIdx + 1) + ' marked complete');
    } else {
      toast('Month ' + pad(monthIdx + 1) + ' unmarked');
    }
  }

  // Clipboard with manual fallback dialog
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        toast(successMsg || 'Copied to clipboard');
        return true;
      }
      throw new Error('Clipboard API unavailable');
    } catch (_) {
      openCopyFallback(text);
      return false;
    }
  }

  function openCopyFallback(text) {
    const dlg = $('#copy-fallback');
    dlg.innerHTML = '<div class="modal-shell"><div class="modal-panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px">' +
        '<h3 id="copy-fallback-title" style="font:600 22px var(--serif)">Copy tutor prompt manually</h3>' +
        '<button type="button" class="modal-close" id="copy-fallback-close">Close</button>' +
      '</div>' +
      '<p style="margin-top:8px;font-size:14px">Your browser blocked automatic clipboard access. Select and copy the prompt below, then paste it into ChatGPT or Claude.</p>' +
      '<textarea id="copy-fallback-ta" readonly></textarea>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px">' +
        '<button type="button" class="light" id="copy-fallback-select">Select all</button>' +
        '<button type="button" class="dark" id="copy-fallback-done">Done</button>' +
      '</div>' +
    '</div></div>';
    const ta = dlg.querySelector('#copy-fallback-ta');
    ta.value = text;
    dlg.showModal();
    ta.focus();
    ta.select();
    const closeFn = () => dlg.close();
    dlg.querySelector('#copy-fallback-close').onclick = closeFn;
    dlg.querySelector('#copy-fallback-done').onclick = closeFn;
    dlg.querySelector('#copy-fallback-select').onclick = () => { ta.focus(); ta.select(); };
    dlg.onclick = e => { if (e.target === dlg || e.target.classList.contains('modal-shell')) closeFn(); };
  }

  // Modal lifecycle helpers
  function openModalShell(html, panelClass) {
    const modal = $('#modal');
    modal.innerHTML = '<div class="modal-shell" id="modal-shell">' +
      '<div class="modal-panel ' + (panelClass || '') + '" id="modal-panel">' + html + '</div>' +
    '</div>';
    if (!modal.open) {
      modal.showModal();
    }
    document.body.style.overflow = 'hidden';
    const shell = $('#modal-shell');
    shell.onclick = e => {
      if (e.target === shell) closeModal(true);
    };
  }

  function closeModal(updateHash) {
    const modal = $('#modal');
    if (modal.open) modal.close();
    modal.innerHTML = '';
    document.body.style.overflow = '';
    const prevType = activeModal ? activeModal.type : null;
    activeModal = null;

    if (updateHash && prevType === 'book' && window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }

    window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    if (lastTriggerEl && document.contains(lastTriggerEl)) {
      lastTriggerEl.focus({ preventScroll: true });
    }
  }

  // Priority 1, 2, 3: Open Book Modal
  function firstIncompleteMonth(book) {
    const doneSet = new Set(completed(book));
    for (let i = 0; i < 12; i++) {
      if (!doneSet.has(i)) return i;
    }
    return 11;
  }

  function openBook(book, pushHash) {
    if (!activeModal) {
      savedScrollY = window.scrollY;
      if (document.activeElement && document.activeElement !== document.body) {
        lastTriggerEl = document.activeElement;
      }
    }
    activeModal = { type: 'book', book };
    openMonths = new Set([firstIncompleteMonth(book)]);

    if (pushHash && window.location.hash !== '#' + book.slug) {
      history.pushState(null, '', '#' + book.slug);
    }

    renderBookModal(book);
    const closeBtn = $('#modal-close-btn');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function renderBookModal(book) {
    const doneList = completed(book);
    const doneSet = new Set(doneList);
    const doneCount = doneList.length;
    const isSaved = state.saved.includes(book.id);
    const nextIdx = firstIncompleteMonth(book);
    const nextTitle = book.units[nextIdx].split('|')[0];
    const allDone = doneCount === 12;
    const resNote = window.ZERO_GUIDES.RESOURCE_NOTES[book.slug];

    const monthsHtml = book.units.map((u, idx) => {
      const [mTitle, mTask] = u.split('|');
      const details = window.ZERO_GUIDES.buildMonthDetails(book, idx, mTitle, mTask);
      const isDone = doneSet.has(idx);
      const isOpen = openMonths.has(idx);

      return '<article class="month-card' + (isOpen ? ' open' : '') + (isDone ? ' done' : '') + '" data-month-card="' + idx + '" style="--tone:' + book.tone + '">' +
        '<button type="button" class="month-trigger" data-toggle-month="' + idx + '" aria-expanded="' + isOpen + '">' +
          '<span class="month-left">' +
            '<span class="month-badge">MONTH ' + pad(idx + 1) + '</span>' +
            '<span class="month-title">' + esc(mTitle) + '</span>' +
          '</span>' +
          '<span class="month-right">' +
            (isDone ? '<span class="month-status">Completed</span>' : '') +
            '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
          '</span>' +
        '</button>' +
        '<div class="month-body">' +
          '<div class="month-pointer">Study section: ' + esc(details.pointer) + '</div>' +
          '<p class="month-task">' + esc(mTask) + '</p>' +
          '<div class="month-criteria">' +
            '<div class="criteria-box"><strong>Done when</strong><p>' + esc(details.doneWhen) + '</p></div>' +
            '<div class="criteria-box"><strong>Expected output</strong><p>' + esc(details.expectedOutput) + '</p></div>' +
          '</div>' +
          '<div class="month-actions">' +
            '<button type="button" class="light done-btn' + (isDone ? ' is-done' : '') + '" data-complete-month="' + idx + '">' +
              (isDone ? 'Completed · Undo' : 'Mark complete') +
            '</button>' +
            '<button type="button" class="dark" data-copy-prompt="' + idx + '">Copy tutor prompt</button>' +
            '<a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" class="light">Open ChatGPT &#8599;</a>' +
            '<a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer" class="light">Open Claude &#8599;</a>' +
          '</div>' +
          '<div class="tutor-note">No built-in AI here. Copy the prompt first, then open ChatGPT or Claude and paste with Cmd/Ctrl+V.</div>' +
        '</div>' +
      '</article>';
    }).join('');

    const html = '<div class="modal-topbar" style="--tone:' + book.tone + '">' +
      '<div class="modal-crumb"><span class="dot"></span><span>VOL. ' + pad(book.id + 1) + '</span><span>&middot;</span><span>' + esc(groups[book.group]) + '</span></div>' +
      '<button type="button" class="modal-close" id="modal-close-btn">Close <kbd>Esc</kbd></button>' +
    '</div>' +
    '<div class="book-layout" style="--tone:' + book.tone + '">' +
      '<aside class="book-aside">' +
        '<div class="aside-cover-wrap">' + coverMarkup(book, false) + '</div>' +
        '<div class="aside-actions">' +
          '<button type="button" class="light" id="book-save-btn">' + bookmarkIcon(isSaved) + '<span>' + (isSaved ? 'Saved' : 'Save book') + '</span></button>' +
          '<button type="button" class="dark" id="book-ticket-btn">Get Student ID</button>' +
        '</div>' +
        '<div class="aside-card">' +
          '<h3>12-Month Goal</h3>' +
          '<p>' + esc(book.goal) + '</p>' +
        '</div>' +
        '<div class="aside-card">' +
          '<h3>Primary Free Resource</h3>' +
          '<a class="resource-link" href="' + esc(book.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<span>' + esc(book.course) + '</span><span>&#8599;</span>' +
          '</a>' +
          '<span class="resource-url">' + esc(book.url.replace(/^https?:\/\//, '')) + '</span>' +
          (resNote
            ? '<span class="caveat-badge">' + esc(resNote.badge) + '</span><p class="caveat-note">' + esc(resNote.note) + '</p>'
            : '<span class="caveat-badge" style="background:#edf5ee;color:#1f4e37;border-color:#c6dfc9">Free · Open access</span>') +
        '</div>' +
        '<div class="aside-card">' +
          '<h3>Reference Repository</h3>' +
          '<a class="resource-link" href="https://github.com/' + esc(book.repo) + '" target="_blank" rel="noopener noreferrer">' +
            '<span>' + esc(book.repo) + '</span><span>&#8599;</span>' +
          '</a>' +
          '<span class="resource-url">github.com/' + esc(book.repo) + '</span>' +
        '</div>' +
        '<div class="aside-follow">' +
          '<div>Built by <strong>@ergodonx</strong> as a free self-study library. No paywalls or gates.</div>' +
          '<a href="https://x.com/ergodonx" target="_blank" rel="noopener noreferrer">Follow @ergodonx &#8599;</a>' +
        '</div>' +
      '</aside>' +
      '<section class="roadmap-col">' +
        '<div class="roadmap-head">' +
          '<small>12-MONTH ROADMAP</small>' +
          '<h2>' + esc(book.name) + '</h2>' +
          '<div class="roadmap-progress-row">' +
            '<div class="roadmap-progress-meta">' +
              '<div class="roadmap-progress-label"><span>' + doneCount + ' / 12 months complete</span><span>' + Math.round(doneCount / 12 * 100) + '%</span></div>' +
              '<div class="roadmap-bar"><div class="roadmap-bar-fill" style="width:' + (doneCount / 12 * 100).toFixed(1) + '%"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="next-step-box">' +
            '<div class="next-step-text">' +
              '<small>' + (allDone ? 'ROADMAP COMPLETE' : 'NEXT STEP') + '</small>' +
              '<strong>' + (allDone ? 'All 12 months completed — claim your Class of 2027 Student ID' : ('Month ' + pad(nextIdx + 1) + ': ' + esc(nextTitle))) + '</strong>' +
            '</div>' +
            '<button type="button" class="dark" id="continue-btn">' + (allDone ? 'Get Student ID' : 'Continue') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="months-list" id="months-list">' + monthsHtml + '</div>' +
      '</section>' +
    '</div>';

    openModalShell(html, 'book-panel');

    $('#modal-close-btn').onclick = () => closeModal(true);
    $('#book-save-btn').onclick = () => {
      toggleSave(book.id);
      renderBookModal(book);
    };
    $('#book-ticket-btn').onclick = () => openTicketModal(book.id);
    $('#continue-btn').onclick = () => {
      if (allDone) {
        openTicketModal(book.id);
        return;
      }
      openMonths.add(nextIdx);
      renderBookModal(book);
      const target = document.querySelector('[data-month-card="' + nextIdx + '"]');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const monthsList = $('#months-list');
    monthsList.onclick = e => {
      const toggleBtn = e.target.closest('[data-toggle-month]');
      if (toggleBtn) {
        const idx = +toggleBtn.dataset.toggleMonth;
        if (openMonths.has(idx)) openMonths.delete(idx);
        else openMonths.add(idx);
        renderBookModal(book);
        return;
      }
      const completeBtn = e.target.closest('[data-complete-month]');
      if (completeBtn) {
        const idx = +completeBtn.dataset.completeMonth;
        toggleMonthDone(book, idx);
        renderBookModal(book);
        return;
      }
      const copyBtn = e.target.closest('[data-copy-prompt]');
      if (copyBtn) {
        const idx = +copyBtn.dataset.copyPrompt;
        const [mTitle, mTask] = book.units[idx].split('|');
        const details = window.ZERO_GUIDES.buildMonthDetails(book, idx, mTitle, mTask);
        let prompt = window.ZERO_GUIDES.buildTutorPrompt(book, idx, mTitle, mTask, details);
        if (state.honors) {
          prompt += '\n\nHONORS STUDY MODE: After each milestone, quiz me with 3 hard interview-level questions and grade my project output like a senior hiring manager.';
        }
        markUsefulAction();
        copyText(prompt, state.honors ? 'Honors tutor prompt copied — paste into ChatGPT or Claude' : 'Tutor prompt copied — paste into ChatGPT or Claude');
      }
    };
  }

  // Priority 4: Two-Step Class of 2027 Student ID Card Generator
  function computePassNumber(book, learnerName) {
    const seed = (book.slug + '|' + (learnerName || 'student').toLowerCase().trim());
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const num = (Math.abs(h) % 9000) + 1000;
    return 'ZU-2027-' + num;
  }

  function openTicketModal(preselectedBookId) {
    if (!activeModal) {
      savedScrollY = window.scrollY;
      if (document.activeElement && document.activeElement !== document.body) {
        lastTriggerEl = document.activeElement;
      }
    }
    const chosenId = (typeof preselectedBookId === 'number' && byId.has(preselectedBookId))
      ? preselectedBookId
      : books[0].id;

    activeModal = {
      type: 'ticket',
      step: typeof preselectedBookId === 'number' ? 2 : 1,
      bookId: chosenId,
      filter: '',
      learnerName: '',
      error: ''
    };
    renderTicketModal();
  }

  function renderTicketCardHtml(book, learnerName) {
    const displayName = (learnerName || '').trim() || 'Your Name or @handle';
    const passNo = computePassNumber(book, learnerName || book.slug);
    return '<div class="id-card" style="--tone:' + book.tone + '">' +
      '<div class="id-card-inner">' +
        '<div class="id-card-top">' +
          '<div class="id-card-brand">' + crestSvg(24, 26) + '<span>Zero University</span></div>' +
          '<div class="id-card-class">Class of 2027</div>' +
        '</div>' +
        '<div class="id-card-mid">' +
          '<div class="id-card-engraving"><div class="id-card-art" style="' + artStyle(book.id) + '"></div></div>' +
          '<div class="id-card-details">' +
            '<div class="id-card-label">Independent Study Pass</div>' +
            '<div class="id-card-name" id="preview-learner-name">' + esc(displayName) + '</div>' +
            '<div class="id-card-track-pill">' + esc(book.name) + '</div>' +
            '<div class="id-card-tuition">$0 tuition &middot; 12-month roadmap</div>' +
          '</div>' +
        '</div>' +
        '<div class="id-card-bottom">' +
          '<span class="id-card-num">' + esc(passNo) + '</span>' +
          '<span>zero university &middot; @ergodonx</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderTicketModal() {
    const st = activeModal;
    const book = byId.get(st.bookId) || books[0];
    let rightHtml = '';

    if (st.step === 1) {
      const f = st.filter.trim().toLowerCase();
      const filtered = books.filter(b => !f || b.name.toLowerCase().includes(f) || groups[b.group].toLowerCase().includes(f));
      rightHtml = '<div class="step-eyebrow">Step 1 of 2</div>' +
        '<div class="step-bar"><span class="active"></span><span></span></div>' +
        '<h2>Choose your career track</h2>' +
        '<p class="sub">Pick the textbook you are starting in 2027. Your engraving and roadmap link will be printed on the pass.</p>' +
        '<input type="search" class="picker-search" id="picker-search" placeholder="Filter 55 careers..." aria-label="Filter careers">' +
        '<div class="picker-list" id="picker-list" role="listbox" aria-label="Career tracks">' +
          (filtered.length
            ? filtered.map(b =>
                '<button type="button" role="option" aria-selected="' + (b.id === st.bookId) + '" class="picker-opt' + (b.id === st.bookId ? ' selected' : '') + '" data-pick="' + b.id + '">' +
                  '<span class="picker-opt-left"><span class="picker-dot" style="background:' + b.tone + '"></span><span>' + esc(b.name) + '</span></span>' +
                  '<span class="picker-vol">VOL. ' + pad(b.id + 1) + '</span>' +
                '</button>'
              ).join('')
            : '<div style="padding:18px;text-align:center;color:var(--muted);font-size:14px">No careers match "' + esc(st.filter) + '"</div>') +
        '</div>' +
        '<div class="step-actions">' +
          '<button type="button" class="dark" id="step1-next">Continue to Step 2 &rarr;</button>' +
        '</div>';
    } else if (st.step === 2) {
      rightHtml = '<div class="step-eyebrow">Step 2 of 2</div>' +
        '<div class="step-bar"><span class="active"></span><span class="active"></span></div>' +
        '<h2>Personalize your pass</h2>' +
        '<p class="sub">Enter the name or @handle you want printed on your Class of 2027 independent study pass.</p>' +
        '<label class="field-label" for="learner-name-input">Name or @handle</label>' +
        '<input type="text" id="learner-name-input" class="text-input" maxlength="40" placeholder="e.g. Alex Chen or @alexbuilds" autocomplete="off">' +
        '<div class="field-error" id="name-error">' + esc(st.error) + '</div>' +
        '<div class="step-actions">' +
          '<button type="button" class="light" id="step2-back">&larr; Back</button>' +
          '<button type="button" class="dark" id="step2-generate">Generate Student ID</button>' +
        '</div>';
    } else {
      const bookUrl = window.location.origin + window.location.pathname + '#' + book.slug;
      const tweetText = 'just claimed my Zero University Class of 2027 study pass\n\n' +
        'track: ' + book.name + ' ($0 tuition, 12-month roadmap)\n\n' +
        'pick your first book';
      const intentUrl = 'https://x.com/intent/tweet?text=' + encodeURIComponent(tweetText) + '&url=' + encodeURIComponent(bookUrl);

      rightHtml = '<div class="step-eyebrow">Class of 2027 Pass Ready</div>' +
        '<div class="step-bar"><span class="active"></span><span class="active"></span></div>' +
        '<h2>Your Student ID is ready</h2>' +
        '<p class="sub">Independent study pass for <strong>' + esc(book.name) + '</strong>. Save the high-res PNG or share your track on X.</p>' +
        '<div class="ticket-done-actions">' +
          '<div class="ticket-done-row">' +
            '<button type="button" class="dark" id="download-png-btn">Download PNG</button>' +
            '<a href="' + esc(intentUrl) + '" target="_blank" rel="noopener noreferrer" class="light" id="share-x-btn">Share on X &#8599;</a>' +
          '</div>' +
          '<p class="share-note">Tip: Download the PNG first, then attach the image manually in the X post composer.</p>' +
          '<div style="display:flex;gap:10px;margin-top:4px">' +
            '<button type="button" class="ghost" id="edit-ticket-btn">&larr; Edit details</button>' +
            '<button type="button" class="ghost" id="open-chosen-book">Open ' + esc(book.name) + ' roadmap &rarr;</button>' +
          '</div>' +
        '</div>' +
        '<div class="ticket-follow-box">' +
          '<div><strong>Follow @ergodonx on X</strong><span>Voluntary — get new roadmaps and 2027 updates.</span></div>' +
          '<a href="https://x.com/ergodonx" target="_blank" rel="noopener noreferrer" class="dark follow-cta">Follow @ergodonx &#8599;</a>' +
        '</div>';
    }

    const html = '<div class="modal-topbar">' +
      '<div class="modal-crumb">' + crestSvg(20, 22) + '<span>Zero University &middot; Student ID</span></div>' +
      '<button type="button" class="modal-close" id="modal-close-btn">Close <kbd>Esc</kbd></button>' +
    '</div>' +
    '<div class="ticket-layout">' +
      '<div class="ticket-preview-pane" id="ticket-preview-pane">' +
        renderTicketCardHtml(book, st.learnerName) +
        '<div class="preview-caption">Independent study pass &middot; Not an accredited degree or institutional enrollment</div>' +
      '</div>' +
      '<div class="ticket-form-pane">' + rightHtml + '</div>' +
    '</div>';

    openModalShell(html, 'ticket-panel');
    $('#modal-close-btn').onclick = () => closeModal(true);

    if (st.step === 1) {
      const searchEl = $('#picker-search');
      searchEl.value = st.filter;
      searchEl.oninput = e => {
        st.filter = e.target.value;
        renderTicketModal();
        const nextSearch = $('#picker-search');
        if (nextSearch) {
          nextSearch.focus();
          nextSearch.setSelectionRange(st.filter.length, st.filter.length);
        }
      };
      $('#picker-list').onclick = e => {
        const opt = e.target.closest('[data-pick]');
        if (!opt) return;
        st.bookId = +opt.dataset.pick;
        renderTicketModal();
      };
      $('#step1-next').onclick = () => {
        st.step = 2;
        st.error = '';
        renderTicketModal();
      };
    } else if (st.step === 2) {
      const inputEl = $('#learner-name-input');
      inputEl.value = st.learnerName;
      inputEl.focus();
      inputEl.oninput = e => {
        st.learnerName = e.target.value;
        st.error = '';
        const errEl = $('#name-error');
        if (errEl) errEl.textContent = '';
        const prevName = $('#preview-learner-name');
        if (prevName) prevName.textContent = st.learnerName.trim() || 'Your Name or @handle';
        const numEl = document.querySelector('.id-card-num');
        if (numEl) numEl.textContent = computePassNumber(book, st.learnerName || book.slug);
      };
      inputEl.onkeydown = e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          $('#step2-generate').click();
        }
      };
      $('#step2-back').onclick = () => {
        st.step = 1;
        renderTicketModal();
      };
      $('#step2-generate').onclick = () => {
        const cleaned = st.learnerName.trim();
        if (!cleaned) {
          st.error = 'Please enter your name or @handle.';
          $('#name-error').textContent = st.error;
          inputEl.focus();
          return;
        }
        st.learnerName = cleaned.slice(0, 40);
        st.step = 3;
        renderTicketModal();
      };
    } else {
      $('#download-png-btn').onclick = () => downloadTicketPng(book, st.learnerName);
      $('#edit-ticket-btn').onclick = () => {
        st.step = 2;
        renderTicketModal();
      };
      $('#open-chosen-book').onclick = () => openBook(book, true);
    }
  }

  // High-res 1800x1125 offscreen canvas PNG generator
  async function downloadTicketPng(book, learnerName) {
    const btn = $('#download-png-btn');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Rendering PNG...';
    }
    try {
      await document.fonts.ready;
      const plateNum = Math.floor(book.id / 9);
      const col = book.id % 3;
      const row = Math.floor((book.id % 9) / 3);

      const img = await new Promise((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = 'plate' + plateNum + '.webp';
      });

      const W = 1800;
      const H = 1125;
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const ctx = c.getContext('2d');

      // Warm paper background
      ctx.fillStyle = '#f8f7f2';
      ctx.fillRect(0, 0, W, H);

      // Card surface with subtle shadow
      const padX = 72;
      const padY = 64;
      const cw = W - padX * 2;
      const ch = H - padY * 2;
      ctx.save();
      ctx.shadowColor = 'rgba(34,27,15,0.18)';
      ctx.shadowBlur = 44;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = '#fffef8';
      roundRect(ctx, padX, padY, cw, ch, 26);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#cfc9b8';
      ctx.lineWidth = 3;
      roundRect(ctx, padX, padY, cw, ch, 26);
      ctx.stroke();

      // Double academic inner border
      const ix = padX + 34;
      const iy = padY + 34;
      const iw = cw - 68;
      const ih = ch - 68;
      ctx.strokeStyle = '#24231f';
      ctx.lineWidth = 4;
      roundRect(ctx, ix, iy, iw, ih, 14);
      ctx.stroke();

      ctx.strokeStyle = '#ddd6c5';
      ctx.lineWidth = 2;
      roundRect(ctx, ix + 10, iy + 10, iw - 20, ih - 20, 10);
      ctx.stroke();

      // Top bar: crest + Zero University + CLASS OF 2027
      drawCrest(ctx, ix + 48, iy + 40, 1.35);
      ctx.fillStyle = '#24231f';
      ctx.font = '600 46px source-serif-4, Georgia, serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('Zero University', ix + 132, iy + 78);

      ctx.fillStyle = '#862d23';
      ctx.font = '600 26px dm-sans, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('CLASS OF 2027', ix + iw - 48, iy + 78);
      ctx.textAlign = 'left';

      // Top divider
      ctx.strokeStyle = '#e2dccb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ix + 48, iy + 144);
      ctx.lineTo(ix + iw - 48, iy + 144);
      ctx.stroke();

      // Engraving frame & cropped real sprite cell (inset 3px to prevent neighbor bleed)
      const artBox = 420;
      const artX = ix + 56;
      const artY = iy + 196;
      ctx.fillStyle = '#fffef9';
      roundRect(ctx, artX, artY, artBox, artBox, 16);
      ctx.fill();
      ctx.strokeStyle = '#e4decb';
      ctx.lineWidth = 2.5;
      roundRect(ctx, artX, artY, artBox, artBox, 16);
      ctx.stroke();

      const cellW = img.naturalWidth / 3;
      const cellH = img.naturalHeight / 3;
      const inset = 4;
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(
        img,
        col * cellW + inset, row * cellH + inset, cellW - inset * 2, cellH - inset * 2,
        artX + 20, artY + 20, artBox - 40, artBox - 40
      );
      ctx.restore();

      // Right-hand details
      const dx = artX + artBox + 62;
      const maxTextW = ix + iw - dx - 52;

      ctx.fillStyle = state.honors ? '#822b21' : '#69685f';
      ctx.font = '600 24px dm-sans, sans-serif';
      ctx.fillText(state.honors ? 'HONORS STUDY PASS ★' : 'INDEPENDENT STUDY PASS', dx, artY + 56);

      // Learner Name (auto-fit if long)
      let nameSize = 72;
      ctx.font = '600 ' + nameSize + 'px source-serif-4, Georgia, serif';
      while (ctx.measureText(learnerName).width > maxTextW && nameSize > 38) {
        nameSize -= 4;
        ctx.font = '600 ' + nameSize + 'px source-serif-4, Georgia, serif';
      }
      ctx.fillStyle = '#24231f';
      ctx.fillText(learnerName, dx, artY + 138);

      // Career track pill
      ctx.font = '600 34px dm-sans, sans-serif';
      const trackLabel = book.name;
      const pillW = Math.min(maxTextW, ctx.measureText(trackLabel).width + 54);
      const pillH = 68;
      const pillY = artY + 206;
      ctx.fillStyle = book.tone;
      roundRect(ctx, dx, pillY, pillW, pillH, 12);
      ctx.fill();
      ctx.fillStyle = '#fffdf8';
      ctx.fillText(trackLabel, dx + 27, pillY + pillH / 2 + 1);

      // Tuition & Edition details
      ctx.fillStyle = '#4f4c43';
      ctx.font = '500 30px dm-sans, sans-serif';
      ctx.fillText('$0 tuition  ·  12-month roadmap  ·  VOL. ' + pad(book.id + 1), dx, pillY + 124);

      ctx.fillStyle = '#7b786d';
      ctx.font = '400 24px dm-sans, sans-serif';
      ctx.fillText('Independent self-study library · Not an accredited degree', dx, pillY + 174);

      // Bottom divider
      const botLineY = iy + ih - 122;
      ctx.strokeStyle = '#e2dccb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ix + 48, botLineY);
      ctx.lineTo(ix + iw - 48, botLineY);
      ctx.stroke();

      // Bottom pass number + @ergodonx
      const passNo = computePassNumber(book, learnerName);
      ctx.fillStyle = '#24231f';
      ctx.font = '600 28px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(passNo, ix + 48, botLineY + 60);

      ctx.fillStyle = '#69685f';
      ctx.font = '600 24px dm-sans, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('ZERO UNIVERSITY  ·  @ERGODONX', ix + iw - 48, botLineY + 60);
      ctx.textAlign = 'left';

      const dataUrl = c.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'zero-university-2027-' + book.slug + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast('High-res Student ID PNG downloaded');
    } catch (err) {
      toast('Could not render PNG — please try again');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Download PNG';
      }
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCrest(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#822b21';
    ctx.fill(new Path2D('M2 3Q13 5 25 0Q37 5 48 3V24Q47 42 25 53Q3 42 2 24Z'));
    ctx.strokeStyle = '#fff9ee';
    ctx.lineWidth = 1.4;
    ctx.stroke(new Path2D('M5 6Q15 8 25 3Q35 8 45 6V24Q44 40 25 49Q6 40 5 24Z'));
    ctx.fillStyle = '#fff9ee';
    ctx.fill(new Path2D('M11 18Q17 16 24 20V35Q17 31 11 33ZM39 18Q33 16 26 20V35Q33 31 39 33ZM25 7L26 11 30 12 26 13 25 17 24 13 20 12 24 11Z'));
    ctx.restore();
  }

  // Hash routing
  function handleHash() {
    if (entryLocked) return;
    const slug = window.location.hash.replace(/^#/, '').trim();
    if (!slug) {
      if (activeModal && activeModal.type === 'book') {
        closeModal(false);
      }
      return;
    }
    const book = bySlug.get(slug);
    if (book) {
      openBook(book, false);
    }
  }

  // Event wiring
  $('#q').oninput = draw;
  $('#q-clear').onclick = () => {
    $('#q').value = '';
    draw();
    $('#q').focus();
  };
  $('#sort').onchange = draw;
  $('#saves').onclick = () => {
    savedOnly = !savedOnly;
    if (savedOnly) {
      group = 0;
      $('#q').value = '';
    }
    draw();
  };
  $('#card').onclick = () => openTicketModal();
  $('#brand-link').onclick = e => {
    e.preventDefault();
    resetFilters();
    if (activeModal) closeModal(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  $('#follow-dismiss').onclick = () => {
    followBarDismissed = true;
    $('#follow-bar').hidden = true;
  };
  $('#tabs').onclick = e => {
    const btn = e.target.closest('[data-group]');
    if (!btn) return;
    group = +btn.dataset.group;
    draw();
    const on = $('#tabs .on');
    if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  $('#books').onclick = e => {
    const mark = e.target.closest('.mark');
    if (mark) {
      e.preventDefault();
      toggleSave(+mark.dataset.save);
      return;
    }
    const bookLink = e.target.closest('[data-open]');
    if (bookLink) {
      e.preventDefault();
      lastTriggerEl = bookLink;
      const b = bySlug.get(bookLink.dataset.open);
      if (b) openBook(b, true);
    }
  };

  // Native dialog cancel (Escape key)
  $('#modal').addEventListener('cancel', e => {
    e.preventDefault();
    closeModal(true);
  });

  // Global keyboard shortcuts (/ to focus search, Escape to clear search)
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !activeModal) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        $('#q').focus();
      }
    } else if (e.key === 'Escape' && !activeModal) {
      if ($('#q').value) {
        $('#q').value = '';
        draw();
      }
    }
  });


  // Two-step entry gate: Step 1 mandatory Follow @ergodonx, Step 2 optional Honors copy-link boost
  const entryGate = $('#entry-gate');
  let entryLocked = state.unlocked !== true;
  let entryVisible = false;
  let entryRevealTimer = null;
  let entryTimer = null;
  let entryDeadline = 0;
  const entryBackground = [...document.body.children].filter(el => el !== entryGate && el.tagName !== 'SCRIPT');

  function isXPostLink(value) {
    const v = value.trim();
    if (!v || /\s/.test(v)) return false;
    return /^(?:https?:\/\/)?(?:(?:www|mobile)\.)?(?:x\.com|twitter\.com)\/[^/?#\s]+\/status\/\d+\/?(?:\?[^#\s]*)?(?:#[^\s]*)?$/i.test(v);
  }

  function showEntryError(message) {
    const error = $('#entry-error');
    error.textContent = message;
    error.hidden = !message;
    $('#entry-link').setAttribute('aria-invalid', String(!!message));
  }

  function goToBonusStep() {
    clearInterval(entryTimer);
    entryTimer = null;
    state.unlocked = true;
    persist();
    $('#entry-step1').hidden = true;
    $('#entry-step2').hidden = false;
    $('#entry-step-label').textContent = 'STEP 2 OF 2 (OPTIONAL)';
    $('#entry-done-label').textContent = 'BONUS BOOST';
    $('#entry-progress').setAttribute('aria-valuenow', '1');
    $('#entry-progress-fill').style.width = '60%';
    $('#entry-step2-title').focus({ preventScroll: true });
  }

  function unlockEntry(withHonors) {
    if (!entryLocked || entryGate.classList.contains('entry-closing')) return;
    clearInterval(entryTimer);
    entryTimer = null;
    state.unlocked = true;
    if (withHonors) state.honors = true;
    persist();
    $('#entry-progress-fill').style.width = '100%';
    $('#entry-progress').setAttribute('aria-valuenow', '2');
    $('#entry-done-label').textContent = withHonors ? 'HONORS UNLOCKED' : 'LIBRARY READY';
    entryGate.classList.add('entry-closing');
    document.documentElement.classList.remove('entry-pending');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      entryLocked = false;
      entryGate.hidden = true;
      entryBackground.forEach(el => { el.inert = false; });
      lastTriggerEl = null;
      handleHash();
      if (withHonors) showToast('Honors Study Mode unlocked');
      if (!activeModal) {
        const brand = $('#brand-link');
        brand.focus({ preventScroll: true });
      }
    }, reduced ? 0 : 400);
  }

  if (entryLocked) {
    $('#entry-crest').innerHTML = crestSvg(44, 48);
    $('#entry-book-ai').innerHTML = coverMarkup(bySlug.get('ai-engineer'), false);
    $('#entry-book-quant').innerHTML = coverMarkup(bySlug.get('quant-trader'), false);

    $('#entry-follow').addEventListener('click', startEntryTimer);
    $('#entry-follow').addEventListener('auxclick', e => {
      if (e.button === 1) startEntryTimer();
    });

    function startEntryTimer() {
      if (entryTimer !== null || !entryLocked || entryGate.classList.contains('entry-closing')) return;
      try {
        if (window.goatcounter && typeof window.goatcounter.count === 'function') {
          window.goatcounter.count({ path: 'follow-click', title: 'Gate Follow Click', event: true });
        }
      } catch (_) {}
      entryDeadline = Date.now() + 5000;
      $('#entry-wait').hidden = false;
      const tick = () => {
        const remaining = Math.max(0, entryDeadline - Date.now());
        $('#entry-wait-fill').style.width = ((5000 - remaining) / 50) + '%';
        const seconds = Math.ceil(remaining / 1000);
        const message = 'Verifying in ' + seconds + (seconds === 1 ? ' second...' : ' seconds...');
        if ($('#entry-wait-text').textContent !== message) $('#entry-wait-text').textContent = message;
        if (remaining <= 0) goToBonusStep();
      };
      entryTimer = setInterval(tick, 50);
      tick();
    }

    $('#entry-step2').addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#entry-link');
      if (!input.value.trim()) {
        showEntryError('Paste the X post link to unlock Honors, or tap Skip below.');
        input.focus();
        return;
      }
      if (!isXPostLink(input.value)) {
        showEntryError('Enter a valid X post link, such as https://x.com/ergodonx/status/1234567890.');
        input.focus();
        return;
      }
      showEntryError('');
      try {
        if (window.goatcounter && typeof window.goatcounter.count === 'function') {
          window.goatcounter.count({ path: 'copylink-honors', title: 'Honors Copy-Link Boost', event: true });
        }
      } catch (_) {}
      unlockEntry(true);
    });

    $('#entry-link').addEventListener('input', () => showEntryError(''));

    $('#entry-skip').addEventListener('click', () => {
      if (entryGate.classList.contains('entry-closing')) return;
      unlockEntry(false);
    });

    revealEntry();
  } else {
    document.documentElement.classList.remove('entry-pending');
    entryGate.hidden = true;
  }

  function revealEntry() {
    if (!entryLocked || entryVisible) return;
    clearTimeout(entryRevealTimer);
    entryVisible = true;
    document.documentElement.classList.add('entry-pending');
    entryGate.hidden = false;
    entryBackground.forEach(el => { el.inert = true; });
    entryGate.focus({ preventScroll: true });
  }

  function interceptEntryClick(e) {
    if (!entryLocked || entryVisible) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const book = target.closest('[data-open]');
    if (book) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const slug = book.getAttribute('data-open');
      if (bySlug.has(slug) && window.location.hash !== '#' + slug) {
        history.pushState(null, '', '#' + slug);
      }
      revealEntry();
      return;
    }
    if (target.closest('#card')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      revealEntry();
    }
  }
  document.addEventListener('click', interceptEntryClick, true);
  document.addEventListener('auxclick', interceptEntryClick, true);

  document.addEventListener('keydown', e => {
    if (!entryLocked || !entryVisible) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = [...entryGate.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')]
        .filter(el => el.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === entryGate || !entryGate.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || active === entryGate || !entryGate.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    }
  }, true);


  window.addEventListener('hashchange', handleHash);
  window.addEventListener('popstate', handleHash);

  // Expose minimal debug hooks for automated QA
  window.__ZERO_APP__ = { books, articleFor, computePassNumber };

  draw();
  handleHash();
})();
