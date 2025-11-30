'use client'

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  footnote?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  delay?: number;
}

export default function MetricCard({ label, value, footnote, icon, trend, delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-light)]"
    >
      {/* Background Gradient on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-from)]/5 via-transparent to-[var(--accent-to)]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--foreground-subtle)] font-semibold mb-1">
              {label}
            </p>
            {trend && (
              <div className={`inline-flex items-center gap-1 text-xs font-medium ${
                trend.isPositive ? 'text-[var(--success)]' : 'text-[var(--error)]'
              }`}>
                <TrendingUp className={`h-3 w-3 ${!trend.isPositive && 'rotate-180'}`} />
                {trend.value}%
              </div>
            )}
          </div>
          {icon && (
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="rounded-xl bg-[var(--accent-subtle)] p-2.5 text-[var(--accent)]"
            >
              {icon}
            </motion.div>
          )}
        </div>

        <motion.p
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.1 }}
          className="text-3xl font-bold text-[var(--foreground)] tracking-tight mb-3"
        >
          {value}
        </motion.p>

        {footnote && (
          <p className="text-xs text-[var(--foreground-muted)] leading-relaxed">
            {footnote}
          </p>
        )}
      </div>

      {/* Animated Border Gradient */}
      <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-via)] to-[var(--accent-to)] opacity-20 blur-sm" />
      </div>
    </motion.div>
  )
}
