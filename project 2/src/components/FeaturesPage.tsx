import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Mic, 
  MapPin, 
  Brain, 
  Video, 
  Code, 
  Bell, 
  Users, 
  Phone, 
  Clock,
  ArrowRight 
} from 'lucide-react';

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

const detailedFeatures = [
  {
    icon: <Bell className="h-6 w-6 text-red-600" />,
    title: "SOS Alarm",
    description: "When the SOS alarm is activated, audio and video will automatically start to record.",
    videoUrl: "https://www.youtube.com/embed/XKvp918WPVo"
  },
  {
    icon: <Mic className="h-6 w-6 text-bsafe-600" />,
    title: "Voice Activation",
    description: "Simply activate the SOS alarm with your voice even if your cell phone is stowed away.",
    videoUrl: "https://www.youtube.com/embed/DNojQaQwoqE"
  },
  {
    icon: <Video className="h-6 w-6 text-bsafe-600" />,
    title: "Live Streaming",
    description: "Your guardians can see and hear everything that is happening in real time.",
    videoUrl: "https://www.youtube.com/embed/4bWs51QGa-Y"
  },
  {
    icon: <Video className="h-6 w-6 text-red-600" />,
    title: "Recording",
    description: "When the SOS alarm is activated, audio and video are automatically recording.",
    videoUrl: "https://www.youtube.com/embed/ZHAOKEIKwCQ"
  },
  {
    icon: <MapPin className="h-6 w-6 text-green-600" />,
    title: "Follow Me",
    description: "Your friends and family can join your journey virtually via live GPS-tracking.",
    videoUrl: "https://www.youtube.com/embed/JqJhR8TbC6E"
  },
  {
    icon: <Phone className="h-6 w-6 text-blue-600" />,
    title: "Fake Call",
    description: "Get your phone to call you and get out of unpleasant or threatening situations.",
    videoUrl: "https://www.youtube.com/embed/1r1i_8dEv8Y"
  },
  {
    icon: <Users className="h-6 w-6 text-purple-600" />,
    title: "Guardians",
    description: "Your guardians are individuals designated by you to receive alerts and notifications in case of an emergency, unpleasant or threatening situations.",
    videoUrl: "https://www.youtube.com/embed/W_CpA2eRQkE"
  },
  {
    icon: <MapPin className="h-6 w-6 text-bsafe-600" />,
    title: "I'm Here",
    description: "Use this feature to check-in and share your location with your guardians.",
    videoUrl: "https://www.youtube.com/embed/BviM6FWHlTo"
  },
  {
    icon: <Clock className="h-6 w-6 text-orange-600" />,
    title: "Timer Alarm",
    description: "Define how long you want bSafe to follow you, in case of an emergency situation.",
    videoUrl: "https://www.youtube.com/embed/XBcbMXmjxoM"
  }
];

const FeaturesPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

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
              Introducing <span className="text-red-600">bSafe</span> Revolutionizing <span className="text-red-600">Features</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto mb-6">
              bSafe is probably the world's most advanced mobile safety platform, combining real-time alerts, smart tracking, and AI-driven emergency response.
            </p>
            <p className="text-xl font-semibold text-bsafe-600 max-w-2xl mx-auto">
              "Designed for scale. Built for trust. Ready for your ecosystem."
            </p>
          </motion.div>

          {/* Main Features */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-soft group hover:-translate-y-1 transition-all duration-300"
                variants={itemVariants}
              >
                <div className="mb-4 bg-bsafe-50 rounded-lg w-16 h-16 flex items-center justify-center group-hover:bg-bsafe-100 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">{feature.title}</h3>
                <p className="text-dark/70">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Complete <span className="text-bsafe-600">Feature</span> Overview
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Discover all the powerful features that make bSafe the most comprehensive personal safety platform.
            </p>
          </motion.div>

          {/* YouTube Video Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailedFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl overflow-hidden hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Video Section */}
                <div className="relative aspect-video bg-gray-900">
                  <iframe
                    src={feature.videoUrl}
                    title={`${feature.title} Demo`}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                
                {/* Content Section */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    {feature.icon}
                    <h3 className="text-xl font-bold text-dark">{feature.title}</h3>
                  </div>
                  <p className="text-dark/70">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-6">
              Experience the Complete Safety Solution
            </h2>
            <p className="text-xl text-dark/70 mb-8 max-w-2xl mx-auto">
              With all these powerful features working together, bSafe provides comprehensive protection for any situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="border-2 border-bsafe-600 hover:bg-bsafe-50 text-bsafe-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;