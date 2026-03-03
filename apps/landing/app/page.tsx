"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { HowItWorks } from "@/components/HowItWorks";
import { Modes } from "@/components/Modes";
import { TechCredibility } from "@/components/TechCredibility";
import { Features } from "@/components/Features";
import { CloudVsEdge } from "@/components/CloudVsEdge";
import { DemoBlock } from "@/components/DemoBlock";
import { FAQ } from "@/components/FAQ";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Modes />
      <TechCredibility />
      <Features />
      <CloudVsEdge />
      <DemoBlock />
      <FAQ />
      <LeadForm />
      <Footer />
    </main>
  );
}
