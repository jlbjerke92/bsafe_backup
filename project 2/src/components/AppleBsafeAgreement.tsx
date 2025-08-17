import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Smartphone, 
  Shield, 
  Video, 
  Handshake,
  CheckCircle,
  Quote,
  Mic,
  MapPin
} from 'lucide-react';

const AppleBsafeAgreement = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: <Shield className="h-6 w-6 text-bsafe-600" />,
      title: "Discreet SOS Activation",
      description: "Users can trigger an SOS alarm through voice commands or a paired Bluetooth button without accessing their device.",
      highlight: "🔒"
    },
    {
      icon: <Video className="h-6 w-6 text-bsafe-600" />,
      title: "Real-Time Emergency Response",
      description: "Upon activation, bSafe initiates live audio and video streaming, GPS tracking, and automatic recording.",
      highlight: "📡"
    },
    {
      icon: <Handshake className="h-6 w-6 text-bsafe-600" />,
      title: "Commitment to Safety",
      description: "This collaboration underscores Apple and bSafe's shared dedication to leveraging technology for enhanced personal security.",
      highlight: "🤝"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-50" ref={ref} id="apple-bsafe">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
            Apple & <span className="text-bsafe-600">bSafe</span>: Advancing Personal Safety Technology
          </h2>
          <p className="text-lg text-dark/70 max-w-3xl mx-auto">
            Seamless Integration with iOS Ecosystem
          </p>
        </motion.div>

        {/* Main Partnership Card */}
        <motion.div
          className="bg-white rounded-xl shadow-soft overflow-hidden mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white p-3 rounded-lg shadow-md">
                <img 
                  src="/[CITYPNG.COM]Silver Metal Apple Logo Icon PNG - 1000x1000.png" 
                  alt="Apple Logo" 
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Strategic Partnership</h3>
                <p className="text-white/80">Seamless Integration with iOS Ecosystem</p>
              </div>
            </div>
            <p className="text-lg text-white/90">
              Apple has integrated bSafe's innovative safety features into its ecosystem, allowing bSafe app users to activate SOS alerts 
              even when their iPhone is in a pocket, purse, or jacket.
            </p>
          </div>

          {/* Features Grid */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-light border border-gray-100 rounded-lg p-6 hover:shadow-soft transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-2xl">{feature.highlight}</span>
                    <div>
                      <h4 className="font-bold text-dark mb-2">{feature.title}</h4>
                      <p className="text-dark/70 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Apple Campaign Quote */}
            <div className="bg-gradient-to-br from-bsafe-50 to-gray-50 rounded-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                <Quote className="h-8 w-8 text-bsafe-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-bold text-dark mb-4">Apple's Campaign Feature</h4>
                  <div className="space-y-4 text-dark/80">
                    <blockquote className="italic">
                      "The bSafe app helps prevent and reduce crime, violence, and assaults. The SOS button automatically starts audio and video recording, 
                      via voice command if needed. When SOS is activated, the Live Streaming feature lets your guardians see and hear what's happening in real time."
                    </blockquote>
                    <blockquote className="italic">
                      "There are also Follow Me and I'm Here features that offer live GPS tracking so trusted contacts know where you are, 
                      while Fake Call can be used to get out of uncomfortable or potentially threatening situations."
                    </blockquote>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-6 mt-6">
                <blockquote className="italic text-dark/80 text-lg">
                  "Creating a safer world and addressing violence means fostering spaces where everyone's voice is heard, respected, and valued. 
                  It's about ensuring that no one feels diminished or threatened, whether it's in the workplace, at home, or on the streets. 
                  Together, we can build a culture where everyone feels empowered, supported, and, ultimately, safe from violence."
                </blockquote>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Benefits */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-white rounded-xl p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-4">
              <Mic className="h-8 w-8 text-bsafe-600" />
              <h4 className="text-lg font-bold text-dark">Voice-Activated Safety</h4>
            </div>
            <p className="text-dark/70">
              Revolutionary hands-free emergency activation that works even when your device is out of reach, 
              providing unprecedented accessibility in critical situations.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="h-8 w-8 text-bsafe-600" />
              <h4 className="text-lg font-bold text-dark">Instant Location Sharing</h4>
            </div>
            <p className="text-dark/70">
              Precise GPS tracking and live streaming capabilities ensure emergency responders have 
              real-time situational awareness for faster, more effective response.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppleBsafeAgreement;