"use client";

import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Quote } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    client: {
      name: "Sarah Jenkins",
      role: "Founder, GrowthMark Agency",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0066cc&color=fff"
    },
    industry: "Digital Marketing",
    timeline: "Implemented in 14 days",
    problem: "The team spent 15 hours/week manually handling email and social media scheduling, severely limiting client capacity and stunting agency growth.",
    solution: "We deployed a robust email automation system combined with intelligent, cross-platform social media scheduling workflows tailored to their ICP.",
    metric: "12 hours saved weekly",
    metricSubtitle: "Response time dropped from 6 hours to 15 minutes",
    quote: "This automation system completely changed how we operate. We launched 3 new client projects in the first month alone because we finally had the bandwidth.",
  },
  {
    id: 2,
    client: {
      name: "Tom Reynolds",
      role: "Managing Partner, Reynolds Realty",
      avatar: "https://ui-avatars.com/api/?name=Tom+Reynolds&background=10b981&color=fff"
    },
    industry: "Real Estate",
    timeline: "Implemented in 21 days",
    problem: "Generating 50+ leads per week, but over 70% fell through the cracks due to an inconsistent, manual follow-up system that relied on sticky notes.",
    solution: "Deployed AI-driven lead research coupled with automated, highly personalized follow-up sequences across SMS and Email.",
    metric: "40% more closed deals",
    metricSubtitle: "An additional 15 sales per month, completely hands-free",
    quote: "I used to wake up stressed about leads I forgot to call. Now, the system warms them up, and I only step in when they're ready to buy.",
  },
  {
    id: 3,
    client: {
      name: "Emma Chen",
      role: "Head of Support, CloudSync SaaS",
      avatar: "https://ui-avatars.com/api/?name=Emma+Chen&background=111827&color=fff"
    },
    industry: "B2B SaaS",
    timeline: "Implemented in 7 days",
    problem: "Customer support tickets required 4 hours/day of manual triage, delaying critical technical responses and hurting customer satisfaction scores.",
    solution: "Integrated an AI ticket classification engine and an intelligent auto-response system to instantly resolve tier-1 technical queries.",
    metric: "95% response time < 5 min",
    metricSubtitle: "Saved 3 hours of manual triage daily",
    quote: "Our CSAT scores skyrocketed to 98%. The AI handles the repetitive questions, letting our engineers focus on the complex, high-value issues.",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 lg:py-32 bg-[var(--background)] border-t border-[var(--border-color)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--heading-color)] mb-6 tracking-tight"
          >
            Don't just take our word for it
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg lg:text-xl text-[var(--foreground)]"
          >
            See how our tailored automation systems have completely transformed operations and driven immediate growth for our clients.
          </motion.p>
        </div>

        <div className="space-y-24 lg:space-y-32">
          {caseStudies.map((study, index) => (
            <div 
              key={study.id} 
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
            >
              {/* Image / Stats Side */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 !== 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="w-full lg:w-5/12 relative"
              >
                <div className="relative z-10 bg-[var(--card-bg)] rounded-[24px] p-8 border border-[var(--border-color)] shadow-xl h-full flex flex-col justify-between overflow-hidden group hover:shadow-2xl transition-all duration-500">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)] opacity-[0.03] rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-110"></div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider bg-[var(--background)] border border-[var(--border-color)] text-[var(--foreground)] px-3 py-1.5 rounded-full shadow-sm">
                        {study.industry}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">{study.timeline}</span>
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                      <img src={study.client.avatar} alt={study.client.name} className="w-14 h-14 rounded-full border-2 border-[var(--border-color)] shadow-sm" />
                      <div>
                        <h4 className="font-bold text-[var(--heading-color)] text-lg">{study.client.name}</h4>
                        <p className="text-sm text-[var(--foreground)]">{study.client.role}</p>
                      </div>
                    </div>

                    <div className="relative mb-6">
                      <Quote className="absolute -top-3 -left-2 text-[var(--border-color)] opacity-50 w-8 h-8 -z-10" />
                      <p className="text-[var(--heading-color)] font-medium italic relative z-10 leading-relaxed">
                        "{study.quote}"
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
                    <h5 className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2 flex items-center gap-2">
                      <TrendingUp size={14} /> The Result
                    </h5>
                    <div className="text-3xl font-black text-[var(--heading-color)] tracking-tight mb-1">
                      {study.metric}
                    </div>
                    <div className="text-sm text-[var(--foreground)] font-medium">
                      {study.metricSubtitle}
                    </div>
                  </div>
                </div>
                
                {/* Decorative blob behind */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-[var(--primary)]/10 to-[var(--accent)]/10 rounded-[32px] blur-xl -z-10 opacity-50"></div>
              </motion.div>

              {/* Story Side */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full lg:w-7/12"
              >
                <div className="space-y-8">
                  <div>
                    <h3 className="text-sm font-bold text-red-500 dark:text-red-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <span className="w-6 h-[1px] bg-red-500 dark:bg-red-400"></span> The Challenge
                    </h3>
                    <p className="text-lg text-[var(--foreground)] leading-relaxed">
                      {study.problem}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-bold text-[var(--primary)] uppercase tracking-widest mb-3 flex items-center gap-2">
                      <span className="w-6 h-[1px] bg-[var(--primary)]"></span> The Solution
                    </h3>
                    <p className="text-lg text-[var(--foreground)] leading-relaxed">
                      {study.solution}
                    </p>
                  </div>

                  <div className="pt-6">
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3 text-[var(--heading-color)] font-medium">
                        <CheckCircle2 size={20} className="text-[var(--accent)]" /> Tailored workflow mapping
                      </li>
                      <li className="flex items-center gap-3 text-[var(--heading-color)] font-medium">
                        <CheckCircle2 size={20} className="text-[var(--accent)]" /> Seamless tool integration
                      </li>
                      <li className="flex items-center gap-3 text-[var(--heading-color)] font-medium">
                        <CheckCircle2 size={20} className="text-[var(--accent)]" /> Comprehensive team handover
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
