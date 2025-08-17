import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Lock, Eye, Database, CheckCircle } from 'lucide-react';

const PrivacyPolicy = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [contentRef, contentInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-light to-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6" ref={heroRef}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-dark mb-6">
              Privacy <span className="text-bsafe-600">Policy</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6 bg-white" ref={contentRef}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={contentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-12">
              {/* Information We Collect */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Database className="h-8 w-8 text-bsafe-600" />
                  <h2 className="text-3xl font-bold text-dark">Information We Collect</h2>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-dark mb-3">Personal Information</h3>
                    <p className="text-dark/70 leading-relaxed mb-4">
                      We collect information you provide directly to us, such as:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                        <span className="text-dark/70">Name, email address, and phone number</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                        <span className="text-dark/70">Emergency contact information</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                        <span className="text-dark/70">Location data when using emergency features</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                        <span className="text-dark/70">Audio and video recordings during emergency situations</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-dark mb-3">Automatically Collected Information</h3>
                    <p className="text-dark/70 leading-relaxed">
                      We automatically collect certain information about your device and usage patterns, including IP address, browser type, operating system, and app usage statistics.
                    </p>
                  </div>
                </div>
              </div>

              {/* How We Use Information */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Eye className="h-8 w-8 text-bsafe-600" />
                  <h2 className="text-3xl font-bold text-dark">How We Use Your Information</h2>
                </div>
                
                <div className="space-y-4">
                  <p className="text-dark/70 leading-relaxed">
                    We use the information we collect to:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Provide emergency response services and safety features</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Contact emergency services and your designated contacts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Improve our services and develop new features</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Send you important updates and notifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Comply with legal obligations and protect our rights</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Information Sharing */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="h-8 w-8 text-bsafe-600" />
                  <h2 className="text-3xl font-bold text-dark">Information Sharing</h2>
                </div>
                
                <div className="space-y-4">
                  <p className="text-dark/70 leading-relaxed">
                    We may share your information in the following circumstances:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">With emergency services and your designated emergency contacts during emergencies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">With service providers who assist us in operating our platform</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">When required by law or to protect our rights and safety</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">With your explicit consent</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Data Security */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Lock className="h-8 w-8 text-bsafe-600" />
                  <h2 className="text-3xl font-bold text-dark">Data Security</h2>
                </div>
                
                <div className="space-y-4">
                  <p className="text-dark/70 leading-relaxed">
                    We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Encryption of data in transit and at rest</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Regular security assessments and updates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Access controls and authentication measures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Employee training on data protection</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="text-3xl font-bold text-dark mb-6">Your Rights</h2>
                <div className="space-y-4">
                  <p className="text-dark/70 leading-relaxed">
                    Depending on your location, you may have the following rights regarding your personal information:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Access and receive a copy of your personal information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Correct inaccurate or incomplete information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Delete your personal information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Object to or restrict processing of your information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-bsafe-600 flex-shrink-0 mt-0.5" />
                      <span className="text-dark/70">Data portability</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-dark mb-6">Contact Us</h2>
                <p className="text-dark/70 leading-relaxed">
                  If you have any questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="mt-4 bg-bsafe-50 rounded-lg p-6">
                  <p className="text-dark/80">
                    <strong>bSafe Technology Inc.</strong><br />
                    Email: <a href="mailto:rich.larsen@getbsafe.com" className="text-bsafe-600 hover:text-bsafe-700 font-medium">rich.larsen@getbsafe.com</a><br />
                    Address: Palo Alto, California, United States
                  </p>
                </div>
              </div>

              {/* Updates */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-dark mb-4">Updates to This Policy</h3>
                <p className="text-dark/70 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date below.
                </p>
                <p className="text-dark/60 text-sm mt-4">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;