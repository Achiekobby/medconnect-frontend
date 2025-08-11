import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Users, 
  Send, 
  Target, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Phone,
  Building,
  Search,
  Plus,
  Bell,
  Zap,
  Eye,
  Download,
  Calendar,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import WholesalerNavbar from '../../components/wholesaler/WholesalerNavbar';

const SMSBlast = () => {
  const [selectedAudience, setSelectedAudience] = useState('all');
  const [messageType, setMessageType] = useState('stock');
  const [message, setMessage] = useState('');
  const [selectedClients, setSelectedClients] = useState([]);
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [selectedSenderId, setSelectedSenderId] = useState('');
  const [showAddSenderId, setShowAddSenderId] = useState(false);
  const [newSenderId, setNewSenderId] = useState('');
  const [senderIdDescription, setSenderIdDescription] = useState('');

  const clients = [
    { id: 1, name: 'Pharmacy Plus', phone: '+233 24 123 4567', type: 'retailer', lastOrder: '2024-01-15' },
    { id: 2, name: 'MediCare Ltd', phone: '+233 20 987 6543', type: 'retailer', lastOrder: '2024-01-14' },
    { id: 3, name: 'HealthFirst', phone: '+233 26 555 1234', type: 'retailer', lastOrder: '2024-01-13' },
    { id: 4, name: 'City Pharmacy', phone: '+233 27 777 8888', type: 'retailer', lastOrder: '2024-01-12' }
  ];

  // Mock sender IDs data
  const [senderIds, setSenderIds] = useState([
    { id: 1, name: 'MEDCONNECT', status: 'approved', description: 'Main business sender ID', createdAt: '2024-01-01' },
    { id: 2, name: 'PHARMA', status: 'pending', description: 'Pharmaceutical division', createdAt: '2024-01-10' },
    { id: 3, name: 'SUPPLY', status: 'approved', description: 'Supply chain notifications', createdAt: '2024-01-05' }
  ]);

  const messageTemplates = [
    {
      id: 'stock',
      title: 'Stock Arrival',
      description: 'Notify about new stock arrivals',
      template: '🚀 NEW STOCK ALERT! {product} is now available. Limited quantities. Contact us for bulk orders. MedConnect Partner'
    },
    {
      id: 'promotion',
      title: 'Special Promotion',
      description: 'Announce special deals and discounts',
      template: '🎉 SPECIAL OFFER! {discount}% off on {product} this week only. Don\'t miss out! MedConnect Partner'
    },
    {
      id: 'reminder',
      title: 'Order Reminder',
      description: 'Remind clients about pending orders',
      template: '📋 ORDER REMINDER: Your order {orderId} is ready for pickup/delivery. Contact us to arrange. MedConnect Partner'
    },
    {
      id: 'custom',
      title: 'Custom Message',
      description: 'Send a personalized message',
      template: ''
    }
  ];

  const audienceOptions = [
    { id: 'all', label: 'All Retailers', count: clients.length, icon: Users },
    { id: 'recent', label: 'Recent Customers', count: 3, icon: Clock },
    { id: 'selective', label: 'Selective Clients', count: selectedClients.length, icon: Target }
  ];

  const getAudienceCount = () => {
    switch (selectedAudience) {
      case 'all': return clients.length;
      case 'recent': return 3;
      case 'selective': return selectedClients.length;
      default: return 0;
    }
  };

  const handleSendMessage = () => {
    console.log('Sending SMS to', getAudienceCount(), 'recipients');
    console.log('Using sender ID:', selectedSenderId);
  };

  const handleAddSenderId = () => {
    if (newSenderId.trim() && senderIdDescription.trim()) {
      const newId = {
        id: Date.now(),
        name: newSenderId.trim().toUpperCase(),
        status: 'pending',
        description: senderIdDescription.trim(),
        createdAt: new Date().toISOString().split('T')[0]
      };
      setSenderIds([...senderIds, newId]);
      setNewSenderId('');
      setSenderIdDescription('');
      setShowAddSenderId(false);
    }
  };

  const getApprovedSenderIds = () => {
    return senderIds.filter(sender => sender.status === 'approved');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <WholesalerNavbar />
      
      <div className="bg-white border-b shadow-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">SMS Communication Hub</h1>
              <p className="text-gray-600">Connect with your clients through powerful messaging</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Message Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="p-6 bg-white rounded-xl border shadow-sm">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Compose Message</h3>
                  <p className="text-sm text-gray-600">Create and send messages to your clients</p>
                </div>
              </div>

              {/* Audience Selection */}
              <div className="mb-6">
                <h4 className="mb-4 font-medium text-gray-900">Select Audience</h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {audienceOptions.map((option) => (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedAudience(option.id)}
                      className={`p-4 rounded-lg border transition-all duration-200 ${
                        selectedAudience === option.id
                          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <option.icon className="w-5 h-5 text-gray-600" />
                          <span className="ml-2 text-sm font-medium text-gray-900">{option.label}</span>
                        </div>
                        <span className="px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full">
                          {option.count}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Message Type Selection */}
              <div className="mb-6">
                <h4 className="mb-4 font-medium text-gray-900">Message Type</h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {messageTemplates.map((template) => (
                    <motion.button
                      key={template.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setMessageType(template.id);
                        if (template.template) {
                          setMessage(template.template);
                        }
                      }}
                      className={`p-4 rounded-lg border transition-all duration-200 text-left ${
                        messageType === template.id
                          ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <h5 className="font-medium text-gray-900">{template.title}</h5>
                      <p className="mt-1 text-sm text-gray-600">{template.description}</p>
                    </motion.button>
                  ))}
                </div>
              </div>

                             {/* Sender ID Selection */}
               <div className="mb-6">
                 <div className="flex justify-between items-center mb-4">
                   <h4 className="font-medium text-gray-900">Sender ID</h4>
                   <button
                     onClick={() => setShowAddSenderId(!showAddSenderId)}
                     className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                   >
                     <Plus className="mr-1 w-4 h-4" />
                     Add New Sender ID
                   </button>
                 </div>
                 
                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                   {getApprovedSenderIds().map((sender) => (
                     <motion.button
                       key={sender.id}
                       whileHover={{ scale: 1.02 }}
                       whileTap={{ scale: 0.98 }}
                       onClick={() => setSelectedSenderId(sender.name)}
                       className={`p-4 rounded-lg border transition-all duration-200 text-left ${
                         selectedSenderId === sender.name
                           ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                           : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                       }`}
                     >
                       <div className="flex justify-between items-center mb-2">
                         <h5 className="font-medium text-gray-900">{sender.name}</h5>
                         <div className="flex items-center space-x-1">
                           <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                           <span className="text-xs text-green-600">Approved</span>
                         </div>
                       </div>
                       <p className="text-sm text-gray-600">{sender.description}</p>
                     </motion.button>
                   ))}
                 </div>

                 {/* Add New Sender ID Form */}
                 <AnimatePresence>
                   {showAddSenderId && (
                     <motion.div
                       initial={{ opacity: 0, height: 0 }}
                       animate={{ opacity: 1, height: 'auto' }}
                       exit={{ opacity: 0, height: 0 }}
                       className="p-4 mt-4 bg-gray-50 rounded-lg border"
                     >
                       <h5 className="mb-3 font-medium text-gray-900">Add New Sender ID</h5>
                       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                         <div>
                           <label className="block mb-2 text-sm font-medium text-gray-700">Sender ID Name</label>
                           <input
                             type="text"
                             value={newSenderId}
                             onChange={(e) => setNewSenderId(e.target.value)}
                             placeholder="e.g., MEDCONNECT"
                             maxLength={11}
                             className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           />
                           <p className="mt-1 text-xs text-gray-500">Max 11 characters, alphanumeric only</p>
                         </div>
                         <div>
                           <label className="block mb-2 text-sm font-medium text-gray-700">Description</label>
                           <input
                             type="text"
                             value={senderIdDescription}
                             onChange={(e) => setSenderIdDescription(e.target.value)}
                             placeholder="e.g., Main business sender ID"
                             className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           />
                         </div>
                       </div>
                       <div className="flex justify-end items-center mt-4 space-x-3">
                         <button
                           onClick={() => {
                             setShowAddSenderId(false);
                             setNewSenderId('');
                             setSenderIdDescription('');
                           }}
                           className="px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50"
                         >
                           Cancel
                         </button>
                         <button
                           onClick={handleAddSenderId}
                           disabled={!newSenderId.trim() || !senderIdDescription.trim()}
                           className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                         >
                           Add Sender ID
                         </button>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>

               {/* Message Composition */}
               <div className="mb-6">
                 <div className="flex justify-between items-center mb-4">
                   <h4 className="font-medium text-gray-900">Message Content</h4>
                   <div className="flex items-center space-x-2">
                     <span className="text-sm text-gray-600">{message.length}/160 characters</span>
                     {message.length > 160 && (
                       <AlertCircle className="w-4 h-4 text-red-500" />
                     )}
                   </div>
                 </div>
                 <textarea
                   value={message}
                   onChange={(e) => setMessage(e.target.value)}
                   placeholder="Type your message here..."
                   className="p-4 w-full rounded-lg border border-gray-300 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                   rows={4}
                   maxLength={160}
                 />
                 <div className="mt-2 text-sm text-gray-600">
                   💡 Tip: Keep messages concise and include a clear call-to-action
                 </div>
               </div>

              {/* Scheduling Options */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-gray-900">Scheduling</h4>
                  <button
                    onClick={() => setIsScheduling(!isScheduling)}
                    className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    <Calendar className="mr-1 w-4 h-4" />
                    {isScheduling ? 'Cancel Schedule' : 'Schedule Message'}
                  </button>
                </div>
                
                <AnimatePresence>
                  {isScheduling && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-gray-50 rounded-lg border"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-700">Date</label>
                          <input
                            type="date"
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-700">Time</label>
                          <input
                            type="time"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setShowPreview(!showPreview)}
                    className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    <Eye className="mr-2 w-4 h-4" />
                    Preview
                  </button>
                  <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50">
                    <Download className="mr-2 w-4 h-4" />
                    Save Template
                  </button>
                </div>
                                 <button
                   onClick={handleSendMessage}
                   disabled={!message.trim() || message.length > 160 || !selectedSenderId}
                   className="flex items-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                   <Send className="mr-2 w-4 h-4" />
                   Send to {getAudienceCount()} Recipients
                 </button>
              </div>
            </div>

            {/* Preview Section */}
            <AnimatePresence>
              {showPreview && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="p-6 mt-6 bg-white rounded-xl border shadow-sm"
                >
                  <h4 className="mb-4 font-medium text-gray-900">Message Preview</h4>
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="flex justify-center items-center w-8 h-8 bg-blue-100 rounded-full">
                          <MessageSquare className="w-4 h-4 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="mb-1 text-sm text-gray-600">SMS Preview</div>
                                                 <div className="text-gray-900">{message}</div>
                         <div className="mt-2 text-xs text-gray-500">
                           Recipients: {getAudienceCount()} • Characters: {message.length}/160 • Sender ID: {selectedSenderId || 'Not selected'}
                         </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Client Management */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="p-6 bg-white rounded-xl border shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Client Management</h3>
                  <p className="text-sm text-gray-600">Manage your client contacts</p>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search clients..."
                    className="py-2 pr-4 pl-10 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="overflow-y-auto space-y-3 max-h-96">
                {clients.map((client) => (
                  <motion.div
                    key={client.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-3 rounded-lg border border-gray-200 hover:border-gray-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg">
                        <Building className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{client.name}</p>
                        <p className="text-sm text-gray-600">{client.phone}</p>
                        <p className="text-xs text-gray-500">Last order: {new Date(client.lastOrder).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-xs text-gray-500">Active</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-6 mt-6 border-t border-gray-200">
                <h4 className="mb-3 font-medium text-gray-900">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Clients</span>
                    <span className="font-medium text-gray-900">{clients.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Active This Month</span>
                    <span className="font-medium text-green-600">
                      {clients.filter(c => new Date(c.lastOrder) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Selected for SMS</span>
                    <span className="font-medium text-blue-600">{getAudienceCount()}</span>
                  </div>
                </div>
              </div>

              {/* Sender ID Management */}
              <div className="pt-6 mt-6 border-t border-gray-200">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-900">Sender ID Management</h4>
                  <button
                    onClick={() => setShowAddSenderId(!showAddSenderId)}
                    className="p-1 text-blue-600 hover:text-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="overflow-y-auto space-y-2 max-h-32">
                  {senderIds.map((sender) => (
                    <div
                      key={sender.id}
                      className="flex justify-between items-center p-2 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">{sender.name}</span>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          sender.status === 'approved' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {sender.status}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(sender.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  {getApprovedSenderIds().length} of {senderIds.length} approved
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Message Templates Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="p-6 mt-8 bg-white rounded-xl border shadow-sm"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Message Templates</h3>
              <p className="text-sm text-gray-600">Quick templates for common communications</p>
            </div>
            <button className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100">
              <Plus className="mr-2 w-4 h-4" />
              Create Template
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {messageTemplates.slice(0, 3).map((template) => (
              <motion.div
                key={template.id}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-lg border border-gray-200 transition-all duration-200 hover:border-gray-300 hover:shadow-sm"
              >
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-900">{template.title}</h4>
                  <div className="p-1 bg-blue-100 rounded">
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <p className="mb-3 text-sm text-gray-600">{template.description}</p>
                <div className="p-3 mb-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">{template.template}</p>
                </div>
                <button
                  onClick={() => {
                    setMessageType(template.id);
                    setMessage(template.template);
                  }}
                  className="px-3 py-2 w-full text-sm font-medium text-blue-600 rounded-lg border border-blue-600 hover:bg-blue-50"
                >
                  Use Template
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SMSBlast;
