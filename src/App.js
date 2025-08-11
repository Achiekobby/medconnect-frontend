import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPasswordWithOTP from "./pages/ResetPasswordWithOTP";
import PasswordResetSuccess from "./pages/PasswordResetSuccess";
import AccountVerification from "./pages/AccountVerification";
import Landing from "./pages/Landing";
import AboutUs from "./pages/AboutUs";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
// Authenticated pages
import Dashboard from "./pages/authenticated/Dashboard";
import Partners from "./pages/authenticated/Partners";
import Stock from "./pages/authenticated/Stock";
import Cart from "./pages/authenticated/Cart";
import Orders from "./pages/authenticated/Orders";
// Wholesaler pages
import WholesalerDashboard from "./pages/wholesaler/Dashboard";
import WholesalerInventory from "./pages/wholesaler/Inventory";
import WholesalerOrders from "./pages/wholesaler/Orders";
import WholesalerAnalytics from "./pages/wholesaler/Analytics";
import SMSBlast from "./pages/wholesaler/SMSBlast";
import SenderIDManagement from "./pages/wholesaler/SenderIDManagement";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPasswordWithOTP />} />
          <Route path="/reset-password/success" element={<PasswordResetSuccess />} />
          <Route path="/verify-account" element={<AccountVerification />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          
                                {/* Authenticated routes */}
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/partners" element={<Partners />} />
                      <Route path="/partners/:partnerId/stock" element={<Stock />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/orders" element={<Orders />} />
          
                      {/* Wholesaler routes */}
                      <Route path="/wholesaler/dashboard" element={<WholesalerDashboard />} />
                      <Route path="/wholesaler/inventory" element={<WholesalerInventory />} />
                      <Route path="/wholesaler/orders" element={<WholesalerOrders />} />
                      <Route path="/wholesaler/analytics" element={<WholesalerAnalytics />} />
                      <Route path="/wholesaler/sms" element={<SMSBlast />} />
                      <Route path="/wholesaler/sender-ids" element={<SenderIDManagement />} />
          
          <Route path="/" element={<Navigate to="/landing" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
