const {test} = require('node:test');
const assert = require('node:assert/strict');
const M = require('../demo/model.js');
const fixture = () => M.fixture('Sample',true);
const metric = (rows, key='steps') => M.summarize(rows, 0).find(m => m.key === key);

test('ordinary and sustained days produce different, reproducible evidence', () => {
  assert.equal(M.fixture('Sample',false).queue.length, 0);
  const p = fixture();
  assert.deepEqual(p.queue[0].evidence.map(m=>m.key), ['sleep','steps']);
  assert.equal(M.observe(p,0,560),false);
  assert.deepEqual(p.queue,fixture().queue);
  p.rows.at(-1).symptoms = 5;
  M.observe(p,0,570);
  assert.equal(p.queue.length,1);
  assert.ok(p.queue[0].evidence.some(m=>m.key==='symptoms'));
});
test('cutoff excludes future days and personal spread adapts to variability', () => {
  const {rows} = fixture();
  const base = metric(rows);
  assert.deepEqual(metric([...rows,{day:1,steps:9000}]),base);
  rows.slice(0,21).forEach((row,i)=>row.steps=7600+(i%3-1)*4000);
  assert.equal(metric(rows).base,base.base);
  assert.equal(metric(rows).shifted,false);
  assert.throws(()=>metric([...rows,rows[0]]),/Duplicate/);
});
test('zero, stale, missing, cold start and nonconsecutive shifts', () => {
  const {rows} = fixture();
  rows.at(-1).steps = 0;
  assert.equal(metric(rows).shifted,true);
  assert.equal(metric(rows.slice(0,-1)).eligible,false);
  assert.equal(metric(rows.slice(-8)).eligible,false);
  rows.at(-2).steps = null;
  assert.equal(metric(rows).shifted,false);
  assert.equal(metric(rows).count,5);
  assert.equal(metric([]).recent,null);
});
test('movement, dropout, muted and disabled cues do not trigger prompts', () => {
  const samples = Array.from({length:5},()=>({bpm:107,moving:false,quality:true}));
  const run = (s,enabled=true,mute=0) => M.detect(s,fixture().resting,enabled,10,mute);
  assert.equal(run(samples),'ask');
  assert.equal(run(samples,false),'disabled');
  assert.equal(run(samples,true,12),'quiet');
  assert.equal(run(samples.slice(2)),'missing');
  assert.equal(M.detect(samples,[],true,10,0),'missing');
  assert.equal(run(samples.map(s=>({...s,moving:true}))),'active');
  assert.equal(run(samples.map(s=>({...s,bpm:77}))),'ordinary');
  assert.equal(run(samples.map(s=>({...s,quality:false}))),'missing');
});
test('only confirmed distress enters review and week excludes future and expired events', () => {
  const p = fixture();
  p.events = [];
  for (const status of ['dismissed','unknown','confirmed']) M.report(p,status,10,'sensor');
  assert.equal(p.queue.length,2);
  assert.deepEqual(M.history([...p.events,{at:11,status:'confirmed'},{at:10-10080,status:'confirmed'}],10),
    {confirmed:1,dismissed:1,unknown:1});
});
test('review requires assignment, consent and current state', () => {
  const p = fixture(), id = p.queue[0].id;
  assert.equal(M.review(p,'other',id,'open'),false);
  assert.equal(M.review(p,'demo',id,'open'),true);
  assert.equal(M.review(p,'demo',id,'open'),false);
  assert.equal(M.review(p,'demo',id,'seen'),true);
  assert.equal(M.review(p,'demo',id,'resolved'),false);
});
test('explicit help works without sensors, and withdrawal closes and blocks sharing', () => {
  const p=fixture();
  p.rows=[];
  assert.equal(M.enqueue(p,'my-id','help',0),true);
  M.setSharing(p,false);
  assert.ok(p.queue.every(item=>item.status==='revoked'));
  assert.equal(M.review(p,'demo','my-id','open'),false);
  assert.equal(M.enqueue(p,'new','help',1),false);
  M.setSharing(p,true);
  assert.equal(M.review(p,'demo','my-id','revoked'),false);
});
test('no report remains unknown and the next day starts independently', () => {
  const p=fixture();
  assert.deepEqual(M.reminder(p,539),{day:0,due:false,status:'unknown'});
  assert.deepEqual(M.reminder(p,540),{day:0,due:true,status:'unknown'});
  p.doses[0]='taken';
  assert.equal(M.reminder(p,600).status,'taken');
  assert.equal(M.reminder(p,1440+540).status,'unknown');
});
