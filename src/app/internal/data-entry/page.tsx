"use client";

import { useState } from "react";
import { Database, Save, CheckCircle2, Building, PackagePlus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";

export default function DataEntryPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const mockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate database push
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  const inputClass = "bg-slate-900/50 border-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50";
  const labelClass = "text-slate-400 font-medium";

  return (
    <div className="p-8 space-y-6 max-w-[1000px] mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-3">
          <Database className="h-8 w-8 text-blue-500" />
          Data Intake Forms
        </h1>
        <p className="text-slate-400 mt-2">
          Add new customers and inventory items to the fulfillment database.
        </p>
      </div>

      <Tabs defaultValue="customer" className="w-full mt-8">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-8 bg-slate-900/50 border border-slate-800/60">
          <TabsTrigger value="customer" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
            <Building className="h-4 w-4 mr-2" />
            Customer Intake
          </TabsTrigger>
          <TabsTrigger value="inventory" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
            <PackagePlus className="h-4 w-4 mr-2" />
            Inventory Intake
          </TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          <TabsContent value="customer">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <Card className="border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-100">New Customer Profile</CardTitle>
                  <CardDescription className="text-slate-400">Create a new customer account in the logistics system.</CardDescription>
                </CardHeader>
                <form onSubmit={mockSubmit}>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="companyName" className={labelClass}>Company Name</Label>
                        <Input id="companyName" placeholder="e.g. Atlanta Grill Company" required className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactName" className={labelClass}>Primary Contact Name</Label>
                        <Input id="contactName" placeholder="e.g. Jane Doe" required className={inputClass} />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email" className={labelClass}>Email Address</Label>
                        <Input id="email" type="email" placeholder="contact@company.com" required className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className={labelClass}>Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="(555) 123-4567" className={inputClass} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status" className={labelClass}>Account Status</Label>
                      <Select defaultValue="onboarding">
                        <SelectTrigger className={inputClass}>
                          <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800 text-slate-200">
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="onboarding">Onboarding</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="billingAddress" className={labelClass}>Billing Address & Notes</Label>
                      <Textarea id="billingAddress" placeholder="Enter full address and any specific billing requirements..." className={`resize-none h-24 ${inputClass}`} />
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-950/50 border-t border-slate-800/60 p-6 flex justify-between items-center rounded-b-[1.5rem]">
                    {success ? (
                      <div className="flex items-center text-emerald-400 text-sm font-medium">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Customer profile saved to database
                      </div>
                    ) : <div />}
                    <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-500 text-white px-8">
                      {isSubmitting ? "Saving..." : (
                        <>
                          <Save className="mr-2 h-4 w-4" /> Save Customer
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="inventory">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <Card className="border-slate-800/60 bg-slate-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-100">Inventory Item Intake</CardTitle>
                  <CardDescription className="text-slate-400">Register a new product SKU into the fulfillment pipeline.</CardDescription>
                </CardHeader>
                <form onSubmit={mockSubmit}>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="itemNumber" className={labelClass}>Item Number / SKU</Label>
                        <Input id="itemNumber" placeholder="e.g. SKU-8842-1" required className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="asin" className={labelClass}>ASIN (Optional)</Label>
                        <Input id="asin" placeholder="e.g. B08F7N8..." className={inputClass} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description" className={labelClass}>Product Description</Label>
                      <Input id="description" placeholder="Full name of the product" required className={inputClass} />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="supplier" className={labelClass}>Supplier</Label>
                        <Select>
                          <SelectTrigger className={inputClass}>
                            <SelectValue placeholder="Select supplier" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-800 text-slate-200">
                            <SelectItem value="alibaba">Alibaba Direct</SelectItem>
                            <SelectItem value="us_mfg">US Manufacturing Co.</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="orderedQty" className={labelClass}>Ordered Quantity</Label>
                        <Input id="orderedQty" type="number" min="0" placeholder="0" required className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="invStatus" className={labelClass}>Initial Status</Label>
                        <Select defaultValue="awaiting">
                          <SelectTrigger className={inputClass}>
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-800 text-slate-200">
                            <SelectItem value="awaiting">Awaiting Arrival</SelectItem>
                            <SelectItem value="partial">Partially Received</SelectItem>
                            <SelectItem value="received">Received</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="invNotes" className={labelClass}>Exception / Intake Notes</Label>
                      <Textarea id="invNotes" placeholder="Any tracking numbers or special handling instructions..." className={`resize-none h-24 ${inputClass}`} />
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-950/50 border-t border-slate-800/60 p-6 flex justify-between items-center rounded-b-[1.5rem]">
                    {success ? (
                      <div className="flex items-center text-emerald-400 text-sm font-medium">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Item registered in inventory
                      </div>
                    ) : <div />}
                    <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-500 text-white px-8">
                      {isSubmitting ? "Saving..." : (
                        <>
                          <Save className="mr-2 h-4 w-4" /> Save Inventory Item
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </motion.div>
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </div>
  );
}
