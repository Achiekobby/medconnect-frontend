import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Building2,
  Store,
  Shield,
  Users,
  BarChart3,
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";
import GhanaFlag from "../auth/GhanaFlag";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false);
  const [isSupportDropdownOpen, setIsSupportDropdownOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "#contact" },
  ];

  const features = [
    {
      icon: Building2,
      title: "Wholesaler Management",
      description: "Streamline your pharmaceutical distribution operations",
    },
    {
      icon: Store,
      title: "Retailer Network",
      description: "Connect with verified pharmaceutical retailers",
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "FDA-compliant, secure supply chain management",
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Real-time data and performance metrics",
    },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg">
                <Building2 className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg lg:text-xl font-bold text-gray-900">
                  MedConnect
                </span>
                <div className="flex items-center space-x-1">
                  <GhanaFlag className="w-3 h-3" />
                  <span className="text-xs text-gray-600">Ghana</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Nav Links */}
            <div className="flex items-center space-x-6">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-green-400 ${
                    isScrolled ? "text-gray-700" : "text-white"
                  }`}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            {/* Solutions Dropdown */}
            <div className="relative">
              <motion.button
                onClick={() =>
                  setIsSolutionsDropdownOpen(!isSolutionsDropdownOpen)
                }
                className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-200 hover:text-green-400 ${
                  isScrolled ? "text-gray-700" : "text-white"
                }`}
                whileHover={{ y: -2 }}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isSolutionsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {isSolutionsDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 p-4"
                    onMouseLeave={() => setIsSolutionsDropdownOpen(false)}
                  >
                    <div className="grid grid-cols-1 gap-3">
                      {features.map((feature, index) => (
                        <motion.div
                          key={feature.title}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        >
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <feature.icon className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">
                              {feature.title}
                            </h4>
                            <p className="text-xs text-gray-600 mt-1">
                              {feature.description}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Support Dropdown */}
            <div className="relative">
              <motion.button
                onClick={() => setIsSupportDropdownOpen(!isSupportDropdownOpen)}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-200 hover:text-green-400 ${
                  isScrolled ? "text-gray-700" : "text-white"
                }`}
                whileHover={{ y: -2 }}
              >
                <span>Support</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isSupportDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {isSupportDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 p-4"
                    onMouseLeave={() => setIsSupportDropdownOpen(false)}
                  >
                    <div className="space-y-3">
                      {/* How It Works */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900">
                            How It Works
                          </h4>
                          <p className="text-xs text-gray-600 mt-1">
                            Learn about our platform process
                          </p>
                        </div>
                      </motion.div>

                      {/* Phone Number */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900">
                            Call Us
                          </h4>
                          <p className="text-xs text-gray-600 mt-1">
                            +233 XX XXX XXXX
                          </p>
                        </div>
                      </motion.div>

                      {/* Email */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="w-4 h-4 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900">
                            Email Us
                          </h4>
                          <p className="text-xs text-gray-600 mt-1">
                            info@medconnect.gh
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isScrolled
                    ? "text-gray-700 hover:text-green-600"
                    : "text-white hover:text-green-400"
                }`}
              >
                Sign In
              </Link>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/signup"
                  className="inline-flex items-center space-x-2 px-6 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                isScrolled ? "text-gray-700" : "text-gray-800"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-5rem)] overflow-y-auto"
            >
              <div className="px-4 py-6 space-y-4">
                {/* Mobile Nav Links */}
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="block text-base font-medium text-gray-700 hover:text-green-600 transition-colors duration-200"
                  >
                    {item.name}
                  </motion.a>
                ))}

                {/* Mobile Solutions */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">
                    Solutions
                  </h4>
                  <div className="space-y-3">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index + 5) * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-3 h-3 text-green-600" />
                        </div>
                        <div>
                          <h5 className="text-sm font-medium text-gray-900">
                            {feature.title}
                          </h5>
                          <p className="text-xs text-gray-600 mt-1">
                            {feature.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Mobile Support */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">
                    Support
                  </h4>
                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-3 h-3 text-blue-600" />
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">
                          How It Works
                        </h5>
                        <p className="text-xs text-gray-600 mt-1">
                          Learn about our platform process
                        </p>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-3 h-3 text-green-600" />
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">
                          Call Us
                        </h5>
                        <p className="text-xs text-gray-600 mt-1">
                          +233 XX XXX XXXX
                        </p>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-3 h-3 text-purple-600" />
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">
                          Email Us
                        </h5>
                        <p className="text-xs text-gray-600 mt-1">
                          info@medconnect.gh
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Mobile CTA Buttons */}
                <div className="pt-4 border-t border-gray-200 space-y-3 text-white">
                  <Link
                    to="/login"
                    className={`block w-full text-center px-4 py-3 text-sm font-medium ${
                      isScrolled
                        ? "text-gray-700 bg-gray-100 hover:bg-gray-200"
                        : "text-white bg-gray-800 hover:bg-gray-700"
                    } rounded-lg transition-colors duration-200`}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="block w-full text-center px-4 py-3 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors duration-200"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
