import ReportPage from '../components/ReportPage'
import { supabase } from '../lib/supabase'
import { CATEGORIAS, DISCO_TEC } from './Computadores'

const money = (n) => n.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })

const pcCols = [['marca', 'Marca'], ['categoria', 'Categoría'], ['capacidad_ram', 'RAM (GB)'],
  ['tecnologia_disco', 'Disco'], ['capacidad_disco', 'Disco (GB)'], ['precio', 'Precio']]

const equipos = [
  {
    name: 'Por marca y precio',
    params: [
      { name: 'marca', label: 'Marca (contiene)' },
      { name: 'min', label: 'Precio mínimo', type: 'number' },
      { name: 'max', label: 'Precio máximo', type: 'number' }
    ],
    columns: pcCols,
    run: (p) => {
      let q = supabase.from('computadores').select('*').order('precio')
      if (p.marca) q = q.ilike('marca', `%${p.marca}%`)
      if (p.min) q = q.gte('precio', p.min)
      if (p.max) q = q.lte('precio', p.max)
      return q
    }
  },
  {
    name: 'Por categoría y RAM',
    params: [
      { name: 'categoria', label: 'Categoría', options: CATEGORIAS },
      { name: 'ram', label: 'RAM mínima (GB)', type: 'number' },
      { name: 'disco', label: 'Tipo de disco', options: DISCO_TEC }
    ],
    columns: pcCols,
    summary: (rows) => rows.length
      ? `Precio promedio: ${money(rows.reduce((s, r) => s + Number(r.precio), 0) / rows.length)}`
      : '',
    run: (p) => {
      let q = supabase.from('computadores').select('*').order('capacidad_ram', { ascending: false })
      if (p.categoria) q = q.eq('categoria', p.categoria)
      if (p.ram) q = q.gte('capacidad_ram', p.ram)
      if (p.disco) q = q.eq('tecnologia_disco', p.disco)
      return q
    }
  }
]

const usrCols = [['nombre', 'Nombre'], ['email', 'Correo'], ['rol', 'Rol'], ['creado_en', 'Registro']]
const usuarios = [
  {
    name: 'Por rol y texto',
    params: [
      { name: 'rol', label: 'Rol', options: ['ADMIN', 'MEMBER', 'REVIEWER'] },
      { name: 'texto', label: 'Nombre o correo contiene' }
    ],
    columns: usrCols,
    run: (p) => {
      let q = supabase.from('usuario').select('*').order('nombre')
      if (p.rol) q = q.eq('rol', p.rol)
      if (p.texto) q = q.or(`nombre.ilike.%${p.texto}%,email.ilike.%${p.texto}%`)
      return q
    }
  },
  {
    name: 'Por fecha de registro',
    params: [
      { name: 'desde', label: 'Desde', type: 'date' },
      { name: 'hasta', label: 'Hasta', type: 'date' }
    ],
    columns: usrCols,
    run: (p) => {
      let q = supabase.from('usuario').select('*').order('creado_en', { ascending: false })
      if (p.desde) q = q.gte('creado_en', p.desde)
      if (p.hasta) q = q.lte('creado_en', `${p.hasta}T23:59:59`)
      return q
    }
  }
]

export const ReportesEquipos = () => <ReportPage title="Reportes de equipos" reports={equipos} />
export const ReportesUsuarios = () => <ReportPage title="Reportes de usuarios" reports={usuarios} />
