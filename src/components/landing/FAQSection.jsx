import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ChevronDown, HelpCircle, Shield, CreditCard, Building2, 
  Users, Phone, Mail, MessageSquare, CheckCircle,
 Clock, Zap, Award, Star
} from 'lucide-react';

const FAQSection = () => {
  const sectionRef = useRef(null);
  const [openFAQ, setOpenFAQ] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const faqs = [
    {
      id: 0,
      question: "How does MedConnect's payment coordination work?",
      answer: "MedConnect doesn't process payments directly. Instead, we coordinate payments between wholesalers and retailers by tracking payment status, sending automated reminders, and providing a secure communication platform. We earn a small fee from successful transactions, ensuring our platform remains free for core users.",
      category: "Payment",
      icon: CreditCard
    },
    {
      id: 1,
      question: "Is MedConnect compliant with FDA Ghana regulations?",
      answer: "Yes! We work closely with FDA Ghana to ensure full compliance. Our platform includes built-in compliance features like product verification, license validation, and audit trails. We regularly update our systems to meet the latest regulatory requirements.",
      category: "Compliance",
      icon: Shield
    },
    {
      id: 2,
      question: "What happens if there's a dispute between parties?",
      answer: "We have a comprehensive dispute resolution system. First, parties can communicate directly through our secure messaging. If unresolved, our support team mediates. For complex cases, we have partnerships with pharmaceutical associations in Ghana for arbitration.",
      category: "Support",
      icon: MessageSquare
    },
    {
      id: 3,
      question: "How do I get started with MedConnect?",
      answer: "Getting started is simple! Sign up for free, verify your business credentials, and start connecting with partners. Our onboarding process takes less than 10 minutes, and we provide free training and support to help you maximize the platform's benefits.",
      category: "Getting Started",
      icon: Zap
    },
    {
      id: 4,
      question: "Is my business data secure on MedConnect?",
      answer: "Absolutely. We use enterprise-grade encryption, secure cloud infrastructure, and follow international security standards. Your data is never shared with third parties without consent, and we have strict access controls and regular security audits.",
      category: "Security",
      icon: Shield
    },
    {
      id: 5,
      question: "Can I use MedConnect on my mobile phone?",
      answer: "Yes! MedConnect is fully mobile-responsive and works great on smartphones. We're also developing a dedicated mobile app for even better mobile experience. Most of our users access the platform primarily through their phones.",
      category: "Mobile",
      icon: Phone
    },
    {
      id: 6,
      question: "What payment methods are supported?",
      answer: "We coordinate payments through various methods including Mobile Money (MTN MoMo, Vodafone Cash), bank transfers, and cash on delivery. We're working on integrating more local payment solutions to make transactions even easier.",
      category: "Payment",
      icon: CreditCard
    },
    {
      id: 7,
      question: "How much does MedConnect cost?",
      answer: "MedConnect is completely free for all pharmacies and wholesalers! We earn revenue from successful transactions, not subscriptions. Premium features are available for advanced users who want additional analytics and support.",
      category: "Pricing",
      icon: Award
    },
    {
      id: 8,
      question: "Do you provide customer support in local languages?",
      answer: "Yes! Our support team speaks English, Twi, Ga, and Ewe. We understand the importance of local language support and are expanding our language capabilities to serve all regions of Ghana better.",
      category: "Support",
      icon: Users
    },
    {
      id: 9,
      question: "Can I integrate MedConnect with my existing systems?",
      answer: "Absolutely! We offer custom integrations for businesses that want to connect their existing inventory or accounting systems. Our technical team works with you to ensure seamless integration.",
      category: "Integration",
      icon: Building2
    },
    {
      id: 10,
      question: "What if I have a small pharmacy?",
      answer: "MedConnect is perfect for pharmacies of all sizes! Small pharmacies benefit from better supplier relationships, competitive pricing, and streamlined ordering. Our platform scales with your business as you grow.",
      category: "Business",
      icon: Star
    },
    {
      id: 11,
      question: "How do you ensure product quality and authenticity?",
      answer: "We verify all wholesalers and their products through FDA Ghana databases and our own verification processes. We also have a rating and review system where retailers can share feedback about product quality and service.",
      category: "Quality",
      icon: CheckCircle
    }
  ];

  const categories = [
    { name: "All", count: faqs.length, icon: HelpCircle },
    { name: "Payment", count: faqs.filter(faq => faq.category === "Payment").length, icon: CreditCard },
    { name: "Security", count: faqs.filter(faq => faq.category === "Security").length, icon: Shield },
    { name: "Support", count: faqs.filter(faq => faq.category === "Support").length, icon: MessageSquare },
    { name: "Getting Started", count: faqs.filter(faq => faq.category === "Getting Started").length, icon: Zap }
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [animationKey, setAnimationKey] = useState(0);

  const filteredFAQs = selectedCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setAnimationKey(prev => prev + 1);
    setOpenFAQ(-1);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const accordionVariants = {
    closed: { 
      height: 0,
      opacity: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    open: { 
      height: "auto",
      opacity: 1,
      transition: { duration: 0.4, ease: "easeInOut" }
    }
  };

  return (
    <section ref={sectionRef} id="faq" className="relative py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Section Transition */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent z-10"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden z-5">
        <motion.div
          className="absolute top-20 left-1/3 w-32 h-32 bg-gradient-to-br from-green-200/10 to-blue-200/10 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-1/3 w-24 h-24 bg-gradient-to-br from-blue-200/10 to-purple-200/10 rounded-full blur-3xl"
          animate={{
            x: [0, -25, 0],
            y: [0, 15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-3">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #16a34a 1px, transparent 0)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <HelpCircle className="w-4 h-4" />
            </motion.div>
            <span>Frequently Asked Questions</span>
          </motion.div>
          
          <motion.h2 
            style={{ y, opacity }}
            className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Got Questions? We've Got
            <motion.span 
              className="block bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{ backgroundSize: '200% 100%' }}
            >
              Answers
            </motion.span>
          </motion.h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to know about MedConnect. Can't find what you're looking for? 
            Our support team is here to help.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.name}
              onClick={() => handleCategoryChange(category.name)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.name
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                {category.count}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          key={animationKey} // Force re-render when category changes
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {filteredFAQs.map((faq, index) => (
            <motion.div
              key={faq.id}
              variants={itemVariants}
              className="mb-4"
            >
              <motion.div
                className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === faq.id ? -1 : faq.id)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-2xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <faq.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {faq.question}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {faq.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openFAQ === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-6 text-gray-400 flex-shrink-0"
                  >
                    <ChevronDown className="w-6 h-6" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openFAQ === faq.id && (
                    <motion.div
                      variants={accordionVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="pt-4 border-t border-gray-100">
                          <p className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Support CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.div 
            className="relative bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl p-8 lg:p-12 border border-blue-200 overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated Background */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                background: 'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)',
                backgroundSize: '200% 200%'
              }}
            />
            
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6"
              >
                <MessageSquare className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Our support team is here to help you get the most out of MedConnect. 
                We're available in English, Twi, Ga, and Ewe.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button 
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white text-lg font-semibold rounded-xl hover:from-blue-700 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Contact Support</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <MessageSquare className="w-5 h-5" />
                  </motion.div>
                </motion.button>
                
                <motion.button 
                  className="inline-flex items-center space-x-3 px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all duration-300 bg-white"
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: "#2563eb",
                    color: "#2563eb"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Schedule a Demo</span>
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Clock className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
                className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mt-8 text-sm text-gray-500"
              >
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+233 20 XXX XXXX</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>support@medconnect.gh</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>24/7 Support Available</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Bottom Section Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent z-10"></div>
    </section>
  );
};

export default FAQSection; 