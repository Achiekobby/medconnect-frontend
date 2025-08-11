import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Shield, ArrowLeft, ArrowRight, RotateCcw, CheckCircle, Clock } from "lucide-react";
import PasswordInput from "./PasswordInput";
import AuthButton from "./AuthButton";
import { Link, useNavigate, useLocation } from "react-router-dom";

const ResetPasswordWithOTP = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  // const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  
  const { identifier, identifierType } = location.state || {};

  useEffect(() => {
    if (!identifier) navigate('/forgot-password');
  }, [identifier, navigate]);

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
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain at least one uppercase letter, one lowercase letter, and one number")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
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
      // const formikOtp = finalOtp.join('');
      inputRefs.current[3]?.focus();
    }
  };

  // const handleVerifyOTP = async () => {
  //   if (otp.join("").length !== 4) return;
  //   setLoading(true);
  //   try {
  //     await new Promise((resolve) => setTimeout(resolve, 1500));
  //     setOtpVerified(true);
  //   } catch (error) {
  //     setOtp(["", "", "", ""]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setCountdown(60);
      setCanResend(false);
    } finally {
      setResendLoading(false);
    }
  };

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    setLoading(true);
    try {
      console.log("Submitting reset password with values:", {
        otp: values.otp,
        password: values.password,
        confirmPassword: values.confirmPassword,
        identifier,
        identifierType
      });
      
      // TODO: Implement actual API call
      // const response = await axios.post('/api/reset-password', {
      //   otp: values.otp,
      //   password: values.password,
      //   identifier,
      //   identifierType
      // });
      
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Password reset successful!");
      navigate('/reset-password/success');
    } catch (error) {
      console.error("Password reset error:", error);
      // Handle different types of errors
      if (error.response?.data?.message) {
        setFieldError("otp", error.response.data.message);
      } else {
        setFieldError("password", "Failed to reset password. Please try again.");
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

  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-md mx-auto">
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <motion.div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/25">
          <Shield className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Reset Your Password
        </h1>
        <p className="text-gray-600">
          Enter the verification code and your new password
        </p>
        <p className="text-sm text-gray-500 mt-1 font-medium">{identifier}</p>
      </motion.div>

      <Formik 
        initialValues={{ 
          otp: "", 
          password: "", 
          confirmPassword: "" 
        }} 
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
                        digit ? "border-green-500 bg-green-50 text-green-700 focus:ring-green-200" : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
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

              {/* Password Fields */}
              <motion.div variants={itemVariants} className="space-y-4">
                <PasswordInput
                  name="password"
                  label="New Password"
                  placeholder="Create a strong password"
                  value={values.password}
                  onChange={(e) => setFieldValue('password', e.target.value)}
                  onBlur={() => {}}
                  error={errors.password && touched.password ? errors.password : undefined}
                  strengthIndicator={true}
                />
                <PasswordInput
                  name="confirmPassword"
                  label="Confirm New Password"
                  placeholder="Confirm your new password"
                  value={values.confirmPassword}
                  onChange={(e) => setFieldValue('confirmPassword', e.target.value)}
                  onBlur={() => {}}
                  error={errors.confirmPassword && touched.confirmPassword ? errors.confirmPassword : undefined}
                />
              </motion.div>

              {/* Password Requirements */}
              <motion.div variants={itemVariants} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-800">Password Requirements</p>
                    <ul className="text-xs text-blue-600 mt-1 space-y-1">
                      <li>• At least 8 characters long</li>
                      <li>• One uppercase letter</li>
                      <li>• One lowercase letter</li>
                      <li>• One number</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants}>
                <AuthButton 
                  type="submit" 
                  isLoading={loading} 
                  loadingText="Resetting Password..." 
                  disabled={isSubmitting || loading} 
                  icon={ArrowRight} 
                  className="w-full"
                >
                  Reset Password
                </AuthButton>
              </motion.div>
            </div>
          </Form>
        )}
      </Formik>

      {/* Back to Forgot Password */}
      <motion.div variants={itemVariants} className="text-center mt-8">
        <Link to="/forgot-password" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-700 font-medium text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Forgot Password
        </Link>
      </motion.div>

      {/* Security Note */}
      <motion.div variants={itemVariants} className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-800">Security & Privacy</p>
            <p className="text-xs text-blue-600 mt-1">
              Never share your verification code with anyone. Your new password will be securely encrypted and stored. MedConnect will never ask for your verification code.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ResetPasswordWithOTP; 