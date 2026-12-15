(() => {
  const arrows = '<span aria-hidden="true">→</span>';
  const people = {
    pace: ['P', 'Pace'],
    jordan: ['JW', 'Jordan Walker'],
    alisha: ['AP', 'Alisha Patel'],
    lena: ['LK', 'Lena Kowalski']
  };

  const materials = {
    slides: {
      type: 'Google Slides', title: 'Atlas kickoff', icon: '▤',
      pages: [
        ['01 / The opportunity', 'Three qualified buyers are ready for discovery', 'Atlas needs one sales lead to own the discovery sequence. Alisha led two AI discovery calls and asked for a stretch assignment.'],
        ['02 / The handoff', 'Give every customer a named owner', 'Lena takes CivicWorks from kickoff. Jordan stays with Harbor County through renewal. Alisha passes along the meeting history for both.'],
        ['03 / The first week', 'Use the first three calls to test one question', 'Alisha asks each buyer which workflow Atlas could complete and where they would want a person to approve. Bring one example to the Friday review.']
      ]
    },
    notion: {
      type: 'Notion', title: 'Atlas project brief', icon: 'N',
      pages: [
        ['Project owner', 'Alisha Patel · Sales lead', 'Goal for this week: book discovery on all three qualified opportunities and document each buyer’s approval checkpoint.'],
        ['Milestones', 'Week of January 25', 'Monday · Share the account handoff. Tuesday or Wednesday · Hold kickoff. Friday · Alisha brings the first buyer readout to Jordan.'],
        ['Account coverage', 'Two current commitments', 'Lena takes CivicWorks. Jordan stays on Harbor County through renewal and reviews long-term coverage afterward.']
      ]
    },
    salesforce: {
      type: 'Salesforce', title: 'Account owner updates', icon: 'Sf',
      pages: [
        ['CivicWorks', 'Owner · Alisha Patel → Lena Kowalski', 'Effective after approval. Existing account history and the next customer call carry forward.'],
        ['Harbor County', 'Owner · Alisha Patel → Jordan Walker', 'Jordan stays on through renewal. Revisit permanent ownership at the renewal review.'],
        ['Atlas', 'Discovery lead · Alisha Patel', 'Assign the three qualified opportunities to Alisha for discovery. Leave opportunity stages and forecast amounts unchanged.']
      ]
    },
    gmail: {
      type: 'Gmail', title: 'CivicWorks introduction', icon: 'M',
      pages: [
        ['From Alisha · To CivicWorks · Cc Lena', 'Introducing Lena, your account lead', 'I’m joining the Atlas pilot, and Lena will be your point of contact at CivicWorks. She has our notes and will join the next call. I’ll stay available this week to make the handoff easy.']
      ]
    },
    docs: {
      type: 'Google Docs', title: 'Account handoff', icon: '≡',
      pages: [
        ['CivicWorks · Lena', 'First customer touchpoint', 'Review the last discovery notes with Alisha. Send the introduction after Alisha reviews it, then confirm the next call with the customer.'],
        ['Harbor County · Jordan', 'Renewal continuity', 'Keep Jordan on the renewal thread. Alisha shares the latest customer commitments before the kickoff. Jordan revisits coverage after renewal.'],
        ['Atlas · Alisha', 'First buyer conversation', 'Prepare discovery for the three qualified opportunities. Capture the workflow each buyer wants to delegate and the approval they want to keep.']
      ]
    }
  };

  const slots = [
    {day: 'Tue, Jan 26', time: '10:00–10:25 AM', start: '10:00 AM'},
    {day: 'Wed, Jan 27', time: '1:30–1:55 PM', start: '1:30 PM'}
  ];

  const initialNote = 'Alisha will lead Atlas discovery. Lena will take CivicWorks, and Jordan will keep Harbor County through renewal. Please bring any open customer commitments to kickoff.';
  const key = 'pace-atlas-handoff-v2';
  const load = () => { try { return JSON.parse(sessionStorage.getItem(key)) || {}; } catch { return {}; } };
  const save = data => { try { sessionStorage.setItem(key, JSON.stringify(data)); } catch {} };
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function message(person, time, body) {
    const [initials, name] = people[person];
    return '<div class="st-message"><span class="st-avatar st-avatar-' + person + '" aria-hidden="true">' + initials + '</span><div><div class="st-from"><strong>' + name + '</strong>' + (person === 'pace' ? '<span class="st-app">APP</span>' : '') + '<small>' + time + '</small></div>' + body + '</div></div>';
  }

  function availableFiles() {
    return '<div class="st-files">' + Object.entries(materials).map(([id, a]) =>
      '<button type="button" class="st-file" data-file="' + id + '"><span class="st-file-icon st-file-' + id + '">' + a.icon + '</span><span><small>' + a.type + '</small><strong>' + a.title + '</strong></span><span class="st-open" aria-hidden="true">↗</span></button>').join('') + '</div>';
  }

  window.renderStaff = function renderStaff(container, {state = 'new', onUpdate, onClose} = {}) {
    let stage = ['new','replied','prepared','covered'].includes(state) ? state : 'new';
    const draft = stage === 'new' ? {} : load();
    let slot = draft.slot === 1 ? 1 : 0;
    let note = typeof draft.note === 'string' ? draft.note : initialNote;
    let activeFile = null;
    let slide = 0;
    let section = 'thread';
    const persist = () => save({slot, note});
    const next = value => {
      persist();
      stage = value;
      onUpdate?.(value);
      if (container.isConnected) paint(true);
    };
    function nav() {
      return '<div class="st-nav"><button type="button" data-do="close" class="st-back">← Insights</button><span>Week of Jan 25, 2027</span></div>';
    }
    function decision() {
      return '<div class="st-decision"><span class="st-eyebrow">Staffing &amp; coverage</span><h2>Alisha could lead Atlas.</h2><p>Three qualified opportunities need a sales lead. Two public-sector accounts need a handoff before she can start.</p><details class="st-evidence"><summary>Why Alisha?</summary><p>Her discovery notes cover two AI buyer calls. In her latest check-in she asked for a stretch assignment. Jordan can confirm timing, and Alisha can decide whether to take it.</p></details></div>';
    }
    function thread() {
      const replied = stage !== 'new';
      let html = '<div class="st-slack"><div class="st-channel"><span class="st-slack-mark" aria-hidden="true">#</span><strong>Atlas staffing</strong><span>Private Slack thread</span></div><div class="st-messages">';
      html += message('pace','9:08 AM','<p>Jordan, Alisha could lead the three Atlas opportunities. Can Lena cover CivicWorks and Harbor County this week?</p>');
      if (replied) {
        html += message('jordan','9:12 AM','<p>Lena can take CivicWorks. I’ll keep Harbor County through renewal. Alisha, are you up for leading Atlas?</p>');
        html += message('lena','9:14 AM','<p>Yes to CivicWorks. Send me the latest notes before the next call.</p>');
        html += message('alisha','9:16 AM','<p>I’m in. I’ll bring the two discovery notes and walk Lena through CivicWorks.</p>');
      }
      if (stage === 'new') {
        html += '<div class="st-action"><span class="st-eyebrow">Suggested reply for Jordan</span><p>“Lena can take CivicWorks. I’ll keep Harbor County through renewal. Alisha, are you up for leading Atlas?”</p><button type="button" data-do="reply" class="st-primary">Reply as Jordan ' + arrows + '</button></div>';
      }
      if (stage === 'replied') {
        html += message('pace','9:17 AM','<p>Got it. I can put those names into the account updates, prepare Alisha’s kickoff and find time for the handoff.</p><button type="button" data-do="prepare" class="st-primary">Prepare the handoff ' + arrows + '</button>');
      }
      html += '</div></div>';
      return html;
    }
    function prepare() {
      return '<div class="st-slack"><div class="st-channel"><span class="st-slack-mark" aria-hidden="true">#</span><strong>Atlas staffing</strong><span>Private Slack thread</span></div><div class="st-messages">' +
        message('pace','9:18 AM','<p>I’ve drafted the kickoff, the customer handoff and three Salesforce changes. Review the materials and choose a time before I apply the plan.</p>') +
        '<div class="st-action"><span class="st-eyebrow">Ready for review</span>' + availableFiles() +
        '<label for="st-note" class="st-label">Note for the team</label><textarea id="st-note" class="st-note" rows="3" maxlength="1400">' + escapeHtml(note) + '</textarea></div>' +
        '<div class="st-action"><span class="st-eyebrow">Time Finder · Pacific time</span><h3>Atlas kickoff · 25 minutes</h3><p>Alisha, Jordan and Lena are free at both times. RevOps is optional and hasn’t shared availability.</p><fieldset class="st-slots"><legend>Choose a time</legend>' +
        slots.map((s,i) => '<label><input type="radio" name="atlas-slot" value="' + i + '" ' + (slot === i ? 'checked' : '') + '><span><strong>' + s.day + '</strong> ' + s.time + '</span></label>').join('') +
        '</fieldset><p class="st-small">Approval assigns the owners, shares the team note and sends the kickoff invite. Alisha gets the customer introduction as a draft.</p><button type="button" data-do="approve" class="st-primary">Approve handoff &amp; invite ' + arrows + '</button></div></div></div>';
    }
    function receipt() {
      const s = slots[slot];
      return '<div class="st-receipt"><span class="st-eyebrow">✓ Handoff confirmed</span><h2>Alisha owns Atlas discovery.</h2><p>Lena has CivicWorks. Jordan owns Harbor County through renewal. All three Atlas opportunities now have a lead.</p><div class="st-cal"><span class="st-date"><small>JAN</small><strong>' + (slot === 1 ? '27' : '26') + '</strong></span><div><strong>Atlas kickoff · ' + s.start + ' PT</strong><p>25 minutes · Invited Alisha, Jordan, Lena and optional RevOps. RevOps availability is unknown.</p></div></div><details class="st-evidence"><summary>Team note shared</summary><p>' + escapeHtml(note || initialNote) + '</p></details><h3>Handoff materials</h3>' + availableFiles() + '<div class="st-follow"><strong>Next up</strong><p>Alisha reviews her CivicWorks introduction before sending. On Friday, Jordan checks the account handoffs and the first Atlas discovery readout.</p></div><button type="button" data-do="close" class="st-primary">Return to insights ' + arrows + '</button></div>';
    }

    function preview() {
      const a = materials[activeFile];
      const isDeck = activeFile === 'slides';
      const content = isDeck ? [a.pages[slide]] : a.pages;
      return '<div class="st-doc"><button type="button" data-do="back" class="st-back">← Back to handoff</button><div class="st-doc-head"><span class="st-file-icon st-file-' + activeFile + '">' + a.icon + '</span><span class="st-eyebrow">' + a.type + ' · ' + (stage === 'covered' && activeFile !== 'gmail' ? 'Approved' : 'Draft') + '</span></div><h2>' + a.title + '</h2>' + content.map(([tag,title,body]) => '<section class="' + (isDeck ? 'st-slide' : 'st-doc-section') + '"><span class="st-eyebrow">' + tag + '</span><h3>' + title + '</h3><p>' + body + '</p></section>').join('') + (isDeck ? '<div class="st-pages"><button type="button" data-do="prev" ' + (slide === 0 ? 'disabled' : '') + '>← Previous</button><span>' + (slide + 1) + ' / ' + a.pages.length + '</span><button type="button" data-do="next" ' + (slide === a.pages.length - 1 ? 'disabled' : '') + '>Next →</button></div>' : '') + '</div>';
    }
    function paint(focus) {
      const view = activeFile ? preview() : stage === 'covered' ? receipt() : decision() + (stage === 'prepared' && section !== 'history' ? prepare() : thread()) + (stage === 'prepared' ? '<button type="button" data-do="toggle" class="st-back st-history">' + (section === 'history' ? 'Review prepared handoff →' : 'View staffing conversation') + '</button>' : '');
      container.innerHTML = '<section class="st-shell" aria-label="Atlas staffing handoff" tabindex="-1">' + nav() + view + '</section>';
      const root = container.querySelector('.st-shell');
      root.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.file) { activeFile = b.dataset.file; slide = 0; paint(true); return; }
        switch (b.dataset.do) {
          case 'reply': next('replied'); break;
          case 'prepare': next('prepared'); break;
          case 'approve': if (!note.trim()) { root.querySelector('textarea').focus(); return; } next('covered'); break;
          case 'close': onClose?.(); break;
          case 'back': activeFile = null; paint(true); break;
          case 'toggle': section = section === 'history' ? 'thread' : 'history'; paint(true); break;
          case 'prev': slide--; paint(true); break;
          case 'next': slide++; paint(true); break;
        }
      }));
      root.querySelector('textarea')?.addEventListener('input', e => {
        note = e.target.value;
        root.querySelector('[data-do="approve"]').disabled = !note.trim();
        persist();
      });
      root.querySelectorAll('input[type="radio"]').forEach(r => r.addEventListener('change', () => { slot = Number(r.value); persist(); }));
      const approve = root.querySelector('[data-do="approve"]');
      if (approve) approve.disabled = !note.trim();
      if (focus) {
        const target = activeFile ? root.querySelector('.st-doc') : stage === 'replied' ? root.querySelector('[data-do="prepare"]') : stage === 'prepared' ? root.querySelector('.st-slack') : root;
        if (target) { target.tabIndex = -1; target.focus({preventScroll:true}); target.scrollIntoView({block:'nearest'}); }
      }
    }
    paint(false);
  };
})();
