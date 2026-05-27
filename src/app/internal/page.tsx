"use client";

import { inventoryData } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Settings, 
  Download, 
  Play, 
  AlertTriangle,
  CheckCircle2,
  Package,
  PackageCheck,
  Truck,
  RotateCcw,
  Trash2,
  PauseCircle,
  MessageCircleQuestion
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function InternalDashboard() {
  const receivingQueue = inventoryData.filter(i => i.status === "Awaiting Arrival" || i.status === "Partially Received");
  const processingQueue = inventoryData.filter(i => i.status === "Processing" || i.status === "Partially Received");
  const exceptionQueue = inventoryData.filter(i => i.notes && i.notes.length > 0 && i.status !== "Shipped");

  const QuickAction = ({ icon: Icon, label, variant = "outline" }: any) => (
    <Button variant={variant} className="flex flex-col items-center justify-center h-24 gap-2 w-full">
      <Icon className="h-6 w-6" />
      <span className="text-xs whitespace-normal text-center">{label}</span>
    </Button>
  );

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-3">
          <Settings className="h-8 w-8 text-blue-500" />
          Internal Operations Dashboard
        </h1>
        <p className="text-slate-400 mt-2">
          Manage queues and execute quick actions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Tabs defaultValue="receiving" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="today">Today's Work</TabsTrigger>
              <TabsTrigger value="receiving">
                Receiving Queue <Badge variant="secondary" className="ml-2">{receivingQueue.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="processing">
                Processing Queue <Badge variant="secondary" className="ml-2">{processingQueue.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="exceptions">
                Exceptions <Badge variant="destructive" className="ml-2 bg-rose-500 text-white">{exceptionQueue.length}</Badge>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="today" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Priorities</CardTitle>
                  <CardDescription>Items scheduled for processing and shipping today.</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px] flex items-center justify-center text-muted-foreground">
                  Select a queue to begin working.
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="receiving" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Incoming Inventory</CardTitle>
                  <CardDescription>Items awaiting check-in at the warehouse.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {receivingQueue.slice(0, 5).map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 border border-slate-800/60 rounded-lg bg-slate-900/20">
                        <div>
                          <p className="font-medium text-slate-100">Item #{item.itemNumber}</p>
                          <p className="text-sm text-slate-400">{item.description}</p>
                          <p className="text-xs mt-1 font-mono text-slate-500">{item.incomingTracking[0] || "No Tracking"}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg text-emerald-400">{item.orderedQty} expected</p>
                          <Button size="sm" className="mt-2 bg-emerald-600 hover:bg-emerald-500 text-white border-none">Scan & Receive</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="processing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Processing Queue</CardTitle>
                  <CardDescription>Items received and awaiting prep/bundling.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {processingQueue.slice(0, 5).map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 border border-slate-800/60 rounded-lg bg-slate-900/20">
                        <div>
                          <p className="font-medium text-slate-100">Item #{item.itemNumber}</p>
                          <p className="text-sm text-slate-400">{item.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-400">{item.receivedQty} units ready</p>
                          <Button size="sm" variant="secondary" className="mt-2 bg-blue-600 hover:bg-blue-500 text-white border-none">Begin Prep</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="exceptions" className="space-y-4">
              <Card className="border-rose-500/30 shadow-[inset_0_1px_0_rgba(244,63,94,0.1),_0_0_20px_rgba(244,63,94,0.15)] bg-rose-950/10">
                <CardHeader>
                  <CardTitle className="text-rose-400">Exception Queue</CardTitle>
                  <CardDescription>Issues requiring manual intervention.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {exceptionQueue.slice(0, 5).map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 border border-rose-500/20 bg-slate-900/40 rounded-lg">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-rose-300">Item #{item.itemNumber}</p>
                            <Badge variant="outline" className="text-rose-400 border-rose-500/40">Needs Review</Badge>
                          </div>
                          <p className="text-sm text-rose-200/80 mt-1">{item.notes}</p>
                        </div>
                        <Button size="sm" variant="outline" className="border-rose-500/40 text-rose-300 hover:bg-rose-500/20 hover:text-rose-200">Resolve</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Execute common status updates.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <QuickAction icon={Download} label="Received" variant="default" />
                <QuickAction icon={Play} label="Processed" />
                <QuickAction icon={PackageCheck} label="Bundled" />
                <QuickAction icon={Truck} label="Shipped" />
                <QuickAction icon={RotateCcw} label="Returned" />
                <QuickAction icon={Trash2} label="Discarded" variant="destructive" />
                <QuickAction icon={PauseCircle} label="On Hold" />
                <QuickAction icon={MessageCircleQuestion} label="Needs Customer Review" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
