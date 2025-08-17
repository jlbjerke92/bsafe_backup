import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Linkedin, 
  Mail, 
  Award, 
  Users, 
  Target,
  Heart,
  Shield,
  Globe,
  ArrowRight
} from 'lucide-react';

const teamMembers = [
  {
    name: "Rich Larsen",
    title: "Founder and Chief Executive Officer",
    
    image: "/rich-larsen.jpg",
    linkedin: "https://www.linkedin.com/in/richlarsen-bsafe/"
  },
    {
    name: "Reza Kazemipour",
    title: "Co-founder",
    image: "/Reza.png",
    linkedin: "https://www.linkedin.com/in/rezak/"
  },
  {
    name: "Charlen Larsen",
    title: "Co-founder",
    image: "/charlen.png",
    linkedin: "https://www.linkedin.com/in/charlenlarsen/"
  },
  {
    name: "Cecilie Grue",
    title: "Chairwoman",
    image: "/cecilie.png",
    linkedin: "https://www.linkedin.com/in/ceciliegrue1721/"
  },
  
  {
    name: "Steve Cottingham",
    title: "EVP Customer and Partner Relations",
    image: "/steve.png",
    linkedin: "https://www.linkedin.com/in/steve-cottingham-7955752/"
  },
  {
    name: "Christian Ruud",
    title: "Chief Technical Officer",
    image: "/christian.png",
    linkedin: "https://www.linkedin.com/in/christian-ruud-4251a021/"
  },
   {
    name: "Erik Rønningen",
    title: "Professional Safety and Security Adviser",
    image: "/erik.png",
    linkedin: "https://www.linkedin.com/in/erik-ronningen-25821824/"
  },
  {
    name: "Jennie-Lovise Bjerke",
    title: "Chief Content Officer",
    image: "/jennie.png",
    linkedin: "https://www.linkedin.com/in/jennielovise/"
  },
  {
    name: "Kent Kvalvik",
    title: "Chief Financial Officer",
    image: "/kent.png",
    linkedin: "https://www.linkedin.com/in/kentkvalvik/"
  },
  {
    name: "May Roen",
    title: "Chief Financial Officer",
    image: "/May Roen.png",
    linkedin: "https://www.linkedin.com/in/may-roen-bba1677/"
  },
  
];

const values = [
  {
    icon: <Heart className="h-8 w-8 text-accent-600" />,
    title: "Compassion",
    description: "Every feature we build is driven by genuine care for user safety and well-being"
  },
  {
    icon: <Shield className="h-8 w-8 text-bsafe-600" />,
    title: "Innovation",
    description: "We continuously push the boundaries of what's possible in emergency response technology"
  },
  {
    icon: <Users className="h-8 w-8 text-bsafe-600" />,
    title: "Collaboration",
    description: "We work closely with partners, communities, and users to create comprehensive safety solutions"
  },
  {
    icon: <Target className="h-8 w-8 text-secondary-600" />,
    title: "Impact",
    description: "Our success is measured by the lives we protect and the communities we make safer"
  }
];

const achievements = [
  {
    icon: <Award className="h-6 w-6 text-bsafe-600" />,
    title: "Industry Recognition",
    description: "Featured in major media outlets including Forbes, BBC, CNN, and ABC News"
  },
  {
    icon: <Globe className="h-6 w-6 text-bsafe-600" />,
    title: "Global Reach",
    description: "Partnerships across multiple countries with leading security and technology companies"
  },
  {
    icon: <Users className="h-6 w-6 text-bsafe-600" />,
    title: "Proven Leadership",
    description: "Team combines decades of experience in technology, government, and business"
  },
  {
    icon: <Shield className="h-6 w-6 text-bsafe-600" />,
    title: "Safety First",
    description: "Every decision is guided by our commitment to protecting lives and communities"
  }
];

const OurTeam = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [teamRef, teamInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [valuesRef, valuesInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [achievementsRef, achievementsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
              Meet Our <span className="text-bsafe-600">Team</span>
            </h1>
            <div className="max-w-4xl mx-auto mb-8 space-y-6">
              <p className="text-xl text-dark/70">
                bSafe has established a management team with proven records, high competence, and extensive experience both nationally and internationally.
              </p>
              <p className="text-lg text-dark/70">
                Our leadership consists of some of the foremost experts in their respective fields, united by a shared mission to revolutionize emergency response and create safer communities worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Achievements */}
      <section className="py-16 px-6 bg-white" ref={achievementsRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={achievementsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Leadership <span className="text-bsafe-600">Excellence</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Our team's combined expertise drives bSafe's mission to transform emergency response globally.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={achievementsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4 bg-bsafe-50 rounded-lg w-12 h-12 flex items-center justify-center mx-auto">
                  {achievement.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{achievement.title}</h3>
                <p className="text-dark/70 text-sm">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20 px-6 bg-gray-50" ref={teamRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Our <span className="text-bsafe-600">Leadership</span> Team
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              Meet the experts driving innovation in emergency response technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {/* Rich Larsen - Special Design */}
            <motion.div
              className="group cursor-pointer md:col-span-2 lg:col-span-1"
              initial={{ opacity: 0, y: 20 }}
              animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0 * 0.1 }}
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

He was one of the first in Europe to pioneer voice calls over the internet via cell phones, setting the stage for today's mobile communication revolution.

Driven by a bold mission and grounded in experience, Rich continues to build technology that doesn't just connect people — it protects them.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Reza Kazemipour - Special Design */}
            <motion.div
              className="group cursor-pointer md:col-span-2 lg:col-span-1"
              initial={{ opacity: 0, y: 20 }}
              animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 1 * 0.1 }}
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
                     With over 30 years of experience in revenue strategy, business development, and global market expansion, Reza drives bSafe's growth by building scalable partnerships, expanding enterprise adoption, and optimizing the company's go-to-market strategy.

He has a proven track record of generating multi-million-dollar revenue pipelines on forging strategic alliances with telecoms, governments, corporations, and NGOs and deploy bSafe's innovative safety technology across diverse markets worldwide.

Reza help early-stage companies secure funding, scale operations, and implement effective GTM strategies. He has successfully negotiated multi-billion-dollar M&A transactions and has deep expertise in scaling both SaaS and tech-enabled platforms.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Other team members - Regular Design */}
            {teamMembers.slice(2).map((member, index) => (
              <motion.div
                key={index + 2}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: (index + 2) * 0.1 }}
              >
                {/* Profile Card */}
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
                        src={member.image}
                        alt={`${member.name} profile`}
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
                        <span className="text-5xl font-bold text-white">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>

                    {/* LinkedIn Icon */}
                    <div className="absolute top-4 right-4 z-20">
                      <a
                        href={member.linkedin}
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
                  <div className="p-6">
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-bsafe-600 transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-bsafe-600 font-semibold text-sm mb-3">
                        {member.title}
                      </p>
                    </div>

                    <p className="text-dark/70 text-sm leading-relaxed mb-4">
                      {member.description || ""}
                    </p>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 px-6 bg-white" ref={valuesRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Our <span className="text-bsafe-600">Values</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              The principles that guide everything we do at bSafe Technology Inc.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-all duration-300 group hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4 bg-white rounded-lg w-16 h-16 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-md">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-bsafe-600 transition-colors">
                  {value.title}
                </h3>
                <p className="text-dark/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Mission */}
      <section className="py-20 px-6 bg-gradient-to-r from-bsafe-600 to-bsafe-700 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, transparent 40%, white 40%, white 60%, transparent 60%),
                             linear-gradient(-45deg, transparent 40%, white 40%, white 60%, transparent 60%)`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Globe className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Join Our Mission
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              We're always looking for passionate individuals who share our commitment to making the world a safer place through innovative technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-bsafe-600 hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Learn More About bSafe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default OurTeam;