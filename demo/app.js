// Local, memory-only demo. All strings interpolated into HTML are fixed choices or numbers.
const byId = id => document.getElementById(id);
const modal = byId('dialog');
const patient = Model.fixture('Noam', true);
const roster = [patient, Model.fixture('Tal', false)];
const pages = {home:'Today', trends:'Trends', explore:'Explore', plan:'My plan', team:'Psychiatrist'};
const tools = {ground:'Grounding', talk:'Guided chat', contact:'Trusted contact'};
const contacts = ['Maya · Sister', 'Alex · Friend'];
const ratings = Object.keys(Model.metrics).slice(2);
const doseNames = {taken:'Reported taken', skipped:'Reported not taken', unknown:'No report'};
const scenarios = {alert:'High pulse at rest', exercise:'Exercise', gap:'Poor signal', normal:'Usual activity'};
const outcomes = {disabled:'Sensor simulation off', quiet:'Prompts paused',
  missing:'Too few samples to evaluate', active:'Movement detected. No prompt will appear.',
  ordinary:'No prompt for this sample', ask:'Resting pulse changed'};
let current = 'home', selected = 0, now = 540, mutedUntil = 0, sensing = true;
let preferred = 'ground', contact = 0, checked = false, scenario = 'alert', result = '';
let region = '', interest = '', onlyFree = false, accessible = false, saved = new Set();
let pendingCue = false, loggedThisVisit = false;
let adapt = false, feedback = {}, rated = false;
const firstTool = () => adapt ? Model.suggest(preferred, feedback) : preferred;
const button = (action, label, cls = '') => `<button type="button" class="${cls}" data-action="${action}">${label}</button>`;
const options = (map, value) => Object.entries(map).map(([key, text]) =>
  `<option value="${key}" ${key === String(value) ? 'selected' : ''}>${text}</option>`).join('');
const select = (id, label, map, value) => `<label>${label}<select id="${id}">${options(map, value)}</select></label>`;
const number = n => n === null ? 'N/A' : n.toLocaleString('en-US');
const clock = m => [Math.floor(m / 60), m % 60].map(x => String(x).padStart(2,'0')).join(':');
const date = day => new Date(Date.UTC(2026, 11, 21 + day)).toLocaleDateString('en-US',
  {day:'numeric', month:'numeric', timeZone:'UTC'});
const stamp = minute => date(Math.floor(minute / 1440)) + ' · ' + clock((minute % 1440 + 1440) % 1440);
const heading = (title, subtitle) => `<h1>${title}</h1><p>${subtitle}</p>`;
const status = text => `<p class="note" role="status">${text}</p>`;
const card = (title, body, cls = '') => `<section class="card ${cls}"><h2>${title}</h2>${body}</section>`;

function render(focus) {
  byId('nav').innerHTML = Object.entries(pages).map(([id, label]) =>
    `<button data-action="page:${id}" ${id === current ? 'aria-current="page"' : ''}>${label}</button>`).join('');
  byId('page').innerHTML = `<div class="meta"><span>Demo mode · Fictional data only</span><span>Demo clock · ${stamp(now)}</span></div>`
    + ({home, trends: () => trends(patient), explore, plan, team})[current]();
  if (focus) byId(focus)?.focus({preventScroll:true});
}

function home() {
  const med = Model.reminder(patient, now);
  const first = firstTool();
  const summary = Model.summarize(patient.rows, 0);
  return `<div class="grid">
    <section class="hero wide">
      <div><span class="tag">Personal companion</span>
      <h1>Hi Noam.<br>What would help today?</h1>
      <p>Take one small step at your own pace.</p>
      <div class="actions">${button(first, tools[first], 'primary')}${button('support','All support options')}</div></div>
    </section>
    ${card('How is your day going?', `<p>Check in about your symptoms and daily routine. Skip any question you like.</p>
      ${checked ? status('Updated for this session') : ''}
      ${button('check', checked ? 'Edit check-in' : 'Start check-in', 'primary')}`)}
    ${card('Medication reminder', `<p>Sample schedule · ${clock(patient.schedule)}</p>
      ${status(med.status !== 'unknown' ? doseNames[med.status] : med.due ? 'Reminder due · No report' : 'Scheduled for later today')}
      ${button('dose','Update report')}`)}
    ${card('My week', `<div class="measures">${summary.slice(0,2).map(m =>
      `<div><small>${m.label} · median</small><strong>${number(m.recent)}</strong><small>${m.count} days recorded</small></div>`).join('')}</div>
      ${button('page:trends','View all trends →','plain')}`)}
    ${card('Live signal simulator', `
      <p>Compare five simulated readings with your usual resting pulse. A change alone cannot identify a panic attack.</p>
      <div class="actions">${select('scenario','Scenario',scenarios,scenario)}
      ${button('simulate','Run scenario')}${button('advance','Advance 15 minutes')}</div>
      ${result ? status(result) : ''}
      ${mutedUntil > now ? `<p>Prompts paused until ${stamp(mutedUntil)}</p>` : ''}`, 'wide simulator')}
    ${card('In your community', `<p>Explore pottery, group surfing or peer support in a region you choose.</p>
      ${button('page:explore','Find activities →','plain')}`)}
    </div>`;
}

function trends(person) {
  const counts = Model.history(person.events, now);
  const rows = Model.summarize(person.rows, 0);
  const chart = rows.map(m => {
    const max = Math.max(1, m.base, ...m.week);
    const bars = m.week.map((value,i) => {
      const h = 46 * value / max;
      return `<div><small>${number(value)}</small><svg viewBox="0 0 30 50" aria-hidden="true">
        ${value === null ? '<path d="M8 44h14" stroke="#999" stroke-dasharray="3"/>' :
          `<rect x="6" width="18" y="${49-h}" height="${h}" rx="4" fill="${m.shifted && i>=4 ? '#ad5d32' : '#438575'}"/>`}
        </svg><small>${date(i-6)}</small></div>`;
    }).join('');
    return card(m.label, `<p>Weekly median <b>${number(m.recent)}</b> · prior personal median <b>${number(m.base)}</b></p>
      <div class="bars">${bars}</div>
      <p>${m.count} of 7 days · baseline covers ${m.n} of 21 days</p>
      ${status(!m.eligible ? 'Insufficient recent or reference data' : m.shifted ?
      'Change over the last three days for review' : 'No sustained change under the demo rule')}`);
  }).join('');
  return heading('Trends for ' + person.name, 'Simulated sleep and steps last updated on Dec 21 at 08:30. Other measures are self-reported from 1 to 5. These observations are for review only.')
    + `<div class="grid two">${card('Distress reports over the past seven days',
      `<p>Confirmed ${counts.confirmed} · dismissed ${counts.dismissed} · unknown ${counts.unknown + Number(person === patient && pendingCue)}</p>
      <small>Monitoring is intermittent. Distress may go unreported.</small>`)}
    ${card('Medication reports', Array.from({length:7}, (_,i) =>
      `<div class="line"><span>${date(i-6)}</span><span>${doseNames[person.doses[i-6] ?? 'unknown']}</span></div>`).join(''))}
    ${chart}</div>`;
}

function plan() {
  return heading('My plan','Sample preferences. A real coping plan would be developed with your care team.')
    + `<div class="grid two">
      ${card('When I need support', `${select('preferred','Show this tool first',tools,preferred)}
        ${select('contact','Preferred fictional contact',contacts,contact)}
        <p>Optional feedback can move a helpful tool to the top for this session. It stays out of the psychiatrist view. Turning this off clears ratings.</p>
        ${button('adapt',adapt ? 'Turn off learning and clear ratings' : 'Learn from my feedback')}
        ${adapt ? status('Shown first · ' + tools[firstTool()] + ' · ' + Object.values(feedback).reduce((n,f)=>n+f.total,0) + ' ratings') : ''}
        ${button('support','Open my plan','primary')}`)}
      ${card('Daily reminder', `${select('schedule','Sample schedule',{480:'08:00',540:'09:00',600:'10:00',1200:'20:00'},patient.schedule)}
        <p>In-app demo only. Advance the clock on the Today screen. No dosing or treatment advice.</p>`)}
      ${card('Simulated sensor prompts', `
        <p>Switch off to stop processing new samples. Support stays available.</p>
        ${button('sense', sensing ? 'Disable simulated sensor' : 'Enable simulated sensor')}
        ${button('mute', mutedUntil > now ? 'Resume prompts' : 'Pause prompts for 15 minutes')}`)}
      ${card('Share with demo psychiatrist', `
        <p>Shared items include trends, event counts, medication reports and review requests. Chat choices and saved activities stay private.</p>
        <p>Stopping sharing hides your record and closes active items. Resuming restores access to history.</p>
        ${button('share',patient.sharing ? 'Stop sharing' : 'Resume sharing')}`)}
    </div>`;
}

function team() {
  const assigned = roster.filter(p => p.assigned === 'demo' && p.sharing);
  const person = assigned[selected] ?? assigned[0];
  const top = heading('Patient overview','Simulated psychiatrist view · Shared fictional records only · No real care team receives requests')
    + `<div class="actions">${assigned.map((p,i) => button('patient:'+i,p.name + ' · ' +
      p.queue.filter(item => item.status === 'open').length + ' new', person === p ? 'primary' : '')).join('')}</div>`;
  if (!person) return top + status('No shared records');
  const items = person.queue.filter(item => item.status !== 'revoked').slice().reverse().map(item => {
    const title = {help:'Patient requested a conversation', trend:'Sustained change', event:'Self-reported distress'}[item.kind];
    return `<article><b>${title}</b> · ${stamp(item.at)}
      ${item.evidence.map(m => `<p>${m.label} · prior median ${number(m.base)} · change threshold ${number(m.threshold)} · ${date(-2)} to ${date(0)} · <bdi>${m.week.slice(-3).join(' / ')}</bdi> · ${m.count} days observed this week · ${item.version}</p>`).join('')}
      <div class="actions">${item.status === 'resolved' ? status('Review complete') :
        button('review:'+item.id+':'+item.status,item.status === 'open' ? 'Acknowledge' : 'Complete review')}</div></article>`;
  }).join('');
  return top + card('Review queue · ' + person.name, items || 'No items to review') + trends(person);
}

const catalog = [
  ['Wheel pottery workshop','Central','Art','Wednesday evenings',false,true],
  ['Guided surfing','Central','Ocean','Friday mornings',false,false],
  ['Peer support group','Central','Community','Sunday evenings',true,true],
  ['Mental health clinic','Central','Professional service','By appointment',true,true],
  ['Small-group surfing','North','Ocean','Thursday mornings',true,true],
  ['Clay studio','North','Art','Monday evenings',false,true],
  ['Nature walking group','North','Community','Tuesday mornings',true,false],
  ['Trauma care center','North','Professional service','By appointment',false,true],
  ['Group painting','South','Art','Monday mornings',true,true],
  ['Listening circle','South','Community','Wednesday evenings',true,true],
  ['Counseling center','South','Professional service','By appointment',false,true]
];
function explore() {
  const choices = (index, all) => Object.fromEntries([['',all], ...catalog.map(row => [row[index], row[index]])]);
  const filters = `<div class="actions filters">${select('region','Choose a region',choices(1,'All regions'),region)}
    ${select('interest','Interest',choices(2,'All interests'),interest)}
    <label><input type="checkbox" id="onlyFree" ${onlyFree ? 'checked':''}> Free</label>
    <label><input type="checkbox" id="accessible" ${accessible ? 'checked':''}> Wheelchair accessible</label>
    ${button('clear','Clear filters')}</div>`;
  const results = catalog.map(([title,area,category,time,free,access],i) => {
    if ((region && region !== area) || (interest && interest !== category) ||
        (onlyFree && !free) || (accessible && !access)) return '';
    return card(title, `<span class="tag">${category === 'Professional service' ? 'Sample professional service' : 'Community activity'}</span>
      <p>${area} · ${time} · ${free ? 'Free' : 'Fee applies'}</p>
      <p>${access ? 'Wheelchair access' : 'Accessibility unknown'}</p>
      <small>Demo catalog · Dec 21, 2026 · fictional, unverified</small>
      ${button('save:'+i,saved.has(i) ? 'Remove from favorites' : 'Save to favorites')}`);
  }).join('');
  return heading('Explore nearby', 'Choose your own filters. No GPS required. All listings are fictional. Community activities cannot replace professional care.')
    + filters + `<div class="grid">${results || status('No matching examples. Try fewer filters.')}</div>`;
}

function show(title, body, support = true) {
  modal.innerHTML = `<div class="line"><span class="tag">Demo only</span>${button('close','Close ×','plain')}</div>
    <h2 tabindex="-1" id="title">${title}</h2>${body}
    ${support ? '<aside>No one monitors this demo. For immediate danger, severe chest pain or serious breathing difficulty, contact local emergency services now. Do not assume it is anxiety.</aside>' : ''}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  byId('title').focus();
}

function support(note = '') {
  const first = firstTool();
  const order = [first, ...Object.keys(tools).filter(k => k !== first)];
  show('What might help right now?', note + `<p>Pick one step. You can skip or stop at any time.</p>
    <div class="list">${order.map((key,i) => button(key,tools[key] + (key === 'contact' ? ' · simulation' : ''),i ? '' : 'primary')).join('')}
    ${button('helpRequest','Request a conversation with the team · simulation')}
    ${loggedThisVisit ? '<small>Distress logged for this visit.</small>' : button('manual','Log distress myself','plain')}</div>`);
}

function rating(key) {
  if (!adapt || rated) return '';
  return '<p>Was this tool helpful? Optional, private feedback.</p>' +
    button('rate:'+key+':yes','Helpful') + button('rate:'+key+':no','Not for me');
}

const steps = ['If comfortable, notice your feet touching the floor or your back resting against a chair.',
  'Look around and choose an object. What color is it?',
  'What sound can you hear? You can also sit quietly for a moment.'];
function ground(index) {
  show('Grounding · ' + (index + 1) + ' of 3', `<p class="prompt">${steps[index]}</p>
    <p>Stop if this feels uncomfortable.</p>
    ${button(index === 2 ? 'finish' : 'step:'+(index+1),index === 2 ? 'Finish' : 'Next or skip','primary')}
    ${button('support','Stop and go back')}${button('contact','Trusted contact · simulation','plain')}`);
}

function talk(stage = 'start') {
  const lines = {start:'What feels closest to your experience?', stressed:'That sounds overwhelming. You could notice one thing around you or ask someone to stay with you.',
    alone:'You can ask someone to stay on the line. You can preview a short message first.',
    quiet:'You do not have to explain anything. You can pause here and come back when you want.'};
  const choices = stage === 'start' ? button('talk:stressed','I feel overwhelmed') +
    button('talk:alone','I do not want to be alone') + button('talk:quiet','I need a quiet moment') :
    button('contact','Choose a trusted contact · simulation') + button('ground','Try grounding') + button('talk','Choose again');
  show('Guided chat', `<small>Scripted choices only. No therapist is connected. This chat is not saved.</small>
    <p class="prompt">${lines[stage]}</p><div class="list">${choices}${button('support','Back to my plan','plain')}</div>${stage === 'start' ? '' : rating('talk')}`);
}

function chooseContact() {
  show('Who would you like to reach?', `${select('recipient','Fictional contact',contacts,contact)}
    ${button('preview:call','Preview call')}${button('preview:message','Preview message')}${button('support','Back','plain')}`);
}

function preview(channel) {
  const recipient = contacts[byId('recipient').value];
  const message = channel === 'message';
  show((message ? 'Message' : 'Call') + ' · ' + recipient,
    `<p>${message ? '“I’m having a hard time right now. Can you talk for a few minutes?”' : 'Simulate calling the selected person.'}</p>
    <p>No real call will be made or information sent.</p>
    ${button('mock',message ? 'Simulate sending' : 'Simulate call','primary')}
    ${button('failure','Simulate failure')}${button('contact','Cancel','plain')}`);
}

function checkIn() {
  const today = patient.rows.at(-1);
  show('Daily check-in', `<p>1 is low and 5 is high. You can leave any field blank.</p>
    ${ratings.map(key=>select(key,Model.metrics[key][0],{'':'No answer',1:'1',2:'2',3:'3',4:'4',5:'5'},today[key] ?? '')).join('')}
    ${button('saveCheck','Save check-in','primary')}`,false);
}

function simulate() {
  const samples = Array.from({length:5}, (_,i) => ({
    quality: scenario !== 'gap' || i < 2, moving: scenario === 'exercise',
    bpm: (scenario === 'normal' ? 70 : 109) + i
  }));
  const outcome = Model.detect(samples,patient.resting,sensing,now,mutedUntil);
  result = outcomes[outcome];
  if (outcome === 'ask') {
    pendingCue = true;
    mutedUntil = now + 15;
    show('How are you feeling?', `<p>Your simulated heart rate rose from ${Model.median(patient.resting)} to ${samples.at(-1).bpm} bpm with little movement. The cause is unknown.</p>
      <div class="list">${button('respond:confirmed','I feel distressed and want support','primary')}
      ${button('respond:dismissed','This does not fit how I feel')}
      ${button('respond:unknown','I am unsure. Show me options')}
      ${button('close','Skip and pause for 15 minutes','plain')}</div>`);
  }
  render();
}
function answer(status) {
  if (!pendingCue) return;
  pendingCue = false;
  loggedThisVisit = status === 'confirmed';
  Model.report(patient,status,now,'sensor');
  result = {confirmed:'Distress report saved', dismissed:'Prompt dismissed',unknown:'Prompt left unconfirmed'}[status];
}
function closeDialog() {
  answer('unknown');
  loggedThisVisit = false;
  rated = false;
  modal.close();
  modal.replaceChildren();
  render();
}
modal.addEventListener('cancel', e => { e.preventDefault(); closeDialog(); });

document.addEventListener('change', e => {
  const {id, value, checked} = e.target;
  switch (id) {
    case 'preferred': preferred = value; break;
    case 'contact': contact = Number(value); break;
    case 'schedule': patient.schedule = Number(value); break;
    case 'scenario': scenario = value; result = ''; break;
    case 'region': region = value; break;
    case 'interest': interest = value; break;
    case 'onlyFree': onlyFree = checked; break;
    case 'accessible': accessible = checked; break;
    default: return;
  }
  render(id);
});

document.addEventListener('click', e => {
  const action = e.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  const [key, arg, expected] = action.split(':');
  switch (key) {
    case 'page': current = arg; render('page'); window.scrollTo(0,0); return;
    case 'close': closeDialog(); return;
    case 'support': support(); return;
    case 'ground': ground(0); return;
    case 'step': ground(Number(arg)); return;
    case 'adapt':
      adapt = !adapt;
      feedback = {};
      break;
    case 'rate': {
      if (!adapt || rated) return;
      rated = true;
      const entry = feedback[arg] ??= {helpful:0, total:0};
      entry.total++;
      if (expected === 'yes') entry.helpful++;
      support(status('Preference updated for this session.'));
      render();
      return;
    }
    case 'finish': support(status('Exercise complete. You can stop here.') + rating('ground')); return;
    case 'talk': talk(arg); return;
    case 'contact': chooseContact(); return;
    case 'preview': preview(arg); return;
    case 'mock': support(status('Simulation complete. No one was contacted. No receipt was confirmed.') + rating('contact')); return;
    case 'failure': support(status('Simulated failure. No one was contacted. You can choose another person.')); return;
    case 'helpRequest':
      if (!patient.sharing) { support(status('Sharing is off. No request was added. You can change this in My plan.')); return; }
      if (!patient.queue.some(i => i.kind === 'help' && ['open','seen'].includes(i.status))) {
        Model.enqueue(patient,'help-'+patient.queue.length,'help',now);
      }
      support(status('Request in the demo queue. No one was contacted.')); render(); return;
    case 'manual':
      if (loggedThisVisit) return;
      loggedThisVisit = true;
      Model.report(patient,'confirmed',now,'manual');
      support(status('Self-report saved for this demo.')); render(); return;
    case 'simulate': simulate(); return;
    case 'respond': answer(arg); if (arg === 'dismissed') { closeDialog(); return; }
      support(status(result)); render(); return;
    case 'check': checkIn(); return;
    case 'saveCheck':
      for (const key of ratings) patient.rows.at(-1)[key] = Number(byId(key).value) || null;
      checked = ratings.some(k => patient.rows.at(-1)[k] !== null);
      Model.observe(patient,0,now);
      closeDialog(); return;
    case 'dose': show('Today’s medication reminder', '<p>Self-report only. This demo does not provide medication instructions.</p>' +
      button('record:taken','Taken') + button('record:skipped','Not taken') + button('record:unknown','Clear report'),false); return;
    case 'record': patient.doses[0] = arg; closeDialog(); return;
    case 'patient': selected = Number(arg); break;
    case 'review': {
      const person = roster.filter(p => p.assigned === 'demo' && p.sharing)[selected];
      if (person) Model.review(person,'demo',arg,expected);
      break;
    }
    case 'share': Model.setSharing(patient,!patient.sharing); selected = 0; break;
    case 'sense': sensing = !sensing; result = ''; break;
    case 'mute': mutedUntil = mutedUntil > now ? 0 : now + 15; result = ''; break;
    case 'advance': now = Math.min(now+15,1439); result = now === 1439 ? 'End of demo day' : ''; break;
    case 'clear': region = interest = ''; onlyFree = accessible = false; break;
    case 'save': saved.has(Number(arg)) ? saved.delete(Number(arg)) : saved.add(Number(arg)); break;
  }
  render();
});

render();
