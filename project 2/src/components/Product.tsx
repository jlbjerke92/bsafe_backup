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

const Product = () => {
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

  const collaborationTargets = [
    "Large entities",
    "Security and alarm companies",
    "Telecom providers",
    "Rideshare services",
    "Cell phone manufacturers",
    "Educational institutions"
  ];

  const valuePoints = [
    {
      icon: <Shield className="h-6 w-6 text-bsafe-600" />,
      title: "Faster, Safer Response",
      description: "Prevents loss of life and health for employees and individuals"
    },
    {
      icon: <Users className="h-6 w-6 text-bsafe-600" />,
      title: "Security & Peace of Mind",
      description: "Designated guardians can follow you on the map in unsafe environments"
    },
    {
      icon: <Shield className="h-6 w-6 text-bsafe-600" />,
      title: "Organizational Value",
      description: "Increased reputation and value as a measure to protect employees and clients"
    }
  ];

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
              bSafe Emergency <span className="text-red-600">Alert</span> and <span className="text-red-600">Response</span> System <span className="text-red-600">(BEARS)</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto">
              A comprehensive platform for integration and branding, offering holistic emergency management solutions 
              developed from real-life incidents and actual user needs.
            </p>
          </motion.div>

          {/* System Components */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {systemComponents.map((component, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-soft transition-shadow"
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
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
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
        </div>
      </section>

      {/* Technology That Transforms Emergency Response */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-white rounded-xl p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-dark mb-4">
                Technology That Transforms Emergency Response
              </h3>
              <p className="text-dark/70 max-w-2xl mx-auto">
                Our technology provides access to instant emergency response, anywhere, anytime and reduces response time and improves outcomes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-bsafe-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-dark mb-2">Prevent</h4>
                <p className="text-dark/70 text-sm">Proactive measures to prevent incidents before they occur</p>
              </div>
              <div className="text-center">
                <div className="bg-bsafe-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-dark mb-2">Respond</h4>
                <p className="text-dark/70 text-sm">Immediate assistance when incidents occur</p>
              </div>
              <div className="text-center">
                <div className="bg-bsafe-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Video className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-dark mb-2">Document</h4>
                <p className="text-dark/70 text-sm">Comprehensive evidence collection for follow-up</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 24/7 Alarm Monitoring Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              24/7 <span className="text-bsafe-600">Alarm Monitoring</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-4xl mx-auto mb-6">
              bSafe Technology Inc. offers advanced, scalable alarm monitoring through seamless integration with the world's leading emergency services platforms: Sentinel and MasterMind.
            </p>
            <p className="text-lg text-dark/70 max-w-4xl mx-auto">
              This allows us to monitor companies, teams, and users globally via the bSafe app and platform — with direct connection to certified Public Safety Access Points (PSAPs) and emergency response infrastructure.
            </p>
          </motion.div>

          {/* Active and Expanding Monitoring */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              className="bg-white rounded-xl p-8 shadow-soft"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-dark mb-6 flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                Active Nationwide Monitoring
              </h3>
              <div className="space-y-4">
                {['United Kingdom', 'Australia'].map((country, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-dark/80 font-medium">{country}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="bg-white rounded-xl p-8 shadow-soft"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-dark mb-6 flex items-center gap-3">
                <div className="w-3 h-3 bg-bsafe-600 rounded-full animate-pulse"></div>
                Expanding Soon
              </h3>
              <div className="space-y-4">
                {['United States', 'United Arab Emirates', 'India'].map((country, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-bsafe-600" />
                    <span className="text-dark/80 font-medium">{country}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Why bSafe Stands Out */}
          <motion.div
            className="bg-white rounded-xl p-8 shadow-soft mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-dark mb-6 text-center">
              Why <span className="text-bsafe-600">bSafe</span> Stands Out
            </h3>
            <p className="text-lg text-dark/70 text-center mb-8 max-w-3xl mx-auto">
              Unlike traditional solutions, bSafe is the only platform that offers a full-stack safety solution with:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Mic className="h-6 w-6 text-bsafe-600" />,
                  title: "Live Audio Streaming",
                  description: "Real-time audio during incidents for immediate situational awareness"
                },
                {
                  icon: <Video className="h-6 w-6 text-red-600" />,
                  title: "Live Video Streaming",
                  description: "Visual context for responders to assess situations accurately"
                },
                {
                  icon: <Video className="h-6 w-6 text-green-600" />,
                  title: "Automatic Recording",
                  description: "Documentation and legal evidence collection during incidents"
                },
                {
                  icon: <MapPin className="h-6 w-6 text-blue-600" />,
                  title: "GPS Tracking",
                  description: "Precise location updates during and after emergency triggers"
                },
                {
                  icon: <Users className="h-6 w-6 text-purple-600" />,
                  title: "Two-way Communication",
                  description: "Direct communication with responders and alarm centers"
                }
              ].map((feature, index) => (
                <div key={index} className="bg-light border border-gray-100 rounded-lg p-6 hover:shadow-soft transition-shadow">
                  <div className="mb-4 bg-white rounded-lg w-12 h-12 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h4 className="font-bold text-dark mb-2">{feature.title}</h4>
                  <p className="text-dark/70 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Alarm Monitoring for Businesses */}
        </div>
      </section>

      {/* The Value of Our Solutions */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                The Value of Our Solutions
              </h3>
              <p className="text-dark/70 max-w-2xl mx-auto">
                Our technology creates measurable benefits for individuals, organizations, and society as a whole
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {valuePoints.map((point, index) => (
                <motion.div
                  key={index}
                  className="bg-light border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                >
                  <div className="mb-4 bg-white rounded-lg w-16 h-16 flex items-center justify-center mx-auto">
                    {point.icon}
                  </div>
                  <h4 className="font-bold text-dark mb-3">{point.title}</h4>
                  <p className="text-dark/70 text-sm">{point.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <h4 className="font-bold text-dark mb-4">✅ Organizational Benefits</h4>
                <ul className="space-y-2 text-sm text-dark/80">
                  <li>• Proactive action to prevent incidents increases workplace security</li>
                  <li>• Proven to generate less sick leave and higher employee engagement</li>
                  <li>• Reduces overall costs for the company</li>
                  <li>• Increased attendance and productivity</li>
                </ul>
              </div>
              <div className="bg-bsafe-50 border border-bsafe-200 rounded-xl p-6">
                <h4 className="font-bold text-dark mb-4">✅ Emergency Services Benefits</h4>
                <ul className="space-y-2 text-sm text-dark/80">
                  <li>• Decreased demand on emergency centers</li>
                  <li>• Better overview of emergency specifics</li>
                  <li>• Faster and better decision-making capabilities</li>
                  <li>• Enhanced protection for individuals, groups and properties</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Product;