'use client'

import { useEffect, useState } from "react";
import { Ship, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegistrarServicioPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [clientes, setClientes] = useState<any[]>([]);
  const [conductores, setConductores] = useState<any[]>([]);
  const [vehiculos, setVehiculos] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [tiposServicio, setTiposServicio] = useState<any[]>([]);
  const [mediosPago, setMediosPago] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    direccion_origen: '',
    direccion_destino: '',
    fecha_hora: new Date().toISOString().slice(0, 16),
    valor_base: 0,
    id_cliente: 0,
    id_conductor: 0,
    placa: '',
    id_categoria: 0,
    id_tipo_servicio: 0,
    id_medio_pago: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [clientesRes, conductoresRes, vehiculosRes, categoriasRes, tiposRes, mediosRes] = await Promise.all([
      fetch('/api/clientes'),
      fetch('/api/conductores'),
      fetch('/api/vehiculos'),
      fetch('/api/categorias-servicio'),
      fetch('/api/tipos-servicio'),
      fetch('/api/medios-pago')
    ]);

    const clientesData = await clientesRes.json();
    const conductoresData = await conductoresRes.json();
    const vehiculosData = await vehiculosRes.json();
    const categoriasData = await categoriasRes.json();
    const tiposData = await tiposRes.json();
    const mediosData = await mediosRes.json();

    setClientes(clientesData);
    setConductores(conductoresData);
    setVehiculos(vehiculosData);
    setCategorias(categoriasData);
    setTiposServicio(tiposData);
    setMediosPago(mediosData);

    if (clientesData.length) setFormData(f => ({ ...f, id_cliente: clientesData[0].id_cliente }));
    if (conductoresData.length) setFormData(f => ({ ...f, id_conductor: conductoresData[0].id_conductor }));
    if (vehiculosData.length) setFormData(f => ({ ...f, placa: vehiculosData[0].placa }));
    if (categoriasData.length) setFormData(f => ({ ...f, id_categoria: categoriasData[0].id_categoria }));
    if (tiposData.length) setFormData(f => ({ ...f, id_tipo_servicio: tiposData[0].id_tipo_servicio }));
    if (mediosData.length) setFormData(f => ({ ...f, id_medio_pago: mediosData[0].id_medio_pago }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/servicios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const error = await res.json();
        alert('Error: ' + error.error);
        return;
      }

      alert('Servicio registrado exitosamente');
      router.push('/servicios/listado');
    } catch (error) {
      console.error('Error:', error);
      alert('Error al registrar servicio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
          <Ship className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Registrar Servicio</h1>
          <p className="text-sm text-[var(--foreground-muted)]">Usa el procedimiento almacenado registrar_servicio</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Dirección Origen</label>
              <input required value={formData.direccion_origen} onChange={(e) => setFormData({ ...formData, direccion_origen: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Dirección Destino</label>
              <input required value={formData.direccion_destino} onChange={(e) => setFormData({ ...formData, direccion_destino: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Fecha y Hora</label>
              <input type="datetime-local" required value={formData.fecha_hora} onChange={(e) => setFormData({ ...formData, fecha_hora: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Valor Base</label>
              <input type="number" step="0.01" required value={formData.valor_base} onChange={(e) => setFormData({ ...formData, valor_base: parseFloat(e.target.value) })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Cliente</label>
              <select value={formData.id_cliente} onChange={(e) => setFormData({ ...formData, id_cliente: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg">
                {clientes.map(c => <option key={c.id_cliente} value={c.id_cliente}>{c.nombre} {c.apellido}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Conductor</label>
              <select value={formData.id_conductor} onChange={(e) => setFormData({ ...formData, id_conductor: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg">
                {conductores.map(c => <option key={c.id_conductor} value={c.id_conductor}>{c.nombre} {c.apellido}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Vehículo</label>
              <select value={formData.placa} onChange={(e) => setFormData({ ...formData, placa: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg">
                {vehiculos.map(v => <option key={v.placa} value={v.placa}>{v.placa} - {v.modelo}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Categoría</label>
              <select value={formData.id_categoria} onChange={(e) => setFormData({ ...formData, id_categoria: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg">
                {categorias.map(c => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre_categoria} (+${parseFloat(c.tarifa_adicional).toLocaleString()})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Tipo de Servicio</label>
              <select value={formData.id_tipo_servicio} onChange={(e) => setFormData({ ...formData, id_tipo_servicio: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg">
                {tiposServicio.map(t => <option key={t.id_tipo_servicio} value={t.id_tipo_servicio}>{t.tipo_servicio}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Medio de Pago</label>
              <select value={formData.id_medio_pago} onChange={(e) => setFormData({ ...formData, id_medio_pago: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg">
                {mediosPago.map(m => <option key={m.id_medio_pago} value={m.id_medio_pago}>{m.medio_pago}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg hover:opacity-90 disabled:opacity-50">
              {loading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : 'Registrar Servicio'}
            </button>
            <button type="button" onClick={() => router.back()} className="px-4 py-2 bg-[var(--surface-elevated)] rounded-lg">Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
