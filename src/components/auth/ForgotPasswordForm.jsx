import React, { useState } from "react";
import { motion } from "framer-motion";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Mail, Phone, ArrowLeft, ArrowRight, Shield } from "lucide-react";
import AuthInput from "./AuthInput";
import AuthButton from "./AuthButton";
import { Link, useNavigate } from "react-router-dom";

const ForgotPasswordForm = () => {
  const [identifierType, setIdentifierType] = useState("email");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Validation Schema
  const validationSchema = Yup.object({
    identifier: Yup.string()
      .test('identifier-validation', 'Invalid identifier', function(value) {
        const { identifierType } = this.parent;
        
        if (!value) {
          return this.createError({ message: identifierType === 'email' ? 'Email is required' : 'Phone number is required' });
        }
        
        if (identifierType === 'email') {
          return Yup.string().email().isValidSync(value) || this.createError({ message: 'Invalid email address' });
        } else {
          return /^(\+233|0)[0-9]{9}$/.test(value) || this.createError({ message: 'Please enter a valid Ghanaian phone number' });
        }
      })
      .required("Identifier is required"),
  });

  const initialValues = {
    identifier: "",
    identifierType: "email",
  };

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    setLoading(true);
    try {
      console.log("Forgot password values:", values);
      // TODO: Implement actual forgot password logic
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("OTP sent successfully!");
      
      // Navigate to combined OTP and password reset page
      navigate('/reset-password', { 
        state: { 
          identifier: values.identifier,
          identifierType: values.identifierType 
        } 
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      setFieldError("identifier", "No account found with this information");
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-md mx-auto"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/25"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Shield className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Forgot Password?
        </h1>
        <p className="text-gray-600">
          Enter your email or phone number to receive a reset code
        </p>
      </motion.div>

      {/* Identifier Type Selector */}
      <motion.div variants={itemVariants} className="mb-6">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setIdentifierType("email")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
              identifierType === "email"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Mail className="w-4 h-4" />
            Email
          </button>
          <button
            type="button"
            onClick={() => setIdentifierType("phone")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
              identifierType === "phone"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Phone className="w-4 h-4" />
            Phone
          </button>
        </div>
      </motion.div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, isSubmitting, setFieldValue }) => (
          <Form>
            <motion.div variants={itemVariants} className="space-y-6">
              <AuthInput
                name="identifier"
                label={identifierType === "email" ? "Email Address" : "Phone Number"}
                type={identifierType === "email" ? "email" : "tel"}
                icon={identifierType === "email" ? Mail : Phone}
                placeholder={
                  identifierType === "email" 
                    ? "Enter your email address" 
                    : "+233 XX XXX XXXX"
                }
                value={values.identifier}
                onChange={(e) => setFieldValue('identifier', e.target.value)}
                onBlur={() => {}}
                error={errors.identifier && touched.identifier ? errors.identifier : undefined}
              />

              {/* Info Box */}
              <motion.div 
                variants={itemVariants} 
                className="bg-blue-50 border border-blue-200 rounded-lg p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-800">
                      Reset Code Delivery
                    </p>
                    <p className="text-xs text-blue-600 mt-1">
                      {identifierType === "email" 
                        ? "We'll send a 4-digit code to your email address"
                        : "We'll send a 4-digit code via SMS to your phone number"
                      }
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Submit Button */}
              <AuthButton
                type="submit"
                isLoading={loading}
                loadingText="Sending Reset Code..."
                disabled={isSubmitting || loading}
                icon={ArrowRight}
                className="w-full"
              >
                Send Reset Code
              </AuthButton>
            </motion.div>
          </Form>
        )}
      </Formik>

      {/* Back to Login */}
      <motion.div variants={itemVariants} className="text-center mt-8">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sign In
        </Link>
      </motion.div>

      {/* Ghana Health Service Note */}
      <motion.div
        variants={itemVariants}
        className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">GHS</span>
          </div>
          <div>
            <p className="text-sm font-medium text-green-800">
              Secure Account Recovery
            </p>
            <p className="text-xs text-green-600 mt-1">
              Your account security is our priority. Reset codes expire in 10 minutes for your protection.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ForgotPasswordForm; 