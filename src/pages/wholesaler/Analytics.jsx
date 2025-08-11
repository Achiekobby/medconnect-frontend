import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Package,
  Users,
  Calendar,
  Download,
  Filter,
  Eye,
  ShoppingCart,
  Star,
  MapPin
} from 'lucide-react';
import WholesalerNavbar from '../../components/wholesaler/WholesalerNavbar';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalRevenue: 245000,
      totalOrders: 156,
      totalProducts: 89,
      activeCustomers: 23,
      revenueGrowth: 12.5,
      orderGrowth: 8.2,
      customerGrowth: 15.3
    },
    monthlyData: [
      { month: 'Jan', revenue: 180000, orders: 120, customers: 18 },
      { month: 'Feb', revenue: 195000, orders: 135, customers: 20 },
      { month: 'Mar', revenue: 210000, orders: 142, customers: 21 },
      { month: 'Apr', revenue: 225000, orders: 148, customers: 22 },
      { month: 'May', revenue: 235000, orders: 152, customers: 22 },
      { month: 'Jun', revenue: 245000, orders: 156, customers: 23 }
    ],
    topProducts: [
      { name: 'Paracetamol 500mg', sales: 1250, revenue: 31250, growth: 8.5 },
      { name: 'Ibuprofen 400mg', sales: 980, revenue: 37240, growth: 12.3 },
      { name: 'Amoxicillin 250mg', sales: 750, revenue: 39000, growth: 5.2 },
      { name: 'Vitamin C 1000mg', sales: 680, revenue: 57800, growth: 15.7 },
      { name: 'Cough Syrup 100ml', sales: 520, revenue: 62400, growth: 9.1 }
    ],
    topCustomers: [
      { name: 'Pharmacy Plus', orders: 25, revenue: 45000, rating: 4.8 },
      { name: 'MediCare Ltd', orders: 22, revenue: 38000, rating: 4.6 },
      { name: 'HealthFirst', orders: 18, revenue: 32000, rating: 4.9 },
      { name: 'City Pharmacy', orders: 15, revenue: 28000, rating: 4.5 },
      { name: 'Wellness Center', orders: 12, revenue: 22000, rating: 4.7 }
    ],
    categoryPerformance: [
      { category: 'Pain Relief', revenue: 85000, percentage: 34.7, growth: 10.2 },
      { category: 'Antibiotics', revenue: 65000, percentage: 26.5, growth: 8.5 },
      { category: 'Vitamins', revenue: 45000, percentage: 18.4, growth: 15.3 },
      { category: 'Cough & Cold', revenue: 35000, percentage: 14.3, growth: 12.1 },
      { category: 'Others', revenue: 15000, percentage: 6.1, growth: 5.8 }
    ]
  };

  const periods = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const metrics = [
    { value: 'revenue', label: 'Revenue', icon: DollarSign, color: 'text-green-600' },
    { value: 'orders', label: 'Orders', icon: ShoppingCart, color: 'text-blue-600' },
    { value: 'customers', label: 'Customers', icon: Users, color: 'text-purple-600' }
  ];

  const getGrowthColor = (growth) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getGrowthIcon = (growth) => {
    return growth >= 0 ? TrendingUp : TrendingDown;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <WholesalerNavbar />
      
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
              <p className="text-gray-600">Track your business performance and insights</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Calendar className="h-4 w-4 mr-2" />
                {periods.find(p => p.value === selectedPeriod)?.label}
              </button>
              <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">₵{analyticsData.overview.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              {React.createElement(getGrowthIcon(analyticsData.overview.revenueGrowth), { 
                className: `h-4 w-4 ${getGrowthColor(analyticsData.overview.revenueGrowth)} mr-1` 
              })}
              <span className={getGrowthColor(analyticsData.overview.revenueGrowth)}>
                +{analyticsData.overview.revenueGrowth}% vs last period
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.totalOrders}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              {React.createElement(getGrowthIcon(analyticsData.overview.orderGrowth), { 
                className: `h-4 w-4 ${getGrowthColor(analyticsData.overview.orderGrowth)} mr-1` 
              })}
              <span className={getGrowthColor(analyticsData.overview.orderGrowth)}>
                +{analyticsData.overview.orderGrowth}% vs last period
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Customers</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.activeCustomers}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              {React.createElement(getGrowthIcon(analyticsData.overview.customerGrowth), { 
                className: `h-4 w-4 ${getGrowthColor(analyticsData.overview.customerGrowth)} mr-1` 
              })}
              <span className={getGrowthColor(analyticsData.overview.customerGrowth)}>
                +{analyticsData.overview.customerGrowth}% vs last period
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Package className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.totalProducts}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-600">Active in catalog</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {analyticsData.topProducts.map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.sales} units sold</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">₵{product.revenue.toLocaleString()}</p>
                    <div className="flex items-center text-sm">
                      {React.createElement(getGrowthIcon(product.growth), { 
                        className: `h-3 w-3 ${getGrowthColor(product.growth)} mr-1` 
                      })}
                      <span className={getGrowthColor(product.growth)}>
                        {product.growth}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Top Customers */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Top Customers</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {analyticsData.topCustomers.map((customer, index) => (
                <motion.div
                  key={customer.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-medium text-green-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{customer.name}</p>
                      <p className="text-sm text-gray-600">{customer.orders} orders</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">₵{customer.revenue.toLocaleString()}</p>
                    <div className="flex items-center text-sm">
                      <Star className="h-3 w-3 text-yellow-500 mr-1" />
                      <span className="text-gray-600">{customer.rating}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Category Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Category Performance</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View Details
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {analyticsData.categoryPerformance.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-4 border rounded-lg text-center hover:shadow-sm transition-all duration-200"
              >
                <h4 className="font-medium text-gray-900 mb-2">{category.category}</h4>
                <p className="text-2xl font-bold text-gray-900 mb-2">₵{category.revenue.toLocaleString()}</p>
                <p className="text-sm text-gray-600 mb-2">{category.percentage}% of total</p>
                <div className="flex items-center justify-center text-sm">
                  {React.createElement(getGrowthIcon(category.growth), { 
                    className: `h-3 w-3 ${getGrowthColor(category.growth)} mr-1` 
                  })}
                  <span className={getGrowthColor(category.growth)}>
                    {category.growth}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Revenue Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <div className="flex items-center space-x-2">
              {metrics.map((metric) => (
                <button
                  key={metric.value}
                  onClick={() => setSelectedMetric(metric.value)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedMetric === metric.value
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {metric.label}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Revenue chart will be displayed here</p>
              <p className="text-sm text-gray-500">Integration with chart library required</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
