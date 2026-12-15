(function () {
  'use strict';

  const stages = ['new', 'asked', 'verified', 'approved', 'closed'];
  const arrow = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const back = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16 10H5m4 4-4-4 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const lock = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.6" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" stroke-width="1.4"/></svg>';
  const slack = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g stroke-width="4.5" stroke-linecap="round"><path d="M4.1 9.4h4.6m.1-5.2v.1" stroke="#36c5f0"/><path d="M14.4 4v4.7m5.3 0h.1" stroke="#2eb67d"/><path d="M19.9 14.5h-4.6m-.1 5.2v.1" stroke="#ecb22e"/><path d="M9.4 20v-4.7m-5.4 0h.1" stroke="#e01e5a"/></g></svg>';

  function note(person, time, body) {
    const initials = { Pace: '✳', 'Morgan Lee': 'ML', Payroll: '✓', 'Avery Dunn': 'AD', 'Rowan Cole': 'RC' };
    const type = { Pace: 'pace', 'Morgan Lee': 'comp', Payroll: 'payroll', 'Avery Dunn': 'avery', 'Rowan Cole': 'comp' };
    const app = person === 'Pace' || person === 'Payroll' ? '<span class="pf-app">APP</span>' : '';
    return '<article class="pf-msg"><span aria-hidden="true" class="pf-avatar pf-' + type[person] + '">' + initials[person] + '</span><div class="pf-msg-body"><header><strong>' + person + '</strong>' + app + '<small>' + time + '</small></header>' + body + '</div></article>';
  }

  function artifact(title, meta, contents) {
    return '<details class="pf-doc"><summary><span class="pf-doc-icon" aria-hidden="true">≡</span><span><b>' + title + '</b><small>' + meta + '</small></span><span class="pf-chevron" aria-hidden="true">⌄</span></summary><div class="pf-doc-body">' + contents + '</div></details>';
  }

  const restrictedCase = artifact('Kai’s compensation case', 'Restricted · Compensation and Payroll', '<p><b>Verified by Morgan Lee</b><br>Kai’s assignment is permanent. The approved transfer band has a higher floor than Kai’s current base pay.</p><p><b>Proposed change</b><br>Align base pay with the transfer band floor, effective on the transfer date. Payroll has the restricted amounts.</p>');
  const managerBrief = artifact('Manager handoff', 'Delivery to the receiving manager', '<p><b>Friday’s team move is on track.</b> Kai joins permanently. Mina is on a temporary assignment through March. Please confirm their first-week priorities in your next 1:1.</p>');
  const draft = '<div class="pf-quote"><small>To Morgan Lee · Compensation</small><p>“Friday’s transfer plan lists Mina and Kai in permanent roles. The band check flagged both records. Can you verify which assignments are permanent before we prepare a change?”</p></div>';
  const confirmation = 'Mina is covering through March. Kai’s move is permanent. I checked the signed assignments.';
  const action = (label) => '<button class="pf-primary" type="button" data-pf-next>' + label + arrow + '</button>';

  const steps = {
    new: {
      role: 'Avery Dunn', job: 'Chief Revenue Officer', date: 'Monday, January 25', step: 'Review the request',
      content: () => note('Pace', '9:12 AM', '<p>I drafted a private request for your Compensation partner about Friday’s Atlas move. One answer will tell us which of these two transfers needs a pay review.</p>' + draft + action('Send private request'))
    },
    asked: {
      role: 'Morgan Lee', job: 'Compensation partner', date: 'Monday, January 25', step: 'Verify assignments',
      content: () => note('Pace', '9:13 AM', '<p>Avery asked me to check two assignments before Friday’s transfer. The transfer plan lists Mina and Kai as permanent. Can you confirm against the signed assignments?</p>') +
        '<div class="pf-compose"><small>Morgan’s prepared reply</small><p>' + confirmation + '</p>' + action('Send verification') + '</div>'
    },
    verified: {
      role: 'Rowan Cole', job: 'Director of Compensation · authorized approver', date: 'Monday, January 25', step: 'Approve the adjustment',
      content: () => note('Pace', '9:26 AM', '<p><b>One transfer needs a pay adjustment.</b> Morgan verified that Mina’s assignment is temporary through March. Kai is moving permanently, and his current pay falls below the new band.</p><p>I’ve prepared a case for Payroll and a separate handoff for the receiving manager. I’ll check back on Mina before her assignment ends.</p>' + restrictedCase + managerBrief + action('Approve adjustment and route handoff'))
    },
    approved: {
      role: 'Avery Dunn', job: 'Chief Revenue Officer', date: 'Monday, January 25', step: 'Await payroll confirmation',
      content: () => note('Pace', '9:28 AM', '<p>Rowan Cole, the authorized Compensation approver, approved the pay adjustment. Here’s the handoff status for your move.</p>') +
        note('Pace', '9:28 AM', '<p><b>Both delivered.</b> Payroll has Kai’s approved change. The manager received the transfer details. I’ll update this thread when Payroll confirms.</p><div class="pf-receipt"><span>Payroll case</span><b>Awaiting confirmation</b><span>Manager handoff</span><b>Delivered</b></div>') +
        '<div class="pf-skip"><small>Demo time jump · Four days later</small>' + action('View Friday’s update') + '</div>'
    },
    closed: {
      role: 'Avery Dunn', job: 'Chief Revenue Officer', date: 'Friday, January 29', step: 'Review the outcome',
      content: () => note('Payroll', '10:02 AM', '<p>Kai’s approved adjustment is recorded in payroll, effective with today’s transfer.</p>') +
        note('Pace', '10:03 AM', '<p><b>Kai’s transfer is clear.</b> The receiving manager has the handoff. Mina’s temporary assignment stays on my list for a March 25 check-in.</p><div class="pf-receipt"><span>2 assignments</span><b>Verified by Compensation</b><span>1 adjustment</span><b>Confirmed by Payroll</b><span>1 follow-up</span><b>March 25 · Mina</b></div><button type="button" class="pf-primary" data-pf-close>Return to insights' + arrow + '</button>')
    }
  };

  window.renderFlow = function (container, options) {
    const { onUpdate = function () {}, onClose = function () {} } = options || {};
    let state = steps[options && options.state] ? options.state : 'new';
    function draw(focusTitle) {
      const step = steps[state];
      const roleInitials = { asked: 'ML', verified: 'RC' }[state] || 'AD';
      const index = stages.indexOf(state);
      container.innerHTML = '<section class="pf-shell" aria-label="Compensation review in Slack">' +
        '<div class="pf-top"><button type="button" data-pf-close class="pf-back">' + back + 'Back to insights</button><span class="pf-slack">' + slack + 'Slack</span><span class="pf-context">Acme workspace</span></div>' +
        '<div class="pf-layout"><aside class="pf-side" aria-label="Workspace context"><b class="pf-workspace"><i>A</i> Acme</b><div class="pf-side-label">Direct messages</div><div class="pf-selected"><i>✳</i> Pace <small>APP</small></div><div class="pf-side-user"><i>' + roleInitials + '</i><span><b>' + step.role + '</b><small>' + step.job + '</small></span></div></aside>' +
        '<div class="pf-chat"><header class="pf-chat-head"><span class="pf-avatar pf-pace" aria-hidden="true">✳</span><div><strong tabindex="-1" data-pf-focus>Pace</strong><small>' + lock + ' Private conversation with ' + step.role + '</small></div></header>' +
        '<div class="pf-thread"><div class="pf-date"><span>' + step.date + '</span></div>' + step.content() + '</div>' +
        '<footer class="pf-foot"><span class="pf-dots" aria-hidden="true">' + stages.map((s, i) => '<i' + (i <= index ? ' class="pf-lit"' : '') + '></i>').join('') + '</span><span>' + (index + 1) + ' of 5 · ' + step.step + '</span></footer></div></div></section>';
      container.querySelectorAll('[data-pf-close]').forEach((btn) => btn.addEventListener('click', onClose));
      const next = container.querySelector('[data-pf-next]');
      if (next) next.addEventListener('click', () => {
        state = stages[stages.indexOf(state) + 1];
        onUpdate(state);
        draw(true);
      }, { once: true });
      if (focusTitle) {
        const title = container.querySelector('[data-pf-focus]');
        title.setAttribute('aria-label', step.step + '. Private conversation with ' + step.role);
        title.focus({ preventScroll: true });
        const scrollParent = container.querySelector('.pf-thread');
        scrollParent.scrollTop = 0;
      }
    }
    draw(false);
  };
})();
