import CrudPage from '../components/CrudPage'

export const CATEGORIAS = ['Portátil', 'Escritorio', 'All-in-one', 'Workstation']
export const RAM_TEC = ['DDR3', 'DDR4', 'DDR5']
export const DISCO_TEC = ['HDD', 'SSD', 'NVMe']

const fields = [
  { name: 'marca', label: 'Marca', required: true },
  { name: 'categoria', label: 'Categoría', options: CATEGORIAS, required: true },
  { name: 'marca_cpu', label: 'Marca CPU', required: true },
  { name: 'velocidad_cpu', label: 'Velocidad CPU (GHz)', type: 'number', step: '0.01', required: true },
  { name: 'tecnologia_ram', label: 'Tecnología RAM', options: RAM_TEC, required: true },
  { name: 'capacidad_ram', label: 'Capacidad RAM (GB)', type: 'number', required: true },
  { name: 'tecnologia_disco', label: 'Tecnología disco', options: DISCO_TEC, required: true },
  { name: 'capacidad_disco', label: 'Capacidad disco (GB)', type: 'number', required: true },
  { name: 'num_puertos_usb', label: 'Puertos USB', type: 'number' },
  { name: 'num_puertos_hdmi', label: 'Puertos HDMI', type: 'number' },
  { name: 'marca_monitor', label: 'Marca monitor' },
  { name: 'pulgadas', label: 'Pulgadas', type: 'number', step: '0.1' },
  { name: 'precio', label: 'Precio', type: 'number', step: '0.01', required: true }
]
const columns = [
  ['marca', 'Marca'], ['categoria', 'Categoría'], ['marca_cpu', 'CPU'], ['velocidad_cpu', 'GHz'],
  ['capacidad_ram', 'RAM (GB)'], ['tecnologia_disco', 'Disco'], ['capacidad_disco', 'Disco (GB)'],
  ['num_puertos_usb', 'USB'], ['num_puertos_hdmi', 'HDMI'], ['marca_monitor', 'Monitor'],
  ['pulgadas', 'Pulgadas'], ['precio', 'Precio']
]

export default function Computadores() {
  return <CrudPage table="computadores" title="Equipos" fields={fields} columns={columns} />
}
