import { useEffect, useState } from 'react';
import { GROUPS, REGIONS, SECTIONS, QUESTIONS, PAY_MID } from './questions.js';

async function api(method, body, qs = '') {
  const r = await fetch('/api/responses' + qs, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-admin-key': localStorage.getItem('key') || '' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 401) { localStorage.removeItem('key'); throw new Error('auth'); }
  if (!r.ok) throw new Error('fail');
  return r.json();
}
const getPending = () => JSON.parse(localStorage.getItem('pending') || '[]');
const setPending = (p) => localStorage.setItem('pending', JSON.stringify(p));
const intl = (r) => r !== 'Nigeria';
const asArr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('key'));
  const [tab, setTab] = useState('interview');
  const [rows, setRows] = useState([]);
  const [pending, setPendingN] = useState(getPending().length);

  const load = async () => {
    try { setRows(await api('GET')); } catch (e) { if (e.message === 'auth') setAuthed(false); }
  };
  const flush = async () => {
    const left = [];
    for (const x of getPending()) { try { await api('POST', x); } catch { left.push(x); } }
    setPending(left); setPendingN(left.length);
  };
  const sync = async () => { await flush(); await load(); };
  useEffect(() => { if (authed) sync(); }, [authed]);

  if (!authed) return <Login onOk={() => setAuthed(true)} />;
  return (
    <div className="app">
      <header>
        <h1>Interview Lab</h1>
        <nav>
          {[['interview', 'Interview'], ['insights', 'Insights'], ['responses', `Responses (${rows.length})`]].map(([k, l]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); if (k !== 'interview') load(); }}>{l}</button>
          ))}
        </nav>
      </header>
      {pending > 0 && <div className="banner">{pending} interview(s) waiting to upload. <button onClick={sync}>Retry now</button></div>}
      {tab === 'interview' && <Interview onSaved={() => { setPendingN(getPending().length); load(); }} />}
      {tab === 'insights' && <Insights rows={rows} />}
      {tab === 'responses' && <Responses rows={rows} reload={load} />}
    </div>
  );
}

function Login({ onOk }) {
  const [v, setV] = useState(''); const [err, setErr] = useState('');
  const go = async (e) => {
    e.preventDefault(); localStorage.setItem('key', v);
    try { await api('GET'); onOk(); } catch { setErr('Wrong passcode, or the server is not set up yet.'); }
  };
  return (
    <form className="login" onSubmit={go}>
      <h1>Interview Lab</h1>
      <input type="password" placeholder="Passcode" value={v} onChange={(e) => setV(e.target.value)} autoFocus />
      <button className="primary">Open</button>
      {err && <p className="err">{err}</p>}
    </form>
  );
}

function Interview({ onSaved }) {
  const [group, setGroup] = useState(''); const [region, setRegion] = useState('');
  const [ans, setAns] = useState({}); const [notes, setNotes] = useState('');
  const [t0, setT0] = useState(null); const [ms, setMs] = useState(0); const [done, setDone] = useState('');

  useEffect(() => {
    if (!t0) return;
    const i = setInterval(() => setMs(Date.now() - t0), 1000);
    return () => clearInterval(i);
  }, [t0]);

  const qs = QUESTIONS.filter((q) => !q.g || q.g.includes(group));
  const answered = qs.filter((q) => asArr(ans[q.id]).length).length;
  const pick = (q, o) => {
    if (!t0) setT0(Date.now());
    setAns((a) => {
      if (!q.multi) return { ...a, [q.id]: a[q.id] === o ? undefined : o };
      const cur = asArr(a[q.id]);
      return { ...a, [q.id]: cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o] };
    });
  };
  const save = async () => {
    const answers = Object.fromEntries(Object.entries(ans).filter(([, v]) => asArr(v).length));
    const body = { group, region, answers, notes };
    try { await api('POST', body); setDone('Saved.'); }
    catch { setPending([...getPending(), body]); setDone('No connection. Stored on this phone and will upload later.'); }
    setAns({}); setNotes(''); setGroup(''); setRegion(''); setT0(null); setMs(0);
    onSaved();
  };

  const mm = String(Math.floor(ms / 60000)).padStart(2, '0'), ss = String(Math.floor(ms / 1000) % 60).padStart(2, '0');

  if (!group || !region) return (
    <section>
      {done && <p className="ok">{done}</p>}
      <h2>Who are you talking to?</h2>
      <div className="chips">{GROUPS.map((g) => <button key={g} className={'chip' + (group === g ? ' on' : '')} onClick={() => setGroup(g)}>{g}</button>)}</div>
      <h2>Where are they based?</h2>
      <div className="chips">{REGIONS.map((r) => <button key={r} className={'chip' + (region === r ? ' on' : '')} onClick={() => setRegion(r)}>{r}</button>)}</div>
    </section>
  );

  return (
    <section>
      <div className="bar">
        <span>{group} · {region}</span>
        <span className={ms > 600000 ? 'late' : ''}>{mm}:{ss} / 10:00</span>
        <span>{answered}/{qs.length}</span>
      </div>
      {SECTIONS.map((s) => {
        const sq = qs.filter((q) => q.sec === s.id);
        if (!sq.length) return null;
        return (
          <div key={s.id} className="sec">
            <h2>{s.title} <small>about {s.mins} min</small></h2>
            {sq.map((q) => (
              <div key={q.id} className="q">
                <p>{q.q}{q.multi && <small> (pick all that apply)</small>}</p>
                {q.probe && <p className="probe">{q.probe}</p>}
                <div className="chips">
                  {q.opts.map((o) => <button key={o} className={'chip' + (asArr(ans[q.id]).includes(o) ? ' on' : '')} onClick={() => pick(q, o)}>{o}</button>)}
                </div>
              </div>
            ))}
          </div>
        );
      })}
      <div className="sec">
        <h2>Before you close</h2>
        <p>What haven't we discussed that you think is important?</p>
        <textarea rows="3" placeholder="Optional: one line, or contact if they want to test" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <button className="primary" disabled={!answered} onClick={save}>Save interview</button>
      <button className="ghost" onClick={() => { setAns({}); setGroup(''); setRegion(''); setT0(null); }}>Discard</button>
    </section>
  );
}

function Insights({ rows }) {
  const [scope, setScope] = useState('All');
  const [qid, setQid] = useState('pay');
  const data = rows.filter((r) => scope === 'All' || (scope === 'International' ? intl(r.region) : !intl(r.region)));
  const avg = (list) => {
    const v = list.map((r) => PAY_MID[r.answers.pay]).filter((x) => x != null);
    return v.length ? `$${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1)}` : '–';
  };
  const q = QUESTIONS.find((x) => x.id === qid);
  const cols = GROUPS.filter((g) => (!q.g || q.g.includes(g)) && data.some((r) => r.group === g));

  const cell = (opt, list) => {
    const base = list.filter((r) => asArr(r.answers[qid]).length);
    if (!base.length) return <td>–</td>;
    const p = base.filter((r) => asArr(r.answers[qid]).includes(opt)).length / base.length;
    return <td style={{ background: `rgba(15,92,92,${(p * 0.75).toFixed(2)})`, color: p > 0.45 ? '#fff' : 'inherit' }}>{Math.round(p * 100)}%</td>;
  };

  if (!rows.length) return <section><p>No interviews yet. Save one and the analysis appears here.</p></section>;
  return (
    <section>
      <div className="chips">
        {['All', 'Nigeria', 'International'].map((s) => <button key={s} className={'chip' + (scope === s ? ' on' : '')} onClick={() => setScope(s)}>{s}</button>)}
      </div>
      <div className="stats">
        <div><b>{data.length}</b><span>interviews</span></div>
        {GROUPS.map((g) => <div key={g}><b>{data.filter((r) => r.group === g).length}</b><span>{g}</span></div>)}
      </div>
      <h2>Average monthly price people would pay</h2>
      <div className="stats">
        <div><b>{avg(data)}</b><span>everyone here</span></div>
        <div><b>{avg(data.filter((r) => !intl(r.region)))}</b><span>Nigeria</span></div>
        <div><b>{avg(data.filter((r) => intl(r.region)))}</b><span>International</span></div>
        {GROUPS.map((g) => <div key={g}><b>{avg(data.filter((r) => r.group === g))}</b><span>{g}</span></div>)}
      </div>
      <h2>Answers by group</h2>
      <select value={qid} onChange={(e) => setQid(e.target.value)}>
        {QUESTIONS.map((x) => <option key={x.id} value={x.id}>{x.q}</option>)}
      </select>
      {cols.length === 0 ? <p>No answers for this question in this scope.</p> : (
        <div className="scroll"><table>
          <thead><tr><th></th><th>All</th>{cols.map((g) => <th key={g}>{g}</th>)}</tr></thead>
          <tbody>
            {q.opts.map((o) => <tr key={o}><th>{o}</th>{cell(o, data.filter((r) => cols.includes(r.group)))}{cols.map((g) => <Cell key={g} {...{ o, list: data.filter((r) => r.group === g), cell }} />)}</tr>)}
          </tbody>
        </table></div>
      )}
      <p className="hint">Each percentage is out of the people in that column who answered this question.</p>
    </section>
  );
}
const Cell = ({ o, list, cell }) => cell(o, list);

function Responses({ rows, reload }) {
  const del = async (id) => { if (confirm('Delete this interview?')) { await api('DELETE', null, '?id=' + id); reload(); } };
  const csv = () => {
    const head = ['date', 'group', 'region', ...QUESTIONS.map((q) => q.id), 'notes'];
    const esc = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
    const lines = rows.map((r) => [r.created_at, r.group, r.region, ...QUESTIONS.map((q) => asArr(r.answers[q.id]).join('; ')), r.notes].map(esc).join(','));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv' }));
    a.download = 'interviews.csv'; a.click();
  };
  return (
    <section>
      <button className="ghost" onClick={csv} disabled={!rows.length}>Export CSV</button>
      {rows.map((r) => (
        <div key={r.id} className="row">
          <div><b>{r.group}</b> · {r.region}<br /><small>{new Date(r.created_at).toLocaleString()} · pays {r.answers.pay || '–'} · beta {r.answers.t_beta || '–'}</small>{r.notes && <p className="probe">{r.notes}</p>}</div>
          <button className="ghost" onClick={() => del(r.id)}>Delete</button>
        </div>
      ))}
    </section>
  );
}
