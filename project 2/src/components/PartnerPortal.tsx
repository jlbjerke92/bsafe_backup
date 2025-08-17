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
  Code,
  Palette,
  Smartphone,
  Lock,
  Eye,
  Clock,
  MapPin,
  Video,
  Mic,
  Brain
} from 'lucide-react';

const PartnerPortal = () => {
  const navigate = useNavigate();

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [featuresRef, featuresInView] = useInView({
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

  const handleContactUs = () => {
    window.scrollTo(0, 0);
    navigate('/contact');
  };

  const handlePartnerships = () => {
    window.scrollTo(0, 0);
    navigate('/partnerships');
  };

  const portalFeatures = [
    {
      icon: <Lock className="h-8 w-8 text-bsafe-600" />,
      title: "Secure Access",
      description: "Dedicated partner login with secure authentication and role-based access control."
    },
    {
      icon: <Code className="h-8 w-8 text-bsafe-600" />,
      title: "API Documentation",
      description: "Complete technical documentation, SDKs, and integration guides for seamless implementation."
    },
    {
      icon: <Eye className="h-8 w-8 text-bsafe-600" />,
      title: "Real-time Dashboard",
      description: "Monitor your integration performance, user metrics, and system health in real-time."
    },
    {
      icon: <Palette className="h-8 w-8 text-bsafe-600" />,
      title: "White-label Tools",
      description: "Customize the bSafe platform with your branding, colors, and organizational identity."
    },
    {
      icon: <Users className="h-8 w-8 text-bsafe-600" />,
      title: "Support Center",
      description: "Direct access to our technical support team and comprehensive knowledge base."
    },
    {
      icon: <Target className="h-8 w-8 text-bsafe-600" />,
      title: "Analytics & Reporting",
      description: "Detailed analytics on usage patterns, emergency responses, and system performance."
    }
  ];

  const partnerBenefits = [
    {
      icon: <Zap className="h-6 w-6 text-green-600" />,
      title: "Rapid Deployment",
      description: "Get your integration live in days, not months, with our streamlined onboarding process."
    },
    {
      icon: <Shield className="h-6 w-6 text-bsafe-600" />,
      title: "Enterprise Security",
      description: "Bank-level security protocols ensure your data and users are always protected."
    },
    {
      icon: <Globe className="h-6 w-6 text-blue-600" />,
      title: "Global Scalability",
      description: "Our infrastructure scales globally to support your growing user base."
    },
    {
      icon: <Award className="h-6 w-6 text-purple-600" />,
      title: "Proven Technology",
      description: "Leverage our battle-tested platform trusted by industry leaders worldwide."
    }
  ];

  const accessLevels = [
    {
      title: "Integration Partner",
      description: "Full API access, technical documentation, and integration support",
      features: [
        "Complete API access",
        "Technical documentation",
        "Integration support",
        "Basic analytics"
      ]
    },
    {
      title: "White-label Partner",
      description: "Complete platform customization with your branding and identity",
      features: [
        "Full platform customization",
        "Custom branding options",
        "Advanced analytics",
        "Priority support"
      ]
    },
    {
      title: "Enterprise Partner",
      description: "Comprehensive partnership with dedicated support and custom solutions",
      features: [
        "Custom feature development",
        "Dedicated account manager",
        "24/7 priority support",
        "Custom SLA agreements"
      ]
    }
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
              <span className="text-bsafe-600">Partner</span> Portal
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto mb-8">
              Access powerful tools, resources, and support to integrate bSafe's emergency response technology 
              into your platform and serve your customers better.
            </p>
            
            <div className="max-w-4xl mx-auto mb-8">
              <p className="text-lg text-dark/80 mb-6">
                Your gateway to safer communities and smarter emergency solutions.
              </p>
              <p className="text-lg text-dark/70 mb-6">
                The bSafe Partner Portal is a secure, all-in-one platform designed for our partners, resellers, alarm centers, and enterprise clients to seamlessly manage and scale safety solutions.
              </p>
              
              <div className="bg-light border border-gray-100 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-dark mb-4">Through the portal, partners can:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">Manage user access and emergency coverage</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">Generate and manage API tokens</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">Monitor real-time usage and alerts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">Access technical documentation, including Swagger API specs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">Launch integrations with emergency response systems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">View resources, training materials, and support</span>
                  </li>
                </ul>
              </div>
              
              <p className="text-lg text-dark/70 mb-6">
                Whether you're an alarm center, corporate security provider, or technology integrator, the bSafe Partner Portal gives you full control and visibility — so you can deliver proactive protection to your customers or team, wherever they are.
              </p>
              
              <div className="bg-bsafe-50 border border-bsafe-200 rounded-lg p-4">
                <p className="text-bsafe-800 font-medium">
                  <strong>Want access to the portal?</strong> Contact us to become a certified bSafe partner.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleContactUs}
                className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Request Portal Access
                <ArrowRight className="h-5 w-5" />
              </button>
           
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portal Features */}
      <section className="py-20 px-6 bg-white" ref={featuresRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Portal <span className="text-bsafe-600">Features</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Everything you need to successfully integrate and manage bSafe technology in your organization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portalFeatures.map((feature, index) => (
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

     

      {/* Technology Overview */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Technology <span className="text-bsafe-600">Integration</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Access the world's most advanced emergency response technology through our partner portal.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: <Mic className="h-6 w-6 text-red-600" />, title: "Voice Activation" },
              { icon: <MapPin className="h-6 w-6 text-green-600" />, title: "GPS Tracking" },
              { icon: <Video className="h-6 w-6 text-blue-600" />, title: "Live Streaming" },
              { icon: <Brain className="h-6 w-6 text-purple-600" />, title: "AI Response" }
            ].map((tech, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={featuresInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              >
                <div className="mb-3 bg-white rounded-lg w-12 h-12 flex items-center justify-center mx-auto">
                  {tech.icon}
                </div>
                <h4 className="font-bold text-dark text-sm">{tech.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Benefits */}
      <section className="py-20 px-6 bg-gray-50" ref={benefitsRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Partner <span className="text-bsafe-600">Benefits</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Unlock new opportunities and drive growth with our comprehensive partner program.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4 bg-light rounded-lg w-16 h-16 flex items-center justify-center mx-auto">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{benefit.title}</h3>
                <p className="text-dark/70 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-bsafe-600" ref={ctaRef}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <Handshake className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join our partner network and start integrating the world's most advanced emergency response technology today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleContactUs}
                className="bg-white text-bsafe-600 hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Contact Us for Access
                <ArrowRight className="h-5 w-5" />
              </button>
              <button 
                onClick={handlePartnerships}
                className="border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Learn More About Partnerships
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PartnerPortal;