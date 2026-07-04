"use client";

import React from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Architecture", href: "#architecture" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-darkBg transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Logo/Info */}
        <div className="text-center md:text-left">
          <p className="text-lg font-bold bg-gradient-to-r from-accentBlue to-accentTeal bg-clip-text text-transparent">
            &lt;Sourabh.Savre /&gt;
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Data Engineer • Specializing in PySpark & Cloud Infrastructure
          </p>
        </div>

        {/* Middle Side: Quick Navigation */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
          {quickLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-accentBlue dark:hover:text-accentTeal transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Side: Social Media Icons */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/sourabhsavre"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com/in/sourabhsavre"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:sourabhsavre8435@gmail.com"
            className="p-2 text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal transition-colors"
            aria-label="Email Address"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="tel:+918435322996"
            className="p-2 text-slate-400 hover:text-accentBlue dark:hover:text-accentTeal transition-colors"
            aria-label="Phone Number"
          >
            <Phone className="h-5 w-5" />
          </a>
        </div>

      </div>

      {/* Credits / copyright */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-200/20 dark:border-slate-800/50 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Sourabh Savre. All rights reserved.</p>
        <p className="font-mono">
          Built with{" "}
          <span className="text-slate-650 dark:text-slate-350">Next.js 14</span>,{" "}
          <span className="text-slate-655 dark:text-slate-350">TypeScript</span>,{" "}
          <span className="text-slate-655 dark:text-slate-350">Tailwind CSS</span> &{" "}
          <span className="text-slate-655 dark:text-slate-350 font-sans">Framer Motion</span>
        </p>
      </div>
    </footer>
  );
}
