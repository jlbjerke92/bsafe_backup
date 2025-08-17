import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { Mic, MapPin, Brain, Video, Code, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Mic className="h-8 w-8 text-red-600" />,
    title: "Voice-activated SOS",
    description: "Trigger emergency alerts hands-free with voice commands, even when your phone is inaccessible.",
  },
  {
    icon: <MapPin className="h-8 w-8 text-red-600" />,
    title: "Live GPS tracking and auto-recording",
    description: "Share precise location data with emergency responders while automatically recording incidents for documentation.",
  },
  {
    icon: <Brain className="h-8 w-8 text-red-600" />,
    title: "AI-powered moderation and response",
    description: "Intelligent systems that analyze situations and provide appropriate emergency response coordination.",
  },
  {
    icon: <Video className="h-8 w-8 text-red-600" />,
    title: "Real-time streaming to emergency contacts or monitoring centers",
    description: "Stream live video and audio directly to trusted contacts and professional monitoring centers for immediate assistance.",
  },
  {
    icon: <Code className="h-8 w-8 text-red-600" />,
    title: "Seamless API & SDK integration for large entities",
    description: "Easy integration with existing systems through comprehensive APIs and SDKs for enterprise and organizational deployment.",
  },
];

const Features = () => {
  const navigate = useNavigate();

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleViewAllFeatures = () => {
    window.scrollTo(0, 0);
    navigate('/features');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 px-6 bg-white" ref={ref} id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
            Introducing <span className="text-bsafe-600">bSafe</span> Revolutionizing <span className="text-bsafe-600">Features</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-light border border-gray-100 rounded-xl p-6 hover:shadow-soft group hover:-translate-y-1 transition-all duration-300"
              variants={itemVariants}
            >
              <div className="mb-4 bg-bsafe-50 rounded-lg w-16 h-16 flex items-center justify-center group-hover:bg-bsafe-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">{feature.title}</h3>
              <p className="text-dark/70">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <button
            onClick={handleViewAllFeatures}
            className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 mx-auto"
          >
            View All Features
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;