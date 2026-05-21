"use client";

import { Mail, Share2, Target, Workflow, Lightbulb, Cpu, ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  {
    id: "email",
    title: "Email Automation",
    description: "Turn 50 daily emails into 3 action items. Automatically.",
    bullets: [
      "Auto-sort 100+ emails daily",
      "Intelligent follow-up sequences",
      "Integration with Gmail, Outlook, HubSpot"
    ],
    roi: "Save 8.5 hours/week",
    icon: Mail,
    popular: true,
  },
  {
    id: "leads",
    title: "Lead Qualification",
    description: "Never let a hot lead go cold while you're sleeping.",
    bullets: [
      "Auto-research prospect backgrounds",
      "Score fit based on your ICP",
      "Draft personalized outreach instantly"
    ],
    roi: "25+ qualified leads/week",
    icon: Target,
    popular: true,
  },
  {
    id: "workflow",
    title: "Process Automation",
    description: "Connect your disjointed apps into one seamless machine.",
    bullets: [
      "Zapier & Make.com workflows",
      "Seamless CRM & Slack integration",
      "Zero-touch data entry"
    ],
    roi: "Save 12 hours/week",
    icon: Workflow,
    popular: true,
  },
  {
    id: "social",
    title: "Social Media Systems",
    description: "Maintain a 24/7 presence without the 24/7 effort.",
    bullets: [
      "AI-assisted content repurposing",
      "Automated cross-platform posting",
      "Weekly analytics reporting"
    ],
    roi: "Save 6.5 hours/week",
    icon: Share2,
    popular: false,
  },
  {
    id: "consulting",
    title: "AI Strategy Consulting",
    description: "Don't know where to start? We map your path to efficiency.",
    bullets: [
      "Comprehensive workflow audits",
      "Custom automation roadmaps",
      "Team training for AI adoption"
    ],
    roi: "Clear ROI roadmap in 7 days",
    icon: Lightbulb,
    popular: false,
  },
  {
    id: "deployment",
    title: "Custom Agent Deployment",
    description: "Bespoke AI agents built specifically for your unique operations.",
    bullets: [
      "Custom LLM wrappers",
      "Secure internal knowledge bases",
      "24/7 autonomous task execution"
    ],
    roi: "Zero manual oversight needed",
    icon: Cpu,
    popular: false,
  },
];

export default function Services() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <section id="services" className="py-24 lg:py-32 bg-[var(--card-bg)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--heading-color)] mb-6 tracking-tight"
          >
            Workplaces that run themselves
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg lg:text-xl text-[var(--foreground)]"
          >
            Stop doing $15/hour tasks. We build the infrastructure so you can focus exclusively on high-leverage growth.
          </motion.p>
        </div>

        {/* Mobile Accordion View */}
        <div className="md:hidden space-y-4">
          {services.map((service) => {
            const Icon = service.icon;
            const isOpen = openAccordion === service.id;
            
            return (
              <div 
                key={service.id} 
                className="bg-[var(--background)] rounded-[16px] border border-[var(--border-color)] overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleAccordion(service.id)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-[var(--primary)]">
                      <Icon size={24} />
                    </div>
                    <div>
                      {service.popular && (
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">Most Popular</span>
                      )}
                      <h3 className="font-bold text-lg text-[var(--heading-color)] leading-tight">{service.title}</h3>
                    </div>
                  </div>
                  <ChevronDown 
                    className={`text-[var(--foreground)] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
                  />
                </button>
                
                <div 
                  className={`px-5 pb-5 transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden pb-0"}`}
                >
                  <p className="text-[var(--foreground)] mb-5 text-sm">{service.description}</p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-[var(--foreground)]">
                        <CheckCircle2 size={16} className="text-[var(--accent)] mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="inline-flex items-center text-sm font-semibold text-[var(--accent)] bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-lg">
                    {service.roi}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                key={service.id} 
                className="bg-[var(--background)] rounded-[16px] p-8 border border-[var(--border-color)] shadow-sm transition-all duration-300 flex flex-col h-full relative"
              >
                {service.popular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-sm">
                    Popular
                  </div>
                )}
                
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-[var(--primary)] w-fit mb-6">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-xl font-bold text-[var(--heading-color)] mb-3">{service.title}</h3>
                <p className="text-[var(--foreground)] mb-6 font-medium">{service.description}</p>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {service.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[var(--foreground)]">
                      <CheckCircle2 size={18} className="text-[var(--accent)] mt-0.5 shrink-0" />
                      <span className="leading-snug">{bullet}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pt-6 border-t border-[var(--border-color)]">
                  <div className="flex items-center text-sm font-bold text-[var(--accent)]">
                    <span className="mr-2 text-[var(--foreground)] font-normal">ROI:</span> {service.roi}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
