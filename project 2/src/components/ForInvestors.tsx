import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  Users, 
  Target,
  Globe,
  Award,
  DollarSign,
  CheckCircle,
  ArrowRight,
  Building,
  Smartphone,
  Video,
  MapPin,
  Mic
} from 'lucide-react';

const ForInvestors = () => {
  const navigate = useNavigate();

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [reasonsRef, reasonsInView] = useInView({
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

  const investmentReasons = [
    {
      icon: <TrendingUp className="h-8 w-8 text-red-600" />,
      title: "1. Solving a Global, Growing Problem",
      description: "Violence, sexual assault, and workplace emergencies are on the rise worldwide — across schools, offices, homes, and public spaces. bSafe provides a real-world, real-time solution to a multi-billion-dollar global safety and security market."
    },
    {
      icon: <Building className="h-8 w-8 text-bsafe-600" />,
      title: "2. Enterprise-Grade Platform With Proven Demand",
      description: "Already integrated with global emergency services platforms like Sentinel and MasterMind, bSafe is being tested or requested by Samsung, Tesla, telecoms, government agencies, and ride-share operators — validating strong B2B and B2B2C market fit."
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      title: "3. Unique Technology with First-Mover Advantage",
      description: "bSafe is the only platform that offers:",
      features: [
        "Live audio & video streaming to alarm centers",
        "Automatic recording for documentation and legal protection",
        "GPS tracking and real-time location updates",
        "Full integration with national alarm monitoring infrastructure"
      ]
    },
    {
      icon: <Target className="h-8 w-8 text-green-600" />,
      title: "4. Traction Without Traditional Funding",
      description: "Built with minimal external capital, bSafe has already reached global users, been featured in international media, and secured major enterprise interest — proving high ROI potential and operational resilience."
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "5. Personal Mission, Experienced Team",
      description: "Founded by Rich Larsen, a serial entrepreneur with 3 exits and a deep personal motivation after his daughter's trauma. The team blends tech, law, telecom, and public safety expertise with a shared mission: saving lives and creating safer societies."
    },
    {
      icon: <DollarSign className="h-8 w-8 text-green-600" />,
      title: "6. Scalable, Repeatable Business Model",
      description: "With both free and premium tiers, bSafe offers:",
      features: [
        "SaaS-based revenue from enterprise clients",
        "Subscription income from end-users",
        "White-labeled integration and API monetization"
      ]
    },
    {
      icon: <Globe className="h-8 w-8 text-blue-600" />,
      title: "7. Positioned for Global Growth",
      description: "Active in the UK and Australia, with alarm monitoring soon launching in the U.S., UAE, and India. bSafe is ready for large-scale international rollout and enterprise partnership expansion."
    },
    {
      icon: <Award className="h-8 w-8 text-bsafe-600" />,
      title: "8. Strong IP and Legal Backing",
      description: "Supported by respected legal advisors, including John Christian Elden, and with U.S. patent counsel seeing it as a societal game-changer, bSafe has defensible tech and international credibility."
    }
  ];

  const keyFeatures = [
    {
      icon: <Video className="h-6 w-6 text-red-600" />,
      title: "Live Streaming"
    },
    {
      icon: <Mic className="h-6 w-6 text-bsafe-600" />,
      title: "Voice Activation"
    },
    {
      icon: <MapPin className="h-6 w-6 text-green-600" />,
      title: "GPS Tracking"
    },
    {
      icon: <Shield className="h-6 w-6 text-purple-600" />,
      title: "Auto Recording"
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
              For <span className="text-bsafe-600">Investors</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto mb-8">
              Why Invest in bSafe Technology Inc.?
            </p>
            <p className="text-lg text-dark/70 max-w-4xl mx-auto mb-8">
              bSafe provides a real-world, real-time next gen. solution to a multi-billion-dollar global safety and security market
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleContactUs}
                className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Technology Features */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-dark mb-4">
              Revolutionary <span className="text-red-600">Technology</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              The only platform combining all critical emergency response features in one solution
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {keyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={heroInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <div className="mb-3 bg-white rounded-lg w-12 h-12 flex items-center justify-center mx-auto">
                  {feature.icon}
                </div>
                <h4 className="font-bold text-dark text-sm">{feature.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Reasons */}
      <section className="py-20 px-6 bg-gray-50" ref={reasonsRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={reasonsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              8 Reasons to <span className="text-bsafe-600">Invest</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              A compelling investment opportunity in the rapidly growing emergency response market
            </p>
          </motion.div>

          <div className="space-y-8">
            {investmentReasons.map((reason, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-8 hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={reasonsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-start gap-6">
                  <div className="bg-light rounded-lg w-16 h-16 flex items-center justify-center flex-shrink-0">
                    {reason.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-dark mb-4">{reason.title}</h3>
                    <p className="text-dark/70 mb-4 leading-relaxed">{reason.description}</p>
                    {reason.features && (
                      <ul className="space-y-2">
                        {reason.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                            <span className="text-dark/80">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-gradient-to-r from-bsafe-600 to-bsafe-700 rounded-xl p-8 md:p-12 text-white relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={reasonsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                                 radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
                backgroundSize: '60px 60px'
              }}></div>
            </div>

            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                Multi-Billion Dollar Market Opportunity
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold mb-2">$137.45B</div>
                  <div className="text-sm text-white/90">Incident & Emergency Management Market (2024)</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold mb-2">$754.19B</div>
                  <div className="text-sm text-white/90">Homeland Security & Emergency Management (2023)</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold mb-2">6.1%</div>
                  <div className="text-sm text-white/90">CAGR Growth Rate</div>
                </div>
              </div>
              <p className="text-lg text-white/90 max-w-3xl mx-auto">
                bSafe is positioned to capture significant market share in this rapidly expanding industry with our unique, 
                first-mover technology advantage.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gray-50" ref={ctaRef}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <TrendingUp className="h-16 w-16 text-bsafe-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              Ready to Join Our Mission?
            </h2>
            <p className="text-xl text-dark/70 mb-8 max-w-2xl mx-auto">
              Partner with us to revolutionize emergency response and create safer communities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleContactUs}
                className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </button>
          
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ForInvestors;