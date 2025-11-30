'use client'

import { useEffect, useState } from "react";
import { UserCheck, Plus, Loader2, Pencil, Trash2 } from "lucide-react";
import SlideOver from "@/app/components/SlideOver";

type Conductor = {
  id_conductor: number;
  nombre: string;
  apellido: string;
  direccion: string;
  telefono: string;
  id_genero: number;
  genero?: string;
}

export default function ConductoresPage() {
  const [conductores, setConductores] = useState<Conductor[]>([]);
  const [generos, setGeneros] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Conductor | null>(null);
  const [formData, setFormData] = useState({
    nombre: '', apellido: '', direccion: '', telefono: '', id_genero: 1
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [condRes, genRes] = await Promise.all([
      fetch('/api/conductores'),
      fetch('/api/generos')
    ]);
    setConductores(await condRes.json());
    setGeneros(await genRes.json());
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingItem ? `/api/conductores/${editingItem.id_conductor}` : '/api/conductores';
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

  const handleEdit = (item: Conductor) => {
    setEditingItem(item);
    setFormData({ nombre: item.nombre, apellido: item.apellido, direccion: item.direccion || '', telefono: item.telefono || '', id_genero: item.id_genero });
    setIsSlideOverOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Eliminar conductor?')) {
      await fetch(`/api/conductores/${id}`, { method: 'DELETE' });
      loadData();
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
            <UserCheck className="h-6 w-6 text-[var(--accent)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">Conductores</h1>
            <p className="text-sm text-[var(--foreground-muted)]">Gestiona los conductores</p>
          </div>
        </div>
        <button onClick={() => { setEditingItem(null); setFormData({ nombre: '', apellido: '', direccion: '', telefono: '', id_genero: 1 }); setIsSlideOverOpen(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg hover:opacity-90">
          <Plus className="h-4 w-4" /> Nuevo Conductor
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border)]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Nombre</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Apellido</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Teléfono</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Género</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {conductores.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[var(--foreground-muted)]">No hay conductores registrados</td>
                </tr>
              ) : (
                conductores.map((conductor) => (
                  <tr key={conductor.id_conductor} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="px-4 py-3 text-[var(--foreground)]">{conductor.id_conductor}</td>
                    <td className="px-4 py-3 text-[var(--foreground)]">{conductor.nombre}</td>
                    <td className="px-4 py-3 text-[var(--foreground)]">{conductor.apellido}</td>
                    <td className="px-4 py-3 text-[var(--foreground-muted)]">{conductor.telefono || '-'}</td>
                    <td className="px-4 py-3 text-[var(--foreground-muted)]">{conductor.genero || '-'}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(conductor)} className="p-2 rounded-lg hover:bg-[var(--surface-elevated)] text-[var(--accent)]" title="Editar">
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDelete(conductor.id_conductor)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500" title="Eliminar">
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
            <label className="block text-sm font-medium mb-2">Nombre</label>
            <input required value={formData.nombre} onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Apellido</label>
            <input required value={formData.apellido} onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Teléfono</label>
            <input value={formData.telefono} onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Dirección</label>
            <textarea value={formData.direccion} onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Género</label>
            <select value={formData.id_genero} onChange={(e) => setFormData({ ...formData, id_genero: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]">
              {generos.map(g => <option key={g.id_genero} value={g.id_genero}>{g.genero}</option>)}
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
