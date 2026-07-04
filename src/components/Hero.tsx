"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowRight, Download, FileText } from "lucide-react";

export default function Hero() {
  const roles = ["Data Engineer", "PySpark Developer", "Cloud Data Engineer", "ETL Architect"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullRole = roles[currentRoleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayedRole(currentFullRole.substring(0, displayedRole.length + 1));
        if (displayedRole === currentFullRole) {
          timer = setTimeout(() => setIsDeleting(true), 2000); // Wait before starting delete
        } else {
          timer = setTimeout(handleTyping, 100);
        }
      } else {
        setDisplayedRole(currentFullRole.substring(0, displayedRole.length - 1));
        if (displayedRole === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          timer = setTimeout(handleTyping, 50);
        }
      }
    };

    timer = setTimeout(handleTyping, isDeleting ? 50 : 150);
    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      
      {/* Background Grid & Decorative Blur Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle grid layout */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-100/50 via-transparent to-transparent dark:from-darkSurface/50 dark:via-transparent dark:to-transparent" />
        <div 
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" 
        />
        
        {/* Glowing Orbs */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-accentTeal/10 dark:bg-accentTeal/5 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accentBlue/10 dark:bg-accentBlue/5 blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side Column: Copy & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-accentBlue/20 bg-accentBlue/5 dark:bg-accentBlue/10 text-accentBlue dark:text-accentBlue/90 w-fit text-sm font-semibold"
          >
            <span className="w-2 h-2 rounded-full bg-accentBlue animate-pulse" />
            <span>Available for New Roles</span>
          </motion.div>

          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-accentBlue to-accentTeal bg-clip-text text-transparent">
                Sourabh Savre
              </span>
            </motion.h1>

            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-300 h-10 flex items-center"
            >
              <span>I build robust&nbsp;</span>
              <span className="text-accentBlue dark:text-accentTeal border-r-2 border-accentBlue dark:border-accentTeal pr-1 animate-pulse">
                {displayedRole}
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed"
          >
            Hands-on Data Engineer with experience building scalable ETL pipelines, orchestrating workflows with Airflow/Delta Live Tables, and implementing high-efficiency Medallion architectures in cloud environments.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-accentBlue text-white hover:bg-accentBlue/90 rounded-xl text-base font-semibold transition-all duration-200 shadow-lg shadow-accentBlue/25 hover:translate-y-[-1px]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center space-x-2 px-6 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-darkSurface text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-base font-semibold transition-all duration-200 hover:translate-y-[-1px]"
            >
              <span>Contact Me</span>
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center space-x-2 px-6 py-3 border border-accentBlue/30 hover:border-accentBlue text-accentBlue hover:bg-accentBlue/5 rounded-xl text-base font-semibold transition-all duration-200 hover:translate-y-[-1px]"
            >
              <Download className="h-5 w-5" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Icons & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center space-x-6 pt-4"
          >
            <a
              href="https://github.com/sourabhsavre"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal hover:scale-110 transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com/in/sourabhsavre"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal hover:scale-110 transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:sourabhsavre8435@gmail.com"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal hover:scale-110 transition-all duration-200"
              aria-label="Email Address"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a
              href="tel:+918435322996"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal hover:scale-110 transition-all duration-200"
              aria-label="Phone Number"
            >
              <Phone className="h-6 w-6" />
            </a>
          </motion.div>
        </div>

        {/* Right Side Column: Technical Visual Diagram of a Data Pipeline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 hidden lg:flex justify-center"
        >
          <div className="relative w-full max-w-[400px] aspect-square rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-darkSurface/50 backdrop-blur-sm p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Visual illustration of database rows, pipelines, and aggregations */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/50 dark:border-slate-800/50">
              <span className="text-xs font-mono text-slate-400">DATA_FLOW_MONITOR.log</span>
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              </div>
            </div>

            <div className="flex-1 py-6 flex flex-col justify-center space-y-6 font-mono text-xs text-slate-500 dark:text-slate-400">
              <div className="space-y-1">
                <p className="text-accentBlue">&gt; SparkSession.builder.getOrCreate()</p>
                <p className="text-slate-400 dark:text-slate-500">Spark Session Initialized. Executor Nodes active.</p>
              </div>

              <div className="p-3 bg-slate-100 dark:bg-darkBg rounded-lg border border-slate-200/50 dark:border-slate-800/50">
                <div className="flex items-center justify-between text-accentTeal mb-1">
                  <span>Stream Ingest (Kafka)</span>
                  <span className="animate-pulse">Active</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: ["0%", "85%", "60%", "100%", "0%"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="bg-accentTeal h-full"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-100 dark:bg-darkBg rounded-lg border border-slate-200/50 dark:border-slate-800/50">
                <div className="flex items-center justify-between text-accentBlue mb-1">
                  <span>ETL Transform (PySpark)</span>
                  <span>Z-ORDER Optimize</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: ["0%", "40%", "90%", "75%", "0%"] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 1 }}
                    className="bg-accentBlue h-full"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-slate-400 dark:text-slate-500">Writing to Delta Lake (ACID: OK)...</p>
                <p className="text-accentTeal">SUCCESS: Gold table partition updated (+140k rows)</p>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-200/50 dark:border-slate-800/50 text-[10px] font-mono text-slate-400">
              <span>LATENCY: 124ms</span>
              <span>COMPRESSION: Snappy (3.4x)</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
