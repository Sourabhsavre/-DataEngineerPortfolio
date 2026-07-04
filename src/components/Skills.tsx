"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Cloud, GitBranch, Terminal, Layout } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 className="h-6 w-6 text-accentBlue" />,
      skills: ["Python", "SQL", "Scala (Basics)"],
    },
    {
      title: "Big Data",
      icon: <Database className="h-6 w-6 text-accentTeal" />,
      skills: ["PySpark", "Apache Spark", "Delta Lake", "Databricks"],
    },
    {
      title: "Cloud Platforms",
      icon: <Cloud className="h-6 w-6 text-accentBlue" />,
      skills: [
        "AWS (S3, Glue, EMR)",
        "Azure (ADF, Synapse)",
        "GCP (BigQuery, Dataflow)",
      ],
    },
    {
      title: "Data Engineering",
      icon: <GitBranch className="h-6 w-6 text-accentTeal" />,
      skills: ["ETL Pipelines", "Data Modeling", "Data Warehousing", "Apache Airflow"],
    },
    {
      title: "DevOps & Tools",
      icon: <Terminal className="h-6 w-6 text-accentBlue" />,
      skills: ["Docker", "Kubernetes", "Git", "GitHub", "CI/CD"],
    },
    {
      title: "Architecture",
      icon: <Layout className="h-6 w-6 text-accentTeal" />,
      skills: ["Medallion Architecture", "Star Schema", "Snowflake Schema", "SCD Type 2"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Technical <span className="text-accentBlue dark:text-accentTeal">Skills</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 text-sm">
            Core technologies and architectures I use to design, build, and optimize scalable data systems.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-darkSurface shadow-md hover:shadow-lg dark:hover:shadow-black/30 transition-all duration-200"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-darkBg border border-slate-200/30 dark:border-slate-800/30">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50 bg-slate-50 dark:bg-darkBg hover:border-accentBlue/40 dark:hover:border-accentTeal/40 hover:bg-accentBlue/5 dark:hover:bg-accentTeal/5 hover:-translate-y-[1px] transition-all duration-150"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accentBlue dark:bg-accentTeal mr-2" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
