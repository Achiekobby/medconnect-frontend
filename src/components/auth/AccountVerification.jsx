import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Shield, ArrowLeft, ArrowRight, RotateCcw, CheckCircle, Clock, Mail, Phone } from "lucide-react";
import AuthButton from "./AuthButton";
import { Link, useNavigate, useLocation } from "react-router-dom";

const AccountVerification = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState("email"); // email or phone
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  
  const { 
    email, 
    phone, 
    fullName, 
    businessName, 
    role 
  } = location.state || {};

  useEffect(() => {
    if (!email && !phone) {
      navigate('/signup');
    }
  }, [email, phone, navigate]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const validationSchema = Yup.object({
    otp: Yup.string()
      .length(4, "OTP must be exactly 4 digits")
      .matches(/^\d{4}$/, "OTP must contain only numbers")
      .required("OTP is required"),
  });

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) inputRefs.current[index + 1]?.focus();
    if (!value && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);
    if (/^\d{4}$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      const finalOtp = [...newOtp, ...Array(4 - newOtp.length).fill("")];
      setOtp(finalOtp);
      inputRefs.current[3]?.focus();
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      console.log("Resending verification code to:", verificationMethod === "email" ? email : phone);
      // TODO: Implement actual resend API call
      // const response = await axios.post('/api/resend-verification', {
      //   email,
      //   phone,
      //   method: verificationMethod
      // });
      
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setCountdown(60);
      setCanResend(false);
      console.log("Verification code resent successfully!");
    } catch (error) {
      console.error("Resend error:", error);
    } finally {
      setResendLoading(false);
    }
  };

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    setLoading(true);
    try {
      console.log("Verifying account with OTP:", values.otp);
      console.log("User details:", { email, phone, fullName, businessName, role });
      
      // TODO: Implement actual verification API call
      // const response = await axios.post('/api/verify-account', {
      //   otp: values.otp,
      //   email,
      //   phone,
      //   fullName,
      //   businessName,
      //   role
      // });
      
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Account verified successfully!");
      
      // Navigate to dashboard or login page
      navigate('/login', { 
        state: { 
          message: "Account verified successfully! Please sign in with your credentials." 
        } 
      });
    } catch (error) {
      console.error("Verification error:", error);
      if (error.response?.data?.message) {
        setFieldError("otp", error.response.data.message);
      } else {
        setFieldError("otp", "Invalid verification code. Please try again.");
      }
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.1 } },
  };

  const itemVariants = { 
    hidden: { opacity: 0, y: 20 }, 
    visible: { opacity: 1, y: 0 } 
  };

  const getVerificationTarget = () => {
    if (verificationMethod === "email") {
      return email;
    }
    return phone;
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-md mx-auto">
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <motion.div 
          className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/25"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Shield className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Verify Your Account
        </h1>
        <p className="text-gray-600 mb-4">
          We've sent a verification code to your {verificationMethod}
        </p>
        <p className="text-sm text-gray-500 font-medium">{getVerificationTarget()}</p>
      </motion.div>

      {/* Verification Method Toggle */}
      {email && phone && (
        <motion.div variants={itemVariants} className="mb-6">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => setVerificationMethod("email")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                verificationMethod === "email"
                  ? "bg-white text-green-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Mail className="w-4 h-4" />
              Email
            </button>
            <button
              type="button"
              onClick={() => setVerificationMethod("phone")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                verificationMethod === "phone"
                  ? "bg-white text-green-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Phone className="w-4 h-4" />
              Phone
            </button>
          </div>
        </motion.div>
      )}

      <Formik 
        initialValues={{ otp: "" }} 
        validationSchema={validationSchema} 
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, isSubmitting, setFieldValue }) => (
          <Form>
            <div className="space-y-6">
              {/* OTP Input */}
              <motion.div variants={itemVariants} className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Verification Code</label>
                <div className="flex gap-3 justify-center">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => {
                        handleOtpChange(index, e.target.value);
                        // Update Formik value
                        const newOtp = [...otp];
                        newOtp[index] = e.target.value;
                        setFieldValue('otp', newOtp.join(''));
                      }}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className={`w-14 h-14 text-center text-xl font-bold border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 ${
                        digit ? "border-green-500 bg-green-50 text-green-700 focus:ring-green-200" : "border-gray-300 focus:border-green-500 focus:ring-green-200"
                      }`}
                    />
                  ))}
                </div>
                {errors.otp && touched.otp && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="text-red-500 text-sm text-center"
                  >
                    {errors.otp}
                  </motion.p>
                )}
              </motion.div>

              {/* Resend Section */}
              <motion.div variants={itemVariants} className="text-center">
                {canResend ? (
                  <button 
                    type="button" 
                    onClick={handleResend} 
                    disabled={resendLoading} 
                    className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium text-sm disabled:opacity-50"
                  >
                    <RotateCcw className={`w-4 h-4 ${resendLoading ? 'animate-spin' : ''}`} />
                    {resendLoading ? "Resending..." : "Resend Code"}
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>Resend code in {countdown}s</span>
                  </div>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants}>
                <AuthButton 
                  type="submit" 
                  isLoading={loading} 
                  loadingText="Verifying Account..." 
                  disabled={isSubmitting || loading || otp.join("").length !== 4} 
                  icon={ArrowRight} 
                  className="w-full"
                >
                  Verify Account
                </AuthButton>
              </motion.div>
            </div>
          </Form>
        )}
      </Formik>

      {/* Back to Sign Up */}
      <motion.div variants={itemVariants} className="text-center mt-8">
        <Link to="/signup" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-700 font-medium text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Sign Up
        </Link>
      </motion.div>

      {/* Account Info */}
      <motion.div variants={itemVariants} className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-green-800">Account Details</p>
            <div className="text-xs text-green-600 mt-1 space-y-1">
              <p><strong>Name:</strong> {fullName}</p>
              <p><strong>Business:</strong> {businessName}</p>
              <p><strong>Role:</strong> {role}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Security Note */}
      <motion.div variants={itemVariants} className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-800">Verification Security</p>
            <p className="text-xs text-blue-600 mt-1">
              Never share this code with anyone. MedConnect will never ask for your verification code. 
              This code expires in 10 minutes for your security.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AccountVerification; 