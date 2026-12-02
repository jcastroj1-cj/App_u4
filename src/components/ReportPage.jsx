import { useState } from 'react'

// reports: [{ name, params:[{name,label,type,options}], columns:[[key,label]], run(params) -> {data,error} }]
export default function ReportPage({ title, reports }) {
  const [idx, setIdx] = useState(0)
  const [params, setParams] = useState({})
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const rep = reports[idx]

  const choose = (i) => { setIdx(i); setParams({}); setRows(null); setError('') }
  const run = async (e) => {
    e.preventDefault(); setError('')
    const { data, error } = await rep.run(params)
    if (error) setError(error.message); else setRows(data)
  }

  return (
    <section>
      <h1>{title}</h1>
      <div className="seg">
        {reports.map((r, i) => (
          <button key={r.name} className={i === idx ? 'on' : ''} onClick={() => choose(i)}>{r.name}</button>
        ))}
      </div>
      <form onSubmit={run} className="params">
        {rep.params.map((p) => (
          <label key={p.name}>{p.label}
            {p.options ? (
              <select value={params[p.name] ?? ''} onChange={(e) => setParams({ ...params, [p.name]: e.target.value })}>
                <option value="">Todos</option>
                {p.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={p.type || 'text'} value={params[p.name] ?? ''}
                onChange={(e) => setParams({ ...params, [p.name]: e.target.value })} />
            )}
          </label>
        ))}
        <button>Generar reporte</button>
      </form>
      {error && <p className="err">{error}</p>}
      {rows && (
        <>
          <p className="muted">{rows.length} resultado(s). {rep.summary?.(rows)}</p>
          <div className="scroll">
            <table>
              <thead><tr>{rep.columns.map(([, l]) => <th key={l}>{l}</th>)}</tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>{rep.columns.map(([k]) => <td key={k}>{String(r[k] ?? '—')}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
