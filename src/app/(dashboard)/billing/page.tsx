"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-6 pb-8 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-3xl font-bold tracking-tight">Billing</h2>
        <p className="text-muted-foreground">
          Manage your subscription and billing details.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card className="border-primary/50 bg-primary/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Current Plan: Pro</CardTitle>
            <CardDescription>You are currently on the Pro plan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold">₹9<span className="text-lg text-muted-foreground font-normal">/month</span></div>
            <ul className="space-y-2">
              {['Unlimited expenses', 'Advanced analytics', 'Export to CSV/PDF', 'Priority support'].map((feature, i) => (
                <li key={i} className="flex items-center text-sm">
                  <Check className="mr-2 h-4 w-4 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter className="border-t border-border/50 pt-6">
            <Button variant="outline" className="mr-4">Cancel Subscription</Button>
            <Button>Update Payment Method</Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
