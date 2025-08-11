import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Building2, 
  Store, 
  Shield, 
  TrendingUp, 
  Users, 
  Globe,
  Zap,
  CheckCircle,
  BarChart3,
  Truck,
  Clock,
  Award,
  Sparkles
} from 'lucide-react';

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const features = [
    {
      icon: Building2,
      title: "Wholesaler Management",
      description: "Streamline your pharmaceutical distribution operations with advanced inventory management and order processing.",
      benefits: ["Real-time inventory tracking", "Automated order fulfillment", "Performance analytics"],
      color: "green"
    },
    {
      icon: Store,
      title: "Retailer Network",
      description: "Connect with verified pharmaceutical retailers across Ghana. Expand your reach and grow your business.",
      benefits: ["Verified partner network", "Direct communication", "Market expansion"],
      color: "blue"
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "FDA-compliant, secure supply chain management with end-to-end encryption and audit trails.",
      benefits: ["FDA compliance", "End-to-end encryption", "Audit trails"],
      color: "purple"
    },
    {
      icon: TrendingUp,
      title: "Analytics & Insights",
      description: "Real-time data and performance metrics to optimize your supply chain operations.",
      benefits: ["Real-time analytics", "Performance metrics", "Business intelligence"],
      color: "orange"
    },
    {
      icon: Truck,
      title: "Logistics Integration",
      description: "Seamless integration with leading logistics providers for efficient delivery across Ghana.",
      benefits: ["Multiple logistics partners", "Real-time tracking", "Optimized routes"],
      color: "indigo"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support to ensure your operations never stop.",
      benefits: ["24/7 availability", "Expert support team", "Quick resolution"],
      color: "pink"
    }
  ];

  const stats = [
    { number: "500+", label: "Active Partners", icon: Users },
    { number: "99.9%", label: "Uptime", icon: Zap },
    { number: "24/7", label: "Support", icon: Clock },
    { number: "100%", label: "Secure", icon: Shield }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [-2, 2, -2],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      green: "from-green-500 to-green-600 text-green-600 bg-green-100",
      blue: "from-blue-500 to-blue-600 text-blue-600 bg-blue-100",
      purple: "from-purple-500 to-purple-600 text-purple-600 bg-purple-100",
      orange: "from-orange-500 to-orange-600 text-orange-600 bg-orange-100",
      indigo: "from-indigo-500 to-indigo-600 text-indigo-600 bg-indigo-100",
      pink: "from-pink-500 to-pink-600 text-pink-600 bg-pink-100"
    };
    return colors[color] || colors.green;
  };

        return (
     <section ref={sectionRef} id="features" className="relative py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
       {/* Section Transition */}
       <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent"></div>
       
       {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-green-200/20 to-blue-200/20 rounded-full blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <motion.div
          className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-br from-yellow-200/20 to-orange-200/20 rounded-full blur-xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #16a34a 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="inline-flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Award className="w-4 h-4" />
            </motion.div>
            <span>Platform Features</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
          </motion.div>
          
          <motion.h2 
            style={{ y, opacity }}
            className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Everything You Need for
            <motion.span 
              className="block bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"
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
              Pharmaceutical Supply Chain
            </motion.span>
          </motion.h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our comprehensive platform provides all the tools and features needed to streamline 
            pharmaceutical distribution in Ghana, from inventory management to secure transactions.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="group relative text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
              >
                <stat.icon className="w-6 h-6 text-green-600" />
              </motion.div>
              <motion.div 
                className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-sm text-gray-600 font-medium">
                {stat.label}
              </div>
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                variants={pulseVariants}
                animate="animate"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
                 <motion.div
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
         >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative"
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
                             <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden h-full flex flex-col">
                {/* 3D Icon Container */}
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-br ${getColorClasses(feature.color).split(' ')[0]} ${getColorClasses(feature.color).split(' ')[1]} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative`}
                  variants={floatingVariants}
                  animate="animate"
                  whileHover={{ 
                    rotateY: [0, 180, 360],
                    transition: { duration: 0.6 }
                  }}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                  {/* Icon Glow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(feature.color).split(' ')[0]} ${getColorClasses(feature.color).split(' ')[1]} rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                    variants={pulseVariants}
                    animate="animate"
                  />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                                 {/* Benefits List */}
                 <ul className="space-y-3 flex-grow">
                   {feature.benefits.map((benefit, benefitIndex) => (
                     <motion.li 
                       key={benefitIndex} 
                       className="flex items-center space-x-3"
                       initial={{ opacity: 0, x: -20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       transition={{ duration: 0.5, delay: benefitIndex * 0.1 }}
                     >
                       <motion.div
                         whileHover={{ scale: 1.2, rotate: 360 }}
                         transition={{ duration: 0.3 }}
                       >
                         <CheckCircle className={`w-5 h-5 ${getColorClasses(feature.color).split(' ')[2]} flex-shrink-0`} />
                       </motion.div>
                       <span className="text-sm text-gray-700 font-medium">
                         {benefit}
                       </span>
                     </motion.li>
                   ))}
                 </ul>

                {/* 3D Hover Effect */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(feature.color).split(' ')[0]} ${getColorClasses(feature.color).split(' ')[1]} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  whileHover={{ 
                    scale: 1.05,
                    rotateX: [0, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                />
                
                {/* Floating Particles */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, 8, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.7
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16 lg:mt-20"
        >
          <motion.div 
            className="relative bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 lg:p-12 border border-green-200 overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated Background Elements */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                background: 'radial-gradient(circle at 20% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
                backgroundSize: '200% 200%'
              }}
            />
            
            <div className="relative z-10">
              <motion.h3 
                className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ 
                  backgroundSize: '200% 100%',
                  background: 'linear-gradient(90deg, #1f2937 0%, #16a34a 50%, #1f2937 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Ready to Transform Your Supply Chain?
              </motion.h3>
              
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Join hundreds of pharmaceutical businesses already using MedConnect to streamline 
                their operations and grow their business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button 
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white text-lg font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Start Free Trial</span>
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Globe className="w-5 h-5" />
                  </motion.div>
                </motion.button>
                
                <motion.button 
                  className="inline-flex items-center space-x-3 px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-xl hover:border-green-600 hover:text-green-600 transition-all duration-300 bg-white"
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: "#16a34a",
                    color: "#16a34a"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Schedule Demo</span>
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <BarChart3 className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </div>
            </div>
          </motion.div>
                 </motion.div>
       </div>
       
       {/* Bottom Section Transition */}
       <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
     </section>
   );
 };

export default FeaturesSection; 