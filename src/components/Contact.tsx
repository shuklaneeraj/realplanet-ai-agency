"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Calendar, Search, FileCode2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mvzykyld", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[var(--background)] border-t border-[var(--border-color)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--heading-color)] mb-6 tracking-tight"
            >
              Ready to reclaim your time?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-[var(--foreground)]"
            >
              Let's build a custom plan. Tell us a bit about your business and book your free strategy call below.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* What happens next? Section */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-10"
            >
              <div>
                <h3 className="text-2xl font-bold text-[var(--heading-color)] mb-8">What happens next?</h3>
                
                <div className="space-y-8">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-blue-50 dark:bg-blue-900/30 text-[var(--primary)] flex items-center justify-center font-bold">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--heading-color)] mb-1">1. Schedule your free audit</h4>
                      <p className="text-[var(--foreground)] text-sm leading-relaxed">Choose a time that works for you. No pressure, no hard sell. Just a conversation about your bottlenecks.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-5">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-blue-50 dark:bg-blue-900/30 text-[var(--primary)] flex items-center justify-center font-bold">
                      <Search size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--heading-color)] mb-1">2. We analyze your workflows</h4>
                      <p className="text-[var(--foreground)] text-sm leading-relaxed">We'll dive deep into your current processes to identify exactly where automation can save you the most time and money.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-5">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-[var(--accent)] flex items-center justify-center font-bold">
                      <FileCode2 size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--heading-color)] mb-1">3. You get a custom plan</h4>
                      <p className="text-[var(--foreground)] text-sm leading-relaxed">We present a step-by-step roadmap for implementation, complete with expected ROI metrics and timelines.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)]">
                <p className="text-sm text-[var(--foreground)] italic mb-4">
                  "The strategy call alone gave us 3 ideas we implemented the next day. The actual automation build was just the cherry on top."
                </p>
                <div className="flex items-center gap-3">
                  <img src="https://ui-avatars.com/api/?name=David+R&background=000&color=fff" alt="Client" className="w-8 h-8 rounded-full" />
                  <div className="text-xs">
                    <p className="font-bold text-[var(--heading-color)]">David R.</p>
                    <p className="text-[var(--foreground)]">Agency Owner</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7 bg-[var(--card-bg)] rounded-[32px] border border-[var(--border-color)] shadow-xl overflow-hidden p-8 sm:p-12 relative"
            >
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-[var(--accent)] mb-6">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--heading-color)] mb-4">
                    Request Received!
                  </h3>
                  <p className="text-[var(--foreground)] mb-10">
                    Pick a time that works best below. We'll discuss your specific needs and create a custom plan.
                  </p>
                  
                  <div className="w-full h-[700px] rounded-xl overflow-hidden border border-[var(--border-color)] bg-white shadow-inner">
                    <iframe 
                      src="https://calendly.com/neerajshukla" 
                      width="100%" 
                      height="100%" 
                      frameBorder="0"
                      title="Schedule a time with us"
                    ></iframe>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  {status === "error" && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3"
                    >
                      <AlertCircle className="text-red-500 mt-0.5" size={20} />
                      <p className="text-sm text-red-600 dark:text-red-400">
                        Oops! There was a problem submitting your form. Please try again.
                      </p>
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-[var(--heading-color)] mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:shadow-[0_0_15px_rgba(0,102,204,0.15)] outline-none transition-all duration-300"
                        placeholder="e.g., Jane Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[var(--heading-color)] mb-2">
                        Work Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:shadow-[0_0_15px_rgba(0,102,204,0.15)] outline-none transition-all duration-300"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-[var(--heading-color)] mb-2">
                      Company Name / Industry
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      required
                      className="w-full px-4 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:shadow-[0_0_15px_rgba(0,102,204,0.15)] outline-none transition-all duration-300"
                      placeholder="e.g., Coaching, E-commerce, Agency"
                    />
                  </div>

                  <div>
                    <label htmlFor="painpoint" className="block text-sm font-semibold text-[var(--heading-color)] mb-2">
                      Where are you losing the most time?
                    </label>
                    <select
                      name="painpoint"
                      id="painpoint"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:shadow-[0_0_15px_rgba(0,102,204,0.15)] outline-none transition-all duration-300 appearance-none"
                    >
                      <option value="" disabled>Select your biggest bottleneck...</option>
                      <option value="Email">Email Management & Inbox Triage</option>
                      <option value="Social">Social Media Content & Scheduling</option>
                      <option value="Leads">Lead Research & Qualification</option>
                      <option value="Processes">Internal Processes & Data Entry</option>
                      <option value="Other">Other / Unsure</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[var(--heading-color)] mb-2">
                      Anything else we should know? <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:shadow-[0_0_15px_rgba(0,102,204,0.15)] outline-none transition-all duration-300 resize-none"
                      placeholder="Tell us a little more about your current tech stack..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full inline-flex justify-center items-center px-8 py-4 text-base font-bold rounded-xl text-white bg-gradient-to-r from-[var(--primary)] to-blue-500 hover:to-[var(--accent)] transition-all duration-500 shadow-lg hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="animate-spin mr-2" size={20} />
                        Processing...
                      </>
                    ) : (
                      "Continue to Booking Calendar"
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
