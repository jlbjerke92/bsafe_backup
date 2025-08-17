import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Shield, 
  Users, 
  Lightbulb, 
  Target,
  ArrowRight,
  Quote,
  TrendingDown,
  Award,
  Globe,
  Building,
  CheckCircle,
  Linkedin
} from 'lucide-react';

const AboutUs = () => {
  const navigate = useNavigate();

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleScheduleDemo = () => {
    window.scrollTo(0, 0);
    navigate('/our-team');
  };

  const [storyRef, storyInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [testimonialsRef, testimonialsInView] = useInView({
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
    }
  ];

  const testimonials = [
   {
    quote: "Not only do I predict that it will it be a huge commercial success, but I also think that it is also potentially a societal game changer, helping ensure not only personal safety, but also as a tool to help ensure fair and equal justice for all members of the community.",
    author: "Roy Rosser",
    title: "Patent Agent at R.R (Princeton)",
  },
    {
      quote: "The bSafe solution with alert video streaming is a game changer when it comes to personal alert technology, and with the addition of full 24/7 monitoring makes the bSafe solution the premium safety solution for anyone on their own or at risk",
      author: "Gavin Anthony",
      title: "CEO of GKA Technology/MySafe Place",
    },
    {
      quote: "At Nightingale, we believe emergency response is a team sport. Combining the alert ability of bSafe and our drone's ability to respond, the complete solution will be more effective than each of the technologies alone",
      author: "Jack Wu",
      title: "CEO Nightingale Security Inc",
    },
    {
      quote: "Crime and violence have enormous global socio-economic impacts, our alliance with our partners allow us to offer a comprehensive solution that not only enhances personal safety but also bridges the gap between personal and public security. If we manage to prevent, handle and document crime, we might help improve safety, mental health, quality of life for millions of people globally",
      author: "Rich Larsen",
      title: "CEO and Founder of bSafe",
    },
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
              About <span className="text-bsafe-600">bSafe</span>
            </h1>
            <div className="max-w-4xl mx-auto mb-8 space-y-6">
              <p className="text-xl text-dark/70">
                bSafe is a Delaware C-Corp with offices in Silicon Valley, San Francisco and Norway. bSafe is a world leading safety technology company dedicated to protecting lives through smart, proactive solutions. Founded by Rich Larsen and his daughter Charlen on a personal mission to create a safer world, bSafe combines cutting-edge AI, real-time data, and intuitive design to prevent harm and empower people in moments when it matters most.
              </p>
              
              <p className="text-lg text-dark/70">
                Our flagship platform helps individuals, families, businesses, and institutions stay connected and protected — whether walking home at night, responding to an emergency, or caring for loved ones.
              </p>
              
              <p className="text-lg text-dark/70">
                With features like voice-activated alarms, live GPS tracking, automatic alerts, and now BEARS (bSafe Emergency Alert and Response System), bSafe is setting a new standard for personal and community safety.
              </p>
              
              <p className="text-lg text-dark/70">
                We believe safety is a human right — not a privilege. That's why we design technology that's inclusive, easy to use, and built to work when everything else fails.
              </p>
              
              <p className="text-xl font-semibold text-bsafe-600">
                Our Mission is to keep our loved ones and communities safe
              </p>
            </div>
            <div className="flex justify-center">
              <button 
                onClick={handleScheduleDemo}
                className="bg-white text-bsafe-600 hover:bg-white/90 transition-colors px-8 py-3 rounded-lg font-semibold"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Founder Mission Statement */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-900 via-bsafe-900 to-gray-800 relative overflow-hidden">
        {/* Who We Are Section */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
                Who <span className="text-bsafe-600">We Are</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              {/* Rich Larsen */}
              <motion.div
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="bg-light border border-gray-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group-hover:-translate-y-2">
                  {/* Profile Image with Gradient Background */}
                  <div className="relative h-80 bg-gradient-to-br from-bsafe-600 via-bsafe-700 to-bsafe-800 flex items-center justify-center overflow-hidden">
                    {/* Decorative Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                                         radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
                        backgroundSize: '50px 50px'
                      }}></div>
                    </div>
                    
                    {/* Profile Image */}
                    <div className="relative z-10">
                      <img 
                        src="/rich-larsen.jpg"
                        alt="Rich Larsen profile"
                        className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-2xl transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div 
                        className="w-48 h-48 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white shadow-2xl absolute top-0 left-0"
                        style={{ display: 'none' }}
                      >
                        <span className="text-5xl font-bold text-white">RL</span>
                      </div>
                    </div>

                    {/* LinkedIn Icon */}
                    <div className="absolute top-4 right-4 z-20">
                      <a
                        href="https://www.linkedin.com/in/richlarsen-bsafe/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors group/linkedin"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="h-5 w-5 text-white group-hover/linkedin:scale-110 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-dark mb-2 group-hover:text-bsafe-600 transition-colors">
                        Rich Larsen
                      </h3>
                      <p className="text-bsafe-600 font-semibold mb-4">
                        Founder & CEO
                      </p>
                    </div>

                    <p className="text-dark/70 leading-relaxed">
                      Rich Larsen is a serial entrepreneur, tech pioneer, and the visionary founder behind bSafe Technology Inc.

With three successful exits behind him, Rich has spent over two decades at the intersection of technology, human behavior, and purpose-driven innovation. 

He was one of the first in Europe to pioneer voice calls over the internet via cell phones, setting the stage for today’s mobile communication revolution.

Driven by a bold mission and grounded in experience, Rich continues to build technology that doesn't just connect people — it protects them.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Reza K */}
              <motion.div
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="bg-light border border-gray-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group-hover:-translate-y-2">
                  {/* Profile Image with Gradient Background */}
                  <div className="relative h-80 bg-gradient-to-br from-accent-600 via-accent-700 to-accent-800 flex items-center justify-center overflow-hidden">
                    {/* Decorative Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                                         radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
                        backgroundSize: '50px 50px'
                      }}></div>
                    </div>
                    
                    {/* Profile Image */}
                    <div className="relative z-10">
                      <img 
                        src="/Reza.png"
                        alt="Reza profile"
                        className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-2xl transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div 
                        className="w-48 h-48 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white shadow-2xl absolute top-0 left-0"
                        style={{ display: 'none' }}
                      >
                        <span className="text-5xl font-bold text-white">RK</span>
                      </div>
                    </div>

                    {/* LinkedIn Icon */}
                    <div className="absolute top-4 right-4 z-20">
                      <a
                        href="https://www.linkedin.com/in/rezak/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors group/linkedin"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="h-5 w-5 text-white group-hover/linkedin:scale-110 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-dark mb-2 group-hover:text-bsafe-600 transition-colors">
                       Reza Kazemipour
                      </h3>
                      <p className="text-bsafe-600 font-semibold mb-4">
                        Co-founder and Chief, Revenue Officer
                      </p>
                    </div>

                    <p className="text-dark/70 leading-relaxed">
                     With over 30 years of experience in revenue strategy, business development, and global market expansion, Reza drives bSafe’s growth by building scalable partnerships, expanding enterprise adoption, and optimizing the company’s go-to-market strategy.

He has a proven track record of generating multi-million-dollar revenue pipelines on forging strategic alliances with telecoms, governments, corporations, and NGOs and deploy bSafe’s innovative safety technology across diverse markets worldwide.

Reza help early-stage companies secure funding, scale operations, and implement effective GTM strategies. He has successfully negotiated multi-billion-dollar M&A transactions and has deep expertise in scaling both SaaS and tech-enabled platforms.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Charlen Larsen */}
            <div className="max-w-md mx-auto mb-12">
              <motion.div
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="bg-light border border-gray-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group-hover:-translate-y-2">
                  {/* Profile Image with Gradient Background */}
                  <div className="relative h-80 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 flex items-center justify-center overflow-hidden">
                    {/* Decorative Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                                         radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
                        backgroundSize: '50px 50px'
                      }}></div>
                    </div>
                    
                    {/* Profile Image */}
                    <div className="relative z-10">
                      <img 
                        src="/charlen.png"
                        alt="Charlen Larsen profile"
                        className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-2xl transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div 
                        className="w-48 h-48 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white shadow-2xl absolute top-0 left-0"
                        style={{ display: 'none' }}
                      >
                        <span className="text-5xl font-bold text-white">CL</span>
                      </div>
                    </div>

                    {/* LinkedIn Icon */}
                    <div className="absolute top-4 right-4 z-20">
                      <a
                        href="https://www.linkedin.com/in/charlenlarsen/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors group/linkedin"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="h-5 w-5 text-white group-hover/linkedin:scale-110 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-dark mb-2 group-hover:text-bsafe-600 transition-colors">
                        Charlen Larsen
                      </h3>
                      <p className="text-bsafe-600 font-semibold mb-4">
                        Co-founder. Sexual Assault Survivor
                      </p>
                    </div>

                    <p className="text-dark/70 leading-relaxed">
                      Charlen Larsen is the inspiration behind bSafe. After surviving a traumatic personal experience in her teens, she chose to turn her story into strength—not just for herself, but for others. Her courage sparked the creation of a global safety platform designed to prevent violence and protect lives. 
                      
Charlen gave birth to her first child in April 2025—a daughter—who now inspires her even more deeply. Her dream is for her daughter to grow up in a world where safety, dignity, and freedom are not privileges, but rights. Charlen’s strength and vision continue to guide bSafe’s mission to build safer communities for all.

                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
            {/* Our Team Button */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button 
                onClick={() => {
                  window.scrollTo(0, 0);
                  navigate('/our-team');
                }}
                className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 mx-auto"
              >
                Our Team
                <ArrowRight className="h-5 w-5" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                             radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
           
            
            {/* Mission Statement */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl">
              <div className="space-y-6 text-white/90 text-lg leading-relaxed">
               <h3 className="text-3xl md:text-4xl font-display font-bold text-light mb-4">
             Mission
            </h3>
                <p className="font-medium">"Some founders chase hype. Others stay the course.</p>
                
                <p>I've lost count of how many times I've crossed the Atlantic.<br />
                Not for funding.<br />
                For understanding.</p>
                
                <p>Understanding the global safety and security market.<br />
                Understanding people, business culture — and yes, investors.<br />
                Because if you're going to build a solution the world needs, you have to understand the world first.</p>
                
                <p>While building bSafe, I've left my family behind for weeks at a time.<br />
                It's a cost few talk about.<br />
                But when your mission is personal — when it was born out of something real — you stay.<br />
                You push.<br />
                You learn.<br />
                You adapt.</p>
                
                <p className="font-semibold text-white">And now we're here:</p>
                <p>A real incident and safety platform built from lived experience —<br />
                That's being requested by global names like Tesla, Samsung, rideshare platforms, mobile operators, governments, and B2B organizations that truly care about the safety of their people.</p>
                
                <p>We didn't buy our way into these conversations.<br />
                We earned it — with grit, proof, and purpose.</p>
                
                <p className="font-semibold text-xl text-white">I'm not here to impress.<br />
                I'm here to build something that lasts."</p>
              </div>
              
              {/* Attribution */}
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-bsafe-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">RL</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-white text-lg">Rich Larsen</h4>
                    <p className="text-bsafe-300 text-sm">Founder and CEO, bSafe Technology Inc.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 px-6 bg-white" ref={storyRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={storyInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              History: Technology Based on <span className="text-bsafe-600">Real Incidents</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-3xl mx-auto">
              An essential part of what makes bSafe unique is that our features are based on a real attack and 
              a father-daughter team's desire to prevent others from experiencing similar traumatic situations.
            </p>
          </motion.div>

          {/* The Story */}
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 md:p-12 mb-16 text-white relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={storyInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1" fill="white"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dots)" />
              </svg>
            </div>
            
            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                    From Attack to World-Leading Technology
                  </h3>
                  <div className="mb-6 p-4 bg-red-900/20 border-l-4 border-red-500 rounded-r-lg">
                    <p className="text-red-200 font-medium mb-2">A Personal Tragedy</p>
                    <p className="text-white/90">
                      Charlen was attacked. She struggled with guilt, shame, anxiety and suicidal thoughts for many years.
                    </p>
                  </div>
                  
                  <div className="mb-6 p-4 bg-blue-900/20 border-l-4 border-blue-400 rounded-r-lg">
                    <p className="text-blue-200 font-medium mb-2">A Father's Love</p>
                    <p className="text-white/90">
                      Until one day when her father Rich sat down with her. Together, they reflected on how the incident could have been avoided.
                    </p>
                  </div>
                  
                  <div className="mb-6 p-4 bg-green-900/20 border-l-4 border-green-400 rounded-r-lg">
                    <p className="text-green-200 font-medium mb-2">Turning Pain into Purpose</p>
                    <p className="text-white/90">
                      Based on Charlen's experience, they started to develop features that could have prevented the attack, warned her friends and family, and collected evidence for later use in court.
                    </p>
                  </div>
                  
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                    <Quote className="h-8 w-8 text-bsafe-600 mb-4" />
                    <p className="text-lg italic text-white/90 mb-4">
                      "If I had bSafe, my attack could've been prevented and I wouldn't have had to struggle as much as I've done"
                    </p>
                    <p className="text-sm font-medium text-bsafe-400">— Charlen Larsen, Co-Founder</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {storySteps.map((step, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                      initial={{ opacity: 0, x: 20 }}
                      animate={storyInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    >
                      <div className="bg-gray-700 rounded-lg p-3 shadow-soft border border-white/20">
                        {step.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-2">{step.title}</h4>
                        <p className="text-white/70 text-sm">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          
<section className="py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto text-center">
    <h3 className="text-2xl md:text-3xl font-display font-bold text-dark mb-4"> bSafe Bluetooth button <span className="text-red-600">activate GPS, live audio/video streaming and recording</span>
    </h3>
    <p className="text-lg text-dark/70 max-w-2xl mx-auto mb-8">
      Your safety is just one tap away. With bSafe, you can instantly alert your trusted contacts, share your live location, and even activate audio/video recording during emergencies. Whether you're walking home at night, meeting someone new, or just want extra peace of mind—bSafe is your personal safety companion.
    </p>

    <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
      <iframe
        src="https://www.youtube.com/embed/UmMCxtKL11o?si=3N6BY--3wKLygzfI"
        title="bSafe Bluetooth button activate GPS, live audio/video streaming and recording"
        className="w-full h-full"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  </div>
</section>


          {/* Industry Transformation */}
          <motion.div
            className="bg-dark rounded-xl p-8 md:p-12 text-white mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={storyInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
        </div>
      </section>

      {/* Social Responsibility Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
                animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
                  animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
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
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white" ref={testimonialsRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              What Industry Leaders <span className="text-bsafe-600">Say</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Hear from experts who recognize the value and potential of bSafe technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-8 shadow-soft relative"
                initial={{ opacity: 0, y: 20 }}
                animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="absolute top-6 left-6 text-bsafe-200">
                  <Quote className="h-12 w-12" />
                </div>
                <div className="relative z-10">
                  <p className="text-lg text-dark/80 mb-6 pt-10">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-bsafe-100 rounded-full flex items-center justify-center">
                      <span className="text-bsafe-600 font-bold">
                        {testimonial.author.split(' ').map(name => name[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark">{testimonial.author}</h4>
                      <p className="text-sm text-dark/70">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 bg-bsafe-600 rounded-xl p-8 text-white overflow-hidden relative"
            initial={{ opacity: 0, y: 20 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="waves" width="100" height="100" patternUnits="userSpaceOnUse">
                    <path d="M0 25C10 25 10 75 20 75C30 75 30 25 40 25C50 25 50 75 60 75C70 75 70 25 80 25C90 25 90 75 100 75" fill="none" stroke="white" strokeWidth="2"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#waves)" />
              </svg>
            </div>
            
            <div className="relative z-10 md:flex items-center justify-between">
              <div className="mb-6 md:mb-0 md:w-2/3">
                <h3 className="text-2xl font-bold mb-4">
                  "By partnering with leading enterprises and security firms, we are taking safety to the next level."
                </h3>
                <p className="text-white/90">
                  Ensuring that individuals, businesses, and communities have the fastest and most reliable emergency response solutions at their fingertips.
                </p>
                <div className="mt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <span className="text-bsafe-600 font-bold">RL</span>
                    </div>
                    <div>
                      <h4 className="font-bold">Rich Larsen</h4>
                      <p className="text-sm text-white/80">Founder and CEO, bSafe Technology Inc.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-1/3 md:text-right">
                <button className="bg-white text-bsafe-600 hover:bg-white/90 transition-colors px-8 py-3 rounded-lg font-semibold">
                  Schedule a Demo
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;