'use client'

import { useEffect, useState } from "react";
import { Truck, Plus, Loader2, Pencil, Trash2 } from "lucide-react";
import SlideOver from "@/app/components/SlideOver";

export default function VehiculosPage() {
  const [vehiculos, setVehiculos] = useState<any[]>([]);
  const [marcas, setMarcas] = useState<any[]>([]);
  const [tiposServicio, setTiposServicio] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    placa: '', modelo: '', id_marca: 1, id_tipo_servicio: 1
  });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    const [vehRes, marcasRes, tiposRes] = await Promise.all([
      fetch('/api/vehiculos'),
      fetch('/api/marcas'),
      fetch('/api/tipos-servicio')
    ]);
    setVehiculos(await vehRes.json());
    setMarcas(await marcasRes.json());
    setTiposServicio(await tiposRes.json());
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingItem ? `/api/vehiculos/${editingItem.placa}` : '/api/vehiculos';
    const method = editingItem ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    setIsSlideOverOpen(false);
    setEditingItem(null);
    loadData();
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setFormData({ placa: item.placa, modelo: item.modelo, id_marca: item.id_marca, id_tipo_servicio: item.id_tipo_servicio });
    setIsSlideOverOpen(true);
  };

  const handleDelete = async (placa: string) => {
    if (confirm('¿Eliminar vehículo?')) {
      await fetch(`/api/vehiculos/${placa}`, { method: 'DELETE' });
      loadData();
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
            <Truck className="h-6 w-6 text-[var(--accent)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">Vehículos</h1>
            <p className="text-sm text-[var(--foreground-muted)]">Gestiona la flota de vehículos</p>
          </div>
        </div>
        <button onClick={() => { setEditingItem(null); setFormData({ placa: '', modelo: '', id_marca: 1, id_tipo_servicio: 1 }); setIsSlideOverOpen(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg hover:opacity-90">
          <Plus className="h-4 w-4" /> Nuevo Vehículo
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border)]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Placa</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Modelo</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Marca</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Tipo Servicio</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {vehiculos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[var(--foreground-muted)]">No hay vehículos registrados</td>
                </tr>
              ) : (
                vehiculos.map((vehiculo) => (
                  <tr key={vehiculo.placa} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="px-4 py-3 text-[var(--foreground)] font-semibold">{vehiculo.placa}</td>
                    <td className="px-4 py-3 text-[var(--foreground)]">{vehiculo.modelo}</td>
                    <td className="px-4 py-3 text-[var(--foreground-muted)]">{vehiculo.marca || '-'}</td>
                    <td className="px-4 py-3 text-[var(--foreground-muted)]">{vehiculo.tipo_servicio || '-'}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(vehiculo)} className="p-2 rounded-lg hover:bg-[var(--surface-elevated)] text-[var(--accent)]" title="Editar">
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDelete(vehiculo.placa)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500" title="Eliminar">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <SlideOver open={isSlideOverOpen} onClose={() => setIsSlideOverOpen(false)} title={editingItem ? 'Editar' : 'Nuevo'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Placa</label>
            <input required value={formData.placa} onChange={(e) => setFormData({ ...formData, placa: e.target.value })}
              disabled={!!editingItem}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Modelo</label>
            <input required value={formData.modelo} onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Marca</label>
            <select value={formData.id_marca} onChange={(e) => setFormData({ ...formData, id_marca: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]">
              {marcas.map(m => <option key={m.id_marca} value={m.id_marca}>{m.marca}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Tipo de Servicio</label>
            <select value={formData.id_tipo_servicio} onChange={(e) => setFormData({ ...formData, id_tipo_servicio: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]">
              {tiposServicio.map(t => <option key={t.id_tipo_servicio} value={t.id_tipo_servicio}>{t.tipo_servicio}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg">
              {editingItem ? 'Actualizar' : 'Crear'}
            </button>
            <button type="button" onClick={() => setIsSlideOverOpen(false)} className="px-4 py-2 bg-[var(--surface-elevated)] rounded-lg">Cancelar</button>
          </div>
        </form>
      </SlideOver>
    </div>
  );
}
