import React, { useState } from "react";
import { motion } from "framer-motion";
import { AuthLayout, LoginForm } from "../components/auth";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (credentials) => {
    setIsLoading(true);

    // Simulate API call
    try {
      console.log("Login credentials:", credentials);

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Login successful!");
      alert(`Welcome ${credentials.role}! Login successful.`);
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AuthLayout
        title="Welcome Back"
        subtitle="Sign in to access your MedConnect Ghana account"
      >
        <LoginForm onLogin={handleLogin} loading={isLoading} />
      </AuthLayout>
    </motion.div>
  );
};

export default Login;
