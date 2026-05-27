"use client";

import { inventoryData } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowRight, MessageSquareWarning, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NeedsAttentionPage() {
  // Mock logic to identify issues based on the data
  const attentionItems = inventoryData.map(item => {
    const issues = [];
    
    if (item.receivedQty > item.orderedQty) {
      issues.push("Quantity Mismatch (Over-received)");
    } else if (item.receivedQty > 0 && item.receivedQty < item.orderedQty && item.status === "Partially Received") {
       // Just a warning, might not be an exception, but good for review
    }

    if (item.asin === "N/A" || !item.asin) {
      issues.push("Missing ASIN");
    }

    if (item.notes && item.notes.toLowerCase().includes("damaged")) {
      issues.push("Damaged Items Reported");
    }

    if (item.notes && item.notes.toLowerCase().includes("email")) {
      issues.push("Waiting for Customer Response");
    }

    return { ...item, issues };
  }).filter(item => item.issues.length > 0);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 20 } }
  };

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-3">
          <MessageSquareWarning className="h-8 w-8 text-rose-500" />
          Needs Attention
        </h1>
        <p className="text-slate-400 mt-2">
          Items that require your review or action to continue processing.
        </p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-4 mt-8">
        {attentionItems.length === 0 ? (
          <Card className="bg-emerald-950/20 border-emerald-500/20 shadow-[inset_0_1px_0_rgba(16,185,129,0.1)]">
            <CardContent className="p-8 text-center text-emerald-400">
              <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-emerald-500" />
              <h3 className="text-lg font-medium text-emerald-300">All caught up!</h3>
              <p className="text-emerald-500/80">There are no items currently needing your attention.</p>
            </CardContent>
          </Card>
        ) : (
          attentionItems.map((item) => (
            <motion.div key={item.id} variants={itemAnim}>
              <Card className="border-rose-500/30 shadow-[inset_0_1px_0_rgba(244,63,94,0.1),_0_0_20px_rgba(244,63,94,0.15)] bg-slate-900/40 hover:bg-slate-900/60 transition-colors">
              <div className="flex flex-col md:flex-row gap-6 p-6">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <Badge variant="destructive" className="bg-rose-500 text-white">Exception</Badge>
                    <span className="font-medium text-slate-100">Item #{item.itemNumber}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-rose-400">Issue Note:</h3>
                    <p className="text-rose-200/80 mt-1 bg-rose-950/30 p-3 rounded-lg border border-rose-500/20">{item.notes}</p>
                  </div>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </div>
                <div className="w-full md:w-64 flex flex-col justify-center space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6">
                  <div className="text-sm space-y-1 text-slate-400">
                    <p>Ordered: {item.orderedQty}</p>
                    <p>Received: {item.receivedQty}</p>
                  </div>
                   <Link href={`/inventory/${item.id}`} className="w-full">
                     <Button variant="outline" className="w-full border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors">
                       View Details <ArrowRight className="ml-2 h-4 w-4" />
                     </Button>
                   </Link>
                </div>
              </div>
            </Card>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
