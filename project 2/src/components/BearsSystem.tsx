import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Smartphone, 
  Bluetooth, 
  Code, 
  Shield, 
  Palette,
  Mic,
  MapPin,
  Video,
  Clock,
  Users,
  Building,
  Globe,
  CheckCircle
} from 'lucide-react';

const BearsSystem = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const systemComponents = [
    {
      icon: <Smartphone className="h-8 w-8 text-bsafe-600" />,
      title: "bSafe App",
      description: "Well known and requested personal safety app with comprehensive features",
      features: [
        "Voice activation",
        "Live audio and streaming with recording",
        "Location tracking",
        "Fake call feature",
        "Follow me functionality",
        "Timer alarm"
      ]
    },
    {
      icon: <Bluetooth className="h-8 w-8 text-bsafe-600" />,
      title: "Hardware",
      description: "Physical devices for instant emergency activation",
      features: [
        "bSafe Bluetooth button",
        "Wristband activation",
        "SOS alarm with live streaming",
        "Automatic recording integration"
      ]
    },
    {
      icon: <Code className="h-8 w-8 text-bsafe-600" />,
      title: "API Integration",
      description: "Seamless integration with existing systems",
      features: [
        "API package for alarm centers",
        "3rd party system integration",
        "Customized alarms",
        "Sentinel integration"
      ]
    },
    {
      icon: <Shield className="h-8 w-8 text-bsafe-600" />,
      title: "Monitoring",
      description: "24/7 professional monitoring services",
      features: [
        "24/7 user monitoring",
        "Emergency services connection",
        "Portal system automation",
        "B2B partner handling"
      ]
    },
    {
      icon: <Palette className="h-8 w-8 text-bsafe-600" />,
      title: "Branding & White-labeling",
      description: "Customizable solutions for your organization",
      features: [
        "Holistic emergency management",
        "Prevention, handling & documentation",
        "Individual, organizational & societal levels",
        "Custom pricing and licensing"
      ]
    }
  ];

  const keyFeatures = [
    {
      icon: <Mic className="h-6 w-6 text-white" />,
      title: "Voice-activated SOS alerts"
    },
    {
      icon: <MapPin className="h-6 w-6 text-white" />,
      title: "Live GPS and tracking"
    },
    {
      icon: <Video className="h-6 w-6 text-white" />,
      title: "Live audio and video streaming"
    },
    {
      icon: <Clock className="h-6 w-6 text-white" />,
      title: "Automatic recording"
    },
    {
      icon: <Users className="h-6 w-6 text-white" />,
      title: "Real-time incident sharing"
    }
  ];

  const collaborationTargets = [
    "Large entities",
    "Security and alarm companies",
    "Telecom providers",
    "Rideshare services",
    "Cell phone manufacturers",
    "Educational institutions"
  ];

  return (
    <section className="py-20 px-6 bg-white" ref={ref} id="bears-system">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">bSafe is probably the worlds`s most advanced mobile safety
          </h2>
          <p className="text-lg text-dark/70 max-w-3xl mx-auto">
            A comprehensive platform for integration and branding, offering holistic emergency management solutions 
            developed from real-life incidents and actual user needs.
          </p>
        </motion.div>

        {/* System Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {systemComponents.map((component, index) => (
            <motion.div
              key={index}
              className="bg-light border border-gray-100 rounded-xl p-6 hover:shadow-soft transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 bg-bsafe-50 rounded-lg w-16 h-16 flex items-center justify-center">
                {component.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{component.title}</h3>
              <p className="text-dark/70 mb-4">{component.description}</p>
              <ul className="space-y-2">
                {component.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-dark/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>


        {/* Integration & Collaboration */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <div>
            <h3 className="text-2xl font-bold text-dark mb-6">Custom Integration Solutions</h3>
            <p className="text-dark/70 mb-6">
              For entities requiring deeper integration of the bSafe technology with existing systems or workflows, 
              we offer custom pricing tailored to the level of integration needed.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Code className="h-6 w-6 text-bsafe-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-dark">API Access</h4>
                  <p className="text-dark/70 text-sm">Complete API integration for seamless connectivity</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Palette className="h-6 w-6 text-bsafe-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-dark">White-labeling Options</h4>
                  <p className="text-dark/70 text-sm">Customize the platform with your branding</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-6 w-6 text-bsafe-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-dark">Dedicated Technical Support</h4>
                  <p className="text-dark/70 text-sm">Expert assistance for implementation and maintenance</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-dark mb-6">Partnership Opportunities</h3>
            <p className="text-dark/70 mb-6">
              We welcome collaborations with organizations committed to providing life- and health-saving solutions to their customers.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {collaborationTargets.map((target, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-bsafe-600" />
                  <span className="text-sm text-dark/80">{target}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-bsafe-50 rounded-lg">
              <p className="text-dark/80 text-sm">
                <strong>Bridge the gap between Personal and Public Safety:</strong> Give your customers, students, 
                citizens and employees access to instant Emergency Alert and Response Services through our solutions.
              </p>
            </div>
          </div>
        </motion.div>


        {/* Apple Agreement Image */}
        <motion.div
          className="mt-16 bg-white rounded-xl shadow-soft overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="p-8">
            <img 
              src="/apple agreement.png" 
              alt="Apple & bSafe Agreement" 
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BearsSystem;