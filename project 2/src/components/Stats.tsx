import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PhoneCall, Clock, MapPin, Info } from 'lucide-react';

const stats = [
  {
    title: '7-13 Minutes',
    description: 'Average dispatch time for emergencies',
    color: 'bg-accent-50 border-accent-200',
  },
  {
    icon: <Clock className="h-6 w-6 text-accent-600" />,
    title: '40 Minutes',
    description: 'Average response time for the Police to show up',
    color: 'bg-accent-50 border-accent-200',
  },
  {
    icon: <MapPin className="h-6 w-6 text-secondary-600" />,
    title: 'Limited GPS',
    description: '9-1-1 operators often lack precise location data',
    color: 'bg-secondary-50 border-secondary-200',
  },
  {
    icon: <Info className="h-6 w-6 text-bsafe-600" />,
    title: 'No Awareness',
    description: 'Dispatchers lack real-time situational information',
    color: 'bg-bsafe-50 border-bsafe-200',
  },
];

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 px-6" ref={ref} id="stats">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
            The Current State of <span className="text-red-600">Emergency Response</span>
          </h2>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
            The emergency services sector is poised for transformation. Our dedicated team has developed a cutting-edge SaaS platform based on real incidents.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={`${stat.color} border rounded-xl p-6 hover:shadow-soft transition-shadow duration-300`}
              variants={itemVariants}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4">{stat.icon}</div>
                <h3 className="text-2xl font-bold text-dark mb-2">{stat.title}</h3>
                <p className="text-dark/70">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 p-6 bg-gradient-to-r from-bsafe-600 to-bsafe-700 rounded-xl text-white text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-2">The Critical Difference</h3>
          <p className="text-xl font-light">
            Our technology reduces response time from <span className="line-through px-1">minutes</span> to <span className="font-bold">seconds</span>, when every moment counts.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;