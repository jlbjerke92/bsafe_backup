import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { 
  Building, 
  Users, 
  Shield, 
  ArrowRight, 
  CheckCircle, 
  Globe, 
  Zap, 
  Target, 
  Award,
  Code,
  Palette,
  Smartphone,
  Bluetooth,
  Clock,
  Video,
  MapPin,
  Mic,
  Brain,
  Heart,
  TrendingDown,
  Eye,
  FileText
} from 'lucide-react';

const B2B = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [featuresRef, featuresInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [systemRef, systemInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [ctaRef, ctaInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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

  const benefits = [
    {
      icon: <Zap className="h-8 w-8 text-bsafe-600" />,
      title: "Rapid Implementation",
      description: "Get up and running quickly with our proven integration processes"
    },
    {
      icon: <Target className="h-8 w-8 text-bsafe-600" />,
      title: "Market Leadership",
      description: "Position yourself at the forefront of emergency response innovation"
    },
    {
      icon: <Award className="h-8 w-8 text-bsafe-600" />,
      title: "Proven Technology",
      description: "Leverage our battle-tested platform trusted by industry leaders"
    },
    {
      icon: <Users className="h-8 w-8 text-bsafe-600" />,
      title: "Dedicated Support",
      description: "Access our expert team for technical and business support"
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
    <div className="min-h-screen bg-gradient-to-b from-light to-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6" ref={heroRef}>
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-dark mb-6">
              <span className="text-bsafe-600">B2B</span> Solutions
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto mb-8">
              Enterprise-grade emergency response solutions designed for businesses, organizations, and large-scale deployments
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                Request Demo
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-bsafe-600 hover:bg-bsafe-50 text-bsafe-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Contact Sales
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Alarm Monitoring for Businesses and Corporates */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-bsafe-600 to-bsafe-700 rounded-xl p-8 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-center">
              Alarm Monitoring for Businesses and Corporates
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {[
                'Small and medium size businesses',
                'Corporates',
                'Hospitality',
                'Schools and campus',
                'Lone workers',
                'Healthcare and social care',
                'Rideshare',
                'Real estate',
                'Non-profit'
              ].map((business, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Building className="h-6 w-6 mx-auto mb-2 text-white/80" />
                  <span className="text-sm font-medium">{business}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <p className="text-lg text-white/90 leading-relaxed">
                These features are fully integrated into our emergency response framework, allowing alarm monitoring centers to see, hear, track, and respond in real time — with rich, actionable context that saves lives and reduces response times.
              </p>
              <p className="text-lg text-white/90 leading-relaxed mt-4">
                Whether you're protecting individuals, employees, or entire networks, bSafe's infrastructure and partnerships make it easy to deploy world-class emergency monitoring wherever you operate.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white" ref={featuresRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              Introducing <span className="text-red-600">bSafe</span> Revolutionizing <span className="text-red-600">Features</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-3xl mx-auto mb-6">
              bSafe is probably the world's most advanced mobile safety platform, combining real-time alerts, smart tracking, and AI-driven emergency response.
            </p>
            <p className="text-xl font-semibold text-bsafe-600 max-w-2xl mx-auto">
              "Designed for scale. Built for trust. Ready for your ecosystem."
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 hover:shadow-soft group hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4 bg-bsafe-50 rounded-lg w-16 h-16 flex items-center justify-center group-hover:bg-bsafe-100 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">{feature.title}</h3>
                <p className="text-dark/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Keep Your Employees, Students and Customers Safe Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-white rounded-xl p-8 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-dark mb-4">
                Keep Your Employees, Students and Customers Safe
              </h3>
              <p className="text-dark/70 max-w-2xl mx-auto">
                Our solutions provide substantial benefits while improving safety and security for all stakeholders
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={featuresInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  <div className="mb-4 bg-light rounded-lg w-12 h-12 flex items-center justify-center mx-auto">
                    {benefit.icon}
                  </div>
                  <h4 className="font-bold text-dark mb-2">{benefit.title}</h4>
                  <p className="text-dark/70">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* BEARS System Section */}
      <section className="py-20 px-6 bg-gray-50" ref={systemRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              bSafe Emergency is probably the world´s most advanced mobile safety
            </h2>
            <p className="text-lg text-dark/70 max-w-3xl mx-auto">
              A comprehensive platform for integration and branding, offering holistic emergency management solutions 
              developed from real-life incidents and actual user needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {systemComponents.map((component, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
        </div>
      </section>

      {/* Give your Employees, Students and Customers Peace of Mind Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
              Give your Employees, Students and Customers Peace of Mind
            </h3>
            <p className="text-dark/70 max-w-2xl mx-auto">
              Our technology creates measurable benefits for individuals, organizations, and society as a whole
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              className="bg-white border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="mb-4 bg-light rounded-lg w-16 h-16 flex items-center justify-center mx-auto">
                <Shield className="h-6 w-6 text-bsafe-600" />
              </div>
              <h4 className="font-bold text-dark mb-3">Faster, Safer Response</h4>
              <p className="text-dark/70 text-sm">Prevents loss of life and health for employees and individuals</p>
            </motion.div>
            
            <motion.div
              className="bg-white border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="mb-4 bg-light rounded-lg w-16 h-16 flex items-center justify-center mx-auto">
                <Users className="h-6 w-6 text-bsafe-600" />
              </div>
              <h4 className="font-bold text-dark mb-3">Security & Peace of Mind</h4>
              <p className="text-dark/70 text-sm">Designated guardians can follow you on the map in unsafe environments</p>
            </motion.div>
            
            <motion.div
              className="bg-white border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="mb-4 bg-light rounded-lg w-16 h-16 flex items-center justify-center mx-auto">
                <Shield className="h-6 w-6 text-bsafe-600" />
              </div>
              <h4 className="font-bold text-dark mb-3">Organizational Value</h4>
              <p className="text-dark/70 text-sm">Increased reputation and value as a measure to protect employees and clients</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Businesses Should Choose bSafe */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Why Businesses Should Choose <span className="text-bsafe-600">bSafe</span> for Their Workforce
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                number: "1",
                title: "Protect Employees On and Off the Clock",
                description: "Whether commuting, traveling, working alone, or dealing with threats — bSafe gives your employees a personal safety tool they can trust."
              },
              {
                number: "2", 
                title: "Proactive Duty of Care",
                description: "Show your commitment to employee wellbeing with a smart, scalable system that supports prevention, real-time response, and documentation."
              },
              {
                number: "3",
                title: "Reduce Sick Leave and Legal Risk", 
                description: "Address workplace stress, harassment, and violence with tools that deter incidents and create clear digital evidence if needed."
              },
              {
                number: "4",
                title: "Boost Morale, Loyalty, and Employer Brand",
                description: "Employees feel safer, supported, and more loyal when their safety is taken seriously — leading to improved retention and engagement."
              },
              {
                number: "5",
                title: "Customized to Fit Your Team",
                description: "bSafe can be tailored for your organization's needs — from office workers to field agents, remote teams, or high-risk roles."
              },
              {
                number: "6",
                title: "Compliance & ESG Alignment",
                description: "Supports workplace safety standards, HR compliance, and social responsibility initiatives — all while providing measurable impact."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-bsafe-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {item.number}
                  </div>
                  <h3 className="text-lg font-bold text-dark">{item.title}</h3>
                </div>
                <p className="text-dark/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Is Your Responsibility */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Safety Is Your <span className="text-bsafe-600">Responsibility</span> — We Make It Seamless
            </h2>
            <p className="text-xl text-dark/70 max-w-2xl mx-auto">
              Empower your employees with the safety tool trusted in over 100 countries — bSafe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {[
              {
                icon: <MapPin className="h-6 w-6 text-bsafe-600" />,
                title: "Live GPS Tracking & SOS Alerts"
              },
              {
                icon: <Video className="h-6 w-6 text-bsafe-600" />,
                title: "Audio/Video Streaming & Recording"
              },
              {
                icon: <Eye className="h-6 w-6 text-bsafe-600" />,
                title: "Discreet Escalation & Real-time Monitoring"
              },
              {
                icon: <FileText className="h-6 w-6 text-bsafe-600" />,
                title: "Incident Documentation for HR & Legal Use"
              },
              {
                icon: <Shield className="h-6 w-6 text-bsafe-600" />,
                title: "Integrates with Emergency Services or Your Security Provider"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4 bg-bsafe-50 rounded-lg w-12 h-12 flex items-center justify-center mx-auto">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-dark text-sm">{benefit.title}</h3>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="text-lg text-dark/80 max-w-4xl mx-auto">
              When people feel safer at work, the impact is powerful — not just emotionally, but measurably. 
              Here's how it benefits both employees and businesses:
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits for Employees and Businesses */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Benefits for <span className="text-bsafe-600">Employees</span> and <span className="text-bsafe-600">Businesses</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Benefits for Employees */}
            <motion.div
              className="bg-gradient-to-br from-bsafe-50 to-blue-50 rounded-xl p-8"
              initial={{ opacity: 0, x: -20 }}
              animate={systemInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-8 w-8 text-bsafe-600" />
                <h3 className="text-2xl font-bold text-dark">Benefits For Employees</h3>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: "Lower stress levels",
                    description: "Feeling protected reduces chronic stress and anxiety, leading to better mental and physical health."
                  },
                  {
                    title: "Higher engagement", 
                    description: "Safety builds trust. Trust builds loyalty. Employees who feel secure are more present, motivated, and committed."
                  },
                  {
                    title: "Improved focus",
                    description: "When people aren't in 'fight or flight' mode, they can focus on their work and creativity."
                  },
                  {
                    title: "Greater psychological safety",
                    description: "They're more likely to speak up, share ideas, and report concerns without fear."
                  },
                  {
                    title: "Higher job satisfaction",
                    description: "Feeling cared for fosters pride and belonging."
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-bsafe-600 flex-shrink-0 mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-dark mb-1">{benefit.title}</h4>
                      <p className="text-dark/70 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Benefits for Businesses */}
            <motion.div
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8"
              initial={{ opacity: 0, x: 20 }}
              animate={systemInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Building className="h-8 w-8 text-green-600" />
                <h3 className="text-2xl font-bold text-dark">Benefits For Businesses</h3>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: "Reduced sick leave and absenteeism",
                    description: "Especially in cases linked to stress, harassment, or unsafe environments."
                  },
                  {
                    title: "Improved retention",
                    description: "Employees stay longer in companies that prioritize their wellbeing."
                  },
                  {
                    title: "Better performance",
                    description: "Teams that feel safe collaborate more effectively and innovate more freely."
                  },
                  {
                    title: "Stronger reputation",
                    description: "A company that invests in employee safety signals responsibility and care — values that attract top talent and partners."
                  },
                  {
                    title: "Lower liability and risk",
                    description: "Proactively addressing safety reduces the likelihood of incidents, lawsuits, and PR crises."
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 flex-shrink-0 mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-dark mb-1">{benefit.title}</h4>
                      <p className="text-dark/70 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Line */}
          <motion.div
            className="bg-gradient-to-r from-bsafe-600 to-bsafe-700 rounded-xl p-8 text-white text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
          
            <p className="text-xl text-white/90 max-w-4xl mx-auto">
              When safety becomes part of the culture — not just the compliance manual — companies don't just protect people. 
              They unlock their full potential.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ready to Safeguard Your Team CTA */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <Shield className="h-16 w-16 text-bsafe-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              Ready to Safeguard Your <span className="text-bsafe-600">Team</span>?
            </h2>
            <p className="text-xl text-dark/70 mb-8 max-w-2xl mx-auto">
              Start protecting your workforce today with the world's most advanced personal safety platform.
            </p>
            <button 
              onClick={() => {
                window.scrollTo(0, 0);
                window.location.href = '/contact';
              }}
              className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg text-lg"
            >
              Start a 14-day free demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Social Responsibility Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Social <span className="text-bsafe-600">Responsibility</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Our vision: Safe and sustainable societies for individuals and businesses
            </p>
          </motion.div>

          {/* Three Main Purposes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Shield className="h-8 w-8 text-bsafe-600" />,
                title: "Prevent Incidents",
                description: "Proactive measures to stop incidents before they happen"
              },
              {
                icon: <Heart className="h-8 w-8 text-accent-600" />,
                title: "Help in the Moment",
                description: "Immediate assistance when incidents occur"
              },
              {
                icon: <Award className="h-8 w-8 text-secondary-600" />,
                title: "Provide Evidence",
                description: "Documentation to support individuals, businesses and communities"
              }
            ].map((purpose, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-8 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-6 bg-light rounded-lg w-20 h-20 flex items-center justify-center mx-auto">
                  {purpose.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{purpose.title}</h3>
                <p className="text-dark/70">{purpose.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Benefits Section */}
          <motion.div
            className="bg-white rounded-xl p-8 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-dark mb-4">
                Creating Positive Impact
              </h3>
              <p className="text-dark/70 max-w-2xl mx-auto">
                Our solutions provide substantial benefits while improving safety and security for all stakeholders
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <TrendingDown className="h-6 w-6 text-green-600" />,
                  title: "Cost Savings",
                  description: "Substantial savings for companies and municipalities"
                },
                {
                  icon: <Users className="h-6 w-6 text-bsafe-600" />,
                  title: "Better Resource Utilization",
                  description: "More efficient use of emergency response resources"
                },
                {
                  icon: <Building className="h-6 w-6 text-bsafe-600" />,
                  title: "Improved Work Environment",
                  description: "Safer employees and better working conditions"
                },
                {
                  icon: <Heart className="h-6 w-6 text-accent-600" />,
                  title: "Reduced Sick Leave",
                  description: "Healthier workforce with less time off due to incidents"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={systemInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  <div className="mb-4 bg-light rounded-lg w-12 h-12 flex items-center justify-center mx-auto">
                    {benefit.icon}
                  </div>
                  <h4 className="font-bold text-dark mb-2">{benefit.title}</h4>
                  <p className="text-dark/70 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Ecosystem and Community Support */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={systemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-bold text-dark mb-6">
                Ecosystem for Security
              </h3>
              <p className="text-dark/70 mb-6">
                Together with our partners, we have developed an ecosystem for increasing security for individuals, 
                companies and society. Our solutions are ideal for facilitating internal responder systems where 
                it does not exist or work in the modern digital infrastructure.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Globe className="h-6 w-6 text-bsafe-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-dark">Global Reach</h4>
                    <p className="text-dark/70 text-sm">Supporting communities worldwide with scalable solutions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="h-6 w-6 text-bsafe-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-dark">Adaptable Solutions</h4>
                    <p className="text-dark/70 text-sm">Customizable to individual, organizational and societal needs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-bsafe-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-dark">Community Focus</h4>
                    <p className="text-dark/70 text-sm">Building safer environments for everyone</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-dark mb-6">
                Communities We Support
              </h3>
              <p className="text-dark/70 mb-6">
                Our technology supports communities at scale, providing emergency response capabilities 
                across diverse environments and organizational structures.
              </p>
              <div className="space-y-3">
                {[
                  "Refugee camps",
                  "Schools and universities",
                  "Organizations and businesses",
                  "Cities and municipalities",
                  "Societies at large"
                ].map((community, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0" />
                    <span className="text-dark/80">{community}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-bsafe-50 rounded-lg">
                <p className="text-dark/80 text-sm">
                  <strong>Better Quality of Services:</strong> Our solutions enable better resource utilization, 
                  improved working environments, and ultimately contribute to healthier, safer communities.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-bsafe-600" ref={ctaRef}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <Building className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Ready to Transform Your Business Safety?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join leading enterprises who trust bSafe to protect their workforce and enhance their emergency response capabilities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-bsafe-600 hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                Schedule Enterprise Demo
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Contact Sales Team
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default B2B;