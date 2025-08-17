import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play } from 'lucide-react';

const AsSeenOn = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [videoRef, videoInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const mediaLogos = [
    {
      name: 'Forbes',
      logo: '/6268e6dcc6f338112ce00d94_forbes (1).svg',
      url: 'https://forbes.com'
    },
    {
      name: 'TV2',
      logo: '/6268e6be6424b211d579fdf9_tv2 (1).svg',
      url: 'https://tv2.no'
    },
    {
      name: 'BBC',
      logo: '/6268e71655d7670769e025d9_bbc.svg',
      url: 'https://bbc.com'
    },
    {
      name: 'CNN',
      logo: '/6268e6cfd0cae05247ae5b36_cnn-1 (1).svg',
      url: 'https://cnn.com'
    },
    {
      name: 'ABC',
      logo: '/6268e7165bfa7956bdac1751_abc.svg',
      url: 'https://abc.com'
    },
     {
      name: 'NBCNEWS',
      logo: '/6268e7215bf1a459aea41520_nbc-news (1).svg',
      url: 'https://nbcnews.com'
         },
     {
      name: 'FOXNEWS',
      logo: '/6268e71655d7676fb6e025da_foxnews (1).svg',
      url: 'https://foxnews.com'
        }
        
    
  
  ];

  return (
    <>
      <section className="py-12 px-6 bg-gray-50 border-b border-gray-200" ref={ref}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-600 mb-6">As Seen On</h3>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {mediaLogos.map((media, index) => (
              <motion.div
                key={media.name}
                className="flex items-center justify-center p-4 hover:scale-105 transition-transform duration-300 opacity-80 hover:opacity-100"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 0.8, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ opacity: 1, scale: 1.05 }}
              >
                <img
                  src={media.logo}
                  alt={`${media.name} logo`}
                  className="h-8 md:h-10 w-auto object-contain"
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Media Video Section */}
      <section className="py-16 px-6 bg-white" ref={videoRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={videoInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-dark mb-4">
              Featured in <span className="text-red-600">Media</span>
            </h3>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto mb-8">
              ABC News highlights how smart technology can save lives, featuring bSafe's innovative emergency response solutions.
            </p>
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={videoInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-gray-50 to-bsafe-50 rounded-xl p-8 shadow-soft">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-red-600 p-3 rounded-lg">
                  <Play className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-dark">ABC News</h4>
                  <p className="text-bsafe-600 font-medium">"Smart Tech is everywhere. Some of it can save your life."</p>
                </div>
              </div>

              <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.youtube.com/embed/Ou5mW_WJL78"
                  title="ABC News - Smart Tech Can Save Your Life"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="mt-6 bg-white rounded-lg p-6 border border-gray-100">
                <blockquote className="text-lg italic text-dark/80 mb-4">
                  "Smart Tech is everywhere. Some of it can save your life."
                </blockquote>
                <p className="text-dark/70 mb-4">
                  ABC News explores how innovative safety technologies like bSafe are revolutionizing emergency response, 
                  providing individuals with instant access to help when they need it most.
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-600"></div>
                  <span className="text-sm font-medium text-red-600">Featured on ABC News</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AsSeenOn;