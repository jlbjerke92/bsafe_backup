import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { Quote } from 'lucide-react';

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
    quote: "At Nightingale, we believe emergency response is a team sport. Combining the alert ability of bSafe and our drone`s ability to respond, the complete solution will be more effective than each of the technologies alone",
    author: "Jack Wu",
    title: "CEO Nightingale Security Inc",
  },
  {
    quote: "Crime and violence have enormous global socio-economic impacts, our alliance with our partners allow us to offer a comprehensive solution that not only enhances personal safety but also bridges the gap between personal and public security. If we manage to prevent, handle and document crime, we might help improve safety, mental health, quality of life for millions of people globally",
    author: "Rich Larsen",
    title: "CEO and Founder of bSafe",
  },
];

const Testimonials = () => {
  const navigate = useNavigate();

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleScheduleDemo = () => {
    window.scrollTo(0, 0);
    navigate('/contact');
  };

  return (
    <section className="py-20 px-6 bg-gray-50" ref={ref} id="testimonials">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
              className="bg-white border border-gray-100 rounded-xl p-8 shadow-soft relative"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
                    <p className="text-xs text-bsafe-600 mt-1">{testimonial.experience}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 bg-bsafe-600 rounded-xl p-8 text-white overflow-hidden relative"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
              <button 
                onClick={handleScheduleDemo}
                className="bg-white text-bsafe-600 hover:bg-white/90 transition-colors px-8 py-3 rounded-lg font-semibold"
              >
                Schedule a Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;