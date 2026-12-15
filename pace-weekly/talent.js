(() => {
  'use strict';

  const roster = [
    { id: 'alisha', name: 'Alisha Patel', role: 'Account executive', team: 'Sales', photo: 'aisha-patel.jpg', action: 'alisha' },
    { id: 'jordan', name: 'Jordan Walker', role: 'Sales manager', team: 'Sales', initials: 'JW', action: 'coach' },
    { id: 'lena', name: 'Lena Kowalski', role: 'Account executive', team: 'Sales', initials: 'LK', action: 'rotation' },
    { id: 'maya', name: 'Maya Thompson', role: 'Partner sales rep', team: 'Partnerships', photo: 'maya-thompson.jpg', action: 'referral' },
    { id: 'marcus', name: 'Marcus Green', role: 'Partner manager', team: 'Partnerships', photo: 'marcus-green.jpg', action: 'recognition' },
    { id: 'ethan', name: 'Ethan Brooks', role: 'Revenue analyst', team: 'Revenue Operations', photo: 'ethan-brooks.jpg', action: 'clinic' }
  ];

  function reading(conviction, risk, energy, performance, interpretation, action, source, quote, supporting, fact) {
    return { conviction, risk, energy, performance, interpretation, action, source, quote, supporting, fact };
  }

  const snapshots = {
    jan25: {
      alisha: reading('High', 'Low', 'Energized', 'Leading buyer discovery with little coaching.',
        'Her last two buyer calls show she can lead discovery independently. She wants the stretch and has asked for clear coverage on her accounts.',
        'Arrange the Atlas handoff', 'Jan 22 · Alisha’s growth check-in', '“I’d love to lead Atlas if we can cover my two accounts.”',
        'Jan 21 · Discovery review', 'Jordan reviewed two AI discovery calls Alisha led and endorsed her for the next one.'),
      jordan: reading('Medium', 'Medium', 'Stretched', 'Keeping renewals on track while coaching a growing team.',
        'Jordan is protecting the renewal himself. His own check-in describes sustained load, and the team still needs coaching time.',
        'Ask Jordan about a second coach', 'Jan 22 · Jordan’s manager check-in', '“I can stay on Harbor County through renewal. I need to get some coaching time back.”',
        'Jan 21 · Team coverage review', 'Jordan kept the next renewal review and identified one coaching session he had to reschedule.'),
      lena: reading('Medium', 'Low', 'Steady', 'Covering customer handoffs within a shared rota.',
        'Lena can take one new account with a warm introduction. Her agreed weekend shift fits the four-person February rotation.',
        'Extend the February rotation', 'Jan 22 · Lena’s weekly check-in', '“One customer handoff is workable if I have the history before the next call.”',
        'Jan 22 · Sales coverage review', 'Lena confirmed one account opening after her renewal and her availability for the first February weekend.'),
      maya: reading('Medium', 'Low', 'Energized', 'Turning partner referrals into buyer conversations.',
        'Maya has a willing partner and a concrete ask. She wants help turning that opening into an introduction she can qualify.',
        'Prepare the referral ask', 'Jan 22 · Maya’s partner check-in', '“The partner wants to make an intro. I could use a crisp brief for the right buyer.”',
        'Jan 22 · Discovery and partner review', 'Maya led her first solo discovery and surfaced a second stakeholder. Another partner introduction is waiting on a customer brief.'),
      marcus: reading('High', 'Low', 'Steady', 'Helped a teammate close the first partner handoff.',
        'Marcus made his handoff playbook usable for the next partner manager. A teammate confirmed that it helped them complete the handoff.',
        'Recognize the handoff', 'Jan 22 · Partnerships team review', '“Marcus sat with me for the first call and showed me what to ask the partner.”',
        'Jan 21 · Marcus’s weekly check-in', 'Marcus described the pairing as rewarding and asked to share the playbook with the team.'),
      ethan: reading('Low', 'High', 'Low', 'Delivering forecasts while asking for a clearer growth path.',
        'Ethan explicitly raised the possibility of leaving in a manager check-in. His current intent is unverified. A private conversation is the next step.',
        'Plan a private check-in', 'Jan 20 · Manager’s check-in summary', '“Ethan said he was considering other roles and wants to talk about a route into senior analytics.”',
        'Jan 19 · Forecast review', 'His manager accepted the weekly forecast. There has been no subsequent career discussion.')
    },
    jan18: {
      alisha: reading('Medium', 'Low', 'Energized', 'Preparing to lead two Atlas discovery calls.',
        'Alisha has asked to lead a launch. Jordan agreed to review the two upcoming calls with her before they discuss pilot ownership.',
        'Review the two buyer calls', 'Jan 15 · Alisha’s growth check-in', '“I’d like to run both discoveries before we talk about leading this.”',
        'Jan 14 · Discovery prep', 'Jordan reviewed the discussion guide and asked her to document the buyers’ objections.'),
      jordan: reading('Medium', 'Low', 'Steady', 'Keeping the team focused on Harbor County renewal.',
        'Jordan reported a manageable week. A second coverage request is still open and could compete for his time.',
        'Check next week’s coverage', 'Jan 15 · Jordan’s manager check-in', '“Renewal prep is under control. Let’s confirm who can cover the next account.”',
        'Jan 14 · Renewal review', 'The customer sponsor and renewal owner were both confirmed.'),
      lena: reading('Low', 'Low', 'Steady', 'Finishing a renewal before taking a new account.',
        'Lena plans to make room for one account once the renewal closes. The date still depends on the customer.',
        'Confirm the renewal date', 'Jan 14 · Lena’s weekly check-in', '“I’ll know how much room I have after the renewal.”',
        'Jan 13 · Sales coverage review', 'The renewal was awaiting sign-off and no new handoff had been assigned.'),
      maya: reading('Low', 'Low', 'Steady', 'Testing interest in partner-led introductions.',
        'One partner has asked for more context. Maya wants to test the referral idea with a second partner.',
        'Debrief the second partner call', 'Jan 15 · Maya’s partner check-in', '“I’ll take this to a second partner next week.”',
        'Jan 14 · Partner review', 'One partner expressed interest and asked which buyer should receive an introduction.'),
      marcus: reading('Medium', 'Low', 'Steady', 'Sharing his partner handoff playbook.',
        'Marcus wrote a guide and offered to pair with a colleague. The team will learn how well it works on the first joint handoff.',
        'Check how the paired call went', 'Jan 15 · Marcus’s weekly check-in', '“I’ve written down the handoff steps. I’ll walk someone through the first one.”',
        'Jan 14 · Partner desk review', 'His manager reviewed the guide and identified a colleague preparing a handoff.'),
      ethan: reading('Low', 'Medium', 'Low', 'Wants a clearer route into senior analytics.',
        'Ethan described frustration about his growth path. His manager has one check-in to go on and a follow-up is due.',
        'Ask what progression would look like', 'Jan 14 · Manager’s check-in summary', '“Ethan said the senior role still feels out of reach. We agreed to come back to it.”',
        'Jan 13 · Forecast review', 'The forecast was delivered on time. Ethan asked for more ownership of the narrative.')
    }
  };

  const individualActions = {
    maya: { title: 'Partner referral brief', destination: 'Google Docs · Maya’s partner workspace', text: 'We’re looking for a revenue leader piloting AI workflows across several teams. Would you introduce Maya to someone who owns that decision? We’ll send a one-page overview before the call.', approve: 'Save brief for Maya', receipt: 'Referral brief saved for Maya to review before she contacts the partner.' },
    marcus: { title: 'Recognize Marcus’s handoff', destination: 'Slack · Partnerships', text: 'Marcus, thanks for walking a teammate through their first partner handoff. Pairing on the call made your playbook easier to use. Could you bring one example to our next team review?', approve: 'Post recognition', receipt: 'Recognition posted for Marcus in the Partnerships channel.' },
    ethan: { title: 'Career conversation with Ethan', destination: 'Lattice · Private manager agenda', text: 'Ask Ethan what responsibilities he wants to grow into and what would make a senior analytics path credible. Agree on one next step and when to revisit it.', approve: 'Add to private agenda', receipt: 'Career conversation added to the manager’s private 1:1 preparation for Ethan.' }
  };
  const riskSources = {
    jan25: { alisha:'Alisha described herself as committed to the team and interested in an internal stretch.', jordan:'Jordan told his manager that continued overload could affect whether he stays in this role.', lena:'Lena said she plans to stay and that the shared rotation is sustainable.', maya:'Maya said she wants to develop the partner motion here over the next two quarters.', marcus:'Marcus told his manager he wants to keep coaching the partnerships team.', ethan:'Ethan told his manager he is considering roles elsewhere. His plans remain open.' },
    jan18: { alisha:'Alisha asked for an internal growth opportunity and said she wants to stay.', jordan:'Jordan described the role as sustainable in the January retention review.', lena:'Lena said she planned to stay after her renewal closed.', maya:'Maya said she saw room to progress within Partnerships.', marcus:'Marcus said the role currently fits his growth goals.', ethan:'Ethan raised concerns about progression and asked to revisit his options.' }
  };
  const levels = ['Low', 'Medium', 'High'];
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const noteKey = (week, id) => 'pace-weekly-talent-note-v1-' + week + '-' + id;
  function readNote(week, id) {
    try { return sessionStorage.getItem(noteKey(week, id)) || ''; } catch { return ''; }
  }
  function avatar(p) {
    return p.photo
      ? '<img class="tm-avatar" src="./assets/' + p.photo + '" alt="" width="34" height="34">'
      : '<span class="tm-avatar tm-initials tm-' + p.id + '" aria-hidden="true">' + p.initials + '</span>';
  }
  function signal(kind, value) {
    return '<span class="tm-chip tm-' + kind + '-' + value.toLowerCase() + '">' + value + '</span>';
  }
  function evidence(r) {
    return '<div class="tm-evidence"><div><b>' + r.source + '</b><p>' + r.quote + '</p></div>' +
      '<div><b>' + r.supporting + '</b><p>' + r.fact + '</p></div></div>';
  }

  window.renderTalent = function renderTalent(container, options = {}) {
    const week = options.week === 'jan18' ? 'jan18' : 'jan25';
    const records = { ...snapshots[week] };
    if (week === 'jan25') {
      if (options.stages?.alisha === 'covered') {
        records.alisha = { ...records.alisha,
          performance: 'Leading Atlas discovery with account coverage in place.',
          interpretation: 'Alisha accepted the stretch after Jordan confirmed the handoff. Lena has CivicWorks, Jordan keeps Harbor County, and Alisha owns all three Atlas opportunities.',
          action: 'View the approved handoff',
          supporting: 'Jan 25 · Approved Atlas handoff',
          fact: 'The approved roster names Alisha as discovery lead and assigns both customer accounts. Her two reviewed calls were the basis for proposing the move.' };
      }
      if (options.receipts?.coach) {
        records.jordan = { ...records.jordan,
          interpretation: 'Jordan has a request to name a second coach for the three new starters. The roster is awaiting his response.',
          action: 'View the coaching request' };
      }
      if (options.receipts?.rotation) {
        records.lena = { ...records.lena,
          interpretation: 'Lena’s first February weekend shift is on the coverage calendar. The confirmed rota gives the team a named owner for each weekend.',
          action: 'View the confirmed rotation' };
      }
    }
    let selected = roster.some(p => p.id === options.person) ? options.person : '';
    let conviction = 'All';
    let editing = false;
    let saved = false;
    let draftOpen = false;
    const completed = new Set(roster.filter(p => readNote('action-' + week, p.id)).map(p => p.id));
    const notes = new Map(roster.map(p => [p.id, readNote(week, p.id)]));

    function detail(p, r) {
      const note = notes.get(p.id);
      const artifact = individualActions[p.id];
      const draftKey = noteKey('draft-' + week, p.id);
      let existingDraft = artifact?.text || '';
      try { existingDraft = sessionStorage.getItem(draftKey) || existingDraft; } catch {}
      let actionPreview = '';
      if (week === 'jan25' && artifact && (draftOpen || completed.has(p.id))) {
        actionPreview = completed.has(p.id) ? '<div class="tm-completed" role="status"><b>✓ ' + artifact.title + '</b><p>' + artifact.receipt + '</p><details><summary>View saved text</summary><p>' + esc(existingDraft) + '</p></details></div>'
          : '<form class="tm-note-form tm-action-form"><h4>' + artifact.destination + '</h4><label for="tm-draft">' + artifact.title + '</label><textarea id="tm-draft" maxlength="1500" rows="3" required>' + esc(existingDraft) + '</textarea><div><button type="button" class="tm-note-cancel" data-tm-dismiss>Cancel</button><button type="submit" class="tm-primary">' + artifact.approve + '</button></div></form>';
      }
      const noteBody = editing
        ? '<form class="tm-note-form"><label for="tm-note">Your manager note</label><textarea id="tm-note" maxlength="600" rows="3" required placeholder="Add context from your conversation…">' + esc(note) + '</textarea><div><button class="tm-note-cancel" type="button" data-tm-cancel>Cancel</button><button class="tm-primary" type="submit">Save note</button></div></form>'
        : '<div class="tm-note-row">' + (note ? '<div><b>Manager note</b><p>' + esc(note) + '</p></div>' : '') + '<button type="button" class="tm-text-btn" data-tm-edit>' + (note ? 'Edit note' : '+ Add a manager note') + '</button></div>';
      return '<div class="tm-detail" id="tm-detail-' + p.id + '">' +
        '<div class="tm-read"><div><h4>How Pace reads this</h4><p>' + r.interpretation + '</p></div>' +
        '<div class="tm-next"><h4>Next action</h4>' +
        (week === 'jan25' && !completed.has(p.id) ? '<button type="button" class="tm-action-btn" data-tm-action="' + p.action + '">' + r.action + ' <span aria-hidden="true">→</span></button>' : '<p>' + (completed.has(p.id) ? 'Completed' : r.action + '.') + '</p>') + '</div></div>' + actionPreview +
        '<h4>What this is based on</h4>' + evidence(r) + '<div class="tm-risk-source"><b>Retention review · ' + (week === 'jan25' ? 'Jan 22' : 'Jan 15') + '</b><p>' + riskSources[week][p.id] + '</p></div>' + noteBody +
        '<span class="tm-announcement" role="status">' + (saved ? 'Manager note saved.' : '') + '</span></div>';
    }

    function member(p) {
      const r = records[p.id];
      const open = selected === p.id;
      return '<div class="tm-member' + (open ? ' tm-open' : '') + '"><button type="button" class="tm-person-row" data-tm-person="' + p.id + '" aria-expanded="' + open + '"' +
        (open ? ' aria-controls="tm-detail-' + p.id + '"' : '') + '><span class="tm-person">' + avatar(p) +
        '<span><strong>' + p.name + '</strong><small>' + p.role + '</small></span></span><span class="tm-perf"><b>' + r.performance + '</b><small>' + r.action + ' →</small></span>' +
        '<span class="tm-field" data-caption="Energy">' + signal('energy', r.energy) + '</span><span class="tm-field" data-caption="Attrition risk">' + signal('risk', r.risk) +
        '</span><span class="tm-field tm-conviction" data-caption="Conviction">' + r.conviction + '</span><span class="tm-expand" aria-hidden="true">' + (open ? '−' : '+') + '</span></button>' +
        (open ? detail(p, r) : '') + '</div>';
    }
    function paint(focus) {
      const matching = roster.filter(p => conviction === 'All' || records[p.id].conviction === conviction);
      const groups = [...new Set(matching.map(p => p.team))];
      container.innerHTML = '<section class="tm-root" aria-label="Talent map"><div class="tm-nav"><button type="button" data-tm-close>← Weekly review</button><span>Week of January ' + (week === 'jan18' ? '18' : '25') + ', 2027</span></div>' +
        '<div class="tm-heading"><span class="tm-kicker">People</span><h2>Talent map</h2><p>How people are doing, what changed, and where a manager can help.</p></div>' +
        '<div class="tm-filter"><div><strong>Pace’s conviction</strong><small>How well the evidence supports each read.</small></div><div class="tm-segment" role="group" aria-label="Filter by Pace’s conviction">' +
        ['All', ...levels].map(x => '<button type="button" aria-pressed="' + (conviction === x) + '" data-conviction="' + x + '">' + x + '</button>').join('') + '</div></div>' +
        '<div class="tm-list"><div class="tm-column-labels" aria-hidden="true"><span>Person</span><span>Performance &amp; next action</span><span>Energy</span><span>Attrition risk</span><span>Conviction</span><span></span></div>' +
        groups.map(team => '<section class="tm-team"><h3>' + team + '<span>' + matching.filter(p => p.team === team).length + '</span></h3>' + matching.filter(p => p.team === team).map(member).join('') + '</section>').join('') + '</div></section>';

      container.querySelector('[data-tm-close]').onclick = () => options.onClose?.();
      container.querySelectorAll('[data-conviction]').forEach(btn => btn.onclick = () => {
        conviction = btn.dataset.conviction;
        if (selected && conviction !== 'All' && records[selected].conviction !== conviction) selected = '';
        editing = saved = draftOpen = false;
        paint('[data-conviction="' + conviction + '"]');
      });
      container.querySelectorAll('[data-tm-person]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.tmPerson;
        selected = selected === id ? '' : id;
        editing = saved = draftOpen = false;
        paint('[data-tm-person="' + id + '"]');
      });
      const action = container.querySelector('[data-tm-action]');
      if (action) action.onclick = () => {
        if (individualActions[selected]) { draftOpen = true; paint('#tm-draft'); }
        else options.onAction?.(action.dataset.tmAction);
      };
      const dismiss = container.querySelector('[data-tm-dismiss]');
      if (dismiss) dismiss.onclick = () => { draftOpen = false; paint('[data-tm-action]'); };
      const draftForm = container.querySelector('.tm-action-form');
      if (draftForm) draftForm.onsubmit = event => {
        event.preventDefault();
        const field = draftForm.querySelector('textarea');
        if (!field.value.trim()) { field.focus(); return; }
        completed.add(selected);
        try {
          sessionStorage.setItem(noteKey('draft-' + week, selected), field.value.trim());
          sessionStorage.setItem(noteKey('action-' + week, selected), 'approved');
        } catch {}
        draftOpen = false;
        paint('[data-tm-person="' + selected + '"]');
      };
      const edit = container.querySelector('[data-tm-edit]');
      if (edit) edit.onclick = () => { editing = true; saved = false; paint('#tm-note'); };
      const cancel = container.querySelector('[data-tm-cancel]');
      if (cancel) cancel.onclick = () => { editing = false; paint('[data-tm-edit]'); };
      const form = container.querySelector('.tm-note-form:not(.tm-action-form)');
      if (form) form.onsubmit = event => {
        event.preventDefault();
        const value = form.querySelector('textarea').value.trim();
        if (!value) { form.querySelector('textarea').focus(); return; }
        notes.set(selected, value);
        try { sessionStorage.setItem(noteKey(week, selected), value); } catch {}
        saved = true;
        editing = false;
        paint('[data-tm-edit]');
      };
      if (focus) container.querySelector(focus)?.focus({ preventScroll: true });
    }
    paint();
    if (selected) requestAnimationFrame(() => {
      const row = container.querySelector('[data-tm-person="' + selected + '"]');
      if (row && row.getBoundingClientRect().top > window.innerHeight - 120) row.scrollIntoView({block:'start'});
    });
  };
})();
