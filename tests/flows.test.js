// Headless interaction tests using the app's real markup and event handlers.
// This minimal document adapter tests transitions, not browser rendering.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const source = file => readFileSync(__dirname + '/../demo/' + file,'utf8');

function start() {
  const listeners = {}, nodes = {};
  const document = {
    addEventListener(event, handler) {listeners[event]=handler;},
    getElementById(id) {
      return nodes[id] ??= {innerHTML:'', value:'', focus(){}, showModal(){this.open=true;},
        close(){this.open=false;}, replaceChildren(){this.innerHTML='';},
        addEventListener:document.addEventListener};
    }
  };
  const context = vm.createContext({document, window:{scrollTo(){}}});
  for (const file of ['model.js','app.js']) vm.runInContext(source(file),context);
  const view = () => nodes.dialog.open ? nodes.dialog.innerHTML :
    source('index.html') + nodes.nav.innerHTML + nodes.page.innerHTML;
  function click(...actions) {
    for (const action of actions) {
      assert.ok(view().includes('data-action="'+action+'"'), 'Missing control '+action);
      listeners.click({target:{closest:()=>({dataset:{action}})}});
    }
  }
  function change(id,value,checked=false) {
    assert.ok(view().includes('id="'+id+'"'));
    document.getElementById(id).value=value;
    listeners.change({target:{id,value,checked}});
  }
  return {view,click,change,escape:()=>listeners.cancel({preventDefault(){}})};
}

test('English UI loads local assets only and has no outgoing communications',()=>{
  const code=['index.html','app.js','model.js','style.css'].map(source).join('');
  assert.doesNotMatch(code,/[\u0590-\u05ff]|https?:|tel:|sms:|fetch\(|localStorage|geolocation/);
  assert.match(code,/lang="en" dir="ltr"/);
});
test('direct support works with disabled sensing, and contact preview never sends',()=>{
  const {click,view,change}=start();
  click('page:plan','sense','page:home','simulate');
  assert.match(view(),/Sensor simulation off/);
  click('support','ground','step:1','support','talk','talk:alone','contact');
  change('recipient','1');
  click('preview:message');
  assert.match(view(),/Message · Alex/);
  click('failure');
  assert.match(view(),/No one was contacted/);
  click('contact');
  change('recipient','0');
  click('preview:call','mock');
  assert.match(view(),/No receipt was confirmed/);
  click('manual');
  assert.doesNotMatch(view(),/data-action="manual"/);
  click('helpRequest','helpRequest','close','page:team');
  assert.equal(view().match(/Patient requested a conversation/g).length,1);
  assert.doesNotMatch(view(),/Alex|Maya|having a hard time/);
});
test('dismiss, cooldown, Escape, confirmed response and review lifecycle',()=>{
  const {click,view,escape}=start();
  click('simulate','respond:dismissed','simulate');
  assert.match(view(),/Prompts paused/);
  click('advance','simulate');
  escape();
  click('advance','simulate','respond:confirmed','close','page:team');
  assert.match(view(),/Confirmed 2 · dismissed 1 · unknown 1/);
  click('review:event-4:open','review:event-4:seen');
  assert.match(view(),/Review complete/);
  click('page:plan','share','page:team');
  assert.doesNotMatch(view(),/Noam|Review complete/);
  click('support','helpRequest');
  assert.match(view(),/Sharing is off/);
});
test('filters combine area, activity, price and access, and clear without GPS',()=>{
  const {click,change,view}=start();
  click('page:explore');
  change('region','Central');
  change('interest','Ocean');
  assert.match(view(),/Guided surfing/);
  assert.doesNotMatch(view(),/Wheel pottery/);
  change('onlyFree','',true);
  assert.match(view(),/No matching examples/);
  change('region','North');
  change('accessible','',true);
  click('save:4');
  assert.match(view(),/Remove from favorites/);
  click('clear');
  assert.match(view(),/Sample professional service/);
  assert.match(view(),/Wheel pottery/);
});
test('daily check-in, medication report and preferred tool carry across views',()=>{
  const {click,change,view}=start();
  click('check');
  change('symptoms','5');
  click('saveCheck','dose','record:taken','page:team');
  assert.match(view(),/PTSD symptom burden · prior median/);
  assert.match(view(),/12\/21<\/span><span>Reported taken/);
  click('page:plan');
  change('preferred','talk');
  click('page:home');
  assert.match(view(),/data-action="talk">Guided chat/);
});

test('learning is opt-in, local, changes priority and can be cleared',()=>{
  const {click,view}=start();
  click('support','talk','talk:quiet');
  assert.doesNotMatch(view(),/Was this tool helpful/);
  click('close','page:plan','adapt','support','talk','talk:quiet','rate:talk:yes','close','page:home');
  assert.match(view(),/data-action="talk">Guided chat/);
  click('page:team');
  assert.doesNotMatch(view(),/feedback|Guided chat|ratings/);
  click('page:plan','adapt','page:home');
  assert.match(view(),/data-action="ground">Grounding/);
});
