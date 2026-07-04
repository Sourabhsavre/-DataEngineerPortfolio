"use client";

import React from "react";
import { motion as fm } from "framer-motion";
import { Github, AlertCircle, Cpu, TrendingUp, ExternalLink } from "lucide-react";

export default function Projects() {
  const projectsList = [
    {
      title: "Real-Time Data Pipeline",
      period: "Jan 2025 – Apr 2025",
      tech: ["PySpark", "Databricks", "Delta Lake", "AWS S3", "Apache Airflow"],
      problem: "High ingestion latency and lack of transactional guarantees for event-driven streaming datasets, causing delays in analytical reports.",
      approach: "Built a multi-tier streaming pipeline ingesting raw events into a Bronze layer, applying cleanups/validations in Silver, and aggregating business metrics into a Gold layer.",
      impact: "Significantly reduced latency by adopting incremental loads and applying Z-ORDER cluster-key optimization on Delta tables for faster analytical queries.",
      github: "https://github.com/sourabhsavre",
    },
    {
      title: "Cloud Data Warehouse Migration",
      period: "Aug 2024 – Dec 2024",
      tech: ["AWS Glue", "Redshift", "Python", "SQL", "PySpark"],
      problem: "Slow query processing times and costly maintenance of legacy, on-premise database warehouse systems with complex schema transformations.",
      approach: "Migrated the database to AWS Redshift, redesigned schemas as Star Schemas, and implemented SCD Type 2 patterns to track historical changes and automate deduplication.",
      impact: "Reduced query execution times by 40% through partitioning strategies, distribution keys, and broadcast join optimizations in Spark workloads.",
      github: "https://github.com/sourabhsavre",
    },
    {
      title: "Crop Price Predictor",
      period: "Mar 2024 – Jun 2024",
      tech: ["Python", "Pandas", "Scikit-learn", "NumPy", "EDA"],
      problem: "Inability for market players to predict crop price fluctuations due to scattered historic files and high seasonal price variance.",
      approach: "Conducted extensive EDA and feature engineering using Pandas and NumPy, then trained, cross-validated, and optimized multiple machine learning regression models.",
      impact: "Delivered a high-precision forecasting tool, choosing the best-performing regression algorithm to accurately predict future price trends.",
      github: "https://github.com/sourabhsavre",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Featured <span className="text-accentBlue dark:text-accentTeal">Projects</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 text-sm">
            Case studies of pipelines and systems built with an emphasis on scale, performance, and clean design.
          </p>
        </div>

        {/* Project Cards Grid */}
        <fm.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {projectsList.map((project, index) => (
            <fm.div
              key={index}
              variants={cardVariants}
              className="flex flex-col h-full rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-darkSurface shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Header Visual Bar */}
              <div className="h-2 w-full bg-gradient-to-r from-accentBlue to-accentTeal" />

              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  {/* Title and Date */}
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-accentBlue dark:group-hover:text-accentTeal transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono block mb-4">
                    {project.period}
                  </span>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-darkBg text-slate-600 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Case Study Details */}
                  <div className="space-y-4 text-sm">
                    {/* Problem */}
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-xs font-bold text-red-500 uppercase tracking-wider">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>Problem / Context</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                        {project.problem}
                      </p>
                    </div>

                    {/* Approach */}
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-xs font-bold text-accentBlue dark:text-accentTeal uppercase tracking-wider">
                        <Cpu className="h-3.5 w-3.5" />
                        <span>What was built</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                        {project.approach}
                      </p>
                    </div>

                    {/* Impact */}
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-xs font-bold text-green-500 uppercase tracking-wider">
                        <TrendingUp className="h-3.5 w-3.5" />
                        <span>Quantified Impact</span>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed pl-5">
                        {project.impact}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                  
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Case Study
                  </span>
                </div>
              </div>
            </fm.div>
          ))}
        </fm.div>

      </div>
    </section>
  );
}
