import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Check, X, Star, Zap, Shield, Users, Globe, TrendingUp, Award,
  Clock, MessageSquare, FileText, BarChart3, Settings, HelpCircle,
  ArrowRight, Crown, Building2, Store
} from 'lucide-react';

const PricingSection = () => {
  const sectionRef = useRef(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('professional');
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for all pharmacies and wholesalers',
      icon: Store,
      color: 'green',
      price: 0,
      features: [
        'Unlimited product listings', 'Basic analytics', 'Email support',
        'Mobile app access', 'Basic reporting', 'Unlimited team members',
        'Real-time order tracking', 'Payment coordination', 'Secure messaging'
      ],
      limitations: ['Basic analytics only', 'Standard support'],
      popular: false,
      recommended: true
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'For businesses wanting advanced features',
      icon: Building2,
      color: 'blue',
      monthlyPrice: 99,
      annualPrice: 79,
      features: [
        'Advanced analytics & insights', 'Priority support', 'Custom reporting',
        'Custom integrations', 'Dedicated account manager',
        'White-label options', 'Advanced security features', 'Compliance reporting'
      ],
      limitations: ['Additional cost for enterprise features'],
      popular: true,
      recommended: false
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Custom solutions for large chains',
      icon: Crown,
      color: 'purple',
      price: 'Custom',
      features: [
        'Custom platform development', '24/7 dedicated support',
        'Custom integrations', 'White-label platform', 'Advanced security',
        'Compliance reporting', 'Dedicated success manager', 'Custom branding'
      ],
      limitations: [],
      popular: false,
      recommended: false
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600 text-blue-600 bg-blue-100 border-blue-200',
      green: 'from-green-500 to-green-600 text-green-600 bg-green-100 border-green-200',
      purple: 'from-purple-500 to-purple-600 text-purple-600 bg-purple-100 border-purple-200'
    };
    return colors[color] || colors.blue;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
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

  const currentPlan = plans.find(plan => plan.id === selectedPlan);

  return (
    <section ref={sectionRef} id="pricing" className="relative py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Section Transition */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-50 to-transparent z-10"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden z-5">
        <motion.div
          className="absolute top-32 left-1/4 w-40 h-40 bg-gradient-to-br from-green-200/10 to-blue-200/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-32 right-1/4 w-32 h-32 bg-gradient-to-br from-blue-200/10 to-purple-200/10 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 25, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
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
            className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Award className="w-4 h-4" />
            </motion.div>
            <span>Flexible Pricing</span>
          </motion.div>
          
          <motion.h2 
            style={{ y, opacity }}
            className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Free for Everyone,
            <motion.span 
              className="block bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent"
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
              Premium for Power Users
            </motion.span>
          </motion.h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            MedConnect is free for all pharmacies and wholesalers. We earn from successful 
            transactions, not subscriptions. Premium features available for advanced users.
          </p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center space-x-4 mb-12"
          >
            <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <motion.button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-16 h-8 rounded-full p-1 transition-colors duration-300 ${
                isAnnual ? 'bg-green-500' : 'bg-gray-300'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-6 h-6 bg-white rounded-full shadow-md"
                animate={{ x: isAnnual ? 32 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </motion.button>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
                Annual
              </span>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: isAnnual ? 1 : 0 }}
                className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full"
              >
                SAVE 20%
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

                 {/* Pricing Cards */}
         <motion.div
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch"
         >
           {plans.map((plan) => (
             <motion.div
               key={plan.id}
               variants={itemVariants}
               className={`relative group flex flex-col ${plan.recommended ? 'lg:scale-105' : ''}`}
             >
               {/* Popular Badge */}
               {plan.popular && (
                 <motion.div
                   initial={{ scale: 0, rotate: -180 }}
                   whileInView={{ scale: 1, rotate: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.6, delay: 0.3 }}
                   className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
                 >
                   <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                     <Star className="w-4 h-4 inline mr-1" />
                     Most Popular
                   </div>
                 </motion.div>
               )}

               {/* Plan Card */}
               <motion.div
                 className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full ${
                   plan.recommended 
                     ? 'border-green-200 shadow-green-100' 
                     : 'border-gray-200 hover:border-gray-300'
                 }`}
                 whileHover={{ 
                   rotateY: [0, 2, 0],
                   rotateX: [0, -2, 0]
                 }}
                 transition={{ duration: 0.3 }}
                 style={{
                   transformStyle: 'preserve-3d',
                   perspective: '1000px'
                 }}
               >
                 {/* Plan Header */}
                 <div className="text-center mb-8">
                   <motion.div
                     animate={{
                       y: [-10, 10, -10],
                       rotate: [-2, 2, -2],
                     }}
                     transition={{
                       duration: 6,
                       repeat: Infinity,
                       ease: "easeInOut"
                     }}
                     className={`w-16 h-16 bg-gradient-to-br ${getColorClasses(plan.color).split(' ')[0]} ${
                       getColorClasses(plan.color).split(' ')[1]
                     } rounded-2xl flex items-center justify-center mx-auto mb-4`}
                   >
                     <plan.icon className="w-8 h-8 text-white" />
                   </motion.div>
                   
                   <h3 className="text-2xl font-bold text-gray-900 mb-2">
                     {plan.name}
                   </h3>
                   <p className="text-gray-600 mb-6">
                     {plan.description}
                   </p>
                   
                   {/* Price */}
                   <div className="mb-6">
                     <div className="flex items-baseline justify-center">
                       {plan.price === 0 ? (
                         <span className="text-4xl font-bold text-green-600">Free</span>
                       ) : plan.price === 'Custom' ? (
                         <span className="text-4xl font-bold text-purple-600">Custom</span>
                       ) : (
                         <>
                           <span className="text-4xl font-bold text-gray-900">
                             GHS {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                           </span>
                           <span className="text-gray-500 ml-2">/month</span>
                         </>
                       )}
                     </div>
                     {plan.price !== 0 && plan.price !== 'Custom' && isAnnual && (
                       <motion.p
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         className="text-sm text-green-600 font-medium mt-1"
                       >
                         Billed annually (GHS {plan.annualPrice * 12})
                       </motion.p>
                     )}
                     {plan.price === 0 && (
                       <motion.p
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         className="text-sm text-green-600 font-medium mt-1"
                       >
                         No hidden fees • Start today
                       </motion.p>
                     )}
                   </div>
                 </div>

                 {/* Features - Flex grow to fill space */}
                 <div className="flex-grow space-y-4 mb-8">
                   <h4 className="font-semibold text-gray-900 mb-4">What's included:</h4>
                   <div className="space-y-3">
                     {plan.features.map((feature, index) => (
                       <motion.div
                         key={feature}
                         initial={{ opacity: 0, x: -20 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true }}
                         transition={{ duration: 0.5, delay: index * 0.1 }}
                         className="flex items-start space-x-3"
                       >
                         <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                           <Check className="w-3 h-3 text-green-600" />
                         </div>
                         <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                       </motion.div>
                     ))}
                     
                     {plan.limitations.map((limitation, index) => (
                       <motion.div
                         key={limitation}
                         initial={{ opacity: 0, x: -20 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true }}
                         transition={{ duration: 0.5, delay: (plan.features.length + index) * 0.1 }}
                         className="flex items-start space-x-3"
                       >
                         <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                           <X className="w-3 h-3 text-gray-400" />
                         </div>
                         <span className="text-gray-500 text-sm leading-relaxed">{limitation}</span>
                       </motion.div>
                     ))}
                   </div>
                 </div>

                 {/* CTA Button - Always at bottom */}
                 <div className="mt-auto">
                   <motion.button
                     className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
                       plan.recommended
                         ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl'
                         : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                     }`}
                     whileHover={{ scale: 1.02 }}
                     whileTap={{ scale: 0.98 }}
                     onClick={() => setSelectedPlan(plan.id)}
                   >
                     {plan.recommended ? 'Get Started' : 'Choose Plan'}
                     <ArrowRight className="w-4 h-4 inline ml-2" />
                   </motion.button>
                 </div>
               </motion.div>
             </motion.div>
           ))}
         </motion.div>

        {/* Feature Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Compare Features
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See how our plans stack up against each other. All plans include 
              our core features with additional benefits as you scale.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Feature
                    </th>
                    {plans.map((plan) => (
                      <th key={plan.id} className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <plan.icon className={`w-6 h-6 mb-2 ${
                            getColorClasses(plan.color).split(' ')[2]
                          }`} />
                          <span className="text-sm font-semibold text-gray-900">
                            {plan.name}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { name: 'Products', starter: '50', professional: '500', enterprise: 'Unlimited' },
                    { name: 'Team Members', starter: '2', professional: '10', enterprise: 'Unlimited' },
                    { name: 'Analytics', starter: 'Basic', professional: 'Advanced', enterprise: 'Advanced' },
                    { name: 'Support', starter: 'Email', professional: 'Priority', enterprise: '24/7 Priority' },

                    { name: 'Custom Integrations', starter: 'No', professional: 'Yes', enterprise: 'Yes' },
                    { name: 'Account Manager', starter: 'No', professional: 'No', enterprise: 'Yes' },
                    { name: 'Custom Branding', starter: 'No', professional: 'Limited', enterprise: 'Yes' }
                  ].map((feature, index) => (
                    <motion.tr
                      key={feature.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600">
                        {feature.starter}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600">
                        {feature.professional}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600">
                        {feature.enterprise}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <motion.div 
            className="relative bg-gradient-to-r from-orange-50 to-green-50 rounded-3xl p-8 lg:p-12 border border-orange-200 overflow-hidden"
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
                background: 'radial-gradient(circle at 20% 80%, rgba(249, 115, 22, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)',
                backgroundSize: '200% 200%'
              }}
            />
            
                         <div className="relative z-10">
               <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                 Ready to Connect?
               </h3>
               <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                 Join thousands of pharmaceutical businesses already using MedConnect. 
                 Start connecting with partners today - completely free!
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                 <motion.button 
                   className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-orange-600 to-green-600 text-white text-lg font-semibold rounded-xl hover:from-orange-700 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                   whileHover={{ 
                     scale: 1.05,
                     boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                   }}
                   whileTap={{ scale: 0.95 }}
                 >
                   <span>Get Started Free</span>
                   <motion.div
                     animate={{ x: [0, 5, 0] }}
                     transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                   >
                     <ArrowRight className="w-5 h-5" />
                   </motion.div>
                 </motion.button>
                 
                 <motion.button 
                   className="inline-flex items-center space-x-3 px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-xl hover:border-orange-600 hover:text-orange-600 transition-all duration-300 bg-white"
                   whileHover={{ 
                     scale: 1.05,
                     borderColor: "#ea580c",
                     color: "#ea580c"
                   }}
                   whileTap={{ scale: 0.95 }}
                 >
                   <span>Learn About Premium</span>
                   <motion.div
                     animate={{ y: [0, -2, 0] }}
                     transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                   >
                     <MessageSquare className="w-5 h-5" />
                   </motion.div>
                 </motion.button>
               </div>
               
               <motion.p
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: 1 }}
                 className="text-sm text-gray-500 mt-6"
               >
                 No setup fees • No monthly charges • Earn from successful transactions
               </motion.p>
             </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Bottom Section Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10"></div>
    </section>
  );
};

export default PricingSection; 