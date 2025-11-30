'use client'

import { useEffect, useState } from "react";
import { Users, Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import SlideOver from "@/app/components/SlideOver";

type Cliente = {
  id_cliente: number;
  nombre: string;
  apellido: string;
  direccion: string;
  telefono: string;
  id_genero: number;
  genero?: string;
}

type Genero = {
  id_genero: number;
  genero: string;
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [generos, setGeneros] = useState<Genero[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false);
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    direccion: '',
    telefono: '',
    id_genero: 1
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [clientesRes, generosRes] = await Promise.all([
        fetch('/api/clientes'),
        fetch('/api/generos')
      ]);
      const clientesData = await clientesRes.json();
      const generosData = await generosRes.json();
      setClientes(clientesData);
      setGeneros(generosData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCliente) {
        await fetch(`/api/clientes/${editingCliente.id_cliente}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        await fetch('/api/clientes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }
      setIsSlideOverOpen(false);
      setEditingCliente(null);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error saving cliente:', error);
    }
  };

  const handleEdit = (cliente: Cliente) => {
    setEditingCliente(cliente);
    setFormData({
      nombre: cliente.nombre,
      apellido: cliente.apellido,
      direccion: cliente.direccion || '',
      telefono: cliente.telefono || '',
      id_genero: cliente.id_genero
    });
    setIsSlideOverOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Está seguro de eliminar este cliente?')) return;

    try {
      await fetch(`/api/clientes/${id}`, { method: 'DELETE' });
      loadData();
    } catch (error) {
      console.error('Error deleting cliente:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      direccion: '',
      telefono: '',
      id_genero: 1
    });
  };

  const handleOpenNew = () => {
    setEditingCliente(null);
    resetForm();
    setIsSlideOverOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
            <Users className="h-6 w-6 text-[var(--accent)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">Clientes</h1>
            <p className="text-sm text-[var(--foreground-muted)]">Gestiona los clientes del sistema</p>
          </div>
        </div>
        <button
          onClick={handleOpenNew}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus className="h-4 w-4" />
          Nuevo Cliente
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
              {clientes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[var(--foreground-muted)]">
                    No hay clientes registrados
                  </td>
                </tr>
              ) : (
                clientes.map((cliente) => (
                  <tr key={cliente.id_cliente} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="px-4 py-3 text-[var(--foreground)]">{cliente.id_cliente}</td>
                    <td className="px-4 py-3 text-[var(--foreground)]">{cliente.nombre}</td>
                    <td className="px-4 py-3 text-[var(--foreground)]">{cliente.apellido}</td>
                    <td className="px-4 py-3 text-[var(--foreground-muted)]">{cliente.telefono || '-'}</td>
                    <td className="px-4 py-3 text-[var(--foreground-muted)]">{cliente.genero || '-'}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(cliente)}
                          className="p-2 rounded-lg hover:bg-[var(--surface-elevated)] text-[var(--accent)] transition-colors"
                          title="Editar"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(cliente.id_cliente)}
                          className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                          title="Eliminar"
                        >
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

      <SlideOver
        open={isSlideOverOpen}
        onClose={() => {
          setIsSlideOverOpen(false);
          setEditingCliente(null);
          resetForm();
        }}
        title={editingCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
              Nombre
            </label>
            <input
              type="text"
              required
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
              Apellido
            </label>
            <input
              type="text"
              required
              value={formData.apellido}
              onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
              Teléfono
            </label>
            <input
              type="text"
              value={formData.telefono}
              onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
              Dirección
            </label>
            <textarea
              value={formData.direccion}
              onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
              Género
            </label>
            <select
              value={formData.id_genero}
              onChange={(e) => setFormData({ ...formData, id_genero: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            >
              {generos.map(genero => (
                <option key={genero.id_genero} value={genero.id_genero}>
                  {genero.genero}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              {editingCliente ? 'Actualizar' : 'Crear'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSlideOverOpen(false);
                setEditingCliente(null);
                resetForm();
              }}
              className="px-4 py-2 bg-[var(--surface-elevated)] text-[var(--foreground)] rounded-lg hover:bg-[var(--surface-hover)] transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </SlideOver>
    </div>
  );
}
