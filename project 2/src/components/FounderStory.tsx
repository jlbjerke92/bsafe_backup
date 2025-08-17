import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Heart, 
  Shield, 
  Users, 
  Lightbulb, 
  Target,
  ArrowRight,
  Quote
} from 'lucide-react';

const FounderStory = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const storySteps = [
    {
      icon: <Heart className="h-8 w-8 text-accent-600" />,
      title: "The Attack",
      description: "Charlen was attacked and struggled with guilt, shame, anxiety and suicidal thoughts for many years"
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-bsafe-600" />,
      title: "The Reflection",
      description: "Rich sat down with Charlen to reflect on how the incident could have been avoided"
    },
    {
      icon: <Shield className="h-8 w-8 text-bsafe-600" />,
      title: "The Solution",
      description: "Together, they developed features that could have prevented the attack and collected evidence"
    },
    {
      icon: <Target className="h-8 w-8 text-bsafe-600" />,
      title: "The Mission",
      description: "To empower individuals and organizations with real-time, reliable personal safety technology that prevents harm, saves lives, and builds a safer world for everyone — everywhere."
    }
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
      icon: <Heart className="h-6 w-6 text-accent-600" />,
      title: "Organizational Value",
      description: "Increased reputation and value as a measure to protect employees and clients"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white" ref={ref} id="founder-story">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
            Technology Based on <span className="text-bsafe-600">Real Incidents</span>
          </h2>
          <p className="text-lg text-dark/70 max-w-3xl mx-auto">
            An essential part of what makes bSafe unique is that our features are based on a real attack and 
            a father-daughter team's desire to prevent others from experiencing similar traumatic situations.
          </p>
        </motion.div>

        {/* The Story */}
        <motion.div
          className="bg-gradient-to-br from-gray-50 to-bsafe-50 rounded-xl p-8 md:p-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                From Attack to World-Leading Technology
              </h3>
              <p className="text-dark/80 mb-6">
                Charlen was attacked. She struggled with guilt, shame, anxiety and suicidal thoughts for many years, 
                until one day when her father Rich sat down with her. Together, they reflected on how the incident 
                could have been avoided.
              </p>
              <p className="text-dark/80 mb-6">
                Based on Charlen's experience, they started to develop features that could have prevented the attack, 
                warned her friends and family, and collected evidence for later use in court.
              </p>
              
              <div className="bg-white rounded-lg p-6 border-l-4 border-bsafe-600">
                <Quote className="h-8 w-8 text-bsafe-600 mb-4" />
                <p className="text-lg italic text-dark/80 mb-4">
                  "If I had bSafe, my attack could've been prevented and I wouldn't have had to struggle as much as I've done"
                </p>
                <p className="text-sm font-medium text-bsafe-600">— Charlen Larsen</p>
              </div>
            </div>

            <div className="space-y-6">
              {storySteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <div className="bg-white rounded-lg p-3 shadow-soft">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark mb-2">{step.title}</h4>
                    <p className="text-dark/70 text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Industry Transformation */}
        <motion.div
          className="bg-dark rounded-xl p-8 md:p-12 text-white mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Transforming the Emergency Response Industry
            </h3>
            <p className="text-white/90 max-w-3xl mx-auto">
              The global emergency response market will experience disruption during the next 1-5 years in the same way 
              that occurred with tourism (Airbnb) and taxis (Uber) 10 years ago.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-bsafe-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-bold mb-2">Digital Integration</h4>
              <p className="text-white/80 text-sm">Integrate our technology into your existing platforms</p>
            </div>
            <div className="text-center">
              <div className="bg-bsafe-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-bold mb-2">Instant Access</h4>
              <p className="text-white/80 text-sm">Give customers and staff access to instant emergency response</p>
            </div>
            <div className="text-center">
              <div className="bg-bsafe-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-bold mb-2">Smart Technology</h4>
              <p className="text-white/80 text-sm">Making emergency response more accessible and affordable</p>
            </div>
          </div>
        </motion.div>

        {/* Value of Solutions */}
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
              <h4 className="font-bold text-dark mb-4">Organizational Benefits</h4>
              <ul className="space-y-2 text-sm text-dark/80">
                <li>• Proactive action to prevent incidents increases workplace security</li>
                <li>• Proven to generate less sick leave and higher employee engagement</li>
                <li>• Reduces overall costs for the company</li>
                <li>• Increased attendance and productivity</li>
              </ul>
            </div>
            <div className="bg-bsafe-50 border border-bsafe-200 rounded-xl p-6">
              <h4 className="font-bold text-dark mb-4">Emergency Services Benefits</h4>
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
  );
};

export default FounderStory;