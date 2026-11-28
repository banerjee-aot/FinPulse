import { useMemo, useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { formatGBP } from '@/lib/currency';
import type { UkTransaction } from '@/types/finance';

export function TransactionsDataTable({ data }: { data: UkTransaction[] }) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const columns = useMemo<ColumnDef<UkTransaction>[]>(
    () => [
      {
        accessorKey: 'merchant',
        header: 'Merchant / Counterparty',
        cell: ({ row }) => (
          <div>
            <p className="font-semibold">{row.original.merchant}</p>
            <p className="text-xs text-(--text-muted)">{row.original.reference}</p>
          </div>
        ),
      },
      {
        accessorKey: 'category',
        header: 'Category',
        cell: ({ getValue }) => <Badge variant="subtle">{String(getValue())}</Badge>,
      },
      {
        accessorKey: 'date',
        header: 'Date',
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => {
          const val = String(getValue());
          return <Badge variant={val === 'Completed' ? 'lime' : 'default'}>{val}</Badge>;
        },
      },
      {
        accessorKey: 'amount',
        header: 'Amount (GBP)',
        cell: ({ getValue }) => {
          const amount = Number(getValue());
          return (
            <span className={`font-mono font-bold ${amount >= 0 ? 'text-emerald-600 dark:text-brand-lime' : ''}`}>
              {formatGBP(amount, true)}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <Card>
      <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>UK Faster Payments & Card Ledger</CardTitle>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-(--text-muted)" />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Filter merchant, ref..."
            className="pl-9"
          />
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="border-b border-(--border-subtle) text-xs uppercase text-(--text-muted)">
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer py-3 pr-4 font-semibold select-none"
                  >
                    <span className="inline-flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      <ArrowUpDown className="size-3" />
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-(--border-subtle)">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-brand-beige/40 dark:hover:bg-white/5">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="py-3.5 pr-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
