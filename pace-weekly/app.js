(() => {
  'use strict';
  const icons = {
    focus:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',
    rise:'<path d="m3 16 6-6 4 3 8-8m-6 0h6v6"/>',
    spark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z"/>',
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',up:'<path d="M6 18 18 6M7 6h11v11"/>',
    down:'<path d="m5 9 7 7 7-7"/>',next:'<path d="m9 5 7 7-7 7"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7.5 3v4m9-4v4M3 10h18"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6"/>'
  };
  const icon = key => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + icons[key] + '</svg>';
  const main = document.getElementById('main');
  const drawer = document.getElementById('drawer');
  const shade = document.getElementById('shade');
  const dataKey = 'pace-weekly-vision-v1';
  const find = id => window.insights.find(item => item.id === id);
  function read() { try { return JSON.parse(sessionStorage.getItem(dataKey)) || {}; } catch { return {}; } }
  const saved = read();
  const stages = Object.assign({pay:'new', alisha:'new'}, saved.stages);
  const receipts = saved.receipts || {};
  let week = saved.week === 'jan18' ? 'jan18' : 'jan25';
  let expanded = new Set();
  let beforeDrawer;
  const persist = () => { try { sessionStorage.setItem(dataKey, JSON.stringify({week,stages,receipts})); } catch {} };
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const historical = () => week === 'jan18';
  const payCopy = {
    asked:['Compensation is checking the two transfers.','Avery’s private request is with Morgan.','View the private request','Medium'],
    verified:['One of the two transfers needs a pay adjustment.','Mina is covering through March. Kai’s permanent move needs approval.','Review the revised handoff','Strong'],
    approved:['Kai’s adjustment is with Payroll.','The manager brief is ready. Mina has a March check-in.','View payroll handoff','Strong'],
    closed:['Payroll confirmed Kai’s adjustment.','The Friday move is complete. Mina’s March follow-up stays open.','View the receipt','Strong']
  };
  const staffCopy = {
    replied:['Jordan found cover for both of Alisha’s accounts.','Lena takes CivicWorks. Jordan keeps Harbor County through renewal.','Review the handoff','Strong'],
    prepared:['The Atlas handoff is ready for approval.','The account updates, kickoff and customer introduction are prepared.','Review the kickoff','Strong'],
    covered:['Alisha is leading Atlas with both accounts covered.','The account owners are updated and the kickoff is booked.','View the approved handoff','Strong']
  };
  function display(item) {
    if(historical()) {
      const [title,short] = window.archiveItems[item.id];
      return {...item, title, short, action:'Read week’s record', level: item.group === 'opportunity' ? 'Light' : 'Strong'};
    }
    const updated = item.id === 'pay' ? payCopy[stages.pay] : item.id === 'alisha' ? staffCopy[stages.alisha] : null;
    if(updated) { const [title,short,action,level] = updated; return {...item,title,short,action,level}; }
    return receipts[item.id] ? {...item,action:'View action receipt'} : item;
  }
  function conviction(level) {
    const value={Strong:3,Medium:2,Light:1}[level] || 1;
    return '<span class="level"><span class="bars" aria-hidden="true">' + [1,2,3].map(n=>'<i class="'+(n<=value?'on':'')+'"></i>').join('')+'</span>'+level+' conviction</span>';
  }
  const button = (id,label,cls,content) => '<button type="button" class="'+cls+'" data-'+id+'="'+esc(label)+'">'+content+'</button>';
  function renderCard(group) {
    const items=window.insights.filter(x=>x.group===group.key).map(display);
    const lead=items[0], open=expanded.has(group.key);
    return '<section class="news-card '+group.key+'" aria-label="'+group.title+'"><div class="card-head"><span class="category-icon">'+icon(group.icon)+'</span><h2>'+group.title+'</h2><button type="button" class="subtle-toggle" data-expand="'+group.key+'" aria-expanded="'+open+'" aria-label="'+(open?'Collapse':'Show')+' five items in '+group.title+'">'+(open?'Show less':'View all 5')+icon('down')+'</button></div><div class="lead-content">'+button('news',lead.id,'headline',lead.title)+'<p class="short">'+lead.short+'</p><div class="lead-bottom">'+conviction(lead.level)+button(historical()?'news':'act',lead.id,'action-link',lead.action+icon('arrow'))+'</div></div>'+(open?'<div class="sublist">'+items.slice(1).map(x=>button('news',x.id,'subrow','<span>'+x.title+'</span>'+conviction(x.level))).join('')+'</div>':'')+'</section>';
  }
  function talentRow(id,name,reason,picture) {
    const portrait=picture ? '<img class="avatar" src="assets/'+picture+'" alt="">' : '<span class="avatar '+id+'">'+({jordan:'JW',lena:'LK'}[id])+'</span>';
    return button('person',id,'talent-row',portrait+'<span><span class="name">'+name+'</span><span class="reason">'+reason+'</span></span>'+icon('next'));
  }
  function renderHome() {
    const archive=historical();
    main.innerHTML='<div class="overline">Insights / Revenue organization</div><div class="heading-line"><h1>Your week in revenue</h1><label class="week-select">'+icon('calendar')+'<select aria-label="Week of insights"><option value="jan25">Week of January 25, 2027</option><option value="jan18">Week of January 18, 2027</option></select></label></div>'+
    '<section class="goal-strip" aria-label="Revenue V2MOM"><div class="goal-title"><span class="overline">Company V2MOM</span><strong>Revenue priorities</strong></div><div class="goal"><span>Grow qualified pipeline</span><b>'+ (archive?'14':'18')+' of 22 opportunities</b></div><div class="goal"><span>Launch Atlas</span><b>'+(archive?'Pilot team forming':stages.alisha==='covered'?'Alisha leads discovery':'3 buyers ready')+'</b></div><div class="goal"><span>Keep customers covered</span><b>'+(archive?'6':'8')+' of 8 renewals covered</b></div></section>'+
    (archive?'<p class="week-note">Saved weekly brief · January 18–24. Open an item to review what Pace knew that week.</p>':'')+
    '<div class="workspace-grid"><div class="news-stack">'+window.newsGroups.map(renderCard).join('')+'</div><aside class="right-rail" aria-label="Talent and Slack">'+
    '<section class="rail-card"><div class="rail-head"><h2>Talent map</h2><small>6 people</small></div><div class="talent-list">'+
    talentRow('alisha','Alisha Patel',archive?'Preparing for Atlas discovery':stages.alisha==='covered'?'Leading Atlas discovery':'Asked to lead Atlas','aisha-patel.jpg')+
    talentRow('jordan','Jordan Walker',archive?'Planning renewal coverage':'Five reports joining Monday')+
    talentRow('lena','Lena Kowalski',archive?'Finishing a renewal':'Room for a customer handoff')+'</div><button type="button" class="rail-bottom" data-route="talent">Explore talent map'+icon('arrow')+'</button></section>'+
    '<section class="brief-preview"><span class="overline">Pace in Slack</span><h2>Morning brief</h2><p>Decisions, commitments and follow-ups for the week of January 25.</p><button type="button" data-route="brief">Open in Slack '+icon('up')+'</button></section></aside></div>';
    main.querySelector('select').value=week;
    main.querySelector('select').onchange=e=>{week=e.target.value;expanded.clear();persist();renderHome();main.querySelector('select').focus();};
  }
  function showDetail(id) {
    const original=find(id);
    if(!original) return;
    beforeDrawer=document.activeElement;
    const item=display(original),archive=historical();
    const updated=!archive && (item.id==='pay' && stages.pay!=='new'||item.id==='alisha' && stages.alisha!=='new');
    const record=archive?window.archiveItems[id][1]:updated?item.short:original.evidence;
    const source=archive ? 'Week of January 18 · Saved revenue brief' : original.source;
    drawer.innerHTML='<div class="drawer-top"><span class="overline">'+(archive?'Archived insight':'Weekly insight')+' · '+(archive?'Jan 18':'Jan 25')+'</span><button aria-label="Close insight" data-close>'+icon('close')+'</button></div><div class="overline">'+item.tag+'</div><h2 class="drawer-title" id="drawer-title">'+item.title+'</h2>'+conviction(item.level)+'<div class="drawer-rule"></div><section class="detail-section"><h3>V2MOM objective</h3><p>'+item.goal+'</p></section><section class="detail-section"><h3>What Pace noticed</h3><p>'+record+'</p></section>'+
    (!archive?'<section class="detail-section"><h3>Why this conviction</h3><p>'+(updated?(item.level==='Strong'?'The revised plan reflects a named person’s confirmation in the thread.':'The question is with Compensation. Its answer is still pending.'):original.why)+'</p></section>':'')+
    '<section class="detail-section"><h3>Evidence</h3>'+source.split(' / ').map(x=>'<span class="source-chip">'+x+'</span>').join('')+'</section>'+
    (archive?'<div class="drawer-action"><h3>Following week</h3><p>'+displayCurrent(original).title+'</p><button class="drawer-primary" data-latest="'+id+'">View January 25 update '+icon('arrow')+'</button></div>':'<div class="drawer-action"><h3>'+(receipts[id]?'Completed action':'Suggested action')+'</h3>'+(receipts[id]?'<p>'+original.receipt+'</p>':'')+button('act',id,'drawer-primary',item.action+' '+icon('arrow'))+'</div>');
    drawer.hidden=shade.hidden=false;document.body.style.overflow='hidden';drawer.querySelector('[data-close]').focus();
  }
  function displayCurrent(item) {
    const updates=item.id==='pay'?payCopy[stages.pay]:item.id==='alisha'?staffCopy[stages.alisha]:null;
    return {title:updates?updates[0]:item.title};
  }
  function closeDetail(restore=true) {
    drawer.hidden=shade.hidden=true;document.body.style.overflow='';
    if(restore && beforeDrawer?.isConnected) beforeDrawer.focus();
  }
  function go(route) {
    closeDetail(false);
    if(location.hash==='#'+route) routePage(); else location.hash=route;
  }
  function routePage() {
    closeDetail(false);
    const [route='insights',id] = location.hash.slice(1).split('/');
    const current = route || 'insights';
    const tab=['talent','brief','flow','staff'].includes(current)?(current==='talent'?'talent':'brief'):'insights';
    for(const a of document.querySelectorAll('[data-nav]')) {
      if(a.dataset.nav===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    if(!['talent','brief','flow','staff','action'].includes(current)) {renderHome();}
    else {
      main.innerHTML='<div class="route-host"></div>';const host=main.firstElementChild;
      const onClose=()=>go('insights');
      const onAction=action=>go(action==='pay'?'flow':action==='alisha'?'staff':'action/'+action);
      const update=(key,stage)=>{stages[key]=stage;persist();};
      if(current==='talent')window.renderTalent(host,{week,person:id,onClose,onAction,stages,receipts});
      if(current==='brief')window.renderBrief(host,{onClose,onAction,stages,receipts});
      if(current==='flow')window.renderFlow(host,{state:stages.pay,onUpdate:s=>update('pay',s),onClose});
      if(current==='staff')window.renderStaff(host,{state:stages.alisha,onUpdate:s=>update('alisha',s),onClose});
      if(current==='action') {const item=find(id);if(!item?.tool){go('insights');return;}
        window.renderAction(host,{item,receipt:receipts[id],onApprove:r=>{receipts[id]=r;persist();},onClose});}
    }
    document.title=({talent:'Talent map',brief:'Morning brief',flow:'Compensation review',staff:'Atlas handoff',action:'Action preview'}[current]||'Weekly insights')+' · Pace';
    window.scrollTo(0,0);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.closest('.route-host'))return;
    if(b.hasAttribute('data-close'))return closeDetail();
    if(b.dataset.latest){week='jan25';persist();closeDetail(false);renderHome();return showDetail(b.dataset.latest);}
    if(b.dataset.expand){const k=b.dataset.expand;expanded.has(k)?expanded.delete(k):expanded.add(k);renderHome();main.querySelector('[data-expand="'+k+'"]').focus({preventScroll:true});return;}
    if(b.dataset.news)return showDetail(b.dataset.news);
    if(b.dataset.act){const id=b.dataset.act;return go(id==='pay'?'flow':id==='alisha'?'staff':'action/'+id);}
    if(b.dataset.route)return go(b.dataset.route);
    if(b.dataset.person)return go('talent/'+b.dataset.person);
  });
  shade.onclick=()=>closeDetail();
  document.addEventListener('keydown',e=>{
    if(drawer.hidden)return;
    if(e.key==='Escape')closeDetail();
    if(e.key==='Tab'){const buttons=drawer.querySelectorAll('button');const first=buttons[0],last=buttons[buttons.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  });
  document.getElementById('reset').onclick=()=>{
    if(!confirm('Restart the fictional demo and clear the actions you took in it?'))return;
    try {for(const s of [localStorage,sessionStorage])for(const key of Object.keys(s))if([dataKey,'pace-atlas-handoff-v2','pace-atlas-brief-2027-01-25-v1'].includes(key)||key.startsWith('pace-weekly-talent')||key.startsWith('pace-talent-'))s.removeItem(key);}catch{}
    location.hash='insights';location.reload();
  };
  window.addEventListener('hashchange',routePage);routePage();
})();
