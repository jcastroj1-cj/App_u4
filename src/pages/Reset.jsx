import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Reset() {
  const { session, loading, newPassword } = useAuth()
  const nav = useNavigate()
  const [pw, setPw] = useState('')
  const [msg, setMsg] = useState({})

  const submit = async (e) => {
    e.preventDefault()
    const { error } = await newPassword(pw)
    if (error) return setMsg({ type: 'err', text: error.message })
    nav('/')
  }
  if (loading) return <p className="center">Cargando…</p>
  return (
    <div className="auth">
      <form onSubmit={submit}>
        <h1>Nueva clave</h1>
        {!session ? (
          <>
            <p className="err">El enlace venció o no es válido. Pide uno nuevo.</p>
            <Link to="/olvide">Pedir otro enlace</Link>
          </>
        ) : (
          <>
            <label>Clave nueva<input type="password" minLength={6} required value={pw} onChange={(e) => setPw(e.target.value)} /></label>
            {msg.text && <p className={msg.type}>{msg.text}</p>}
            <button>Guardar clave</button>
          </>
        )}
      </form>
    </div>
  )
}
