import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Package, Search, Filter, Star, MapPin, Phone, Mail,
  ArrowRight, Eye, Clock, Truck, Calendar, CheckCircle,
  AlertCircle, XCircle, RefreshCw, Download, FileText,
  ChevronDown, ChevronUp, ExternalLink, MessageCircle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/landing/Navbar';

const Orders = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPartner, setSelectedPartner] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mock data - replace with actual API calls
  const orders = [
    {
      id: "ORD-001",
      partner: "MediPharm Ghana",
      partnerId: 1,
      items: [
        {
          id: 1,
          name: "Paracetamol 500mg",
          genericName: "Acetaminophen",
          quantity: 15,
          price: 40.00,
          total: 600.00
        },
        {
          id: 2,
          name: "Amoxicillin 250mg",
          genericName: "Amoxicillin",
          quantity: 8,
          price: 100.00,
          total: 800.00
        }
      ],
      total: 1400.00,
      status: "delivered",
      orderDate: "2024-12-15",
      deliveryDate: "2024-12-18",
      deliveryMethod: "delivery",
      contactInfo: {
        phone: "+233 20 123 4567",
        email: "pharmacy@example.com",
        address: "123 Main Street, Accra, Ghana"
      },
      notes: "Please deliver during business hours",
      paymentStatus: "paid",
      paymentMethod: "Mobile Money",
      trackingNumber: "TRK-001-2024",
      estimatedDelivery: "2024-12-18",
      actualDelivery: "2024-12-18",
      rating: 5,
      review: "Excellent service and fast delivery!"
    },
    {
      id: "ORD-002",
      partner: "HealthCare Plus",
      partnerId: 2,
      items: [
        {
          id: 3,
          name: "Ibuprofen 400mg",
          genericName: "Ibuprofen",
          quantity: 20,
          price: 35.00,
          total: 700.00
        }
      ],
      total: 700.00,
      status: "in-transit",
      orderDate: "2024-12-16",
      deliveryDate: "2024-12-20",
      deliveryMethod: "pickup",
      contactInfo: {
        phone: "+233 20 123 4567",
        email: "pharmacy@example.com",
        address: ""
      },
      notes: "Will pick up on Monday",
      paymentStatus: "pending",
      paymentMethod: "Bank Transfer",
      trackingNumber: "TRK-002-2024",
      estimatedDelivery: "2024-12-20",
      actualDelivery: null,
      rating: null,
      review: null
    },
    {
      id: "ORD-003",
      partner: "PharmaLink Solutions",
      partnerId: 3,
      items: [
        {
          id: 4,
          name: "Omeprazole 20mg",
          genericName: "Omeprazole",
          quantity: 10,
          price: 85.00,
          total: 850.00
        },
        {
          id: 5,
          name: "Metformin 500mg",
          genericName: "Metformin",
          quantity: 12,
          price: 75.00,
          total: 900.00
        }
      ],
      total: 1750.00,
      status: "processing",
      orderDate: "2024-12-17",
      deliveryDate: "2024-12-22",
      deliveryMethod: "delivery",
      contactInfo: {
        phone: "+233 20 123 4567",
        email: "pharmacy@example.com",
        address: "456 Oak Avenue, Kumasi, Ghana"
      },
      notes: "Urgent delivery needed",
      paymentStatus: "paid",
      paymentMethod: "Cash on Delivery",
      trackingNumber: "TRK-003-2024",
      estimatedDelivery: "2024-12-22",
      actualDelivery: null,
      rating: null,
      review: null
    },
    {
      id: "ORD-004",
      partner: "MediPharm Ghana",
      partnerId: 1,
      items: [
        {
          id: 6,
          name: "Aspirin 100mg",
          genericName: "Acetylsalicylic Acid",
          quantity: 25,
          price: 30.00,
          total: 750.00
        }
      ],
      total: 750.00,
      status: "cancelled",
      orderDate: "2024-12-14",
      deliveryDate: "2024-12-17",
      deliveryMethod: "delivery",
      contactInfo: {
        phone: "+233 20 123 4567",
        email: "pharmacy@example.com",
        address: "789 Pine Street, Tema, Ghana"
      },
      notes: "Cancelled due to stock unavailability",
      paymentStatus: "refunded",
      paymentMethod: "Mobile Money",
      trackingNumber: "TRK-004-2024",
      estimatedDelivery: "2024-12-17",
      actualDelivery: null,
      rating: null,
      review: null
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Orders', count: orders.length },
    { value: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { value: 'in-transit', label: 'In Transit', count: orders.filter(o => o.status === 'in-transit').length },
    { value: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
    { value: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length }
  ];

  const partnerOptions = [
    { value: 'all', label: 'All Partners' },
    ...Array.from(new Set(orders.map(o => o.partner))).map(partner => ({
      value: partner,
      label: partner
    }))
  ];

  const sortOptions = [
    { value: 'date', label: 'Order Date (Newest)' },
    { value: 'date-oldest', label: 'Order Date (Oldest)' },
    { value: 'total', label: 'Total Amount (High to Low)' },
    { value: 'total-low', label: 'Total Amount (Low to High)' },
    { value: 'status', label: 'Status' }
  ];

  const filteredOrders = orders
    .filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.partner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
      const matchesPartner = selectedPartner === 'all' || order.partner === selectedPartner;
      return matchesSearch && matchesStatus && matchesPartner;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date': return new Date(b.orderDate) - new Date(a.orderDate);
        case 'date-oldest': return new Date(a.orderDate) - new Date(b.orderDate);
        case 'total': return b.total - a.total;
        case 'total-low': return a.total - b.total;
        case 'status': return a.status.localeCompare(b.status);
        default: return 0;
      }
    });

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'in-transit': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'in-transit': return Truck;
      case 'processing': return RefreshCw;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const toggleOrderExpansion = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const downloadInvoice = (order) => {
    // Mock invoice download
    console.log(`Downloading invoice for ${order.id}`);
  };

  const contactPartner = (order) => {
    // Mock contact functionality
    console.log(`Contacting ${order.partner} for order ${order.id}`);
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
            <ArrowRight className="w-4 h-4" />
            <span className="text-gray-900">Order History</span>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Order History</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Track all your orders, view delivery status, and manage your pharmaceutical supply chain.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8"
          >
            {statusOptions.slice(1).map((status, index) => (
              <div key={status.value} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${
                    status.value === 'delivered' ? 'from-green-500 to-green-600' :
                    status.value === 'in-transit' ? 'from-blue-500 to-blue-600' :
                    status.value === 'processing' ? 'from-yellow-500 to-yellow-600' :
                    'from-red-500 to-red-600'
                  } rounded-xl flex items-center justify-center`}>
                    {React.createElement(getStatusIcon(status.value), { className: "w-6 h-6 text-white" })}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{status.count}</div>
                <div className="text-gray-600 text-sm">{status.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Search */}
              <div className="sm:col-span-2 lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search orders, partners, or products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {statusOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label} ({option.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Partner Filter */}
              <div>
                <select
                  value={selectedPartner}
                  onChange={(e) => setSelectedPartner(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {partnerOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Orders List */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredOrders.length} Order{filteredOrders.length !== 1 ? 's' : ''} Found
              </h2>
            </div>
          </motion.div>

          <div className="space-y-6">
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              >
                {/* Order Header */}
                <div className="p-4 sm:p-6 border-b border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Package className="w-6 h-6 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                          <h3 className="text-lg font-bold text-gray-900 truncate">{order.id}</h3>
                          <div className="flex flex-wrap gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                              {order.status.replace('-', ' ').toUpperCase()}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(order.paymentStatus)}`}>
                              {order.paymentStatus.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mt-1 truncate">
                          {order.partner} • {formatDate(order.orderDate)}
                        </div>
                      </div>
                    </div>
                    
                                         <div className="flex items-center justify-between sm:justify-end space-x-3">
                       <div className="text-right min-w-[100px]">
                         <div className="text-lg font-bold text-gray-900">₵{order.total.toFixed(2)}</div>
                         <div className="text-sm text-gray-600">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</div>
                       </div>
                       <button
                         onClick={() => toggleOrderExpansion(order.id)}
                         className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                       >
                         {expandedOrder === order.id ? (
                           <ChevronUp className="w-5 h-5 text-gray-600" />
                         ) : (
                           <ChevronDown className="w-5 h-5 text-gray-600" />
                         )}
                       </button>
                     </div>
                  </div>
                </div>

                {/* Expanded Order Details */}
                {expandedOrder === order.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-100"
                  >
                    <div className="p-4 sm:p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                        {/* Order Items */}
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h4>
                          <div className="space-y-3">
                                                         {order.items.map((item, itemIndex) => (
                               <div key={itemIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                 <div className="flex-1 min-w-0 pr-4">
                                   <div className="font-semibold text-gray-900 truncate">{item.name}</div>
                                   <div className="text-sm text-gray-600 truncate">{item.genericName}</div>
                                   <div className="text-xs text-gray-500">Qty: {item.quantity}</div>
                                 </div>
                                 <div className="text-right flex-shrink-0 min-w-[80px]">
                                   <div className="font-semibold text-gray-900">₵{item.price.toFixed(2)}</div>
                                   <div className="text-sm text-gray-600">₵{item.total.toFixed(2)}</div>
                                 </div>
                               </div>
                             ))}
                          </div>
                        </div>

                        {/* Order Details */}
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h4>
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Order Date:</span>
                                <div className="font-semibold">{formatDate(order.orderDate)}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Delivery Method:</span>
                                <div className="font-semibold capitalize">{order.deliveryMethod}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Payment Method:</span>
                                <div className="font-semibold">{order.paymentMethod}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Tracking Number:</span>
                                <div className="font-semibold">{order.trackingNumber}</div>
                              </div>
                            </div>

                            {order.deliveryMethod === 'delivery' && order.contactInfo.address && (
                              <div>
                                <span className="text-gray-600 text-sm">Delivery Address:</span>
                                <div className="font-semibold text-sm mt-1">{order.contactInfo.address}</div>
                              </div>
                            )}

                            {order.notes && (
                              <div>
                                <span className="text-gray-600 text-sm">Notes:</span>
                                <div className="font-semibold text-sm mt-1">{order.notes}</div>
                              </div>
                            )}

                            {/* Contact Info */}
                            <div>
                              <span className="text-gray-600 text-sm">Contact Information:</span>
                              <div className="flex items-center space-x-4 mt-2">
                                <div className="flex items-center space-x-1 text-sm">
                                  <Phone className="w-4 h-4 text-gray-400" />
                                  <span>{order.contactInfo.phone}</span>
                                </div>
                                <div className="flex items-center space-x-1 text-sm">
                                  <Mail className="w-4 h-4 text-gray-400" />
                                  <span>{order.contactInfo.email}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-6 pt-6 border-t border-gray-100 space-y-4 sm:space-y-0">
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
                          <button
                            onClick={() => downloadInvoice(order)}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download Invoice</span>
                          </button>
                          <button
                            onClick={() => contactPartner(order)}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Contact Partner</span>
                          </button>
                        </div>
                        
                        <Link
                          to={`/partners/${order.partnerId}/stock`}
                          className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300"
                        >
                          <span>Order Again</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>

                      {/* Rating Section for Delivered Orders */}
                      {order.status === 'delivered' && (
                        <div className="mt-6 pt-6 border-t border-gray-100">
                          {order.rating ? (
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                {Array.from({ length: 5 }, (_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-5 h-5 ${i < order.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                  />
                                ))}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">Your Review</div>
                                <div className="text-sm text-gray-600">{order.review}</div>
                              </div>
                            </div>
                          ) : (
                            <div className="text-center py-4">
                              <div className="text-sm text-gray-600 mb-2">How was your experience?</div>
                              <button className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors">
                                Rate & Review
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria.</p>
              <Link
                to="/partners"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300"
              >
                <span>Browse Partners</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Orders; 