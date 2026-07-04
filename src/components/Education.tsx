"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";

export default function Education() {
  const educationDetails = {
    institution: "Indore Institute of Science and Technology",
    degree: "B.Tech, Computer Science and Engineering",
    period: "2023 – 2027",
    location: "Indore, India",
    courses: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Object-Oriented Programming (OOP)",
      "Operating Systems & Networks",
    ],
  };

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-darkSurface transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-darkBg shadow-md hover:shadow-lg transition-all duration-200"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-200/60 dark:border-slate-800/80">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-accentBlue/10 text-accentBlue dark:text-accentTeal rounded-2xl">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  {educationDetails.degree}
                </h3>
                <h4 className="text-base font-semibold text-slate-600 dark:text-slate-400 mt-1">
                  {educationDetails.institution}
                </h4>
              </div>
            </div>

            <div className="flex flex-col text-sm text-slate-500 dark:text-slate-400 md:items-end">
              <span className="flex items-center space-x-1.5 font-semibold">
                <Calendar className="h-4 w-4" />
                <span>{educationDetails.period}</span>
              </span>
              <span className="flex items-center space-x-1.5 mt-1">
                <MapPin className="h-4 w-4" />
                <span>{educationDetails.location}</span>
              </span>
            </div>
          </div>

          {/* Key Coursework */}
          <div className="pt-6">
            <h5 className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-350 mb-4">
              <BookOpen className="h-4 w-4 text-accentBlue dark:text-accentTeal" />
              <span>Key Focus & Coursework</span>
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {educationDetails.courses.map((course, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-2.5 px-4 py-2 rounded-xl bg-white dark:bg-darkSurface border border-slate-200/40 dark:border-slate-800/40 text-slate-700 dark:text-slate-350 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accentBlue dark:bg-accentTeal" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
