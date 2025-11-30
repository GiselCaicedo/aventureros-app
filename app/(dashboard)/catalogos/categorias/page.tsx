'use client'

import { useEffect, useState } from "react";
import { Tag, Plus, Loader2, Pencil } from "lucide-react";
import SlideOver from "@/app/components/SlideOver";

export default function CategoriasPage() {
  const [categorias, setCategorias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState({ nombre_categoria: '', tarifa_adicional: '' });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    const res = await fetch('/api/categorias-servicio');
    setCategorias(await res.json());
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingItem ? `/api/categorias-servicio/${editingItem.id_categoria}` : '/api/categorias-servicio';
    const method = editingItem ? 'PUT' : 'POST';
    const payload = {
      ...formData,
      tarifa_adicional: parseFloat(formData.tarifa_adicional) || 0
    };
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    setIsSlideOverOpen(false);
    setEditingItem(null);
    loadData();
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setFormData({ nombre_categoria: item.nombre_categoria, tarifa_adicional: String(item.tarifa_adicional ?? '') });
    setIsSlideOverOpen(true);
  };

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
            <Tag className="h-6 w-6 text-[var(--accent)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">Categorías</h1>
            <p className="text-sm text-[var(--foreground-muted)]">Gestiona las categorías de servicio</p>
          </div>
        </div>
        <button onClick={() => { setEditingItem(null); setFormData({ nombre_categoria: '', tarifa_adicional: '' }); setIsSlideOverOpen(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg hover:opacity-90">
          <Plus className="h-4 w-4" /> Nueva Categoría
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border)]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Categoría</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Tarifa Adicional</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {categorias.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[var(--foreground-muted)]">No hay categorías registradas</td>
                </tr>
              ) : (
                categorias.map((cat) => (
                  <tr key={cat.id_categoria} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="px-4 py-3 text-[var(--foreground)]">{cat.id_categoria}</td>
                    <td className="px-4 py-3 text-[var(--foreground)]">{cat.nombre_categoria}</td>
                    <td className="px-4 py-3 text-right font-semibold text-[var(--foreground)]">${parseFloat(cat.tarifa_adicional).toLocaleString()}</td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => handleEdit(cat)} className="p-2 rounded-lg hover:bg-[var(--surface-elevated)] text-[var(--accent)]" title="Editar">
                        <Pencil className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <SlideOver open={isSlideOverOpen} onClose={() => setIsSlideOverOpen(false)} title={editingItem ? 'Editar' : 'Nueva'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Nombre</label>
            <input required value={formData.nombre_categoria} onChange={(e) => setFormData({ ...formData, nombre_categoria: e.target.value })}
              disabled={!!editingItem}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Tarifa Adicional</label>
            <input type="number" step="0.01" required value={formData.tarifa_adicional} onChange={(e) => setFormData({ ...formData, tarifa_adicional: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)]" />
            <p className="text-xs text-[var(--foreground-muted)] mt-1">
              {editingItem ? 'Usa el procedimiento actualizar_tarifa_categoria' : 'Se creará una nueva categoría'}
            </p>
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
