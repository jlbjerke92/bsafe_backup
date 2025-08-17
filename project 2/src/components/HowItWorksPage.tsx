import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Bell, ArrowRight, Video, Users, Shield, Mic, MapPin, Brain, Code } from 'lucide-react';

const steps = [
  {
    icon: <Bell className="h-8 w-8 text-white" />,
    title: "SOS Activation",
    description: "Trigger an emergency alert via the app using the SOS button or voice activation. This immediately notifies pre-selected contacts or emergency services.",
    color: "bg-accent-600",
    highlight: "Voice-activated or one-touch",
  },
  {
    icon: <Video className="h-8 w-8 text-white" />,
    title: "Real-Time Monitoring",
    description: "Live video and audio streams to trusted contacts or monitoring centers, providing immediate situational awareness for responders.",
    color: "bg-bsafe-600",
    highlight: "Live streaming technology",
  },
  {
    icon: <Users className="h-8 w-8 text-white" />,
    title: "Rapid Response",
    description: "Emergency services are dispatched with precise location data and real-time information, dramatically reducing response times.",
    color: "bg-secondary-600",
    highlight: "Seconds, not minutes",
  },
  {
    icon: <Shield className="h-8 w-8 text-white" />,
    title: "Comprehensive Protection",
    description: "Automatic recording of video, audio, and location data during emergencies ensures incidents are well-documented.",
    color: "bg-bsafe-700",
    highlight: "Complete documentation",
  },
];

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

const HowItWorksPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
    <div className="min-h-screen bg-gradient-to-b from-light to-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6" ref={ref}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-dark mb-6">
              How <span className="text-bsafe-600">bSafe</span> Works
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto">
              Our comprehensive personal safety platform provides real-time protection through advanced technological integrations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-white rounded-xl shadow-soft overflow-hidden h-full">
                    <div className={`${step.color} p-6 flex justify-center`}>
                      <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                        {step.icon}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="inline-block px-3 py-1 rounded-full bg-bsafe-50 text-bsafe-600 text-xs font-semibold mb-3">
                        {step.highlight}
                      </div>
                      <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
                      <p className="text-dark/70">{step.description}</p>
                    </div>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-8 h-8 text-gray-300" />
                    </div>
                  )}
                </motion.div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Introducing bSafe Features Section */}
      <section className="py-20 px-6 bg-white" id="features">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              Introducing <span className="text-red-600">bSafe</span> Revolutionizing <span className="text-red-600">Emergency Response</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-3xl mx-auto mb-6">
              bSafe is probably the world's most advanced mobile safety platform, combining real-time alerts, smart tracking, and AI-driven emergency response.
            </p>
            <p className="text-xl font-semibold text-bsafe-600 max-w-2xl mx-auto">
              "Designed for scale. Built for trust. Ready for your ecosystem."
            </p>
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
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              Experience the Complete Safety Solution
            </h2>
            <p className="text-xl text-dark/70 mb-8 max-w-2xl mx-auto">
              With all these powerful features working together, bSafe provides comprehensive protection for any situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/features">
                <button className="bg-bsafe-600 text-white hover:bg-bsafe-700 px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  Features
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default HowItWorksPage;