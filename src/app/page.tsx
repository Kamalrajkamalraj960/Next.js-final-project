"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, PieChart, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 sm:py-32 lg:pb-40">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
          </div>

          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8 flex justify-center">
                  <span className="relative rounded-full px-3 py-1 text-sm leading-6 text-muted-foreground ring-1 ring-border/50 hover:ring-border/80">
                    Announcing ExpenseX Premium.{" "}
                    <Link href="/register" className="font-semibold text-primary">
                      <span className="absolute inset-0" aria-hidden="true" />
                      Read more <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-foreground">
                  Manage your expenses with absolute precision
                </h1>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                  Track, analyze, and optimize your spending with our premium suite of financial tools. Beautifully designed for modern professionals.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Link href="/register">
                    <Button size="lg" className="rounded-full shadow-lg">
                      Get started <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="outline" size="lg" className="rounded-full">
                      Live demo
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
          
          <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
            <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"></div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-primary">Faster tracking</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to manage your money</p>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Say goodbye to messy spreadsheets. ExpenseX brings you powerful features wrapped in an incredibly simple interface.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                    <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Zap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    Lightning Fast Entry
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                    <p className="flex-auto">Add expenses in seconds. Our streamlined interface ensures you spend less time tracking and more time living.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                    <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <PieChart className="h-6 w-6" aria-hidden="true" />
                    </div>
                    Advanced Analytics
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                    <p className="flex-auto">Beautiful, interactive charts give you deep insights into your spending habits. Identify trends and optimize your budget.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                    <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Shield className="h-6 w-6" aria-hidden="true" />
                    </div>
                    Bank-Grade Security
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                    <p className="flex-auto">Your financial data is encrypted and securely stored. We prioritize your privacy above everything else.</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
