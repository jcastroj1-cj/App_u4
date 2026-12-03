import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const clean = (fields, form) => {
  const out = {}
  fields.forEach((f) => {
    const v = form[f.name]
    out[f.name] = v === '' || v === undefined ? null : f.type === 'number' ? Number(v) : v
  })
  return out
}

const formatCell = (k, val) => {
  if (val === null || val === undefined || val === '') return '—'
  if (k === 'precio' || k === 'valor') {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Number(val))
  }
  return String(val)
}

export default function CrudPage({ table, title, fields, columns, order = 'id' }) {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState(null) // null = cerrado
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = async () => {
    const { data, error } = await supabase.from(table).select('*').order(order, { ascending: false })
    if (error) setError(error.message); else setRows(data)
  }
  useEffect(() => { load() }, [table])

  const save = async (e) => {
    e.preventDefault(); setBusy(true); setError('')
    const body = clean(fields, form)
    const q = form.id
      ? supabase.from(table).update(body).eq('id', form.id)
      : supabase.from(table).insert(body)
    const { error } = await q
    setBusy(false)
    if (error) return setError(error.message)
    setForm(null); load()
  }

  const remove = async (row) => {
    if (!window.confirm('¿Eliminar este registro? No se puede deshacer.')) return
    const { error } = await supabase.from(table).delete().eq('id', row.id)
    if (error) setError(error.message); else load()
  }

  return (
    <section>
      <div className="bar">
        <h1>{title}</h1>
        <button onClick={() => { setError(''); setForm({}) }}>Agregar</button>
      </div>
      {error && !form && <p className="err">{error}</p>}
      {rows.length === 0 && <p className="muted">Aún no hay registros. Agrega el primero.</p>}
      <ul className="cards">
        {rows.map((r) => (
          <li key={r.id}>
            <dl>
              {columns.map(([k, label]) => (
                <div key={k}><dt>{label}</dt><dd>{formatCell(k, r[k])}</dd></div>
              ))}
            </dl>
            <div className="row">
              <button className="ghost" onClick={() => { setError(''); setForm(r) }}>Editar</button>
              <button className="danger" onClick={() => remove(r)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>

      {form && (
        <div className="sheet" onClick={() => setForm(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()}>
            <h2>{form.id ? 'Editar' : 'Nuevo'} registro</h2>
            {fields.map((f) => (
              <label key={f.name}>{f.label}
                {f.options ? (
                  <select required={f.required} value={form[f.name] ?? ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                    <option value="">Selecciona…</option>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={f.type || 'text'} step={f.step} required={f.required}
                    value={form[f.name] ?? ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                )}
              </label>
            ))}
            {error && <p className="err">{error}</p>}
            <div className="row">
              <button type="button" className="ghost" onClick={() => setForm(null)}>Cancelar</button>
              <button disabled={busy}>{busy ? 'Guardando…' : 'Guardar'}</button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}