"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Certifications() {
  const certsList = [
    {
      title: "AWS Certified Data Engineer - Associate",
      issuer: "Amazon Web Services (AWS)",
      status: "Completed",
      date: "Jun 2025",
      image: "/aws-data-engineer-associate.png",
      color: "border-blue-300 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/10",
      textColor: "text-blue-700 dark:text-blue-400",
    },
    {
      title: "Databricks Certified Associate Developer for Apache Spark",
      issuer: "Databricks",
      status: "Completed",
      date: "Dec 2024",
      image: "/databricks-spark-developer.png",
      color: "border-amber-300 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/10",
      textColor: "text-amber-700 dark:text-amber-400",
    },
    {
      title: "Python for Data Engineering",
      issuer: "Coursera",
      status: "Completed",
      date: "Jul 2024",
      image: "/coursera-python.png",
      color: "border-sky-300 dark:border-sky-900 bg-sky-50/50 dark:bg-sky-950/10",
      textColor: "text-accentBlue dark:text-accentBlue/90",
    },
  ];

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Licenses & <span className="text-accentBlue dark:text-accentTeal">Certifications</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certsList.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl border-2 ${cert.color} flex flex-col justify-between h-full hover:shadow-lg transition-all duration-200`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="relative w-16 h-16 bg-white dark:bg-darkSurface rounded-xl shadow-sm border border-slate-200/20 dark:border-slate-800/20 flex items-center justify-center p-1.5 overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={64}
                      height={64}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${cert.status === "Completed"
                      ? "bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400"
                      : "bg-orange-100 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400"
                    }`}>
                    {cert.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2">
                  {cert.title}
                </h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/20 dark:border-slate-800/20 flex justify-between items-center text-xs text-slate-400">
                <span>Date:</span>
                <span className="font-semibold text-slate-600 dark:text-slate-300">{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
