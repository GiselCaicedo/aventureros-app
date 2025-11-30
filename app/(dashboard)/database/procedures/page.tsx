'use client'

import { useEffect, useState } from "react";
import { Code2, Loader2, Zap } from "lucide-react";

type ProcedureInfo = {
  name: string;
  description: string;
  parameters: string;
  definition: string;
  type: 'procedure' | 'function';
}

type TriggerInfo = {
  trigger_name: string;
  event_manipulation: string;
  event_object_table: string;
  action_statement: string;
  action_timing: string;
}

export default function ProceduresPage() {
  const [procedures, setProcedures] = useState<ProcedureInfo[]>([]);
  const [triggers, setTriggers] = useState<TriggerInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'procedures' | 'triggers'>('procedures');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [procRes, trigRes] = await Promise.all([
          fetch('/api/database/procedures'),
          fetch('/api/database/triggers')
        ]);

        const proceduresData = await procRes.json();
        const triggersData = await trigRes.json();

        setProcedures(proceduresData);
        setTriggers(triggersData);
      } catch (error) {
        console.error('Error loading procedures and triggers:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
          <p className="text-sm text-[var(--foreground-muted)]">Cargando procedimientos y triggers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
          <Code2 className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">
            Procedimientos y Triggers
          </h1>
          <p className="text-sm text-[var(--foreground-muted)]">
            Lógica de negocio y automatizaciones de la base de datos
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--border)]">
        <button
          onClick={() => setActiveTab('procedures')}
          className={`px-4 py-2 text-sm font-medium transition-all ${
            activeTab === 'procedures'
              ? 'border-b-2 border-[var(--accent)] text-[var(--accent)]'
              : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
          }`}
        >
          Procedimientos ({procedures.length})
        </button>
        <button
          onClick={() => setActiveTab('triggers')}
          className={`px-4 py-2 text-sm font-medium transition-all ${
            activeTab === 'triggers'
              ? 'border-b-2 border-[var(--accent)] text-[var(--accent)]'
              : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
          }`}
        >
          Triggers ({triggers.length})
        </button>
      </div>

      {/* Content */}
      {activeTab === 'procedures' ? (
        <div className="space-y-4">
          {procedures.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 backdrop-blur-xl text-center">
              <p className="text-sm text-[var(--foreground-muted)]">
                No se encontraron procedimientos
              </p>
            </div>
          ) : (
            procedures.map((proc) => (
              <div
                key={proc.name}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl overflow-hidden"
              >
                {/* Procedure Header */}
                <div className="border-b border-[var(--border)] p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--accent-subtle)]">
                      <Code2 className="h-5 w-5 text-[var(--accent)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">
                        {proc.name}
                      </h3>
                      <p className="text-sm text-[var(--foreground-muted)] mb-2">
                        {proc.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-500 font-medium">
                          {proc.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parameters */}
                {proc.parameters && (
                  <div className="border-b border-[var(--border)] p-6 bg-[var(--surface-elevated)]">
                    <h4 className="text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider mb-3">
                      Parámetros
                    </h4>
                    <pre className="text-sm text-[var(--foreground-muted)] overflow-x-auto">
                      {proc.parameters}
                    </pre>
                  </div>
                )}

                {/* Definition */}
                <div className="p-6">
                  <h4 className="text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider mb-3">
                    Definición
                  </h4>
                  <pre className="text-sm text-[var(--foreground-muted)] bg-[var(--surface-elevated)] p-4 rounded-lg overflow-x-auto border border-[var(--border)]">
                    {proc.definition}
                  </pre>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {triggers.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 backdrop-blur-xl text-center">
              <p className="text-sm text-[var(--foreground-muted)]">
                No se encontraron triggers
              </p>
            </div>
          ) : (
            triggers.map((trigger) => (
              <div
                key={trigger.trigger_name}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl overflow-hidden"
              >
                {/* Trigger Header */}
                <div className="border-b border-[var(--border)] p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-yellow-500/10">
                      <Zap className="h-5 w-5 text-yellow-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">
                        {trigger.trigger_name}
                      </h3>
                      <p className="text-sm text-[var(--foreground-muted)] mb-3">
                        Se ejecuta {trigger.action_timing.toLowerCase()} de {trigger.event_manipulation.toLowerCase()} en la tabla <code className="px-2 py-0.5 rounded bg-[var(--surface-elevated)] text-[var(--accent)]">{trigger.event_object_table}</code>
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-500 font-medium">
                          {trigger.action_timing}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-500 font-medium">
                          {trigger.event_manipulation}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action */}
                <div className="p-6">
                  <h4 className="text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider mb-3">
                    Acción
                  </h4>
                  <pre className="text-sm text-[var(--foreground-muted)] bg-[var(--surface-elevated)] p-4 rounded-lg overflow-x-auto border border-[var(--border)]">
                    {trigger.action_statement}
                  </pre>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
