import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { session, login, register } = useAuth()
  const nav = useNavigate()
  const [mode, setMode] = useState('login')
  const [f, setF] = useState({ nombre: '', email: '', password: '' })
  const [msg, setMsg] = useState({ type: '', text: '' })
  if (session) return <Navigate to="/" replace />

    const submit = async (e) => {
    e.preventDefault(); setMsg({})
    if (mode === 'login') {
      const { error } = await login(f.email, f.password)
      if (error) return setMsg({ type: 'err', text: error.message })
      nav('/')
    } else {
      const { error } = await register(f.nombre, f.email, f.password)
      if (error) return setMsg({ type: 'err', text: error.message })
      setMsg({ type: 'ok', text: 'Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.' })
      setMode('login')
    }
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  return (
    <div className="auth">
      <form onSubmit={submit}>
        
        <h1>{mode === 'login' ? 'Inicia sesión' : 'Crea tu cuenta'}</h1>
        {mode === 'register' && <label>Nombre<input required value={f.nombre} onChange={set('nombre')} /></label>}
        <label>Correo<input type="email" required value={f.email} onChange={set('email')} /></label>
        <label>Clave<input type="password" minLength={6} required value={f.password} onChange={set('password')} /></label>
        {msg.text && <p className={msg.type}>{msg.text}</p>}
        <button>{mode === 'login' ? 'Entrar' : 'Registrarme'}</button>
        {mode === 'login' && <Link to="/olvide">¿Olvidaste tu clave?</Link>}
        <button type="button" className="ghost" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Crear una cuenta' : 'Ya tengo cuenta'}
        </button>
      </form>
    </div>
  )
}
