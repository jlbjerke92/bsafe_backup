import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { Building, Users, Shield, ArrowRight } from 'lucide-react';

const segments = [
  {
    icon: <Users className="h-8 w-8 text-bsafe-600" />,
    title: "For Investors",
    description: "bSafe provides a real-world, real-time next gen. solution to a multi-billion-dollar global safety and security market",
    bulletPoints: [
      "Solving a global, growing problem",
      "Enterprise-Grade Platform with proven demand",
      "Unique Technology with first-mover advantage",
      "Traction without traditional funding",
      "Personal mission, experienced team",
      "Scalable, repeatable business model",
      "Positioned for global growth",
      "Strong IP and legal backing"
    ],
    button: "Learn More",
  },
  {
    icon: <Building className="h-8 w-8 text-bsafe-600" />,
    title: "For Businesses and Corporates",
    description: "Protect your employees and facilities with enterprise-grade solutions.",
    bulletPoints:[
      "Small and medium size businesses",
      "Corporates",
      "Hospitality",
      "School and campus",
      "Lone workers",
      "Healthcare and social care",
      "Rideshare",
      "Real estate",
      "Non-profit",
      "Organizations"
    ],
    button: "Contact Us",
  },
  {
    icon: <Shield className="h-8 w-8 text-bsafe-600" />,
    title: "For Partner Integrations",
    description: "For entities requiring deeper integration of the bSafe technology, we offer API access for seamless integration, White-labeling options and dedicated technical support.",
      bulletPoints:[
      "Large entities",
      "Security companies",
      "Government",
      "Public safety and security",
      "Rideshare",
      "Mobile operators",
      "Electronic manufacturers",
      "First responders",
      "Alarm monitoring",
      "Military, police"
    ],
    button: "Partner With Us",
  },
];

const CallToAction = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    window.scrollTo(0, 0);
    navigate(path);
  };

  return (
    <section className="py-20 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
            Get in <span className="text-bsafe-600">Touch</span>
          </h2>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
            Ready to transform emergency response? Contact us to learn more about bSafe solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {segments.map((segment, index) => (
            <motion.div
              key={index}
              className="bg-light border border-gray-100 rounded-xl overflow-hidden shadow-soft hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="p-6 flex flex-col h-full">
                <div className="mb-4">
                  {segment.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{segment.title}</h3>
                <p className="text-dark/70 mb-6 flex-grow">{segment.description}</p>
                {segment.bulletPoints && (
                  <ul className="space-y-2 mb-6 text-left">
                    {segment.bulletPoints.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-bsafe-600 flex-shrink-0 mt-2"></div>
                        <span className="text-dark/80 text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <button 
                  onClick={() => handleNavigation(index === 0 ? '/how-it-works' : '/contact')}
                  className="mt-auto flex items-center justify-center gap-2 bg-bsafe-600 hover:bg-bsafe-700 text-white px-6 py-3 rounded-lg font-medium transition-colors w-full"
                >
                  {segment.button}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CallToAction;