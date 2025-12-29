"use client";

import { useMemo } from "react";
import { 
  ColumnDef, 
  flexRender, 
  getCoreRowModel, 
  useReactTable,
  createColumnHelper 
} from "@tanstack/react-table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown } from "lucide-react";

interface Trade {
  id: number;
  date: string;
  type: "BUY" | "SELL";
  symbol: string;
  price: number;
  size: number;
  pnl: number;
  pnl_pct: number;
}

interface TradeListProps {
  trades: Trade[];
}

const columnHelper = createColumnHelper<Trade>();

export default function TradeList({ trades }: TradeListProps) {
  const columns = useMemo<ColumnDef<Trade, unknown>[]>(() => [
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ row }) => new Date(row.original.date).toLocaleDateString(),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <Badge 
          variant={row.original.type === "BUY" ? "default" : "secondary"}
          className="capitalize"
        >
          {row.original.type}
        </Badge>
      ),
    },
    {
      accessorKey: "price",
      header: "Price",
      cell: ({ row }) => `$${row.original.price.toFixed(2)}`,
    },
    {
      accessorKey: "size",
      header: "Size",
      cell: ({ row }) => row.original.size.toFixed(0),
    },
    {
      accessorKey: "pnl",
      header: "P&L",
      cell: ({ row }) => {
        const pnl = row.original.pnl;
        return (
          <div className="flex items-center gap-1">
            <span className={`font-medium ${pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${pnl.toFixed(2)}
            </span>
            {pnl >= 0 ? <ArrowUp className="h-3 w-3 text-green-600" /> : <ArrowDown className="h-3 w-3 text-red-600" />}
          </div>
        );
      },
    },
    {
      accessorKey: "pnl_pct",
      header: "P&L %",
      cell: ({ row }) => {
        const pct = row.original.pnl_pct;
        return (
          <span className={`text-sm ${pct >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {(pct * 100).toFixed(2)}%
          </span>
        );
      },
    },
  ], []);

  const table = useReactTable({
    data: trades,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th 
                      key={header.id}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {table.getRowModel().rows.map((row) => (
                <tr 
                  key={row.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {trades.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No trades executed</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}