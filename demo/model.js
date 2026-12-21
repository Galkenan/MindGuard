// Synthetic observations only. Thresholds are UI fixtures, never clinical cutoffs.
const Model = (() => {
  const metrics = {
    sleep: ['Sleep hours', -1.5], steps: ['Steps', -2000],
    symptoms: ['PTSD symptom burden', 2], avoidance: ['Avoidance', 2],
    isolation: ['Social withdrawal', 2], mood: ['Mood', -2], energy: ['Energy', -2]
  };
  const version = 'demo-1';
  const median = xs => {
    const sorted = [...xs].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length ? (sorted[mid] + sorted[sorted.length - mid - 1]) / 2 : null;
  };

  // Integer days are relative to a fixed local demo calendar. Reject duplicates.
  function summarize(rows, day) {
    const byDay = new Map(rows.map(row => [row.day, row]));
    if (byDay.size !== rows.length) throw new Error('Duplicate day');
    const days = Array.from({length: 28}, (_, i) => byDay.get(day - 27 + i));
    return Object.entries(metrics).map(([key, [label, delta]]) => {
      const values = days.map(row => Number.isFinite(row?.[key]) ? row[key] : null);
      const past = values.slice(0, 21).filter(Number.isFinite);
      const week = values.slice(21);
      const observed = week.filter(Number.isFinite);
      const base = median(past);
      // Learn a robust personal spread from past days. A minimum shift
      // keeps constant or nearly constant histories from triggering on noise.
      const mad = median(past.map(value => Math.abs(value - base)));
      const threshold = Math.sign(delta) * Math.max(Math.abs(delta), 2 * mad);
      const eligible = past.length >= 14 && observed.length >= 5 && week.at(-1) !== null;
      const shifted = eligible && week.slice(-3).every(x =>
        x !== null && (delta < 0 ? x - base <= threshold : x - base >= threshold));
      return {key, label, base, n: past.length, week, count: observed.length,
        recent: median(observed), threshold, eligible, shifted};
    });
  }

  function detect(samples, resting, enabled, now, mutedUntil) {
    if (!enabled) return 'disabled';
    if (now < mutedUntil) return 'quiet';
    const valid = samples.slice(-5).filter(s => s?.quality === true &&
      Number.isFinite(s.bpm) && s.bpm > 0 && typeof s.moving === 'boolean');
    const reference = resting.filter(x => Number.isFinite(x) && x > 0);
    if (valid.length < 4 || reference.length < 5) return 'missing';
    if (valid.some(s => s.moving)) return 'active';
    const baseline = median(reference);
    return valid.slice(-3).every(s => s.bpm >= baseline + 30) ? 'ask' : 'ordinary';
  }

  function history(events, minute) {
    const recent = events.filter(e => e.at <= minute && e.at > minute - 7 * 1440);
    const counts = {confirmed: 0, dismissed: 0, unknown: 0};
    for (const event of recent) counts[event.status]++;
    return counts;
  }

  function enqueue(person, id, kind, at, evidence = []) {
    if (!person.sharing || person.queue.some(item => item.id === id)) return false;
    person.queue.push({id, kind, at, evidence, version, status: 'open'});
    return true;
  }

  function observe(person, day, at) {
    const changed = summarize(person.rows, day).filter(m => m.shifted);
    const id = 'trend-' + day + '-' + version;
    const existing = person.queue.find(item => item.id === id);
    if (existing?.status === 'open' && person.sharing && changed.length) {
      existing.evidence = changed;
      return false;
    }
    return changed.length > 0 && enqueue(person, id, 'trend', at, changed);
  }

  function review(person, clinician, id, expected) {
    if (!person.sharing || clinician !== person.assigned) return false;
    const item = person.queue.find(i => i.id === id);
    if (!item || item.status !== expected || !['open', 'seen'].includes(expected)) return false;
    item.status = expected === 'open' ? 'seen' : 'resolved';
    return true;
  }

  function setSharing(person, enabled) {
    person.sharing = enabled;
    if (!enabled) {
      for (const item of person.queue) {
        if (['open', 'seen'].includes(item.status)) item.status = 'revoked';
      }
    }
  }

  function report(person, status, at, source) {
    const event = {at, status, source};
    person.events.push(event);
    if (status === 'confirmed') enqueue(person, 'event-' + person.events.length, 'event', at);
  }

  function reminder(person, minute) {
    const day = Math.floor(minute / 1440);
    return {day, due: minute % 1440 >= person.schedule, status: person.doses[day] ?? 'unknown'};
  }

  // Beta(1,1) prior with one binary observation per rated support session.
  // Ties favor the explicitly selected tool. This only affects presentation.
  function suggest(preference, feedback) {
    const score = key => {
      const {helpful, total} = feedback[key] ?? {helpful:0, total:0};
      return (1 + helpful) / (2 + total);
    };
    return ['ground','talk','contact'].reduce((best,key) =>
      score(key) > score(best) ? key : best, preference);
  }

  function fixture(name, shifted) {
    const rows = Array.from({length: 28}, (_, i) => {
      const change = shifted && i >= 25;
      const offset = [0, 1, -1, 0, 2, -2, 0][i % 7];
      return {day: i - 27, steps: i === 22 ? null : (change ? 3350 : 7600) + offset * 450,
        sleep: (change ? 5 : 7.5) + offset * 0.5,
        symptoms: change ? 4 : 2, isolation: change ? 3 : 1, avoidance: change ? 4 : 2,
        mood: change ? 2 : 3, energy: change ? 2 : 4};
    });
    // Today's self-report is optional, including each individual answer.
    if (shifted) rows[27] = {day: 0, sleep: rows[27].sleep, steps: rows[27].steps};
    const person = {name, rows, sharing: true, assigned: 'demo', queue: [], schedule: 540,
      doses: {'-1':'taken', '-3':'skipped', '-4':'taken', '-5':'taken', '-6':'taken'},
      events: shifted ? [{at: -1800, status: 'confirmed', source: 'manual'}] : [],
      resting: shifted ? [68, 70, 72, 74, 70] : [79, 85, 83, 81, 77]};
    observe(person, 0, 510);
    return person;
  }
  return {metrics, median, summarize, detect, history, enqueue, observe, review,
    setSharing, report, reminder, suggest, fixture};
})();
if (typeof module !== 'undefined') module.exports = Model;
