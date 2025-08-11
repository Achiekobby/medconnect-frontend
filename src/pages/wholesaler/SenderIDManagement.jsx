import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Plus, 
  CheckCircle,
  Clock,
  XCircle,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  AlertCircle,
  Info
} from 'lucide-react';
import WholesalerNavbar from '../../components/wholesaler/WholesalerNavbar';

const SenderIDManagement = () => {
  const [senderIds, setSenderIds] = useState([
    { id: 1, name: 'MEDCONNECT', status: 'approved', description: 'Main business sender ID', createdAt: '2024-01-01', approvedAt: '2024-01-03' },
    { id: 2, name: 'PHARMA', status: 'pending', description: 'Pharmaceutical division', createdAt: '2024-01-10' },
    { id: 3, name: 'SUPPLY', status: 'approved', description: 'Supply chain notifications', createdAt: '2024-01-05', approvedAt: '2024-01-07' },
    { id: 4, name: 'HEALTH', status: 'rejected', description: 'Health services', createdAt: '2024-01-08', rejectedAt: '2024-01-12', reason: 'Name too generic' }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newSenderId, setNewSenderId] = useState('');
  const [senderIdDescription, setSenderIdDescription] = useState('');

  const statuses = ['all', 'approved', 'pending', 'rejected'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'pending': return Clock;
      case 'rejected': return XCircle;
      default: return Clock;
    }
  };

  const filteredSenderIds = senderIds.filter(sender => {
    const matchesSearch = sender.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sender.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sender.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
      setShowAddForm(false);
    }
  };

  const handleEditSenderId = (id) => {
    const sender = senderIds.find(s => s.id === id);
    if (sender) {
      setNewSenderId(sender.name);
      setSenderIdDescription(sender.description);
      setEditingId(id);
      setShowAddForm(true);
    }
  };

  const handleUpdateSenderId = () => {
    if (newSenderId.trim() && senderIdDescription.trim() && editingId) {
      setSenderIds(senderIds.map(sender => 
        sender.id === editingId 
          ? { ...sender, name: newSenderId.trim().toUpperCase(), description: senderIdDescription.trim() }
          : sender
      ));
      setNewSenderId('');
      setSenderIdDescription('');
      setEditingId(null);
      setShowAddForm(false);
    }
  };

  const handleDeleteSenderId = (id) => {
    setSenderIds(senderIds.filter(sender => sender.id !== id));
  };

  const getStats = () => {
    return {
      total: senderIds.length,
      approved: senderIds.filter(s => s.status === 'approved').length,
      pending: senderIds.filter(s => s.status === 'pending').length,
      rejected: senderIds.filter(s => s.status === 'rejected').length
    };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <WholesalerNavbar />
      
      <div className="bg-white border-b shadow-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sender ID Management</h1>
              <p className="text-gray-600">Manage your SMS sender IDs and track approval status</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50">
                <Download className="mr-2 w-4 h-4" />
                Export
              </button>
              <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50">
                <Upload className="mr-2 w-4 h-4" />
                Import
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 bg-white rounded-xl border shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Sender IDs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="p-6 bg-white rounded-xl border shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="p-6 bg-white rounded-xl border shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="p-6 bg-white rounded-xl border shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Actions */}
        <div className="p-6 mb-8 bg-white rounded-xl border shadow-sm">
          <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search sender IDs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="py-2 pr-4 pl-10 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => {
                setShowAddForm(!showAddForm);
                setEditingId(null);
                setNewSenderId('');
                setSenderIdDescription('');
              }}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              <Plus className="mr-2 w-4 h-4" />
              Add New Sender ID
            </button>
          </div>
        </div>

        {/* Add/Edit Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-6 mb-8 bg-white rounded-xl border shadow-sm"
            >
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                {editingId ? 'Edit Sender ID' : 'Add New Sender ID'}
              </h3>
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
                    setShowAddForm(false);
                    setEditingId(null);
                    setNewSenderId('');
                    setSenderIdDescription('');
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={editingId ? handleUpdateSenderId : handleAddSenderId}
                  disabled={!newSenderId.trim() || !senderIdDescription.trim()}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editingId ? 'Update Sender ID' : 'Add Sender ID'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sender IDs List */}
        <div className="overflow-hidden bg-white rounded-xl border shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                    Sender ID
                  </th>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                    Description
                  </th>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                    Created
                  </th>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSenderIds.map((sender) => (
                  <motion.tr
                    key={sender.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="p-2 mr-3 bg-blue-100 rounded-lg">
                          <MessageSquare className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{sender.name}</div>
                          {sender.status === 'rejected' && sender.reason && (
                            <div className="text-xs text-red-600">{sender.reason}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {sender.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {React.createElement(getStatusIcon(sender.status), { 
                          className: `w-4 h-4 mr-2 ${sender.status === 'approved' ? 'text-green-500' : sender.status === 'pending' ? 'text-yellow-500' : 'text-red-500'}` 
                        })}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sender.status)}`}>
                          {sender.status.charAt(0).toUpperCase() + sender.status.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                      {new Date(sender.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {sender.status === 'pending' && (
                          <button
                            onClick={() => handleEditSenderId(sender.id)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteSenderId(sender.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredSenderIds.length === 0 && (
            <div className="py-12 text-center">
              <MessageSquare className="mx-auto w-12 h-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No sender IDs found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Get started by adding your first sender ID.'
                }
              </p>
              <div className="mt-6">
                <button
                  onClick={() => setShowAddForm(true)}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md border border-transparent shadow-sm hover:bg-blue-700"
                >
                  <Plus className="mr-2 w-4 h-4" />
                  Add Sender ID
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="p-6 mt-8 bg-blue-50 rounded-xl border border-blue-200">
          <div className="flex items-start">
            <Info className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">About Sender IDs</h4>
              <p className="mt-1 text-sm text-blue-700">
                Sender IDs are the names that appear as the sender of your SMS messages. They must be pre-approved by your SMS provider. 
                New sender IDs start with "pending" status and will be reviewed within 2-3 business days. 
                Only approved sender IDs can be used for sending SMS messages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SenderIDManagement;
