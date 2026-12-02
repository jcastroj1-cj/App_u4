import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Forgot() {
  const { forgot } = useAuth()
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState({})

  const submit = async (e) => {
    e.preventDefault()
    const { error } = await forgot(email)
    setMsg(error ? { type: 'err', text: error.message }
      : { type: 'ok', text: 'Te enviamos un enlace para crear una clave nueva. Revisa tu correo.' })
  }
  return (
    <div className="auth">
      <form onSubmit={submit}>
        <h1>Recupera tu clave</h1>
        <label>Correo<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        {msg.text && <p className={msg.type}>{msg.text}</p>}
        <button>Enviar enlace</button>
        <Link to="/login">Volver a iniciar sesión</Link>
      </form>
    </div>
  )
}
