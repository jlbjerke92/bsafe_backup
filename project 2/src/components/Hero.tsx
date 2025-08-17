import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="pt-32 pb-16 sm:pb-24 px-6 overflow-hidden relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-bsafe-50 via-transparent to-secondary-50 -z-10"></div>

           {/* Heading*/}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark mb-4 text-center">
                New Smart Technology That Saves Lives
              </h1>
              <h3 className="text-xl md:text-2xl font-display font-semibold text-bsafe-600 mb-6 text-center">
                On track to become a world-leading provider of safety and security solutions.
              </h3>
           
            </motion.div>
      
      {/* Animated security grid pattern */}
      <div className="absolute inset-0 opacity-10 -z-10">
        <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
          {Array(144).fill(null).map((_, i) => (
            <div 
              key={i} 
              className={`border border-bsafe-300/20 ${
                Math.random() > 0.93 ? 'bg-bsafe-500/30' : ''
              }`}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="lg:w-1/2 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 rounded-full bg-bsafe-50 border border-bsafe-200 px-4 py-1.5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></div>
              <span className="text-sm font-semibold text-bsafe-700">The Emergency Services Industry is Ready for Disruption!</span>
            </motion.div>
            
            <h4 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-dark">
              <span className="block">Emergency Response in</span>
              <span className="text-red-600">Seconds, NOT Minutes</span>
            </h4>
            
            <p className="text-lg text-dark/80 max-w-xl">
              Our innovative SaaS platform enables emergency response teams to act within SECONDS, not MINUTES, ultimately saving lives and health.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/how-it-works"
              >
                <motion.button 
                className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More
                <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative flex justify-center">
              {/* Real bSafe app screenshot */}
              <div className="relative max-w-[280px] mx-auto">
                <div className="relative">
                  <img 
                    src="/phonerecordbsafe1.png" 
                    alt="bSafe Emergency App in Action" 
                    className="w-full h-auto object-contain drop-shadow-2xl"
                  />
                  
                  {/* SOS Button Overlay */}
                  <div className="absolute bottom-[5%] left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                     <button className="bg-red-600 text-white font-bold text-lg rounded-full w-16 h-16 flex items-center justify-center shadow-lg cursor-pointer">
                        SOS
                      </button>
                      {/* Pulsing ring effect */}
                      <div className="absolute inset-0 rounded-full bg-red-500 opacity-30 animate-ping"></div>
                    </div>
                  </div>
                </div>
                
                {/* Animated rings around the phone */}
                <div className="absolute -inset-8 -z-10">
                  <div className="absolute inset-0 rounded-full bg-bsafe-500/20 animate-pulse-slow"></div>
                  <div className="absolute inset-12 rounded-full bg-bsafe-500/10 animate-pulse-slow animation-delay-500"></div>
                </div>
                
                {/* Floating elements for emphasis */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  Voice activation
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg"
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  Live Streaming
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;