'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navGroups } from "./navigation";
import { Truck, HelpCircle } from "lucide-react";

export default function DashboardSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="hidden lg:flex min-h-screen w-72 flex-col justify-between border-r border-[var(--border)] bg-[var(--surface)]/90 px-6 py-8 backdrop-blur-xl">
      <div>
        {/* Logo/Brand */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-via)] to-[var(--accent-to)] p-4 text-white"
        >
          <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Truck className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-medium">Sistema</p>
            <p className="text-base font-bold leading-tight truncate">Aventureros</p>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="space-y-6">
          {navGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: groupIndex * 0.05 }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--foreground-subtle)] font-semibold mb-2 px-3">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((item, itemIndex) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="relative block"
                    >
                      <motion.div
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (groupIndex * 0.05) + (itemIndex * 0.02) }}
                        className={`
                          flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all
                          ${active
                            ? "bg-[var(--accent-subtle)] text-[var(--accent)]"
                            : "text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                          }
                        `}
                      >
                        <item.icon className={`h-4 w-4 shrink-0 transition-all ${active ? "scale-110" : ""}`} />
                        <span className="flex-1 truncate">{item.label}</span>
                        {active && (
                          <motion.span
                            layoutId="activeIndicator"
                            className="absolute right-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </nav>
      </div>

      {/* Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] p-4"
      >
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-8 h-8 rounded-lg bg-[var(--accent-subtle)] flex items-center justify-center">
            <HelpCircle className="h-4 w-4 text-[var(--accent)]" />
          </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--foreground)] mb-0.5">Need help?</p>
              <p className="text-xs text-[var(--foreground-muted)] truncate">gcaicedo43@uan.edu</p>
            </div>
        </div>
      </motion.div>
    </aside>
  );
}
