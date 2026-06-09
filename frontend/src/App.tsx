import { useEffect, useState } from 'react'
import type { Auto } from './types/Auto'
import { getAutos, deleteAuto, updatePrecioAuto } from './services/autoService'
import { AutoForm } from './components/AutoForm'

function App() {
  const [autos, setAutos] = useState<Auto[]>([])

  const cargarDatos = async () => {
    try {
      const data = await getAutos();
      setAutos(data);
    } catch (error) {
      console.error("Error al cargar autos:", error);
    }
  }

  useEffect(() => {
    let active = true;

    const inicializar = async () => {
      const data = await getAutos();
      if (active) setAutos(data);
    };

    inicializar();
    return () => { active = false };
  }, []);

  const handleUpdatePrecio = async (id: number) => {
    const nuevo = prompt("Ingrese el nuevo precio:");
    if (nuevo) {
      await updatePrecioAuto(id, Number(nuevo));
      await cargarDatos();
    }
  }

  const handleDelete = async (id: number) => {
    if(confirm("¿Eliminar este vehículo?")) {
      await deleteAuto(id);
      await cargarDatos();
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
            Sistema de Gestión de Stock
          </h1>
        </header>

        <AutoForm onAutoCreated={cargarDatos} />

        <div className="mt-8 bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-xs font-bold">
                <tr>
                  <th className="p-5">Vehículo</th>
                  <th className="p-5 text-center">Año / Capacidad</th>
                  <th className="p-5 text-center">Precio Lista</th>
                  <th className="p-5 text-right">Gestión</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {autos.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-5 font-semibold text-slate-800">
                      {a.marca}
                    </td>
                    <td className="p-5 text-center text-slate-600">
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs">{a.anno}</span>
                      <span className="ml-2 text-xs">{a.capacidad} asientos</span>
                    </td>
                    <td className="p-5 text-center font-mono text-green-600 font-bold">
                      ${a.precio.toLocaleString('es-AR')}
                    </td>
                    <td className="p-5 text-right">
                      <div className="flex justify-end gap-3">
                        <button 
                          onClick={() => handleUpdatePrecio(a.id!)} 
                          className="text-xs bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-100 font-semibold transition-all"
                        >
                          Actualizar $
                        </button>
                        <button 
                          onClick={() => handleDelete(a.id!)} 
                          className="text-xs bg-rose-50 text-rose-600 px-4 py-2 rounded-lg hover:bg-rose-100 font-semibold transition-all"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {autos.length === 0 && (
            <div className="p-12 text-center text-slate-400 bg-slate-50/30">
              <span className="text-4xl block mb-2">📦</span>
              No hay vehículos registrados en el servidor
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App