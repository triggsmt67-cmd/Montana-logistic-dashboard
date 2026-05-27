import { inventoryData } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Package, Clock, CheckCircle2, Truck, FileText } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ItemDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = inventoryData.find(i => i.id === resolvedParams.id);

  if (!item) {
    notFound();
  }

  const statusColor = 
    item.status === "Shipped" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
    item.status === "Ready to Ship" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" :
    item.status === "Partially Received" || item.status === "Processing" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
    "text-slate-400 border border-slate-700";

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <Link href="/inventory" className="inline-flex items-center text-sm text-slate-400 hover:text-slate-200 transition-colors mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Inventory
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-50">Item #{item.itemNumber}</h1>
            <p className="text-slate-400 mt-1 max-w-2xl">{item.description}</p>
          </div>
          <Badge variant="secondary" className={`${statusColor} px-3 py-1 text-sm`}>
            {item.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <CardHeader>
            <CardTitle className="text-slate-100">Product Details</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-400">ASIN</p>
              <p className="font-medium text-slate-200">{item.asin}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Supplier</p>
              <p className="font-medium text-slate-200">{item.supplier}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <CardHeader>
            <CardTitle className="text-slate-100">Quantity Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Ordered</span>
              <span className="font-medium text-slate-200">{item.orderedQty}</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Received</span>
              <span className="font-medium text-blue-400">{item.receivedQty}</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Shipped</span>
              <span className="font-medium text-emerald-400">{item.shippedQty}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Remaining In-House</span>
              <span className="font-medium text-slate-200">{item.remainingQty}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <CardHeader>
            <CardTitle className="text-slate-100">Processing Timeline</CardTitle>
            <CardDescription className="text-slate-400">Event history for this item</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative pl-6 border-l-2 border-slate-800 space-y-8 pb-4">
              <div className="relative">
                <div className="absolute -left-[35px] bg-slate-950 rounded-full p-1 border border-slate-700 shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                  <Package className="h-4 w-4 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-medium text-sm text-slate-200">Order Placed</h4>
                  <p className="text-xs text-slate-400 mt-1">Ordered {item.orderedQty} units from {item.supplier}</p>
                </div>
              </div>
              
              {item.receivedQty > 0 && (
                <div className="relative">
                  <div className="absolute -left-[35px] bg-slate-950 rounded-full p-1 border border-slate-700 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-slate-200">Inventory Received</h4>
                    <p className="text-xs text-slate-400 mt-1">Received {item.receivedQty} units.</p>
                  </div>
                </div>
              )}

              {item.shippedQty > 0 && (
                <div className="relative">
                  <div className="absolute -left-[35px] bg-slate-950 rounded-full p-1 border border-slate-700 shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                    <Truck className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-slate-200">Shipment Sent</h4>
                    <p className="text-xs text-slate-400 mt-1">Shipped {item.shippedQty} units.</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <CardHeader>
              <CardTitle className="text-slate-100">Logistics Info</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-400 font-medium mb-2">Incoming Tracking Numbers</p>
                  {item.incomingTracking && item.incomingTracking.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {item.incomingTracking.map((tn, idx) => (
                        <Badge key={idx} variant="outline" className="font-mono text-xs border-slate-700 text-slate-300">{tn}</Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic">No tracking info available</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/30 shadow-[inset_0_1px_0_rgba(245,158,11,0.1),_0_0_20px_rgba(245,158,11,0.15)] bg-slate-900/40">
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-500" />
                <CardTitle className="text-amber-400">Notes</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-amber-200/80 leading-relaxed bg-amber-950/30 p-3 rounded-lg border border-amber-500/20">
                {item.notes || "No notes for this item."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
