import React from "react";
import { motion } from "framer-motion";

const PharmaIllustration = () => {
  return (
    <div className="relative w-full h-40 flex items-center justify-between px-4">
      {/* Wholesaler Node (Left) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative"
      >
        {/* Wholesaler Circle */}
        <motion.div
          className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-xl shadow-green-500/40 border-3 border-green-400/60 flex items-center justify-center"
          animate={{
            boxShadow: [
              "0 8px 25px rgba(34, 197, 94, 0.3)",
              "0 12px 35px rgba(34, 197, 94, 0.5)",
              "0 8px 25px rgba(34, 197, 94, 0.3)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Wholesaler Icon */}
          <div className="w-10 h-10 bg-white/95 rounded-xl flex items-center justify-center shadow-lg">
            <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-sm"></div>
            </div>
          </div>
        </motion.div>

        {/* Pulse Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-green-300"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.7, 0, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />

        {/* Label */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
          <div className="text-white/90 text-xs font-medium bg-black/20 px-2 py-1 rounded backdrop-blur-sm whitespace-nowrap">
            Wholesaler
          </div>
        </div>
      </motion.div>

      {/* Connection Line with Animation */}
      <div className="flex-1 mx-16 relative">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-blue-400 relative origin-left rounded-full shadow-lg"
        />

        {/* Animated Data Packet 1 (Left to Right) */}
        <motion.div
          className="absolute top-1/2 w-3 h-3 bg-yellow-400 rounded-full shadow-xl shadow-yellow-400/50 transform -translate-y-1/2"
          animate={{
            x: [0, "calc(100% - 12px)", 0],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        />

        {/* Animated Data Packet 2 (Right to Left) */}
        <motion.div
          className="absolute top-1/2 right-0 w-2.5 h-2.5 bg-blue-400 rounded-full shadow-xl shadow-blue-400/50 transform -translate-y-1/2"
          animate={{
            x: [0, "calc(-100% + 10px)", 0],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.5,
          }}
        />

        {/* Connection Status */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/60"></div>
        </motion.div>
      </div>

      {/* Retailer Node (Right) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative"
      >
        {/* Retailer Circle */}
        <motion.div
          className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-xl shadow-blue-500/40 border-3 border-blue-400/60 flex items-center justify-center"
          animate={{
            boxShadow: [
              "0 8px 25px rgba(59, 130, 246, 0.3)",
              "0 12px 35px rgba(59, 130, 246, 0.5)",
              "0 8px 25px rgba(59, 130, 246, 0.3)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          {/* Retailer Icon */}
          <div className="w-10 h-10 bg-white/95 rounded-xl flex items-center justify-center shadow-lg">
            <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </motion.div>

        {/* Pulse Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-blue-300"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.7, 0, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.8,
          }}
        />

        {/* Label */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
          <div className="text-white/90 text-xs font-medium bg-black/20 px-2 py-1 rounded backdrop-blur-sm whitespace-nowrap">
            Retailer
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PharmaIllustration;
