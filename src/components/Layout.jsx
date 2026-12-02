import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  ['/', 'Equipos'],
  ['/usuarios', 'Usuarios'],
  ['/reportes/computadores', 'Reportes equipos'],
  ['/reportes/usuarios', 'Reportes usuarios']
]

export default function Layout() {
  const { session, loading, logout } = useAuth()
  if (loading) return <p className="center">Cargando…</p>
  if (!session) return <Navigate to="/login" replace />
  return (
    <div className="shell">
      <header className="top">
        <strong>Inventario</strong>
        <span className="who">{session.user.email}</span>
        <button className="ghost" onClick={logout}>Salir</button>
      </header>
      <main><Outlet /></main>
      <nav className="tabs">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
        ))}
      </nav>
    </div>
  )
}
