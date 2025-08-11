import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import AuthInput from './AuthInput';
import PasswordInput from './PasswordInput';
import AuthButton from './AuthButton';
import RoleSelector from './RoleSelector';

const LoginForm = ({ onLogin, loading = false }) => {
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const navigate = useNavigate();
  // Validation Schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Please enter a valid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    role: Yup.string()
      .oneOf(['retailer', 'wholesaler', 'admin'], 'Please select a valid role')
      .required('Please select your role')
  });

  // Form handling
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      role: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoginAttempts(prev => prev + 1);
        if (onLogin) {
          await onLogin(values);
        }
        console.log('Login attempt:', values);
      } catch (error) {
        console.error('Login error:', error);
      }
    }
  });

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.3 }
    }
  };

  // Show role selector after email/password are filled
  React.useEffect(() => {
    if (formik.values.email && formik.values.password && !showRoleSelector) {
      setTimeout(() => setShowRoleSelector(true), 500);
    }
  }, [formik.values.email, formik.values.password, showRoleSelector]);

  return (
    <motion.form
      onSubmit={formik.handleSubmit}
      className="space-y-6"
      variants={formVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Login Attempts Warning */}
      {loginAttempts >= 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-yellow-600" />
          <div>
            <p className="text-sm font-medium text-yellow-800">
              Multiple login attempts detected
            </p>
            <p className="text-xs text-yellow-600">
              Please verify your credentials carefully
            </p>
          </div>
        </motion.div>
      )}

      {/* Email Input */}
      <motion.div variants={itemVariants}>
        <AuthInput
          icon={Mail}
          label="Email Address"
          type="email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && formik.errors.email}
          autoComplete="email"
        />
      </motion.div>

      {/* Password Input */}
      <motion.div variants={itemVariants}>
        <PasswordInput
          label="Password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && formik.errors.password}
          autoComplete="current-password"
        />
      </motion.div>

      {/* Role Selection */}
      {showRoleSelector && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <RoleSelector
            value={formik.values.role}
            onChange={(role) => formik.setFieldValue('role', role)}
            error={formik.touched.role && formik.errors.role}
          />
        </motion.div>
      )}

      {/* Forgot Password Link */}
      <motion.div variants={itemVariants} className="flex justify-end">
        <Link
          to="/forgot-password"
          className="text-sm text-green-600 hover:text-green-700 font-medium"
        >
          Forgot your password?
        </Link>
      </motion.div>

      {/* Submit Button */}
      <motion.div variants={itemVariants}>
        <AuthButton
          type="submit"
          loading={loading}
          disabled={!formik.isValid || loading}
          icon={ArrowRight}
          className="w-full"
        >
          Sign In to MedConnect
        </AuthButton>
      </motion.div>

      {/* Alternative Actions */}
      <motion.div 
        variants={itemVariants}
        className="text-center pt-4 border-t border-gray-100"
      >
        <p className="text-gray-600 text-sm mb-4">
          Don't have an account yet?
        </p>

        <motion.button
          onClick={() => navigate('/signup')}
          className="text-green-600 hover:text-green-700 font-semibold text-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Register Your Business →
        </motion.button>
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
              FDA Ghana Compliance
            </p>
            <p className="text-xs text-green-600 mt-1">
              All registered businesses are verified with the Food and Drugs Authority Ghana 
              to ensure pharmaceutical safety and quality standards.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Debug Info (remove in production) */}
      {/* {process.env.NODE_ENV === 'development' && (
        <motion.div className="mt-8 p-4 bg-gray-50 rounded-lg text-xs text-gray-500">
          <p><strong>Form State:</strong></p>
          <p>Valid: {formik.isValid ? '✅' : '❌'}</p>
          <p>Errors: {Object.keys(formik.errors).length}</p>
          <p>Touched: {Object.keys(formik.touched).length}</p>
        </motion.div>
      )} */}
    </motion.form>
  );
};

export default LoginForm;