import CrudPage from '../components/CrudPage'

const fields = [
  { name: 'nombre', label: 'Nombre', required: true },
  { name: 'email', label: 'Correo', type: 'email', required: true },
  { name: 'rol', label: 'Rol', options: ['ADMIN', 'MEMBER', 'REVIEWER'], required: true }
]
const columns = [['nombre', 'Nombre'], ['email', 'Correo'], ['rol', 'Rol'], ['creado_en', 'Registro']]

export default function Usuarios() {
  return <CrudPage table="usuario" title="Usuarios" fields={fields} columns={columns} order="creado_en" />
}
