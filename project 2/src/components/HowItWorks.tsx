import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Bell, ArrowRight, Video, Users, Shield } from 'lucide-react';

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

const HowItWorks = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 px-6 bg-gray-50" ref={ref} id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
            How <span className="text-bsafe-600">bSafe</span> Works
          </h2>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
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
  );
};

export default HowItWorks;