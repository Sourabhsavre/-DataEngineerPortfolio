"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("All fields are required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // Dynamic Formspree submission or mailto fallback
    const formspreeKey = process.env.NEXT_PUBLIC_FORMSPREE_KEY || "xvgopkno";
    const formspreeEndpoint = `https://formspree.io/f/${formspreeKey}`;

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        // Fallback to mailto on API failure / unconfigured endpoints
        triggerMailtoFallback();
      }
    } catch (err) {
      triggerMailtoFallback();
    }
  };

  const triggerMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:sourabhsavre8435@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
    
    setStatus("success");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Get in <span className="text-accentBlue dark:text-accentTeal">Touch</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-accentBlue dark:bg-accentTeal rounded-full mx-auto md:mx-0" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 text-sm">
            Have a question or want to discuss scaling a data pipeline? Drop me a message below or contact me directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                {/* Email */}
                <a
                  href="mailto:sourabhsavre8435@gmail.com"
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-darkSurface hover:border-accentBlue/30 dark:hover:border-accentTeal/30 hover:shadow-md transition-all duration-200 group"
                >
                  <span className="p-3 bg-accentBlue/10 text-accentBlue dark:text-accentTeal rounded-xl group-hover:scale-110 transition-transform">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-450 uppercase tracking-wider">Email Address</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-250">sourabhsavre8435@gmail.com</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+918435322996"
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-darkSurface hover:border-accentBlue/30 dark:hover:border-accentTeal/30 hover:shadow-md transition-all duration-200 group"
                >
                  <span className="p-3 bg-accentTeal/10 text-accentTeal rounded-xl group-hover:scale-110 transition-transform">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-450 uppercase tracking-wider">Phone Number</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-250">+91 84353 22996</p>
                  </div>
                </a>

                {/* Location */}
                <div
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-darkSurface"
                >
                  <span className="p-3 bg-accentBlue/10 text-accentBlue dark:text-accentTeal rounded-xl">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-455 uppercase tracking-wider">Location</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-250">Indore, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-darkBg border border-slate-200/50 dark:border-slate-850">
              <p className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Notice</p>
              <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
                If the automated form API fails due to system blocks, the submission defaults back to opening your local mail client.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-darkSurface shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="name" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={status === "loading"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-darkBg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accentBlue dark:focus:ring-accentTeal transition-all duration-200 disabled:opacity-60"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="email" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    disabled={status === "loading"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-darkBg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accentBlue dark:focus:ring-accentTeal transition-all duration-200 disabled:opacity-60"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="message" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Details about your team or project..."
                    disabled={status === "loading"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-darkBg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accentBlue dark:focus:ring-accentTeal transition-all duration-200 disabled:opacity-60 resize-none"
                  />
                </div>

                {/* Notification banners */}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200/50 dark:border-red-900/50 text-sm"
                  >
                    <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 p-3.5 rounded-xl bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border border-green-200/50 dark:border-green-900/50 text-sm"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 flex-shrink-0" />
                    <span>Message sent successfully! Thank you.</span>
                  </motion.div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-accentBlue text-white hover:bg-accentBlue/90 rounded-xl text-base font-semibold shadow-lg shadow-accentBlue/20 hover:shadow-xl transition-all duration-200 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
