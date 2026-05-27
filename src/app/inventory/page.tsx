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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

export default function InventoryPage() {
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = [
    {
      accessorKey: "itemNumber",
      header: "Item #",
      cell: ({ row }: any) => (
        <Link href={`/inventory/${row.original.id}`} className="text-blue-400 font-medium hover:text-blue-300 hover:underline">
          {row.getValue("itemNumber")}
        </Link>
      ),
    },
    {
      accessorKey: "description",
      header: "Product Description",
      cell: ({ row }: any) => (
        <div className="max-w-[300px] truncate" title={row.getValue("description")}>
          {row.getValue("description")}
        </div>
      ),
    },
    {
      accessorKey: "asin",
      header: "ASIN",
    },
    {
      accessorKey: "supplier",
      header: "Supplier",
    },
    {
      accessorKey: "orderedQty",
      header: "Ordered",
      cell: ({ row }: any) => <div className="text-center">{row.getValue("orderedQty")}</div>,
    },
    {
      accessorKey: "receivedQty",
      header: "Received",
      cell: ({ row }: any) => <div className="text-center">{row.getValue("receivedQty")}</div>,
    },
    {
      accessorKey: "shippedQty",
      header: "Shipped",
      cell: ({ row }: any) => <div className="text-center">{row.getValue("shippedQty")}</div>,
    },
    {
      accessorKey: "remainingQty",
      header: "Remaining",
      cell: ({ row }: any) => <div className="text-center font-medium">{row.getValue("remainingQty")}</div>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => {
        const status = row.getValue("status") as string;
        let variant: "default" | "secondary" | "destructive" | "outline" = "default";
        let colorClass = "";
        
        if (status === "Shipped") {
            variant = "default";
            colorClass = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20";
        } else if (status === "Partially Received" || status === "Processing") {
            variant = "secondary";
            colorClass = "bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20";
        } else if (status === "Ready to Ship") {
            variant = "secondary";
            colorClass = "bg-purple-500/10 text-purple-400 border border-purple-500/20 hover:bg-purple-500/20";
        } else if (status === "Awaiting Arrival") {
            variant = "outline";
            colorClass = "text-slate-500 border-slate-700";
        }

        return <Badge variant={variant} className={`${colorClass} whitespace-nowrap`}>{status}</Badge>;
      },
    },
  ];

  const table = useReactTable({
    data: inventoryData,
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
        <h1 className="text-3xl font-bold tracking-tight text-slate-50">Inventory</h1>
        <p className="text-slate-400 mt-2">
          View and manage all items in the fulfillment pipeline.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center justify-between">
        <div className="relative w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by Item #, ASIN, Name..."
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
