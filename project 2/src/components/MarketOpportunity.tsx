import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingUp, Users, Shield, AlertTriangle, DollarSign } from 'lucide-react';

const marketData = [
  {
    icon: <Shield className="h-6 w-6 text-bsafe-600" />,
    title: "$137.45 Billion",
    subtitle: "Incident & Emergency Management Market (2024)",
    projection: "$196.20 Billion by 2030",
    growth: "6.1% CAGR",
  },
  {
    icon: <AlertTriangle className="h-6 w-6 text-accent-600" />,
    title: "$754.19 Billion",
    subtitle: "Homeland Security & Emergency Management (2023)",
    projection: "Projected growth at 6.3% CAGR",
    growth: "2024-2032",
  },
  {
    icon: <TrendingUp className="h-6 w-6 text-secondary-600" />,
    title: "$3.45 Billion",
    subtitle: "Mass Notification Systems Market (2024)",
    projection: "18.9% CAGR growth",
    growth: "2025-2030",
  },
  {
    icon: <DollarSign className="h-6 w-6 text-green-600" />,
    title: "$9.3 Billion",
    subtitle: "Personal Emergency Response Systems (2022)",
    projection: "$15.2 Billion by 2030",
    growth: "6.4% CAGR",
  },
];

const stats = [
  { value: "1 in 3", label: "Women experience violence" },
  { value: "1 in 5", label: "Women sexually assaulted" },
  { value: "10M", label: "Annual domestic violence cases" },
  { value: "25%", label: "Female undergrads report campus assault" },
  { value: "$300B", label: "Annual economic impact of workplace violence" },
];

const MarketOpportunity = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 px-6" ref={ref} id="market">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
        </motion.div>

        <motion.div
          className="bg-gradient-to-r from-dark to-bsafe-900 rounded-xl text-white p-8 overflow-hidden relative"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Abstract pattern */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                The Urgent Need for Technological Intervention
              </h3>
              <p className="text-lg text-white/90 max-w-3xl mx-auto">
                The prevalence of violence and lack of efficient emergency response systems highlight the critical need for bSafe's solution.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 rounded-lg p-4 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-lg font-medium">
                bSafe's technology can significantly disrupt and improve emergency response in the USA, ultimately saving lives and reducing the burden on first responders.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MarketOpportunity;