"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const allServices = [
  { name: "Email Automation", price: 500 },
  { name: "Social Media Systems", price: 600 },
  { name: "Lead Qualification", price: 750 },
  { name: "Process Automation", price: 800 },
  { name: "AI Strategy Consulting", price: 1000 },
  { name: "Custom Agent Deployment", price: 1500 },
];

export default function PricingCalculator() {
  const [serviceCount, setServiceCount] = useState<number>(3);
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  // Get selected services based on slider
  const selectedServices = allServices.slice(0, serviceCount);
  const monthlyBasePrice = selectedServices.reduce((acc, curr) => acc + curr.price, 0);
  
  // Calculate bundle discount: 0% for 1-2, 10% for 3, 15% for 4, 20% for 5, 25% for 6
  let bundleDiscountPercent = 0;
  if (serviceCount >= 3) bundleDiscountPercent = 10;
  if (serviceCount >= 4) bundleDiscountPercent = 15;
  if (serviceCount >= 5) bundleDiscountPercent = 20;
  if (serviceCount === 6) bundleDiscountPercent = 25;

  const bundleDiscountAmount = monthlyBasePrice * (bundleDiscountPercent / 100);
  const monthlyAfterBundle = monthlyBasePrice - bundleDiscountAmount;

  // Annual discount is an additional 20% off the bundled price
  const finalMonthlyPrice = isAnnual ? monthlyAfterBundle * 0.8 : monthlyAfterBundle;
  const annualSavings = (monthlyAfterBundle * 12) - (finalMonthlyPrice * 12);

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-[var(--card-bg)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--heading-color)] mb-6 tracking-tight"
            >
              Transparent, ROI-Driven Pricing
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg lg:text-xl text-[var(--foreground)] max-w-3xl mx-auto"
            >
              Build your custom automation package. The more workflows we automate, the steeper your bundle discount.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[var(--background)] rounded-[32px] p-8 sm:p-12 border border-[var(--border-color)] shadow-2xl relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] opacity-[0.04] dark:opacity-[0.08] rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
              
              {/* Configuration Section */}
              <div className="lg:col-span-7">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                  <label htmlFor="service-slider" className="block text-xl font-extrabold text-[var(--heading-color)]">
                    Select Workflow Volume
                  </label>
                  
                  {/* Billing Toggle */}
                  <div className="inline-flex items-center p-1 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-full shrink-0">
                    <button
                      onClick={() => setIsAnnual(false)}
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${!isAnnual ? 'bg-[var(--background)] shadow-sm text-[var(--heading-color)]' : 'text-[var(--foreground)] hover:text-[var(--heading-color)]'}`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setIsAnnual(true)}
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${isAnnual ? 'bg-[var(--accent)] text-white shadow-sm' : 'text-[var(--foreground)] hover:text-[var(--heading-color)]'}`}
                    >
                      Annually <span className={!isAnnual ? "text-[var(--accent)]" : "text-emerald-100"}>(-20%)</span>
                    </button>
                  </div>
                </div>
                
                <div className="mb-12 relative">
                  {serviceCount === 3 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--accent)] text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-sm"
                    >
                      Most Popular
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-solid border-t-[var(--accent)] border-t-4 border-x-transparent border-x-4 border-b-0"></div>
                    </motion.div>
                  )}

                  <div className="flex justify-between text-sm font-bold text-[var(--foreground)] mb-4 px-2">
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <span key={num} className={serviceCount >= num ? "text-[var(--primary)] transition-colors" : "transition-colors"}>{num}</span>
                    ))}
                  </div>
                  <input
                    id="service-slider"
                    type="range"
                    min="1"
                    max="6"
                    value={serviceCount}
                    onChange={(e) => setServiceCount(parseInt(e.target.value))}
                    className="w-full h-3 bg-[var(--border-color)] rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
                  />
                </div>

                <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border-color)]">
                  <h4 className="font-bold text-[var(--heading-color)] mb-4 flex items-center justify-between">
                    <span>Included Services ({serviceCount})</span>
                    <span className="text-sm font-medium text-[var(--foreground)]">Base Value</span>
                  </h4>
                  <div className="space-y-3">
                    <AnimatePresence>
                      {selectedServices.map((service, index) => (
                        <motion.div 
                          key={service.name}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center justify-between overflow-hidden"
                        >
                          <div className="flex items-center gap-3 text-sm text-[var(--foreground)] font-medium">
                            <Check size={16} className="text-[var(--accent)] shrink-0" />
                            {service.name}
                          </div>
                          <div className="text-sm font-semibold text-[var(--heading-color)]">
                            ${service.price.toLocaleString()}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex justify-between items-center text-sm">
                    <span className="text-[var(--foreground)] font-semibold">Total Base Value</span>
                    <span className="text-[var(--heading-color)] font-bold">${monthlyBasePrice.toLocaleString()}/mo</span>
                  </div>
                </div>
              </div>

              {/* Price Display Section */}
              <div className="lg:col-span-5 bg-[var(--background)] rounded-2xl p-8 border-2 border-[var(--primary)] shadow-lg text-center flex flex-col justify-center h-full relative">
                {isAnnual && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-sm whitespace-nowrap">
                    Save ${annualSavings.toLocaleString()} Annually
                  </div>
                )}
                
                <p className="text-[var(--foreground)] font-bold text-sm uppercase tracking-wider mb-2">Your Custom Plan</p>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-5xl lg:text-6xl font-black text-[var(--heading-color)] tracking-tighter">
                    ${finalMonthlyPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                  <span className="text-xl text-[var(--foreground)] font-medium mt-3">/mo</span>
                </div>
                
                <p className="text-sm text-[var(--foreground)] font-medium mb-8">
                  {isAnnual ? 'Billed annually' : 'Billed monthly, cancel anytime'}
                </p>

                <div className="space-y-2 mb-8">
                  {bundleDiscountPercent > 0 && (
                    <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-[var(--primary)] font-semibold">
                      <span>Volume Discount ({bundleDiscountPercent}%)</span>
                      <span>-${bundleDiscountAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                  )}
                  {isAnnual && (
                    <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-[var(--accent)] font-semibold">
                      <span>Annual Discount (20%)</span>
                      <span>-${(monthlyAfterBundle * 0.2).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                  )}
                </div>

                <Link
                  href="#contact"
                  className="w-full inline-flex justify-center items-center px-6 py-4 text-sm font-bold rounded-xl text-white bg-[var(--primary)] hover:bg-[var(--primary-hover)] transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
                >
                  Get Started - Book Free 15-min Strategy Call
                </Link>
                <p className="text-xs text-[var(--foreground)] mt-4 font-medium">
                  Zero commitment. We'll map your workflows for free.
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
