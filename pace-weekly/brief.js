(() => {
  'use strict';

  const key = 'pace-atlas-brief-2027-01-25-v1';
  const navigation = [
    ['today','Morning brief','sun'],
    ['follow','Meeting follow-up','check'],
    ['time','Time Finder','calendar'],
    ['feedback','Private feedback','message'],
    ['settings','Brief settings','sliders']
  ];
  const paths = {
    sun:'<circle cx="10" cy="10" r="3"/><path d="M10 2v2m0 12v2M2 10h2m12 0h2M4.3 4.3l1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4"/>',
    check:'<rect x="2.5" y="3.5" width="15" height="13" rx="2"/><path d="m6 10 2.6 2.6L14 7.8"/>',
    calendar:'<rect x="2.5" y="4" width="15" height="13" rx="2"/><path d="M6 2.5v3M14 2.5v3M3 8h14M6 11h3"/>',
    message:'<path d="M3 3.5h14v10H9l-5 3v-3H3z"/><path d="M6 7h8m-8 3h5"/>',
    sliders:'<path d="M2 6h3m5 0h8M2 14h8m5 0h3"/><circle cx="7.5" cy="6" r="2.2"/><circle cx="12.5" cy="14" r="2.2"/>',
    lock:'<rect x="4" y="8" width="12" height="9" rx="2"/><path d="M6.5 8V6a3.5 3.5 0 0 1 7 0v2"/>',
    arrow:'<path d="M3 10h13m-5-5 5 5-5 5"/>',
    back:'<path d="M17 10H4m5-5-5 5 5 5"/>'
  };
  const icon = name => '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
  const sources = {
    pay: ['Atlas transfer plan · People Ops', 'Jan 25 · Transfer roster', 'Friday’s move lists Mina and Kai in permanent Atlas roles. Compensation needs to verify the assignment terms.'],
    alisha: ['Launch goal · Lattice + Salesforce', 'Jan 25 · Atlas staffing', 'Alisha asked to lead a launch and ran two AI discovery calls. CivicWorks and Harbor County need agreed coverage.'],
    recognition: ['Discovery debrief · Lattice', 'Jan 22 · Shared coaching notes', 'Jordan marked Maya and Leo’s first solo discovery calls complete. Each call has a buyer-owned next step.']
  };
  const stories = {
    pay: ['Verify two Atlas transfers','Friday’s move needs a band check. Pace has the request ready for Compensation.','Open transfer review'],
    alisha: ['Give Alisha room to lead','Two accounts need cover before she can own Atlas discovery. Jordan can confirm the handoff.','Review the staffing plan'],
    recognition: ['Recognize two firsts','Maya and Leo each led discovery on their own. Their 1:1s are a good time to name what worked.','Review coaching notes']
  };
  const initialFeedback = 'Maya, your question about the buying committee brought a second stakeholder into your first solo discovery call. What helped you spot that opening? Let’s use the example in our next 1:1.';
  const availability = [
    { day:'Tue, Jan 26', time:'11:00–11:25 AM' },
    { day:'Wed, Jan 27', time:'2:00–2:25 PM' },
    { day:'Thu, Jan 28', time:'9:30–9:55 AM' }
  ];
  const esc = val => String(val == null ? '' : val).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let memory = {};
  function read() {
    try { return JSON.parse(localStorage.getItem(key)) || memory; } catch { return memory; }
  }
  function save(data) {
    memory = data;
    try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* In-memory mode for restricted storage. */ }
  }
  function actionButton(label,id) {
    return '<button type="button" class="pb-action" data-insight="' + id + '">' + label + ' ' + icon('arrow') + '</button>';
  }
  function evidence(id) {
    const [name,detail,body] = sources[id];
    return '<details class="pb-source"><summary>' + name + '</summary><div><b>' + detail + '</b><p>' + body + '</p></div></details>';
  }
  function slotName(slot) { return slot.day + ' · ' + slot.time + ' PT'; }
  function displayTime(value) {
    const [hours,minutes] = value.split(':').map(Number);
    return (hours % 12 || 12) + ':' + String(minutes).padStart(2,'0') + (hours >= 12 ? ' PM' : ' AM');
  }

  window.renderBrief = function (container, options = {}) {
    const { onClose = () => {}, onAction = () => {}, stages = {}, receipts = {} } = options;
    const data = read();
    let page = 'today';
    let selected = 0;
    let withLena = false;
    let rescheduling = false;
    let scheduleSaved = false;
    let feedbackError = false;
    const schedule = () => data.schedule || { days:'Weekdays', time:'08:00' };
    const status = (id) => {
      if (id === 'pay') {
        const stage = stages.pay;
        if (stage === 'closed' || Boolean(receipts.pay)) return ['done','Payroll confirmed the adjustment. Mina’s March check-in is scheduled.'];
        if (stage === 'approved') return ['waiting','Authorized by Compensation. Awaiting Payroll’s confirmation.'];
        if (stage === 'verified') return ['waiting','Compensation verified both assignments. The approver has the revised case.'];
        if (stage === 'asked') return ['waiting','Your private check is with Compensation.'];
      }
      if (id === 'alisha') {
        if (stages.alisha === 'covered' || Boolean(receipts.alisha)) return ['done','Jordan has Harbor County. Lena has CivicWorks. Alisha owns Atlas discovery.'];
        if (stages.alisha === 'replied') return ['needs','Jordan confirmed the account split. Review the prepared handoff.'];
        if (stages.alisha === 'prepared') return ['needs','The team note and kickoff are ready for your approval.'];
      }
      if (id === 'recognition' && receipts.recognition) return ['done','Individual notes were added to Maya’s and Leo’s private 1:1 agendas.'];
      return ['needs',stories[id][1]];
    };
    const roleNote = '<div class="pb-author"><img src="./assets/pace-slack-avatar.svg" alt=""><strong>Pace</strong><span>APP</span></div>';
    function heading(title,sub) {
      return '<header class="pb-title"><h2 tabindex="-1">' + title + '</h2><p>' + sub + '</p></header>';
    }
    function today() {
      return roleNote + heading('Good morning, Avery.','Here are this week’s decisions and the latest follow-ups.') +
        '<div class="pb-stories">' + Object.keys(stories).map((id) => {
          const [state,reason] = status(id);
          const [title,,cta] = stories[id];
          const updatedTitle = { pay:'Atlas transfer review', alisha:'Atlas staffing', recognition:'Discovery coaching' };
          return '<article><h3>' + (state === 'needs' ? title : updatedTitle[id]) + '</h3><p>' + esc(reason) + '</p><div class="pb-story-bottom">' + actionButton(state === 'done' ? 'View receipt' : state === 'waiting' ? 'View progress' : cta,id) + evidence(id) + '</div></article>';
        }).join('') + '</div>';
    }
    function followUp() {
      const items = Object.keys(stories).map(id => ({id, title:stories[id][0], s:status(id), action:actionButton('Open',id)}));
      items.push({id:'time',title:'Book the Atlas coverage review',s:data.invite ? ['done',slotName(availability[data.invite.slot])] : ['needs','Find 25 minutes with Jordan to walk through the account coverage.'],action:'<button class="pb-action" type="button" data-page="time">Open Time Finder ' + icon('arrow') + '</button>'});
      return heading('Meeting follow-up','Revenue standup · Monday, Jan 25 · 9:00–9:20 AM PT') +
        '<details class="pb-source pb-meeting-source"><summary>Meeting notes · Revenue standup</summary><div><p>Avery flagged three items for follow-up: verify the transfer terms with Compensation, review Atlas coverage with Jordan, and record Friday’s coaching milestones. Avery and Jordan need a short coverage review.</p></div></details>' +
        [['needs','Needs you'],['waiting','With a teammate'],['done','Completed']].map(([s,label]) => {
          const subset = items.filter(x => x.s[0] === s);
          if (s === 'waiting' && !subset.length) return '';
          return '<section class="pb-follow"><h3>' + label + ' <span>' + subset.length + '</span></h3>' + (subset.length ? subset.map(i=>'<article><div><b>' + i.title + '</b><p>' + esc(i.s[1]) + '</p></div>' + i.action + '</article>').join('') : '<p class="pb-empty">' + (s === 'done' ? 'Confirmed outcomes will appear here.' : 'You’re caught up on these follow-ups.') + '</p>') + '</section>';
        }).join('');
    }
    function timeFinder() {
      const head = heading('Time Finder','Atlas coverage review · 25 minutes · Google Calendar');
      if (data.invite && !rescheduling) {
        const booking = data.invite;
        return head + '<div class="pb-confirmed"><span class="pb-success">✓ Invitation sent</span><h3>' + slotName(availability[booking.slot]) + '</h3><p>Avery Dunn, Jordan Walker' + (booking.lena ? ', Lena Kowalski' : '') + ' and Nia Chen (optional) received the invite. Nia’s calendar is private and her RSVP is pending.</p><small>Google Calendar · Atlas coverage review · Invite ' + esc(booking.id) + '</small></div><button class="pb-secondary" type="button" data-cmd="reschedule">Change the invitation</button>';
      }
      const available = withLena ? [1,2] : [0,1];
      return head + '<div class="pb-chat-message">' + roleNote + '<p>I checked Avery Dunn and Jordan Walker’s calendars. Nia Chen from RevOps is optional. Her availability is unknown.</p></div>' +
        '<label class="pb-check"><input type="checkbox" data-field="lena"' + (withLena ? ' checked' : '') + '><span>Include Lena Kowalski from East</span></label>' +
        (withLena ? '<div class="pb-correction">Lena is booked on Tuesday morning. Wednesday and Thursday work for all three required attendees.</div>' : '') +
        '<fieldset class="pb-slots"><legend>Choose a time · Pacific</legend>' + available.map(i=>'<label><input type="radio" name="pb-slot" value="' + i + '"' + (selected === i ? ' checked' : '') + '><span><b>' + availability[i].day + '</b><small>' + availability[i].time + ' PT</small></span></label>').join('') + '</fieldset><button class="pb-primary" type="button" data-cmd="book">' + (data.invite ? 'Update invitation' : 'Send calendar invitation') + ' ' + icon('arrow') + '</button>';
    }
    function feedback() {
      const head = heading('Private feedback','Maya Thompson · Your next 1:1');
      if (data.feedback) return head + '<div class="pb-confirmed"><span class="pb-success">✓ Added to the private 1:1 agenda</span><h3>Discovery coaching</h3><p class="pb-user-text">' + esc(data.feedback) + '</p><small>Visible to Avery and Maya · Lattice</small></div>';
      return head + '<div class="pb-chat-message">' + roleNote + '<p>Maya surfaced a missing stakeholder on Friday’s call. I drafted a note for your next conversation.</p>' + evidence('recognition') + '</div>' +
        '<label class="pb-editor">Your feedback<textarea data-field="feedback" rows="4" maxlength="1800">' + esc(data.feedbackDraft ?? initialFeedback) + '</textarea></label>' +
        (feedbackError ? '<p role="alert" class="pb-error">Add a note before saving to the agenda.</p>' : '') +
        '<p class="pb-private-note">' + icon('lock') + ' Only you and Maya can see this agenda.</p><button class="pb-primary" type="button" data-cmd="approveFeedback">Approve and add to 1:1 ' + icon('arrow') + '</button>';
    }
    function settings() {
      const prefs = schedule();
      return heading('Brief settings','Choose when Pace sends your private Slack brief.') +
        '<form class="pb-form"><label>Delivery days<select name="pb-days">' + ['Weekdays','Mon, Wed, Fri','Mondays'].map(d=>'<option' + (prefs.days===d?' selected':'') + '>' + d + '</option>').join('') + '</select></label><label>Delivery time · Pacific<input name="pb-time" type="time" required value="' + esc(prefs.time) + '"></label><button class="pb-primary" type="submit">Save schedule</button></form>' +
        '<div class="pb-preview"><b>' + (scheduleSaved ? 'Schedule saved' : 'Current schedule') + '</b><p>' + esc(prefs.days) + ' at ' + displayTime(prefs.time) + ' PT · Private DM to Avery Dunn</p></div>' +
        '<section class="pb-access"><h3>Connected in this demo</h3>' +
        [['Slack','Pace DMs and shared team channels. Private replies stay with the named recipients.'],['Lattice','Growth goals and coaching notes shared with Avery. Approved feedback goes to the selected 1:1.'],['Salesforce','Revenue team accounts, opportunities and recorded call outcomes.'],['Google Calendar','Free/busy for shared calendars. Pace sends an invite after you approve.'],['People Ops','Approved transfer plan and band-check status. Compensation and Payroll keep detailed pay records.']].map(([s,d])=>'<div><b>' + s + '</b><span>' + d + '</span></div>').join('') + '</section>';
    }
    function draw(focus) {
      const views = { today, follow:followUp, time:timeFinder, feedback, settings };
      container.innerHTML = '<section class="pb-shell"><div class="pb-bar"><button type="button" data-close>' + icon('back') + ' Back to Pace</button><strong>Slack <span>/</span> Acme</strong><small>Private DM</small></div><div class="pb-inside"><nav aria-label="Pace in Slack"><div class="pb-pacemark"><img src="./assets/pace-slack-avatar.svg" alt=""> Pace</div>' +
        navigation.map(([id,label,i])=>'<button type="button" data-page="' + id + '"' + (id===page ? ' aria-current="page"' : '') + '>' + icon(i) + label + '</button>').join('') +
        '</nav><div class="pb-main"><div class="pb-dateline">' + icon('lock') + ' Only visible to you <span>Week of Jan 25, 2027</span></div>' + views[page]() + '</div></div></section>';
      const root = container.querySelector('.pb-shell');
      root.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.hasAttribute('data-close')) { onClose(); return; }
        if (b.dataset.insight) { onAction(b.dataset.insight); return; }
        if (b.dataset.page) { page = b.dataset.page; draw(true); return; }
        switch(b.dataset.cmd) {
          case 'book':
            data.invite = { id:data.invite?.id || 'ATL-0125',slot:selected,lena:withLena };
            rescheduling = false; save(data); draw(true); break;
          case 'reschedule':
            withLena = data.invite.lena; selected = data.invite.slot; rescheduling = true; draw(true); break;
          case 'approveFeedback': {
            const note = root.querySelector('[data-field="feedback"]').value.trim();
            if (!note) { feedbackError = true; draw(false); rootFeedbackFocus(); return; }
            data.feedback = note; save(data); draw(true); break;
          }
        }
      });
      root.addEventListener('change', e => {
        if (e.target.dataset.field === 'lena') {
          withLena = e.target.checked;
          if (withLena && selected === 0) selected = 1;
          if (!withLena && selected === 2) selected = 0;
          draw(false); container.querySelector('[data-field="lena"]').focus();
        }
        if (e.target.name === 'pb-slot') selected = Number(e.target.value);
      });
      root.addEventListener('input', e => {
        if (e.target.dataset.field === 'feedback') { data.feedbackDraft = e.target.value; save(data); }
      });
      root.addEventListener('submit', e => {
        e.preventDefault();
        const values = new FormData(e.target);
        data.schedule = { days:String(values.get('pb-days')), time:String(values.get('pb-time')) };
        save(data); scheduleSaved = true; draw(true);
      });
      if (focus) root.querySelector('h2').focus({preventScroll:true});
    }
    function rootFeedbackFocus() { container.querySelector('[data-field="feedback"]').focus(); }
    draw(false);
  };
})();
