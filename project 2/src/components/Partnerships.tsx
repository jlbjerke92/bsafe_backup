import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Users, 
  Building, 
  Handshake, 
  ArrowRight, 
  CheckCircle, 
  Globe, 
  Zap, 
  Target, 
  Award, 
  Plane, 
  Eye, 
  Clock, 
  MapPin,
  FileText,
  Briefcase,
  Smartphone,
  Mic,
  Video,
  Code,
  Palette
} from 'lucide-react';

const Partnerships = () => {
  const navigate = useNavigate();

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [partnersRef, partnersInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [benefitsRef, benefitsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [ctaRef, ctaInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleBecomePartner = () => {
    window.scrollTo(0, 0);
    navigate('/contact');
  };

  const partnerTypes = [
    {
      icon: <Shield className="h-12 w-12 text-bsafe-600" />,
      title: "Security Companies",
      description: "Enhance your service offerings with our advanced emergency response technology",
      features: [
        "White-label solutions",
        "API integration support",
        "24/7 monitoring capabilities",
        "Custom branding options"
      ]
    },
    {
      icon: <Building className="h-12 w-12 text-bsafe-600" />,
      title: "Enterprise Partners",
      description: "Protect your workforce with comprehensive safety solutions",
      features: [
        "Employee safety apps",
        "Real-time incident reporting",
        "Management dashboards",
        "Compliance reporting"
      ]
    },
    {
      icon: <Globe className="h-12 w-12 text-bsafe-600" />,
      title: "Technology Partners",
      description: "Integrate cutting-edge safety technology into your platform",
      features: [
        "SDK and API access",
        "Technical documentation",
        "Developer support",
        "Co-marketing opportunities"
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
    "Security Companies",
    "Alarm Centers",
    "Telecom Providers",
    "Rideshare Services",
    "Cell Phone Manufacturers",
    "Educational Institutions",
    "Healthcare Organizations",
    "Government Agencies",
    "Insurance Companies",
    "Property Management",
    "Event Management",
    "Transportation Services"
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
              Strategic <span className="text-bsafe-600">Partnerships</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto mb-8">
              Join forces with bSafe to revolutionize emergency response and create safer communities worldwide
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleBecomePartner}
                className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Become a Partner
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Partnership <span className="text-bsafe-600">Opportunities</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Discover how bSafe can enhance your business and create new revenue streams
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partnerTypes.map((type, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-8 hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className="mb-6">
                  {type.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-4">{type.title}</h3>
                <p className="text-dark/70 mb-6">{type.description}</p>
                <ul className="space-y-3">
                  {type.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>




      {/* 24/7 Alarm Monitoring Section */}

      {/* Partnership Benefits */}
      <section className="py-20 px-6 bg-white" ref={benefitsRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Why Partner with <span className="text-bsafe-600">bSafe</span>?
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Unlock new opportunities and drive growth with our proven partnership model
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-bsafe-50 rounded-lg w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{benefit.title}</h3>
                <p className="text-dark/70">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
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
            <Handshake className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Ready to Transform Emergency Response Together? 
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join our growing network of partners and help us create a safer world for everyone. Contact us for a discussion about partnership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             
              <button className="border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;