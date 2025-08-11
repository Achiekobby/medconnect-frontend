import React, { useState } from "react";
import { motion } from "framer-motion";
import { Store, Warehouse, Shield, Check } from "lucide-react";

const RoleSelector = ({ value, onChange, error, className = "" }) => {
  const [hoveredRole, setHoveredRole] = useState(null);

  const roles = [
    {
      id: "retailer",
      title: "Retailer",
      description: "Pharmacy & Medical Store Owner",
      icon: Store,
      color: "blue",
      gradient: "from-blue-500 to-blue-600",
      features: ["Browse Products", "Place Orders", "Track Deliveries"],
    },
    {
      id: "wholesaler",
      title: "Wholesaler",
      description: "Pharmaceutical Distributor",
      icon: Warehouse,
      color: "green",
      gradient: "from-green-500 to-green-600",
      features: ["Manage Inventory", "Process Orders", "Delivery Management"],
    },
    {
      id: "admin",
      title: "Administrator",
      description: "Platform Management",
      icon: Shield,
      color: "purple",
      gradient: "from-purple-500 to-purple-600",
      features: ["User Management", "System Oversight", "Analytics"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <div className={className}>
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Choose Your Role
        </h3>
        <p className="text-gray-600 text-sm">
          Select the option that best describes your business
        </p>
      </motion.div>

      <motion.div
        className="grid gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {roles.map((role) => {
          const isSelected = value === role.id;
          const isHovered = hoveredRole === role.id;
          const Icon = role.icon;

          return (
            <motion.div
              key={role.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onHoverStart={() => setHoveredRole(role.id)}
              onHoverEnd={() => setHoveredRole(null)}
              onClick={() => onChange(role.id)}
              className={`
                relative cursor-pointer rounded-xl border-2 p-4 transition-all duration-200
                ${
                  isSelected
                    ? role.color === "blue"
                      ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/20"
                      : role.color === "green"
                      ? "border-green-500 bg-green-50 shadow-lg shadow-green-500/20"
                      : "border-purple-500 bg-purple-50 shadow-lg shadow-purple-500/20"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                }
              `}
            >
              {/* Selection Indicator */}
              <motion.div
                className={`
                  absolute -top-2 -right-2 w-6 h-6 rounded-full
                  bg-gradient-to-r ${role.gradient} 
                  flex items-center justify-center shadow-lg
                `}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: isSelected ? 1 : 0,
                  opacity: isSelected ? 1 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 25,
                }}
              >
                <Check className="w-3 h-3 text-white" strokeWidth={3} />
              </motion.div>

              <div className="flex items-start gap-4">
                {/* Icon */}
                <motion.div
                  className={`
                    w-12 h-12 rounded-xl flex items-center justify-center
                    ${
                      isSelected
                        ? role.color === "blue"
                          ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30"
                          : role.color === "green"
                          ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30"
                          : "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30"
                        : "bg-gray-100 text-gray-500"
                    }
                  `}
                  animate={{
                    scale: isSelected || isHovered ? 1.1 : 1,
                    rotate: isSelected ? 5 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon className="w-6 h-6" />
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <h4
                    className={`
                    font-semibold text-lg mb-1
                    ${
                      isSelected
                        ? role.color === "blue"
                          ? "text-blue-700"
                          : role.color === "green"
                          ? "text-green-700"
                          : "text-purple-700"
                        : "text-gray-900"
                    }
                  `}
                  >
                    {role.title}
                  </h4>

                  <p
                    className={`
                    text-sm mb-3
                    ${
                      isSelected
                        ? role.color === "blue"
                          ? "text-blue-600"
                          : role.color === "green"
                          ? "text-green-600"
                          : "text-purple-600"
                        : "text-gray-600"
                    }
                  `}
                  >
                    {role.description}
                  </p>

                  {/* Features */}
                  <motion.div
                    className="space-y-1"
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: isSelected || isHovered ? 1 : 0.7 }}
                  >
                    {role.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <div
                          className={`
                          w-1.5 h-1.5 rounded-full
                          ${
                            isSelected
                              ? role.color === "blue"
                                ? "bg-blue-500"
                                : role.color === "green"
                                ? "bg-green-500"
                                : "bg-purple-500"
                              : "bg-gray-400"
                          }
                        `}
                        />
                        <span
                          className={`
                          text-xs
                          ${
                            isSelected
                              ? role.color === "blue"
                                ? "text-blue-600"
                                : role.color === "green"
                                ? "text-green-600"
                                : "text-purple-600"
                              : "text-gray-500"
                          }
                        `}
                        >
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <motion.div
                className={`
                  absolute inset-0 rounded-xl opacity-0 pointer-events-none
                  bg-gradient-to-r ${role.gradient}
                `}
                animate={{
                  opacity: isHovered && !isSelected ? 0.05 : 0,
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Error Message */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{
          opacity: error ? 1 : 0,
          y: error ? 0 : -5,
        }}
        transition={{ duration: 0.2 }}
        className="mt-3 ml-1"
      >
        {error && (
          <p className="text-sm text-red-500 flex items-center gap-1">
            <span className="w-1 h-1 bg-red-500 rounded-full"></span>
            {error}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default RoleSelector;
