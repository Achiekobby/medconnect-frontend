import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthButton from "./AuthButton";

const PasswordResetSuccess = () => {
  const [countdown, setCountdown] = useState(5);
  const navigate = useNavigate();

  // Auto-redirect countdown
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      navigate('/login');
    }
  }, [countdown, navigate]);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const successIconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 15,
        delay: 0.3 
      }
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-md mx-auto text-center"
    >
      {/* Success Icon */}
      <motion.div 
        variants={successIconVariants}
        className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/25"
      >
        <CheckCircle className="w-10 h-10 text-white" />
      </motion.div>

      {/* Success Message */}
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Password Reset Successful!
        </h1>
        <p className="text-gray-600 mb-4">
          Your password has been successfully updated. You can now sign in with your new password.
        </p>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div className="text-left">
              <p className="text-sm font-medium text-green-800">
                Account Secured
              </p>
              <p className="text-xs text-green-600 mt-1">
                Your account is now protected with your new password.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div variants={itemVariants} className="space-y-4">
        <AuthButton
          onClick={() => navigate('/login')}
          icon={ArrowRight}
          className="w-full"
        >
          Sign In Now
        </AuthButton>

        <p className="text-sm text-gray-500">
          Redirecting automatically in {countdown} seconds...
        </p>
      </motion.div>

      {/* Additional Links */}
      <motion.div variants={itemVariants} className="mt-8 space-y-3">
        <Link
          to="/signup"
          className="block text-green-600 hover:text-green-700 font-medium text-sm"
        >
          Create New Account
        </Link>
        
        <Link
          to="/forgot-password"
          className="block text-gray-600 hover:text-gray-700 font-medium text-sm"
        >
          Need Help?
        </Link>
      </motion.div>

      {/* Ghana Health Service Note */}
      <motion.div
        variants={itemVariants}
        className="bg-green-50 border border-green-200 rounded-lg p-4 mt-8"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">GHS</span>
          </div>
          <div>
            <p className="text-sm font-medium text-green-800">
              Welcome Back to MedConnect
            </p>
            <p className="text-xs text-green-600 mt-1">
              Your pharmaceutical supply chain platform is ready to serve you with secure, efficient operations.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PasswordResetSuccess; 