import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Forgot from './pages/Forgot'
import Reset from './pages/Reset'
import Computadores from './pages/Computadores'
import Usuarios from './pages/Usuarios'
import { ReportesEquipos, ReportesUsuarios } from './pages/Reportes'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/olvide" element={<Forgot />} />
      <Route path="/reset" element={<Reset />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Computadores />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/reportes/computadores" element={<ReportesEquipos />} />
        <Route path="/reportes/usuarios" element={<ReportesUsuarios />} />
      </Route>
    </Routes>
  )
}
