import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock } from "lucide-react";

const PasswordInput = ({
  label = "Password",
  error,
  success,
  strengthIndicator = false,
  className = "",
  value,
  onChange,
  onBlur,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    setHasValue(e.target.value.length > 0);
    if (onBlur) onBlur(e);
  };

  const handleChange = (e) => {
    setHasValue(e.target.value.length > 0);
    if (onChange) {
      onChange(e);
    }
  };

  // Password strength calculation
  const getPasswordStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    return score;
  };

  const strength = getPasswordStrength(value || "");
  const strengthColors = [
    "bg-red-400",
    "bg-red-400",
    "bg-yellow-400",
    "bg-blue-400",
    "bg-green-500",
  ];
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

  const inputVariants = {
    focused: {
      scale: 1.02,
      transition: { duration: 0.2 },
    },
    unfocused: {
      scale: 1,
      transition: { duration: 0.2 },
    },
  };

  const labelVariants = {
    focused: {
      opacity: 0,
      y: -25,
      scale: 0.85,
      transition: { duration: 0.2 },
    },
    unfocused: {
      opacity: 0,
      y: 0,
      scale: 1,
      color: "#6b7280",
      transition: { duration: 0.2 },
    },
    hasValue: {
      opacity: 1,
      y: -25,
      scale: 0.85,
      color: error ? "#ef4444" : success ? "#10b981" : "#16a34a",
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="relative"
        variants={inputVariants}
        animate={isFocused ? "focused" : "unfocused"}
      >
        {/* Input Field */}
        <input
          {...props}
          type={showPassword ? "text" : "password"}
          value={value || ""}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`
            w-full h-14 px-4 pl-12 pr-12 bg-white border-2 rounded-xl
            transition-all duration-200 text-gray-900
            focus:outline-none focus:ring-0 flex items-center
            placeholder:text-gray-400 placeholder:font-normal
            ${
              error
                ? "border-red-300 focus:border-red-500"
                : success
                ? "border-green-300 focus:border-green-500"
                : "border-gray-200 focus:border-green-500 hover:border-gray-300"
            }
            ${isFocused ? "shadow-lg shadow-green-500/10" : "shadow-sm"}
          `}
          placeholder={isFocused || hasValue ? "" : label}
        />

        {/* Lock Icon */}
        <div
          className={`
          absolute left-4 top-0 bottom-0 flex items-center justify-center w-8
          transition-colors duration-200 pointer-events-none
          ${
            error
              ? "text-red-400"
              : success
              ? "text-green-500"
              : isFocused
              ? "text-green-500"
              : "text-gray-400"
          }
        `}
        >
          <Lock size={20} />
        </div>

        {/* Toggle Password Visibility */}
        <motion.button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className={`
            absolute right-4 top-0 bottom-0 flex items-center justify-center w-8
            rounded-lg transition-colors duration-200
            ${
              isFocused
                ? "text-green-500 hover:bg-green-50"
                : "text-gray-400 hover:bg-gray-50"
            }
          `}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </motion.button>

        {/* Animated Label */}
        <motion.label
          className={`
            absolute left-12 top-0 bottom-0 flex items-center pointer-events-none
            font-medium select-none origin-left
          `}
          variants={labelVariants}
          animate={isFocused ? "focused" : hasValue ? "hasValue" : "unfocused"}
        >
          {label}
        </motion.label>

        {/* Focus Ring */}
        <motion.div
          className={`
            absolute inset-0 rounded-xl pointer-events-none
            ${
              error
                ? "ring-2 ring-red-200"
                : success
                ? "ring-2 ring-green-200"
                : "ring-2 ring-green-200"
            }
          `}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: isFocused ? 1 : 0,
            scale: isFocused ? 1 : 0.95,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Password Strength Indicator */}
      {strengthIndicator && (value || "").length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-3 space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Password Strength</span>
            <span
              className={`text-sm font-medium ${
                strength <= 2
                  ? "text-red-500"
                  : strength === 3
                  ? "text-yellow-500"
                  : strength === 4
                  ? "text-blue-500"
                  : "text-green-600"
              }`}
            >
              {strengthLabels[strength - 1] || "Very Weak"}
            </span>
          </div>

          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <motion.div
                key={level}
                className={`h-2 flex-1 rounded-full ${
                  level <= strength
                    ? strengthColors[strength - 1]
                    : "bg-gray-200"
                }`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: level <= strength ? 1 : 1 }}
                transition={{ duration: 0.3, delay: level * 0.05 }}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Error/Success Message */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{
          opacity: error || success ? 1 : 0,
          y: error || success ? 0 : -5,
        }}
        transition={{ duration: 0.2 }}
        className="mt-2 ml-1"
      >
        {error && (
          <p className="text-sm text-red-500 flex items-center gap-1">
            <span className="w-1 h-1 bg-red-500 rounded-full"></span>
            {error}
          </p>
        )}
        {success && (
          <p className="text-sm text-green-600 flex items-center gap-1">
            <span className="w-1 h-1 bg-green-600 rounded-full"></span>
            {success}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default PasswordInput;
