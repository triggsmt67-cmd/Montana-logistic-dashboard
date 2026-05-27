"use client";

import { useState } from "react";
import { inventoryData } from "@/lib/mock-data";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Truck } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function ShipmentsPage() {
  const [globalFilter, setGlobalFilter] = useState("");

  // Derive mock shipments from inventory data
  const shipments = inventoryData
    .filter(item => item.shippedQty > 0)
    .map(item => ({
      id: item.id,
      dateShipped: "1/27/2026", // Mock recent date
      itemNumber: item.itemNumber,
      description: item.description,
      quantity: item.shippedQty,
      type: "FBA",
      destination: "Amazon FBA",
      trackingNumber: `1Z${Math.random().toString(36).substring(2, 10).toUpperCase()}09480931`,
      status: "In Transit"
    }));

  const columns = [
    {
      accessorKey: "dateShipped",
      header: "Date Shipped",
    },
    {
      accessorKey: "itemNumber",
      header: "Item #",
      cell: ({ row }: any) => (
        <Link href={`/inventory/${row.original.id}`} className="text-blue-400 hover:text-blue-300 hover:underline">
          {row.getValue("itemNumber")}
        </Link>
      ),
    },
    {
      accessorKey: "description",
      header: "Product",
      cell: ({ row }: any) => (
        <div className="max-w-[250px] truncate" title={row.getValue("description")}>
          {row.getValue("description")}
        </div>
      ),
    },
    {
      accessorKey: "quantity",
      header: "Qty",
    },
    {
      accessorKey: "type",
      header: "Type",
    },
    {
      accessorKey: "destination",
      header: "Destination",
    },
    {
      accessorKey: "trackingNumber",
      header: "Tracking Number",
      cell: ({ row }: any) => (
        <span className="font-mono text-sm text-slate-300 selection:bg-blue-500/30">
          {row.getValue("trackingNumber")}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => {
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border border-blue-500/20">{row.getValue("status")}</Badge>;
      },
    },
  ];

  const table = useReactTable({
    data: shipments,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: "includesString",
  });

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-3">
          <Truck className="h-8 w-8 text-blue-500" />
          Shipments
        </h1>
        <p className="text-slate-400 mt-2">
          Track all outbound shipments and their current statuses.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center justify-between">
        <div className="relative w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search shipments..."
            value={globalFilter ?? ""}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="pl-9 bg-slate-900/50 border-slate-800/60 text-slate-100 placeholder:text-slate-500"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-[1.5rem] border border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </motion.div>
      
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </motion.div>
    </div>
  );
}
