"use client";

import { motion } from "framer-motion";
import {
  Car,
  Route,
  Building2,
  ShieldCheck,
  Users,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Fleet Management",
    icon: Car,
  },
  {
    title: "Route Optimization",
    icon: Route,
  },
  {
    title: "Multi Company",
    icon: Building2,
  },
  {
    title: "Employee Safety",
    icon: ShieldCheck,
  },
  {
    title: "Employee Management",
    icon: Users,
  },
  {
    title: "Analytics",
    icon: BarChart3,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">

      {/* Navbar */}

      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-black">
            RideSphere
          </h1>

          <button className="gradient px-6 py-3 rounded-xl font-semibold">
            Request Demo
          </button>
        </div>
      </nav>

      {/* Hero */}

      <section className="pt-40 pb-32 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black leading-tight"
          >
            Corporate
            <br />
            Commute
            <span className="block text-cyan-400">
              Reimagined
            </span>
          </motion.h1>

          <p className="mt-8 text-xl text-slate-400 max-w-3xl mx-auto">
            Enterprise-grade transportation platform for
            managing employees, routes, fleets and daily
            corporate commute operations.
          </p>

          <div className="mt-12 flex justify-center gap-4 flex-wrap">
            <button className="gradient px-8 py-4 rounded-2xl font-bold">
              Schedule Demo
            </button>

            <button className="glass px-8 py-4 rounded-2xl">
              Learn More
            </button>
          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">

          {[
            "5000+ Employees",
            "100+ Companies",
            "1000+ Trips",
            "99.9% Uptime",
          ].map((item) => (
            <div
              key={item}
              className="glass p-8 rounded-3xl text-center"
            >
              {item}
            </div>
          ))}

        </div>
      </section>

      {/* Features */}

      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Everything You Need
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="glass rounded-3xl p-8 hover:-translate-y-2 transition"
                >
                  <Icon size={42} />

                  <h3 className="text-2xl font-bold mt-5">
                    {feature.title}
                  </h3>
                </div>
              );
            })}
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="px-6 py-32">

        <div className="max-w-5xl mx-auto glass p-16 rounded-[40px] text-center">

          <h2 className="text-5xl font-black">
            Ready To Transform
            Corporate Mobility?
          </h2>

          <p className="mt-6 text-slate-400">
            Smarter transportation management for modern enterprises.
          </p>

          <button className="gradient mt-10 px-10 py-4 rounded-2xl font-bold">
            Get Started
          </button>

        </div>

      </section>

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 RideSphere
      </footer>

    </main>
  );
}