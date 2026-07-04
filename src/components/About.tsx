"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Cpu, HardDrive, ShieldCheck } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-darkSurface transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            About <span className="text-accentBlue dark:text-accentTeal">Me</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Bio Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p 
              variants={itemVariants} 
              className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
            >
              I am a results-oriented Data Engineer who loves turning massive volumes of raw, unstructured data into clean, highly-optimized pipelines. My engineering journey is centered around designing automated architectures that handle high-velocity datasets without breaking.
            </motion.p>

            <motion.p 
              variants={itemVariants} 
              className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
            >
              Having built end-to-end data systems at scale, I specialize in leveraging PySpark, Databricks, and modern cloud infrastructures to deliver analytics-ready datasets. I approach data engineering not just as a support system, but as a critical driver for business analytics and machine learning applications.
            </motion.p>

            {/* Philosophy Box */}
            <motion.div 
              variants={itemVariants}
              className="p-6 rounded-2xl border-l-4 border-accentBlue dark:border-accentTeal bg-slate-50 dark:bg-darkBg text-slate-800 dark:text-slate-200 shadow-sm"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accentBlue dark:text-accentTeal mb-2">
                Data Engineering Philosophy
              </h3>
              <p className="text-base italic leading-relaxed">
                "A great data pipeline is invisible—it must be modular, idempotent, and self-healing. I build with the conviction that data quality is absolute, latency should be minimized proactively, and infrastructure must scale dynamically with business needs."
              </p>
            </motion.div>
          </div>

          {/* Cards Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-darkBg/50 flex flex-col space-y-3"
            >
              <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl w-fit">
                <Database className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white">Robust Pipelines</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Fault-tolerant ETL workflows built using Airflow and Spark Streaming.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-darkBg/50 flex flex-col space-y-3"
            >
              <div className="p-3 bg-accentTeal/10 text-accentTeal rounded-xl w-fit">
                <Cpu className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white">Optimized Compute</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Performance tuning via partition pruning, broadcasting, and Z-Ordering.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-darkBg/50 flex flex-col space-y-3"
            >
              <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl w-fit">
                <HardDrive className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white">Modern Storage</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Delta Lake architectures enforcing ACID transactions and schema compliance.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-darkBg/50 flex flex-col space-y-3"
            >
              <div className="p-3 bg-accentTeal/10 text-accentTeal rounded-xl w-fit">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white">Data Quality</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                SCD Type 2 schemas and comprehensive validation tests.
              </p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
