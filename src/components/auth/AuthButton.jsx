import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const AuthButton = ({ 
  children, 
  loading = false, 
  variant = 'primary',
  size = 'lg',
  className = "",
  icon: Icon,
  ...props 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg shadow-green-500/25',
    secondary: 'bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-gray-300',
    outline: 'bg-transparent hover:bg-green-50 text-green-600 border-2 border-green-600 hover:border-green-700',
    ghost: 'bg-transparent hover:bg-green-50 text-green-600'
  };

  const sizes = {
    sm: 'h-10 px-4 text-sm',
    md: 'h-12 px-6 text-base',
    lg: 'h-14 px-8 text-lg'
  };

  const buttonVariants = {
    idle: { scale: 1, y: 0 },
    hover: { 
      scale: 1.02, 
      y: -1,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.98, 
      y: 0,
      transition: { duration: 0.1 }
    }
  };

  const rippleVariants = {
    initial: { scale: 0, opacity: 0.5 },
    animate: { 
      scale: 2, 
      opacity: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.button
      {...props}
      disabled={loading || props.disabled}
      className={`
        relative overflow-hidden rounded-xl font-semibold
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      variants={buttonVariants}
      initial="idle"
      whileHover={!loading && !props.disabled ? "hover" : "idle"}
      whileTap={!loading && !props.disabled ? "tap" : "idle"}
    >
      {/* Shimmer Effect */}
      <motion.div
        className="absolute inset-0 -top-full bg-gradient-to-b from-white/0 via-white/20 to-white/0"
        animate={{
          top: ['-100%', '100%']
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut"
        }}
      />

      {/* Loading Spinner */}
      {loading && (
        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: 1, rotate: 360 }}
          transition={{
            rotate: { duration: 1, repeat: Infinity, ease: "linear" },
            opacity: { duration: 0.2 }
          }}
        >
          <Loader2 className="w-5 h-5" />
        </motion.div>
      )}

      {/* Icon */}
      {Icon && !loading && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Icon className="w-5 h-5" />
        </motion.div>
      )}

      {/* Button Text */}
      <motion.span
        className="relative z-10"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.1 }}
      >
        {loading ? 'Please wait...' : children}
      </motion.span>

      {/* Ripple Effect on Click */}
      <motion.div
        className="absolute inset-0 bg-white/20 rounded-full"
        variants={rippleVariants}
        initial="initial"
        whileTap="animate"
      />
    </motion.button>
  );
};

export default AuthButton;