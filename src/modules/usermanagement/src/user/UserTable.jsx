import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import Badge from "../components/ui/Badge";
import ActionMenu from "./ActionMenu";

const columnHelper = createColumnHelper();

export default function UserTable({ data = [] }) {
  const [sorting, setSorting] = useState([{ id: "created_on", desc: true }]);

  const safeText = (value) => {
    if (value === null || value === undefined) return "N/A";
    if (typeof value === "string" && value.trim() === "") return "N/A";
    return value;
  };

  const handleSortingChange = (updater) => {
    setSorting((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      console.log("Table sorting changed ->", next);
      return next;
    });
  };

  const handleToggleStatus = (user) => {
    alert(`Toggle status for ${user.name} (implement real handler)`);
  };

  const handleDelete = (user) => {
    alert(`Delete user ${user.name} (implement real handler)`);
  };

  const buildColumns = () => [
    columnHelper.accessor("name", {
      id: "name",
      header: "Name",
      cell: (info) => (
        <div className="font-medium">{safeText(info.getValue())}</div>
      ),
      enableSorting: true,
    }),

    columnHelper.accessor("user_name", {
      id: "user_name",
      header: "User Name",
      cell: (info) => (
        <div className="text-sm">{safeText(info.getValue())}</div>
      ),
      enableSorting: true,
    }),

    columnHelper.accessor("role", {
      id: "role",
      header: "Role",
      cell: (info) => safeText(info.getValue()),
      enableSorting: true,
    }),

    columnHelper.accessor("last_login", {
      id: "last_login",
      header: "Last Login",
      cell: (info) => safeText(info.getValue()),
      enableSorting: true,
    }),

    columnHelper.accessor("active_status", {
      id: "active_status",
      header: "Status",
      cell: (info) => {
        const val = info.getValue();
        return <Badge value={val} />; // Badge already handles true/false/empty
      },
      enableSorting: true,
    }),

    columnHelper.accessor("created_on", {
      id: "created_on",
      header: "Created Date",
      cell: (info) => (
        <span className="text-sm">{safeText(info.getValue())}</span>
      ),
      enableSorting: true,
    }),

    columnHelper.accessor("id", {
      id: "action",
      header: "Action",
      cell: (info) => (
        <ActionMenu
          user={info.row.original}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
        />
      ),
      enableSorting: false,
    }),
  ];

  const columns = buildColumns();

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: handleSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const arrowCols = new Set([
    "name",
    "user_name",
    "role",
    "last_login",
    "active_status",
    "created_on",
  ]);

  return (
    <div className="w-full overflow-x-auto rounded-lg">
      <table className="w-full min-w-[900px]">
        <thead className="bg-gray-50 sticky top-0">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id} className="border-b border-gray-100">
              {hg.headers.map((header) => {
                const col = header.column;
                const canSort = col.getCanSort();
                const colId = col.id;
                const isSorted = col.getIsSorted();

                const arrowUI = arrowCols.has(colId) ? (
                  <span className="flex flex-col items-center ml-2 select-none">
                    <span
                      className={`text-[10px] leading-none transition-opacity ${
                        isSorted === "asc" ? "opacity-100" : "opacity-30"
                      }`}
                    >
                      ▲
                    </span>
                    <span
                      className={`text-[10px] leading-none transition-opacity ${
                        isSorted === "desc" ? "opacity-100" : "opacity-30"
                      }`}
                    >
                      ▼
                    </span>
                  </span>
                ) : null;

                return (
                  <th
                    key={header.id}
                    className="px-6 py-4 text-left text-sm font-medium text-slate-700"
                    scope="col"
                  >
                    {header.isPlaceholder ? null : (
                      <button
                        type="button"
                        onClick={
                          canSort ? col.getToggleSortingHandler() : undefined
                        }
                        className={`w-full text-left flex items-center justify-between gap-3 focus:outline-none ${
                          canSort ? "cursor-pointer" : "cursor-default"
                        }`}
                        aria-label={`Sort by ${String(
                          header.column.columnDef.header
                        )}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                          </span>
                        </div>

                        <div className="flex items-center">{arrowUI}</div>
                      </button>
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody className="divide-y divide-gray-100">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50 transition-colors">
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-6 py-4 text-sm text-slate-700 align-middle"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
