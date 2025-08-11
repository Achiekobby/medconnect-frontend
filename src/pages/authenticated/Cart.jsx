import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ShoppingCart, ArrowLeft, Plus, Minus, Trash2, Calendar,
  Clock, MapPin, Truck, Package, DollarSign, Shield,
  CheckCircle, AlertCircle, CreditCard, Banknote, Smartphone
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/landing/Navbar';

const Cart = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [notes, setNotes] = useState('');
  const [contactInfo, setContactInfo] = useState({
    phone: '',
    email: '',
    address: ''
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mock cart data - replace with actual state management
  const cart = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      genericName: "Acetaminophen",
      manufacturer: "GlaxoSmithKline",
      strength: "500mg",
      packSize: "100 tablets",
      price: 45.00,
      bulkPrice: 40.00,
      minBulkQuantity: 10,
      quantity: 15,
      stock: 1500,
      image: "https://via.placeholder.com/80x80/2563eb/ffffff?text=Paracetamol",
      partner: "MediPharm Ghana"
    },
    {
      id: 2,
      name: "Amoxicillin 250mg",
      genericName: "Amoxicillin",
      manufacturer: "Pfizer",
      strength: "250mg",
      packSize: "50 capsules",
      price: 120.00,
      bulkPrice: 100.00,
      minBulkQuantity: 5,
      quantity: 8,
      stock: 800,
      image: "https://via.placeholder.com/80x80/059669/ffffff?text=Amoxicillin",
      partner: "MediPharm Ghana"
    }
  ];

  const updateQuantity = (productId, newQuantity) => {
    // Update cart logic here
    console.log(`Update quantity for product ${productId} to ${newQuantity}`);
  };

  const removeFromCart = (productId) => {
    // Remove from cart logic here
    console.log(`Remove product ${productId} from cart`);
  };

  const getItemPrice = (item) => {
    return item.quantity >= item.minBulkQuantity ? item.bulkPrice : item.price;
  };

  const subtotal = cart.reduce((total, item) => total + (getItemPrice(item) * item.quantity), 0);
  const estimatedTotal = subtotal; // No delivery fees - direct coordination

  const deliveryTimes = [
    { value: '09:00', label: '9:00 AM' },
    { value: '12:00', label: '12:00 PM' },
    { value: '15:00', label: '3:00 PM' },
    { value: '18:00', label: '6:00 PM' }
  ];

  const pickupTimes = [
    { value: '08:00', label: '8:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '16:00', label: '4:00 PM' }
  ];

  const handleSubmitOrder = () => {
    // Submit order request to wholesaler
    console.log('Submitting order request...');
    console.log('Order details:', {
      items: cart,
      deliveryMethod,
      deliveryDate,
      deliveryTime,
      contactInfo,
      notes,
      estimatedTotal
    });
    navigate('/orders');
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="relative pt-20 pb-8 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2 text-sm text-gray-600 mb-6"
          >
            <Link to="/dashboard" className="hover:text-green-600">Dashboard</Link>
            <ArrowLeft className="w-4 h-4 rotate-180" />
            <span className="text-gray-900">Delivery Cart</span>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Order Request</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Review your items and submit your order request. We'll connect you with the wholesaler for payment and delivery coordination.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Order Items</h2>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Package className="w-4 h-4" />
                    <span>{cart.length} items</span>
                  </div>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Your order request is empty</h3>
                    <p className="text-gray-600 mb-6">Start browsing our partners to add items to your order.</p>
                    <Link
                      to="/partners"
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300"
                    >
                      <span>Browse Partners</span>
                      <ArrowLeft className="w-4 h-4 rotate-180" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                      >
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.genericName}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                            <span>{item.strength}</span>
                            <span>•</span>
                            <span>{item.packSize}</span>
                            <span>•</span>
                            <span>{item.manufacturer}</span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            Partner: {item.partner}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-semibold text-gray-900 w-12 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <div className="text-sm">
                            {item.quantity >= item.minBulkQuantity && (
                              <div className="text-green-600 font-semibold">Bulk Price Applied</div>
                            )}
                            <div className="font-semibold text-gray-900">
                              ₵{getItemPrice(item)} × {item.quantity}
                            </div>
                            <div className="text-lg font-bold text-gray-900">
                              ₵{(getItemPrice(item) * item.quantity).toFixed(2)}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Delivery Details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact & {deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'} Details</h2>
                
                {/* Delivery Method Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Delivery Method
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label
                      className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all duration-300 ${
                        deliveryMethod === 'delivery'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="delivery"
                        checked={deliveryMethod === 'delivery'}
                        onChange={(e) => setDeliveryMethod(e.target.value)}
                        className="sr-only"
                      />
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                        <Truck className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">Home Delivery</div>
                        <div className="text-sm text-gray-600">Delivered to your address</div>
                      </div>
                      {deliveryMethod === 'delivery' && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </label>
                    
                    <label
                      className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all duration-300 ${
                        deliveryMethod === 'pickup'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="pickup"
                        checked={deliveryMethod === 'pickup'}
                        onChange={(e) => setDeliveryMethod(e.target.value)}
                        className="sr-only"
                      />
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Package className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">Self Pickup</div>
                        <div className="text-sm text-gray-600">Collect from wholesaler</div>
                      </div>
                      {deliveryMethod === 'pickup' && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                      placeholder="+233 XX XXX XXXX"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {deliveryMethod === 'delivery' && (
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Delivery Address
                    </label>
                    <textarea
                      value={contactInfo.address}
                      onChange={(e) => setContactInfo({...contactInfo, address: e.target.value})}
                      placeholder="Enter your complete delivery address..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Preferred {deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'} Date
                    </label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Preferred Time
                    </label>
                    <select
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select time</option>
                      {(deliveryMethod === 'delivery' ? deliveryTimes : pickupTimes).map(time => (
                        <option key={time.value} value={time.value}>
                          {time.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={deliveryMethod === 'delivery' 
                      ? "Any special delivery instructions or requirements..." 
                      : "Any special pickup instructions or requirements..."
                    }
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 300 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                
                {/* Summary Items */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Estimated Total ({cart.length} items)</span>
                    <span className="font-semibold">₵{estimatedTotal.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <div className="font-semibold mb-1">Payment Information:</div>
                    <p>Payment will be coordinated directly with the wholesaler. We'll connect you for payment and delivery arrangements.</p>
                  </div>
                </div>

                {/* Order Process Notice */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                                             <h4 className="font-semibold text-green-900 mb-1">How It Works</h4>
                       <ol className="text-sm text-green-700 space-y-1">
                         <li>1. Submit your order request</li>
                         <li>2. We'll connect you with the wholesaler</li>
                         <li>3. Coordinate payment directly with them</li>
                         <li>4. {deliveryMethod === 'delivery' ? 'Track your delivery' : 'Collect your order'} through our platform</li>
                       </ol>
                    </div>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  onClick={handleSubmitOrder}
                  disabled={cart.length === 0}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Order Request
                </button>

                <div className="text-center mt-4">
                  <Link
                    to="/partners"
                    className="text-sm text-gray-600 hover:text-green-600 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart; 