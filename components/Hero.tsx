"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6">
            Building<br/>Intelligent<br/>Digital Systems
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-md">
            We engineer high-performance AI applications, SaaS platforms, and enterprise Next.js websites.
          </p>
          <div className="flex gap-4">
            <Link href="/contact" className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform">
              Start Your Project
            </Link>
            <Link href="/work" className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition-colors">
              View Work
            </Link>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] w-full hidden md:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute inset-10 border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-20 border border-white/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
        </motion.div>
      </div>
    </section>
  );
}