import type { ReactNode } from "react";

export type Column<T> = {
  header: string;
  accessor: keyof T | ((row: T) => ReactNode);
  align?: "left" | "center" | "right";
};

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey?: (row: T) => string | number;
  emptyState?: ReactNode;
  className?: string;
}

export default function DataTable<T>({
  columns,
  data,
  rowKey,
  emptyState,
  className,
}: DataTableProps<T>) {
  return (
    <div className={`w-full overflow-hidden rounded-3xl border border-white/5 bg-[var(--surface)]/70 ${className ?? ""}`}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-separate border-spacing-0">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.header}
                  className={`px-5 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-white/40 ${
                    column.align === "right" ? "text-right" : column.align === "center" ? "text-center" : "text-left"
                  }`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-10 text-center text-sm text-white/60">
                  {emptyState ?? "No hay registros para mostrar"}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => {
                const key = rowKey ? rowKey(row) : rowIndex;
                return (
                  <tr
                    key={key}
                    className="transition hover:bg-white/5"
                  >
                    {columns.map((column) => {
                      const value =
                        typeof column.accessor === "function"
                          ? column.accessor(row)
                          : (row[column.accessor] as ReactNode);
                      return (
                        <td
                          key={column.header}
                          className={`px-5 py-4 text-sm text-white/80 ${
                            column.align === "right"
                              ? "text-right"
                              : column.align === "center"
                                ? "text-center"
                                : "text-left"
                          }`}
                        >
                          {value}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
