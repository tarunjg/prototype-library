(() => {
  const safe = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const brands = {
    Notion: ['N', 'notion'], Slack: ['#', 'slack'], Gmail: ['M', 'gmail'],
    'Google Calendar': ['28', 'calendar'], 'Google Slides': ['▤', 'slides'],
    'Google Docs': ['≡', 'docs'], Lattice: ['✳', 'lattice']
  };
  const brand = tool => {
    const [symbol, name] = brands[tool] || ['•','notion'];
    return '<span aria-hidden="true" class="pa-brand pa-' + name + '">' + symbol + '</span>';
  };

  function artifacts(item) {
    const record = (tool, title, dest, body, extra = {}) => ({tool, title, dest, body, ...extra});
    if (item.id === 'rotation') {
      const shifts = [['6–7','Lena'],['13–14','Jordan'],['20–21','Priya'],['27–28','Maya']];
      const list = shifts.map(([days,owner]) => 'February ' + days + ' · ' + owner).join('\n');
      return [record('Slack','February coverage roster','#support-coverage', 'Our weekend owners for February are listed below. Please flag any handoff details in this thread.', {roster:list}),
        ...shifts.map(([days,owner]) => record('Google Calendar', 'Weekend coverage · ' + owner, 'Support calendar', 'Own weekend escalations and hand off open items on Monday.', {when:'February ' + days + ', 2027', guests:owner, status:'Availability confirmed', label:'Shift notes'}))];
    }
    if (item.id === 'integration') {
      return item.body.split('\n\n').map((entry,i) => {
        const [recipient, body] = entry.split(' — ');
        return record('Gmail', i ? 'Ready to test your sample report?' : 'Your export integration is ready', 'Gmail Drafts', body, {to:recipient + ' account team', label:recipient + ' email'});
      });
    }
    if (item.id === 'recognition') {
      return item.body.split('\n\n').map((entry,i) => {
        const [person, body] = entry.split(' — ');
        return record('Lattice', person + ' · Discovery feedback', 'Jordan & ' + person + ' · Private 1:1', body[0].toUpperCase() + body.slice(1), {person, label:'Coaching note', heading: i ? 'Closing a discovery call' : 'Mapping the buying committee'});
      });
    }
    if (item.id === 'conflict') {
      return [record('Google Calendar','Bayview technical demo',item.dest,'Technical walkthrough with the Bayview team. Please confirm the new time.', {when:'Thu, January 28 · 11:00–11:30 AM PT', guests:'Priya, Lena, Bayview team', status:'Priya and Lena are available. Bayview’s availability is unknown.', label:'Invite description'})];
    }
    return [record(item.tool,item.doc,item.dest,item.body, item.id === 'renewal' ? {to:'Dana · Harbor County',label:'Reply'} : {})];
  }

  function showBody(part, draft) {
    return draft ? '<label class="pa-field"><span>' + safe(part.label || ({Slack:'Message',Gmail:'Email body','Google Slides':'Slide copy and speaker note',Notion:'Page content','Google Docs':'Document content',Lattice:'Agenda note'})[part.tool] || 'Content') + '</span><textarea spellcheck="true" rows="' + (part.tool === 'Slack' ? '4' : '6') + '" data-edit>' + safe(part.body) + '</textarea></label>' :
      '<div class="pa-read">' + safe(part.body) + '</div>';
  }

  function surface(part, draft) {
    const {tool, title, dest} = part;
    let content = '';
    if (tool === 'Slack') {
      content = '<div class="pa-native-title"><span class="pa-label">Conversation</span><h3>' + safe(dest) + '</h3></div><div class="pa-chat"><span class="pa-avatar">A</span><div><strong>Avery</strong><span class="pa-timestamp"> ' + (draft?'Draft':'Posted') + '</span>' + (part.roster ? '<pre>' + safe(part.roster) + '</pre>' : '') + showBody(part,draft) + '</div></div>';
    } else if (tool === 'Gmail') {
      content = '<div class="pa-mail-top">' + (draft ? 'Compose' : dest === 'Gmail Drafts' ? 'Saved draft' : 'Sent message') + '</div><div class="pa-meta"><span>To</span><strong>' + safe(part.to) + '</strong></div><div class="pa-meta"><span>Subject</span><strong>' + safe(title) + '</strong></div>' + showBody(part,draft);
    } else if (tool === 'Google Calendar') {
      content = '<span class="pa-label">Calendar event</span><h3>' + safe(title) + '</h3><div class="pa-cal"><div class="pa-swatch"></div><div><strong>' + safe(part.when) + '</strong><p>' + safe(part.guests) + '</p><small>' + safe(part.status) + '</small></div></div>' + showBody(part,draft);
    } else if (tool === 'Lattice') {
      content = '<span class="pa-label">' + safe(dest) + '</span><h3>' + safe(part.heading) + '</h3><div class="pa-rule"></div>' + showBody(part,draft);
    } else if (tool === 'Google Slides') {
      const [copy, notes] = part.body.split(/\n\s*\n/);
      content = '<div class="pa-slide"><span class="pa-label">ATLAS &nbsp; / &nbsp; 06</span><h3>' + safe(title) + '</h3><p>' + safe(copy).replace(/\n/g,'<br>') + '</p></div>' + (draft ? showBody(part,true) : '<p class="pa-speaker">' + safe(notes || '') + '</p>');
    } else {
      content = '<span class="pa-label">' + safe(dest) + '</span><h3>' + safe(title) + '</h3><div class="pa-rule"></div>' + showBody(part,draft);
    }
    return '<section class="pa-native" aria-label="' + safe(tool + ' preview') + '"><header>' + brand(tool) + '<strong>' + safe(tool) + '</strong><small>' + (draft ? 'Review' : 'Demo workspace') + '</small></header><div class="pa-document">' + content + '</div></section>';
  }

  window.renderAction = function renderAction(container, {item, receipt, onApprove, onClose}) {
    if (!item || !item.tool) return;
    let done = receipt && typeof receipt === 'object' ? receipt : null;
    let parts = artifacts(item);
    if (done && Array.isArray(done.parts) && done.parts.length === parts.length) {
      parts = parts.map((p,i) => ({...p,body:typeof done.parts[i].body === 'string' ? done.parts[i].body : p.body}));
    } else if (done && typeof done.body === 'string' && parts.length === 1) {
      parts[0].body = done.body;
    }
    let selected = 0;
    let opened = false;
    const valid = () => parts.every(p => p.body.trim().length > 0);
    const cards = () => '<div class="pa-objects">' + parts.map((p,i) => '<button type="button" class="pa-object" data-index="' + i + '" aria-pressed="' + (i === selected && (!done || opened)) + '">' + brand(p.tool) + '<span><small>' + safe(p.tool + ' · ' + p.dest) + '</small><strong>' + safe(p.title) + '</strong></span><span aria-hidden="true">↗</span></button>').join('') + '</div>';
    function paint() {
      const heading = done ? item.receipt : item.doc;
      const back = done && opened ? 'Back to receipt' : 'Back to Insights';
      let body = '<button class="pa-back" type="button" data-do="back">← ' + back + '</button>';
      body += '<div class="pa-layout"><aside class="pa-context"><span class="pa-label">Signal</span><h2>' + safe(item.title) + '</h2><p>' + safe(item.evidence) + '</p><div class="pa-source">' + safe(item.source) + '</div></aside><div class="pa-main">';
      if (done && opened) {
        body += surface(parts[selected], false);
      } else if (done) {
        body += '<div class="pa-kicker"><span class="pa-check" aria-hidden="true">✓</span> Completed in demo workspace</div><h2>' + safe(heading) + '</h2><p class="pa-sub">Open ' + (parts.length > 1 ? 'a saved item' : 'the saved item') + ' to review the result.</p>' + cards();
      } else {
        body += '<span class="pa-label">Review proposed action</span><h2>' + safe(heading) + '</h2>';
        if (parts.length > 1) body += '<p class="pa-sub">Review each item before approving.</p>' + cards();
        body += surface(parts[selected], true);
        body += '<div class="pa-actions"><button type="button" data-do="approve" class="pa-primary"' + (!valid() ? ' disabled' : '') + '>' + safe(item.approve) + ' <span aria-hidden="true">→</span></button><button type="button" class="pa-cancel" data-do="cancel">Cancel</button></div>';
      }
      container.innerHTML = '<section class="pa-shell">' + body + '</div></div></section>';
      const root = container.querySelector('.pa-shell');
      root.querySelectorAll('[data-index]').forEach(el => el.addEventListener('click', () => { selected = Number(el.dataset.index); opened = !!done; paint(); rootFocus(); }));
      root.querySelector('[data-do="back"]').addEventListener('click', () => { if (done && opened) { opened=false;paint();rootFocus(); } else onClose?.(); });
      root.querySelector('[data-do="cancel"]')?.addEventListener('click', () => onClose?.());
      root.querySelector('[data-edit]')?.addEventListener('input', e => {
        parts[selected].body = e.target.value;
        root.querySelector('[data-do="approve"]').disabled = !valid();
        if (parts[selected].tool === 'Google Slides') {
          root.querySelector('.pa-slide p').textContent = parts[selected].body.split(/\n\s*\n/)[0];
        }
      });
      root.querySelector('[data-do="approve"]')?.addEventListener('click', () => {
        if (done || !valid()) return;
        done = {body:parts.map(p => p.body).join('\n\n'),parts:parts.map(({title,tool,dest,body})=>({title,tool,dest,body})),completed:true};
        opened=false;
        paint(); rootFocus();
        onApprove?.(done);
      });
    }
    function rootFocus() {
      const el = container.querySelector('.pa-main');
      if(el) { el.tabIndex=-1; el.focus({preventScroll:true}); }
    }
    paint();
  };
})();
