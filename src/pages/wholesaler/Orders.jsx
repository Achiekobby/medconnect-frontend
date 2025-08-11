import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  Search, 
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  Package,
  User,
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  MoreVertical,
  Download,
  Printer
} from 'lucide-react';
import WholesalerNavbar from '../../components/wholesaler/WholesalerNavbar';

const WholesalerOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Mock orders data
  const orders = [
    {
      id: 'ORD-001',
      customer: {
        name: 'Pharmacy Plus',
        phone: '+233 24 123 4567',
        email: 'contact@pharmacyplus.com',
        address: '123 High Street, Accra'
      },
      items: [
        { name: 'Paracetamol 500mg', quantity: 50, price: 2.50, total: 125 },
        { name: 'Ibuprofen 400mg', quantity: 30, price: 3.80, total: 114 },
        { name: 'Vitamin C 1000mg', quantity: 20, price: 8.50, total: 170 }
      ],
      total: 409,
      status: 'pending',
      orderDate: '2024-01-15',
      deliveryDate: '2024-01-18',
      deliveryMethod: 'delivery',
      notes: 'Please deliver before 2 PM'
    },
    {
      id: 'ORD-002',
      customer: {
        name: 'MediCare Ltd',
        phone: '+233 20 987 6543',
        email: 'orders@medicare.com',
        address: '456 Ring Road, Kumasi'
      },
      items: [
        { name: 'Amoxicillin 250mg', quantity: 25, price: 5.20, total: 130 },
        { name: 'Cough Syrup 100ml', quantity: 15, price: 12.00, total: 180 }
      ],
      total: 310,
      status: 'processing',
      orderDate: '2024-01-14',
      deliveryDate: '2024-01-17',
      deliveryMethod: 'pickup',
      notes: 'Customer will pick up'
    },
    {
      id: 'ORD-003',
      customer: {
        name: 'HealthFirst',
        phone: '+233 26 555 1234',
        email: 'info@healthfirst.com',
        address: '789 Tamale Road, Tamale'
      },
      items: [
        { name: 'Paracetamol 500mg', quantity: 100, price: 2.50, total: 250 },
        { name: 'Ibuprofen 400mg', quantity: 75, price: 3.80, total: 285 },
        { name: 'Vitamin C 1000mg', quantity: 50, price: 8.50, total: 425 },
        { name: 'Antihistamine 10mg', quantity: 40, price: 4.20, total: 168 }
      ],
      total: 1128,
      status: 'delivered',
      orderDate: '2024-01-13',
      deliveryDate: '2024-01-16',
      deliveryMethod: 'delivery',
      notes: 'Delivered successfully'
    }
  ];

  const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.orderDate) - new Date(a.orderDate);
      case 'total':
        return b.total - a.total;
      case 'customer':
        return a.customer.name.localeCompare(b.customer.name);
      default:
        return 0;
    }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return Clock;
      case 'processing': return Package;
      case 'shipped': return Truck;
      case 'delivered': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const handleStatusUpdate = (orderId, newStatus) => {
    // Handle status update logic here
    console.log(`Updating order ${orderId} to ${newStatus}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <WholesalerNavbar />
      
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
              <p className="text-gray-600">Process and manage incoming orders from retailers</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50">
                <Download className="mr-2 w-4 h-4" />
                Export
              </button>
              <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50">
                <Printer className="mr-2 w-4 h-4" />
                Print
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Filters and Search */}
        <div className="p-6 mb-8 bg-white rounded-xl border shadow-sm">
          <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="py-2 pr-4 pl-10 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Status Filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="date">Sort by Date</option>
                <option value="total">Sort by Total</option>
                <option value="customer">Sort by Customer</option>
              </select>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="text-center">
                <p className="text-gray-600">Total Orders</p>
                <p className="font-semibold text-gray-900">{orders.length}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600">Pending</p>
                <p className="font-semibold text-yellow-600">{orders.filter(o => o.status === 'pending').length}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600">Processing</p>
                <p className="font-semibold text-blue-600">{orders.filter(o => o.status === 'processing').length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {sortedOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden bg-white rounded-xl border shadow-sm"
            >
              {/* Order Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <ShoppingCart className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                      <p className="text-sm text-gray-600">Ordered on {new Date(order.orderDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <button
                      onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {/* Customer Info */}
                  <div>
                    <h4 className="mb-3 font-medium text-gray-900">Customer Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <User className="mr-2 w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{order.customer.name}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="mr-2 w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{order.customer.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="mr-2 w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{order.customer.email}</span>
                      </div>
                      <div className="flex items-start">
                        <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-0.5" />
                        <span className="text-sm text-gray-600">{order.customer.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div>
                    <h4 className="mb-3 font-medium text-gray-900">Order Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Items:</span>
                        <span className="text-gray-900">{order.items.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium text-gray-900">₵{order.total.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Delivery:</span>
                        <span className="text-gray-900 capitalize">{order.deliveryMethod}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Due Date:</span>
                        <span className="text-gray-900">{new Date(order.deliveryDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    <h4 className="mb-3 font-medium text-gray-900">Actions</h4>
                    <div className="space-y-2">
                      {order.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(order.id, 'processing')}
                            className="flex justify-center items-center px-3 py-2 w-full text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                          >
                            <Package className="mr-2 w-4 h-4" />
                            Start Processing
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                            className="flex justify-center items-center px-3 py-2 w-full text-sm font-medium text-red-600 rounded-lg border border-red-600 hover:bg-red-50"
                          >
                            <XCircle className="mr-2 w-4 h-4" />
                            Cancel Order
                          </button>
                        </>
                      )}
                      {order.status === 'processing' && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, 'shipped')}
                          className="flex justify-center items-center px-3 py-2 w-full text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                        >
                          <Truck className="mr-2 w-4 h-4" />
                          Mark as Shipped
                        </button>
                      )}
                      {order.status === 'shipped' && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, 'delivered')}
                          className="flex justify-center items-center px-3 py-2 w-full text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
                        >
                          <CheckCircle className="mr-2 w-4 h-4" />
                          Mark as Delivered
                        </button>
                      )}
                      <button className="flex justify-center items-center px-3 py-2 w-full text-sm font-medium text-gray-600 rounded-lg border border-gray-300 hover:bg-gray-50">
                        <Download className="mr-2 w-4 h-4" />
                        Download Invoice
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Order Details */}
                <AnimatePresence>
                  {selectedOrder?.id === order.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-6 mt-6 border-t border-gray-200"
                    >
                      <h4 className="mb-4 font-medium text-gray-900">Order Items</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-3 text-xs font-medium text-left text-gray-500 uppercase">Product</th>
                              <th className="px-4 py-3 text-xs font-medium text-left text-gray-500 uppercase">Quantity</th>
                              <th className="px-4 py-3 text-xs font-medium text-left text-gray-500 uppercase">Unit Price</th>
                              <th className="px-4 py-3 text-xs font-medium text-left text-gray-500 uppercase">Total</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {order.items.map((item, index) => (
                              <tr key={index}>
                                <td className="px-4 py-3 text-sm text-gray-900">{item.name}</td>
                                <td className="px-4 py-3 text-sm text-gray-900">{item.quantity}</td>
                                <td className="px-4 py-3 text-sm text-gray-900">₵{item.price}</td>
                                <td className="px-4 py-3 text-sm font-medium text-gray-900">₵{item.total}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {order.notes && (
                        <div className="p-3 mt-4 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-700"><strong>Notes:</strong> {order.notes}</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {sortedOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
          >
            <ShoppingCart className="mx-auto w-12 h-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No orders found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || selectedStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'No orders have been placed yet.'
              }
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WholesalerOrders;
