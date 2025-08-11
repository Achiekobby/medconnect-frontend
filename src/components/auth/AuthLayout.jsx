import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Truck } from 'lucide-react';
import GhanaFlag from './GhanaFlag';
import PharmaIllustration from './PharmaIllustration';

const AuthLayout = ({ children, title, subtitle }) => {
  const floatingAnimation = {
    animate: {
      y: [-10, 10, -10],
      rotate: [0, 2, -2, 0],
    },
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const slideInVariant = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-green-50 flex overflow-hidden">
      {/* Left Side - Branding & Info */}
      <motion.div 
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-green-600 via-green-700 to-yellow-600 p-8 text-white"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute top-40 right-32 w-24 h-24 border border-yellow-300/30 rounded-full"></div>
          <div className="absolute bottom-32 left-32 w-40 h-40 border border-white/15 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-28 h-28 border border-yellow-300/25 rounded-full"></div>
        </div>

        <div className="relative z-10 flex flex-col h-full w-full">
          {/* Header */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex-shrink-0">
            <motion.div variants={slideInVariant} className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Heart className="w-5 h-5 text-red-300" fill="currentColor" />
              </div>
              <div>
                <h1 className="text-xl font-bold">MedConnect Ghana</h1>
                <p className="text-green-100 text-xs">Pharmaceutical Supply Chain</p>
              </div>
            </motion.div>

            <motion.div variants={slideInVariant} className="mb-6">
              <h2 className="text-3xl font-bold mb-3 leading-tight">
                Connecting Ghana's<br />
                <span className="text-yellow-300">Healthcare Network</span>
              </h2>
              <p className="text-green-100 text-base leading-relaxed">
                Streamlining pharmaceutical distribution from wholesalers to retailers 
                across Ghana with transparency and efficiency.
              </p>
            </motion.div>

            {/* Features */}
            <motion.div variants={slideInVariant} className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5" />
                </div>
                <span className="text-green-100 text-sm">Secure & Reliable Platform</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                  <Truck className="w-3.5 h-3.5" />
                </div>
                <span className="text-green-100 text-sm">Efficient Supply Chain</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                  <Heart className="w-3.5 h-3.5" />
                </div>
                <span className="text-green-100 text-sm">Better Healthcare Access</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Illustration - Left Aligned */}
          <div className="flex items-start justify-start py-2 overflow-hidden" style={{ maxHeight: 'calc(100vh - 420px)', minHeight: '120px' }}>
            <motion.div 
              className="w-full max-w-sm h-full flex items-center"
              {...floatingAnimation}
            >
              <div className="transform scale-75 origin-left">
                <PharmaIllustration />
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center justify-between flex-shrink-0 pt-2 mt-auto"
          >
            <div className="flex items-center gap-2">
              <GhanaFlag className="w-5 h-3" />
              <span className="text-green-100 text-xs">Made in Ghana</span>
            </div>
            <div className="text-green-100/60 text-xs">
              © 2024 MedConnect Ghana
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side - Form */}
      <div className="flex-1 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center p-8 lg:p-12">
          <motion.div 
            className="w-full max-w-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
          {/* Mobile Header */}
          <motion.div 
            className="lg:hidden text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">MedConnect</h1>
            </div>
            <div className="flex items-center justify-center gap-2">
              <GhanaFlag className="w-5 h-3" />
              <span className="text-green-600 text-sm font-medium">Ghana</span>
            </div>
          </motion.div>

          {/* Form Header */}
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600">{subtitle}</p>
          </motion.div>

          {/* Form Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {children}
          </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;