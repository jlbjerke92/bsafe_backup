import React from 'react';
import { motion } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AsSeenOn from './components/AsSeenOn';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import BearsSystem from './components/BearsSystem';
import HowItWorks from './components/HowItWorks';
import MarketOpportunity from './components/MarketOpportunity';
import SocialResponsibility from './components/SocialResponsibility';
import FounderStory from './components/FounderStory';
import Testimonials from './components/Testimonials';
import AppleBsafeAgreement from './components/AppleBsafeAgreement';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import Partnerships from './components/Partnerships';
import Product from './components/Product';
import HowItWorksPage from './components/HowItWorksPage';
import FeaturesPage from './components/FeaturesPage';
import B2B from './components/B2B';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import OurTeam from './components/OurTeam';
import PartnerPortal from './components/PartnerPortal';
import ForInvestors from './components/ForInvestors';
import TermsAndCookies from './components/TermsAndCookies';
import PrivacyPolicy from './components/PrivacyPolicy';

function HomePage() {
  return (
    <main>
      <Hero />
      <AsSeenOn />
      <HowItWorks />
      <MarketOpportunity />
      <Stats />
      <Features />
      <BearsSystem />
      <Testimonials />
      <CallToAction />
    </main>
  );
}

function App() {
  return (
    <Router>
      <div className="bg-gradient-to-b from-light to-white min-h-screen">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/product" element={<Product />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/b2b" element={<B2B />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/our-team" element={<OurTeam />} />
            <Route path="/partner-portal" element={<PartnerPortal />} />
            <Route path="/for-investors" element={<ForInvestors />} />
            <Route path="/terms-and-cookies" element={<TermsAndCookies />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
          <Footer />
        </motion.div>
      </div>
    </Router>
  );
}

export default App;