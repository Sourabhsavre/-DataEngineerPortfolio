"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "Smallest.ai",
      role: "Data Engineer",
      period: "Sep 2025 – Present",
      location: "Remote / Bengaluru, India",
      tags: ["PySpark", "Apache Spark", "Databricks", "Delta Lake", "Delta Live Tables (DLT)", "Apache Airflow"],
      bullets: [
        "Designed and developed scalable ETL pipelines using PySpark and Apache Spark to process large-scale datasets efficiently.",
        "Built and maintained data pipelines on Databricks leveraging Delta Lake for reliable, ACID-compliant data storage and processing.",
        "Implemented Medallion Architecture (Bronze-Silver-Gold layers) to ensure clean, structured, analytics-ready data.",
        "Orchestrated data workflows using Delta Live Tables (DLT) and Apache Airflow for automated, fault-tolerant pipeline execution.",
        "Collaborated with data scientists and analysts to deliver high-quality datasets for ML model training and business reporting.",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  const bulletVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-darkSurface transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Work <span className="text-accentBlue dark:text-accentTeal">Experience</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
        </div>

        {/* Timeline container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12"
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} variants={itemVariants} className="relative">
              
              {/* Timeline dot */}
              <span className="absolute -left-[45px] md:-left-[53px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-accentBlue dark:bg-accentTeal text-white ring-8 ring-white dark:ring-darkSurface shadow-md shadow-accentBlue/25">
                <Briefcase className="h-4 w-4" />
              </span>

              {/* Header card info */}
              <div className="mb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-accentBlue/10 dark:bg-accentTeal/10 text-accentBlue dark:text-accentTeal border border-accentBlue/20 dark:border-accentTeal/20">
                    Active Role
                  </span>
                </div>
                
                <h4 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mt-1">
                  {exp.company}
                </h4>

                <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center space-x-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <MapPin className="h-4 w-4" />
                    <span>{exp.location}</span>
                  </span>
                </div>
              </div>

              {/* Technologies Tag Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {exp.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-darkBg text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Job bullets list */}
              <ul className="space-y-3.5">
                {exp.bullets.map((bullet, bIdx) => (
                  <motion.li
                    key={bIdx}
                    variants={bulletVariants}
                    className="flex items-start space-x-3 text-slate-700 dark:text-slate-300 text-sm leading-relaxed"
                  >
                    <span className="flex-shrink-0 mt-0.5 text-accentBlue dark:text-accentTeal">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
