import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Newspaper, Calendar, ExternalLink, ArrowRight, 
  Star, Users, Globe, Award, 
  CheckCircle, Download, Share2, Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';

const Press = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const pressReleases = [
    {
      id: 1,
      title: "MedConnect Launches Revolutionary Pharmaceutical Supply Chain Platform in Ghana",
      date: "December 15, 2024",
      category: "Product Launch",
      excerpt: "MedConnect officially launches its FDA Ghana-compliant platform, connecting pharmaceutical wholesalers and retailers across Ghana for seamless supply chain management.",
      readTime: "3 min read",
      featured: true
    },
    {
      id: 2,
      title: "MedConnect Secures Strategic Partnership with Leading Ghanaian Pharmaceutical Distributors",
      date: "November 28, 2024",
      category: "Partnership",
      excerpt: "Strategic collaboration announced with top pharmaceutical distributors to enhance supply chain efficiency and ensure medication availability across Ghana.",
      readTime: "4 min read",
      featured: false
    },
    {
      id: 3,
      title: "MedConnect Receives Recognition for Innovation in Healthcare Technology",
      date: "November 10, 2024",
      category: "Awards",
      excerpt: "MedConnect honored for its innovative approach to pharmaceutical supply chain management and commitment to healthcare accessibility in West Africa.",
      readTime: "2 min read",
      featured: false
    }
  ];

  const mediaCoverage = [
    {
      id: 1,
      title: "Ghana's MedConnect Revolutionizes Pharmaceutical Supply Chains",
      source: "TechCrunch",
      date: "December 10, 2024",
      excerpt: "Startup MedConnect is transforming how pharmaceutical companies manage their supply chains in Ghana...",
      logo: "https://via.placeholder.com/120x40/1a1a1a/ffffff?text=TechCrunch"
    },
    {
      id: 2,
      title: "Digital Innovation in Ghana's Healthcare Sector",
      source: "Ghana Business News",
      date: "December 5, 2024",
      excerpt: "MedConnect's platform addresses critical gaps in pharmaceutical distribution across Ghana...",
      logo: "https://via.placeholder.com/120x40/0066cc/ffffff?text=GBN"
    },
    {
      id: 3,
      title: "Startup Spotlight: MedConnect's Mission to Improve Healthcare Access",
      source: "African Tech Roundup",
      date: "November 25, 2024",
      excerpt: "How MedConnect is leveraging technology to solve real healthcare challenges in Ghana...",
      logo: "https://via.placeholder.com/120x40/ff6b35/ffffff?text=ATR"
    },
    {
      id: 4,
      title: "MedConnect: Bridging the Gap in Pharmaceutical Distribution",
      source: "Healthcare IT News",
      date: "November 18, 2024",
      excerpt: "Innovative platform connects wholesalers and retailers for better medication accessibility...",
      logo: "https://via.placeholder.com/120x40/2c5aa0/ffffff?text=HITN"
    }
  ];

  const companyStats = [
    { number: "500+", label: "Active Users", icon: Users },
    { number: "50+", label: "Cities Covered", icon: Globe },
    { number: "95%", label: "Satisfaction Rate", icon: Star },
    { number: "24/7", label: "Support Available", icon: Award }
  ];

  const pressKit = [
    {
      title: "Company Logo Pack",
      description: "High-resolution logos in various formats",
      format: "ZIP",
      size: "2.4 MB"
    },
    {
      title: "Brand Guidelines",
      description: "Complete brand identity and usage guidelines",
      format: "PDF",
      size: "1.8 MB"
    },
    {
      title: "Product Screenshots",
      description: "High-quality platform screenshots",
      format: "ZIP",
      size: "5.2 MB"
    },
    {
      title: "Team Photos",
      description: "Professional headshots and team images",
      format: "ZIP",
      size: "3.1 MB"
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"
        />
        
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            className="absolute bottom-20 right-1/4 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-green-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -25, 0],
              y: [0, 15, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
              <Newspaper className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Press & <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Media</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Stay updated with the latest news, press releases, and media coverage about MedConnect's mission to revolutionize pharmaceutical supply chains in Ghana.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#press-releases"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Latest News</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#press-kit"
                className="inline-flex items-center space-x-2 px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-green-600 hover:text-green-600 transition-all duration-300"
              >
                <span>Press Kit</span>
                <Download className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Releases Section */}
      <section id="press-releases" className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Press Releases
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Official announcements and updates from MedConnect
            </p>
          </motion.div>

          <div className="space-y-8">
            {pressReleases.map((release, index) => (
              <motion.div
                key={release.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                  release.featured ? 'border-green-200 shadow-green-100' : 'border-gray-100'
                }`}
              >
                {release.featured && (
                  <div className="flex items-center space-x-2 mb-4">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold text-yellow-600">Featured Release</span>
                  </div>
                )}
                
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                        {release.category}
                      </span>
                      <div className="flex items-center space-x-2 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{release.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-500">
                        <span className="text-sm">{release.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {release.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {release.excerpt}
                    </p>
                  </div>
                  
                  <div className="flex flex-col space-y-3">
                    <button className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button className="inline-flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-green-600 hover:text-green-600 transition-all duration-300">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Media Coverage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See what the media is saying about MedConnect
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mediaCoverage.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-6">
                  <img 
                    src={article.logo} 
                    alt={article.source}
                    className="h-10 object-contain"
                  />
                  <ExternalLink className="w-5 h-5 text-green-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{article.date}</span>
                  </div>
                  <span className="text-sm font-semibold text-green-600">
                    {article.source}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit Section */}
      <section id="press-kit" className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Press Kit
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Download official MedConnect assets and resources for media use
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pressKit.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                      {item.format}
                    </span>
                    <span>{item.size}</span>
                  </div>
                  
                  <button className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white text-sm font-semibold rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Get in Touch
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              For media inquiries, press opportunities, or to schedule an interview with our team
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:press@medconnect.gh"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-green-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Mail className="w-5 h-5" />
                <span>press@medconnect.gh</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-600 transition-all duration-300"
              >
                <span>Contact Form</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Press; 