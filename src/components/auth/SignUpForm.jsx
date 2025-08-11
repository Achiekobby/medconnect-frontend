import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  User,
  Mail,
  Phone,
  Building2,
  Shield,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";
import AuthButton from "./AuthButton";
import RoleSelector from "./RoleSelector";
import { Link, useNavigate } from "react-router-dom";

const SignUpForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState("");
  const navigate = useNavigate();

  // Define steps
  const steps = [
    {
      id: 0,
      title: "Personal Information",
      description: "Tell us about yourself",
      icon: User,
    },
    {
      id: 1,
      title: "Business Details",
      description: "Your business information",
      icon: Building2,
    },
    {
      id: 2,
      title: "Account Security",
      description: "Create your password",
      icon: Shield,
    },
    {
      id: 3,
      title: "Review & Submit",
      description: "Final confirmation",
      icon: CheckCircle,
    },
  ];

  // Validation Schema
  const validationSchema = Yup.object({
    fullName: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .required("Full name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    phone: Yup.string()
      .matches(
        /^(\+233|0)[0-9]{9}$/,
        "Please enter a valid Ghanaian phone number"
      )
      .required("Phone number is required"),
    businessName: Yup.string()
      .min(2, "Business name must be at least 2 characters")
      .max(100, "Business name must be less than 100 characters")
      .required("Business name is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      )
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
    role: Yup.string()
      .oneOf(["retailer", "wholesaler"], "Please select a valid role")
      .required("Please select your role"),
    terms: Yup.boolean()
      .oneOf([true], "You must accept the terms and conditions")
      .required("You must accept the terms and conditions"),
  });

  const initialValues = {
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    password: "",
    confirmPassword: "",
    role: "",
    terms: false,
  };

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      console.log("Sign up values:", values);
      // TODO: Implement actual sign up logic
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Sign up successful!");
      
      // Navigate to account verification page
      navigate('/verify-account', {
        state: {
          email: values.email,
          phone: values.phone,
          fullName: values.fullName,
          businessName: values.businessName,
          role: values.role
        }
      });
    } catch (error) {
      console.error("Sign up error:", error);
      setFieldError("email", "An account with this email already exists");
    } finally {
      setSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex) => {
    setCurrentStep(stepIndex);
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

  const stepVariants = {
    enter: { x: 300, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -300, opacity: 0 },
  };

  // Step validation functions
  const isStepValid = (values, stepIndex) => {
    console.log('Validating step', stepIndex, 'with values:', values);
    
    switch (stepIndex) {
      case 0:
        const step0Valid = values.fullName && values.email && values.phone;
        console.log('Step 0 validation:', { fullName: values.fullName, email: values.email, phone: values.phone, valid: step0Valid });
        return step0Valid;
      case 1:
        const step1Valid = values.businessName && values.role;
        console.log('Step 1 validation:', { businessName: values.businessName, role: values.role, valid: step1Valid });
        return step1Valid;
      case 2:
        const step2Valid = values.password && values.confirmPassword && values.password === values.confirmPassword;
        console.log('Step 2 validation:', { password: values.password, confirmPassword: values.confirmPassword, valid: step2Valid });
        return step2Valid;
      case 3:
        const step3Valid = values.terms;
        console.log('Step 3 validation:', { terms: values.terms, valid: step3Valid });
        return step3Valid;
      default:
        return false;
    }
  };

  const renderStepContent = (values, errors, touched, setFieldValue, isSubmitting) => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            key="step-0"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            

                         <motion.div variants={itemVariants}>
               <AuthInput
                 name="fullName"
                 label="Full Name"
                 type="text"
                 icon={User}
                 placeholder="Enter your full name"
                 value={values.fullName}
                 onChange={(e) => setFieldValue('fullName', e.target.value)}
                 onBlur={() => {}} // Add onBlur if needed
               />
             </motion.div>

             <motion.div
               variants={itemVariants}
               className="grid grid-cols-1 md:grid-cols-2 gap-4"
             >
               <AuthInput
                 name="email"
                 label="Email Address"
                 type="email"
                 icon={Mail}
                 placeholder="Enter your email"
                 value={values.email}
                 onChange={(e) => setFieldValue('email', e.target.value)}
                 onBlur={() => {}} // Add onBlur if needed
               />
               <AuthInput
                 name="phone"
                 label="Phone Number"
                 type="tel"
                 icon={Phone}
                 placeholder="+233 XX XXX XXXX"
                 value={values.phone}
                 onChange={(e) => setFieldValue('phone', e.target.value)}
                 onBlur={() => {}} // Add onBlur if needed
               />
             </motion.div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            key="step-1"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
          

                         <motion.div variants={itemVariants}>
               <AuthInput
                 name="businessName"
                 label="Business Name"
                 type="text"
                 icon={Building2}
                 placeholder="Enter your business name"
                 value={values.businessName}
                 onChange={(e) => setFieldValue('businessName', e.target.value)}
                 onBlur={() => {}} // Add onBlur if needed
               />
             </motion.div>

            <motion.div variants={itemVariants}>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  I am a:
                </label>
                <RoleSelector
                  value={selectedRole}
                  onChange={(role) => {
                    setSelectedRole(role);
                    setFieldValue("role", role);
                  }}
                />
                {errors.role && touched.role && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm mt-1"
                  >
                    {errors.role}
                  </motion.p>
                )}
              </div>
            </motion.div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step-2"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
                             <PasswordInput
                 name="password"
                 label="Password"
                 placeholder="Create a strong password"
                 value={values.password}
                 onChange={(e) => setFieldValue('password', e.target.value)}
                 onBlur={() => {}} // Add onBlur if needed
               />
               <PasswordInput
                 name="confirmPassword"
                 label="Confirm Password"
                 placeholder="Confirm your password"
                 value={values.confirmPassword}
                 onChange={(e) => setFieldValue('confirmPassword', e.target.value)}
                 onBlur={() => {}} // Add onBlur if needed
               />
            </motion.div>

            <motion.div variants={itemVariants} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    Password Requirements
                  </p>
                  <ul className="text-xs text-blue-600 mt-1 space-y-1">
                    <li>• At least 8 characters long</li>
                    <li>• One uppercase letter</li>
                    <li>• One lowercase letter</li>
                    <li>• One number</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step-3"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            
            <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Full Name:</span>
                  <span className="font-medium">{values.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">{values.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium">{values.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Business:</span>
                  <span className="font-medium">{values.businessName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Role:</span>
                  <span className="font-medium capitalize">{values.role}</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="flex items-start space-x-3">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    checked={values.terms}
                    onChange={(e) => setFieldValue("terms", e.target.checked)}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded cursor-pointer"
                  />
                </div>
                <div className="text-sm">
                  <label
                    htmlFor="terms"
                    className="text-gray-700 cursor-pointer"
                  >
                    I agree to the{" "}
                    <Link
                      to="#"
                      className="text-green-600 hover:text-green-500 font-medium"
                    >
                      Terms and Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="#"
                      className="text-green-600 hover:text-green-500 font-medium"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                  {errors.terms && touched.terms && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-1"
                    >
                      {errors.terms}
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto"
    >
      {/* Progress Bar */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => goToStep(index)}
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                  index <= currentStep
                    ? "bg-green-600 border-green-600 text-white"
                    : "bg-white border-gray-300 text-gray-400"
                } ${
                  index < currentStep ? "hover:bg-green-700" : ""
                }`}
              >
                {index < currentStep ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <step.icon className="w-5 h-5" />
                )}
              </button>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-2 transition-all duration-200 ${
                    index < currentStep ? "bg-green-600" : "bg-gray-300"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {steps[currentStep].title}
          </h1>
          <p className="text-gray-600">{steps[currentStep].description}</p>
        </div>
      </motion.div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, isSubmitting, setFieldValue }) => (
          <Form>
            <AnimatePresence mode="wait">
              {renderStepContent(values, errors, touched, setFieldValue, isSubmitting)}
            </AnimatePresence>

            {/* Debug Info */}
            {/* {process.env.NODE_ENV === 'development' && (
              <motion.div variants={itemVariants} className="mb-4 p-4 bg-gray-50 rounded-lg text-xs text-gray-600">
                <p><strong>Debug Info:</strong></p>
                <p>Current Step: {currentStep}</p>
                <p>Step Valid: {isStepValid(values, currentStep) ? '✅' : '❌'}</p>
                <p>Form Values: {JSON.stringify(values, null, 2)}</p>
              </motion.div>
            )} */}

            {/* Navigation Buttons */}
            <motion.div variants={itemVariants} className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <motion.button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  currentStep === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                }`}
                whileHover={currentStep > 0 ? { scale: 1.02 } : {}}
                whileTap={currentStep > 0 ? { scale: 0.98 } : {}}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </motion.button>

              {currentStep < steps.length - 1 ? (
                <motion.button
                  type="button"
                  onClick={nextStep}
                  disabled={!isStepValid(values, currentStep)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    isStepValid(values, currentStep)
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                  whileHover={isStepValid(values, currentStep) ? { scale: 1.02 } : {}}
                  whileTap={isStepValid(values, currentStep) ? { scale: 0.98 } : {}}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              ) : (
                <AuthButton
                  type="submit"
                  isLoading={isSubmitting}
                  loadingText="Creating Account..."
                  disabled={!isStepValid(values, currentStep) || isSubmitting}
                >
                  Create Account
                </AuthButton>
              )}
            </motion.div>
          </Form>
        )}
      </Formik>

      {/* Login Link */}
      <motion.div variants={itemVariants} className="text-center mt-8">
        <p className="text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-600 hover:text-green-500 font-medium"
          >
            Sign in here
          </Link>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default SignUpForm;
