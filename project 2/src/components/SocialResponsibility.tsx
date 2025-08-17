import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Heart, 
  Shield, 
  Users, 
  Building, 
  TrendingDown, 
  Award,
  Globe,
  Target,
  CheckCircle
} from 'lucide-react';

const SocialResponsibility = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const purposes = [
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
  ];

  const benefits = [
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
  ];

  const supportedCommunities = [
    "Refugee camps",
    "Schools and universities",
    "Organizations and businesses",
    "Cities and municipalities",
    "Societies at large"
  ];

  return (
    <section className="py-20 px-6 bg-gray-50" ref={ref} id="social-responsibility">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
          {purposes.map((purpose, index) => (
            <motion.div
              key={index}
              className="bg-white border border-gray-100 rounded-xl p-8 text-center hover:shadow-soft transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-dark mb-4">
             Keep your Employees, Students and Customers safe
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
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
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
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
              {supportedCommunities.map((community, index) => (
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
  );
};

export default SocialResponsibility;