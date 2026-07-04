"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Database, Disc, ShieldCheck, Star, LineChart, Cpu, Info } from "lucide-react";

export default function ArchitectureShowcase() {
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  const stages = [
    {
      id: 0,
      name: "Raw Sources",
      icon: <Database className="h-6 w-6" />,
      color: "text-slate-500 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-darkBg",
      badgeColor: "bg-slate-500/10 text-slate-500",
      caption: "Unstructured, streaming, or batch raw data ingestion.",
      details: {
        format: "JSON, CSV, Parquet, Kafka Streams",
        operations: "Kafka Topics, AWS S3 buckets, API poll triggers, CDC updates",
        purpose: "Collect upstream data from production DBs, weblogs, and third-party feeds without mutating or delaying operations.",
      },
    },
    {
      id: 1,
      name: "Bronze Layer",
      icon: <Disc className="h-6 w-6" />,
      color: "text-amber-600 border-amber-300 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/15",
      badgeColor: "bg-amber-600/10 text-amber-600 dark:text-amber-400",
      caption: "Appends raw data exactly as-is with historical retention.",
      details: {
        format: "Delta Lake (Parquet-backed)",
        operations: "Append-only, Schema enforcement, Raw logs preservation",
        purpose: "Serves as the raw historical ledger. Allows replayability of downstream pipelines in case of bug fixes or schema updates.",
      },
    },
    {
      id: 2,
      name: "Silver Layer",
      icon: <ShieldCheck className="h-6 w-6" />,
      color: "text-emerald-600 border-emerald-300 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/15",
      badgeColor: "bg-emerald-600/10 text-emerald-600 dark:text-emerald-400",
      caption: "Enforces schema constraints, deduplicates, and filters errors.",
      details: {
        format: "Delta Lake (ACID compliant)",
        operations: "De-duplication, Spark SQL constraints, Data cleansing, SCD Type 2 tracking",
        purpose: "Cleaned, conformed, and queryable table format. Contains enterprise-wide consistent entities for cross-analysis.",
      },
    },
    {
      id: 3,
      name: "Gold Layer",
      icon: <Star className="h-6 w-6" />,
      color: "text-accentBlue border-accentBlue/30 bg-sky-50 dark:bg-sky-950/15",
      badgeColor: "bg-accentBlue/10 text-accentBlue dark:text-accentBlue/90",
      caption: "Calculates stars, aggregates, and analytics-ready summaries.",
      details: {
        format: "Delta Lake / Star Schema",
        operations: "Z-ORDER optimize, Broadcast Joins, Aggregate Views",
        purpose: "Fully aggregated tables ready for presentation layer. High performance queries for specific business units.",
      },
    },
    {
      id: 4,
      name: "Consumption",
      icon: <LineChart className="h-6 w-6" />,
      color: "text-accentTeal border-accentTeal/30 bg-teal-50 dark:bg-teal-950/15",
      badgeColor: "bg-accentTeal/10 text-accentTeal",
      caption: "Direct consumption for BI tools, dashboards, and ML training.",
      details: {
        format: "BI tools (Tableau, PowerBI), Jupyter, ML models",
        operations: "Ad-hoc SQL, feature stores, direct JDBC/ODBC query connections",
        purpose: "Drives business reporting, predictive forecasting, training ML models, and corporate operational analytics.",
      },
    },
  ];

  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-darkSurface transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Architecture <span className="text-accentBlue dark:text-accentTeal">Showcase</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 text-sm">
            Interactive representation of the Medallion Architecture (Bronze-Silver-Gold) pipelines I build for data governance and query performance.
          </p>
        </div>

        {/* Diagram Area */}
        <div className="p-8 md:p-12 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-darkBg shadow-inner overflow-hidden">
          
          {/* Timeline Nodes */}
          <div className="flex flex-col lg:flex-row items-center justify-between lg:space-x-4 space-y-12 lg:space-y-0 relative">
            
            {/* Animated data stream background line for desktop */}
            <div className="hidden lg:block absolute left-8 right-8 top-12 h-1.5 bg-slate-200 dark:bg-slate-850 z-0">
              <motion.div
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-1/3 h-full bg-gradient-to-r from-transparent via-accentBlue/60 to-transparent"
              />
            </div>

            {stages.map((stage, idx) => (
              <React.Fragment key={stage.id}>
                {/* Stage Node */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedStage(selectedStage === idx ? null : idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedStage(selectedStage === idx ? null : idx);
                    }
                  }}
                  aria-expanded={selectedStage === idx}
                  aria-label={`View specs for ${stage.name}`}
                  className={`relative z-10 flex flex-col items-center w-full lg:w-48 text-center p-5 rounded-2xl border-2 ${stage.color} hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accentBlue dark:focus:ring-accentTeal`}
                >
                  <div className="mb-3 p-3 rounded-full bg-white dark:bg-darkSurface shadow-md border border-slate-200/30 dark:border-slate-800/30">
                    {stage.icon}
                  </div>
                  
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                    {stage.name}
                  </h3>

                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {stage.caption}
                  </p>

                  <div className="mt-3 inline-flex items-center space-x-1 text-[10px] font-bold text-accentBlue dark:text-accentTeal hover:underline">
                    <Info className="h-3 w-3" />
                    <span>{selectedStage === idx ? "Hide Details" : "View Specs"}</span>
                  </div>
                </motion.button>

                {/* Arrow connectors for desktop */}
                {idx < stages.length - 1 && (
                  <div className="hidden lg:flex items-center text-slate-300 dark:text-slate-700 z-10">
                    <ArrowRight className="h-6 w-6 animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Details Panel */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              {selectedStage !== null ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl border border-slate-250 dark:border-slate-800 bg-white dark:bg-darkSurface shadow-xl"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-darkBg">
                      {stages[selectedStage].icon}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {stages[selectedStage].name} Specification
                    </h4>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${stages[selectedStage].badgeColor}`}>
                      Layer {selectedStage}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-darkBg/60 border border-slate-100 dark:border-slate-800">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                        Format / Technology
                      </h5>
                      <p className="text-slate-600 dark:text-slate-400 font-mono text-xs">
                        {stages[selectedStage].details.format}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-darkBg/60 border border-slate-100 dark:border-slate-800">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                        Pipeline Operations
                      </h5>
                      <p className="text-slate-600 dark:text-slate-400 text-xs">
                        {stages[selectedStage].details.operations}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-darkBg/60 border border-slate-100 dark:border-slate-800">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                        Architectural Purpose
                      </h5>
                      <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                        {stages[selectedStage].details.purpose}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center p-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 dark:text-slate-500 text-sm">
                  Click on any stage above to inspect schema formats, processing techniques, and table configurations.
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
