import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Building, 
  Clock,
  Globe,
  MessageSquare
} from 'lucide-react';

const ContactUs = () => {
  const [inquiryType, setInquiryType] = React.useState('');

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formRef, formInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-bsafe-600" />,
      title: "Email",
      content: "rich.larsen@getbsafe.com",
      description: "Send us an email and we'll respond within 24 hours"
    },
    {
      icon: <MapPin className="h-6 w-6 text-bsafe-600" />,
      title: "Location",
      content: "Palo Alto, California",
      description: "Silicon Valley headquarters"
    },
    {
      icon: <Building className="h-6 w-6 text-bsafe-600" />,
      title: "Company",
      content: "bSafe Technology Inc.",
      description: "Delaware C-Corp"
    },
    {
      icon: <Clock className="h-6 w-6 text-bsafe-600" />,
      title: "Response Time",
      content: "Within 24 hours",
      description: "We prioritize quick responses"
    }
  ];

  const inquiryTypes = [
    "Partner Integration",
    "B2B Customer",
    "Investor",
    "Media",
    "General Information"
  ];

  const renderFormFields = () => {
    if (inquiryType === 'Partner Integration' || inquiryType === 'B2B Customer') {
      return (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-dark mb-2">
                Country *
              </label>
              <input
                type="text"
                id="country"
                name="country"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="Enter your country"
              />
            </div>
            <div>
              <label htmlFor="stateRegion" className="block text-sm font-medium text-dark mb-2">
                State/Region *
              </label>
              <input
                type="text"
                id="stateRegion"
                name="stateRegion"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="Enter your state/region"
              />
            </div>
          </div>

          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-dark mb-2">
              Name of Business *
            </label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="Enter your business name"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-dark mb-2">
              Address *
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors resize-vertical"
              placeholder="Enter your business address"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="industry" className="block text-sm font-medium text-dark mb-2">
                Industry *
              </label>
              <input
                type="text"
                id="industry"
                name="industry"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="Enter your industry"
              />
            </div>
            <div>
              <label htmlFor="potentialUsers" className="block text-sm font-medium text-dark mb-2">
                Amount of Potential Customers/Users *
              </label>
              <input
                type="text"
                id="potentialUsers"
                name="potentialUsers"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="e.g., 1,000-5,000"
              />
            </div>
          </div>

          <div>
            <label htmlFor="webpage" className="block text-sm font-medium text-dark mb-2">
              Webpage
            </label>
            <input
              type="url"
              id="webpage"
              name="webpage"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="https://www.yourwebsite.com"
            />
          </div>

          <div>
            <label htmlFor="contactPerson" className="block text-sm font-medium text-dark mb-2">
              Contact Person (Name and Title) *
            </label>
            <input
              type="text"
              id="contactPerson"
              name="contactPerson"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="John Doe, CEO"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contactEmail" className="block text-sm font-medium text-dark mb-2">
                Contact Email *
              </label>
              <input
                type="email"
                id="contactEmail"
                name="contactEmail"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="contact@company.com"
              />
            </div>
            <div>
              <label htmlFor="contactPhone" className="block text-sm font-medium text-dark mb-2">
                Phone with Country Code *
              </label>
              <input
                type="tel"
                id="contactPhone"
                name="contactPhone"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
        </>
      );
    } else {
      // Simple form for Investor, Media, and General Information
      return (
        <>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-dark mb-2">
              Subject *
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="Enter the subject"
            />
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-dark mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium text-dark mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="Enter your job title"
            />
          </div>

          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-dark mb-2">
              Company Name
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="Enter your company name"
            />
          </div>

          <div>
            <label htmlFor="webpage" className="block text-sm font-medium text-dark mb-2">
              Webpage
            </label>
            <input
              type="url"
              id="webpage"
              name="webpage"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="https://www.yourwebsite.com"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-dark mb-2">
              Address *
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors resize-vertical"
              placeholder="Enter your address"
            ></textarea>
          </div>

          <div>
            <label htmlFor="country" className="block text-sm font-medium text-dark mb-2">
              Country *
            </label>
            <input
              type="text"
              id="country"
              name="country"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
              placeholder="Enter your country"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="cellPhone" className="block text-sm font-medium text-dark mb-2">
                Cell Phone with Country Code *
              </label>
              <input
                type="tel"
                id="cellPhone"
                name="cellPhone"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
        </>
      );
    }
  };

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
              Contact <span className="text-bsafe-600">Us</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto mb-8">
              Ready to transform emergency response? Get in touch with our team to learn more about bSafe solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-6 bg-gray-50" ref={formRef}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={formInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Send an email to <span className="text-red-600">sales</span>
            </h2>
            <p className="text-lg text-dark/70">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-xl shadow-soft p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={formInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="space-y-6">
              <div>
                <label htmlFor="inquiryType" className="block text-sm font-medium text-dark mb-2">
                  Inquiry Type *
                </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  required
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors"
                >
                  <option value="">Select inquiry type</option>
                  {inquiryTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {renderFormFields()}

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bsafe-500 focus:border-transparent transition-colors resize-vertical"
                  placeholder="Tell us about your needs, questions, or how we can help you..."
                ></textarea>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  required
                  className="mt-1 h-4 w-4 text-bsafe-600 focus:ring-bsafe-500 border-gray-300 rounded"
                />
                <label htmlFor="consent" className="text-sm text-dark/80">
                  I agree to be contacted by bSafe Technology Inc. regarding my inquiry and understand that my information will be handled according to the privacy policy. *
                </label>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-bsafe-600 hover:bg-bsafe-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 mx-auto"
                >
                  Send Message
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={formInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Get in <span className="text-bsafe-600">Touch</span>
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto">
              We're here to help you understand how bSafe can enhance your safety and security needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="bg-light border border-gray-100 rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={formInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className="mb-4 bg-bsafe-50 rounded-lg w-16 h-16 flex items-center justify-center mx-auto">
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{info.title}</h3>
                <p className="text-bsafe-600 font-medium mb-2">{info.content}</p>
                <p className="text-dark/70 text-sm">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={formInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-dark mb-6">
                Why Choose bSafe?
              </h3>
              <p>bSafe is an advanced personal safety platform designed to protect individuals and empower organizations. With smart technology like live GPS tracking, SOS alerts, and automatic video and audio recording, bSafe ensures that no one ever has to face danger alone — whether at work, on the move, or in everyday life.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;