"use client";

import { summaryData, activityFeed, inventoryData } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, AlertTriangle, AlertCircle, Clock, ArrowDownToLine, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function Dashboard() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 20 } }
  };
  
  const sumQty = (statusFilter: string, qtyField: "orderedQty" | "receivedQty" | "shippedQty") => {
    return inventoryData
      .filter(i => i.status === statusFilter)
      .reduce((total, item) => total + (item[qtyField] || 0), 0);
  };

  const chartData = [
    { name: "Awaiting", volume: sumQty("Awaiting Arrival", "orderedQty") },
    { name: "Partial", volume: sumQty("Partially Received", "receivedQty") },
    { name: "Processing", volume: sumQty("Processing", "receivedQty") },
    { name: "Ready", volume: sumQty("Ready to Ship", "receivedQty") },
    { name: "Shipped", volume: sumQty("Shipped", "shippedQty") },
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-4xl font-bold tracking-tighter text-slate-50">Welcome back, Atlanta Grill Company</h1>
        <p className="text-slate-400 mt-2 max-w-[65ch] leading-relaxed">
          Here is the overview of your inventory and fulfillment status with Montana Logistics Pro.
        </p>
      </motion.div>

      <motion.div 
        variants={container} 
        initial="hidden" 
        animate="show" 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={item} whileHover={{ scale: 0.98 }} className="cursor-pointer">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Ordered</CardTitle>
              <Package className="h-4 w-4 text-slate-500" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-mono tracking-tight text-slate-50">{summaryData.totalOrdered.toLocaleString()}</div>
              <p className="text-xs text-slate-500 mt-2">Expected units</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 0.98 }} className="cursor-pointer">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Received</CardTitle>
              <ArrowDownToLine className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-mono tracking-tight text-emerald-400">{summaryData.totalReceived.toLocaleString()}</div>
              <p className="text-xs text-emerald-500/80 mt-2">Scanned & stored</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 0.98 }} className="cursor-pointer">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Shipped</CardTitle>
              <Truck className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-mono tracking-tight text-blue-400">{summaryData.totalShipped.toLocaleString()}</div>
              <p className="text-xs text-blue-500/80 mt-2">Sent to customers/FBA</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 0.98 }} className="cursor-pointer">
          <Card className="border-rose-500/30 shadow-[inset_0_1px_0_rgba(244,63,94,0.1),_0_0_20px_rgba(244,63,94,0.15)] bg-rose-950/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-rose-400 uppercase tracking-wider">Needs Attention</CardTitle>
              <AlertCircle className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-mono tracking-tight text-rose-400">{summaryData.needsAttention}</div>
              <p className="text-xs text-rose-500/80 mt-2">Exceptions pending review</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={container} 
        initial="hidden" 
        animate="show" 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-7"
      >
        <motion.div variants={item} className="col-span-4">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Volume by Status</CardTitle>
              <CardDescription>Total unit quantities currently in each pipeline stage.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2 pb-6">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.9} />
                        <stop offset="50%" stopColor="#ea580c" stopOpacity={0.7} />
                        <stop offset="100%" stopColor="#9a3412" stopOpacity={0.3} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value} />
                    <Tooltip 
                      formatter={(value: any) => [`${value} units`, "Volume"]}
                      cursor={{ fill: "rgba(30, 41, 59, 0.5)" }}
                      contentStyle={{ backgroundColor: "#020617", borderRadius: "12px", border: "1px solid #1e293b", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)" }}
                      itemStyle={{ color: "#f8fafc" }}
                    />
                    <Bar dataKey="volume" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-100">
                <Activity className="h-4 w-4 text-emerald-400" />
                Live Feed
              </CardTitle>
              <CardDescription>Latest updates on your inventory.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {activityFeed.map((activity, index) => (
                  <motion.div 
                    key={activity.id} 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ delay: 0.3 + (index * 0.1) }}
                    className="flex items-start gap-4 group cursor-default"
                  >
                    <div className="rounded-full bg-blue-500/10 p-2 mt-0.5 group-hover:bg-blue-500/20 transition-colors border border-blue-500/20">
                      <Clock className="h-4 w-4 text-blue-400" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none text-slate-200">{activity.action}</p>
                      <p className="text-sm text-slate-400">{activity.item}</p>
                      <p className="text-xs text-slate-500 font-mono">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
