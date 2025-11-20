import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  Users, 
  UserPlus, 
  UserCheck, 
  Clock, 
  Settings, 
  Bell, 
  Mail, 
  Phone,
  Search,
  LogOut,
  BarChart,
  PieChart,
  Calendar,
  Trash2
} from 'lucide-react';
import AddVisitorForm from '../components/AddVisitorForm';
import { getVisitors, getActiveVisitors, checkoutVisitor, removeVisitor } from '../lib/supabase';

interface Visitor {
  id: string;
  name: string;
  email: string;
  phone: string;
  purpose: string;
  host: string;
  photo: string;
  check_in: string;
  check_out: string | null;
  status: string;
  created_at: string;
}

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visitors' | 'active' | 'settings'>('visitors');
  const [showAddVisitor, setShowAddVisitor] = useState(false);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [activeVisitors, setActiveVisitors] = useState<Visitor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [settingsChanged, setSettingsChanged] = useState(false);

  useEffect(() => {
    fetchVisitors();
  }, [activeTab]);

  const fetchVisitors = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'visitors') {
        const { data, error } = await getVisitors();
        if (error) throw error;
        setVisitors(data || []);
      } else if (activeTab === 'active') {
        const { data, error } = await getActiveVisitors();
        if (error) throw error;
        setActiveVisitors(data || []);
      }
    } catch (err) {
      console.error('Error fetching visitors:', err);
      toast.error('Failed to load visitor data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckout = async (visitorId: string) => {
    try {
      const { error } = await checkoutVisitor(visitorId);
      if (error) throw error;
      
      toast.success('Visitor checked out successfully');
      fetchVisitors();
    } catch (err) {
      console.error('Error checking out visitor:', err);
      toast.error('Failed to check out visitor');
    }
  };

  const handleDeleteVisitor = async (visitorId: string) => {
    if (!window.confirm('Are you sure you want to delete this visitor record? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await removeVisitor(visitorId);
      if (error) throw error;
      
      toast.success('Visitor record deleted successfully');
      fetchVisitors();
    } catch (err) {
      console.error('Error deleting visitor:', err);
      toast.error('Failed to delete visitor record');
    }
  };

  const handleAddVisitorSuccess = () => {
    setShowAddVisitor(false);
    fetchVisitors();
    toast.success('New visitor added successfully');
  };

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully');
    setSettingsChanged(false);
  };

  const toggleEmailNotifications = () => {
    setEmailNotifications(!emailNotifications);
    setSettingsChanged(true);
  };

  const toggleSmsNotifications = () => {
    setSmsNotifications(!smsNotifications);
    setSettingsChanged(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateDuration = (checkIn: string, checkOut: string | null) => {
    if (!checkOut) return 'Still active';
    
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const durationMs = end - start;
    
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  const filteredVisitors = visitors.filter(visitor => 
    visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.purpose.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredActiveVisitors = activeVisitors.filter(visitor => 
    visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.purpose.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row">
          {/* Sidebar */}
          <div className="w-full md:w-64 mb-8 md:mb-0">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Dashboard</h2>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('visitors')}
                  className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                    activeTab === 'visitors'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Users className="mr-3 h-5 w-5" />
                  All Visitors
                </button>
                <button
                  onClick={() => setActiveTab('active')}
                  className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                    activeTab === 'active'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <UserCheck className="mr-3 h-5 w-5" />
                  Active Visitors
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                    activeTab === 'settings'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Settings className="mr-3 h-5 w-5" />
                  Settings
                </button>
              </nav>

              <div className="mt-8">
                <button
                  onClick={() => setShowAddVisitor(true)}
                  className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  <UserPlus className="mr-2 h-5 w-5" />
                  Add New Visitor
                </button>
              </div>
            </div>

            {/* Dashboard Stats */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-md">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="ml-3 text-gray-600">Total Visitors</span>
                  </div>
                  <span className="font-semibold text-gray-900">{visitors.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="bg-green-100 p-2 rounded-md">
                      <UserCheck className="h-5 w-5 text-green-600" />
                    </div>
                    <span className="ml-3 text-gray-600">Active Now</span>
                  </div>
                  <span className="font-semibold text-gray-900">{activeVisitors.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="bg-purple-100 p-2 rounded-md">
                      <Calendar className="h-5 w-5 text-purple-600" />
                    </div>
                    <span className="ml-3 text-gray-600">Today's Visits</span>
                  </div>
                  <span className="font-semibold text-gray-900">
                    {visitors.filter(v => 
                      new Date(v.check_in).toDateString() === new Date().toDateString()
                    ).length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:ml-8 flex-1">
            {showAddVisitor ? (
              <AddVisitorForm 
                onSuccess={handleAddVisitorSuccess} 
                onCancel={() => setShowAddVisitor(false)} 
              />
            ) : (
              <>
                {/* All Visitors Tab */}
                {activeTab === 'visitors' && (
                  <div className="bg-white rounded-lg shadow-md">
                    <div className="px-6 py-4 border-b border-gray-200">
                      <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <h2 className="text-xl font-semibold text-gray-800">All Visitors</h2>
                        <div className="mt-3 md:mt-0 relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            placeholder="Search visitors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      {isLoading ? (
                        <div className="flex justify-center items-center p-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                      ) : filteredVisitors.length > 0 ? (
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Visitor
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Purpose
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Host
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Check In
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Check Out
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Duration
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {filteredVisitors.map((visitor) => (
                              <tr key={visitor.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    {visitor.photo ? (
                                      <img 
                                        src={visitor.photo} 
                                        alt={visitor.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                      />
                                    ) : (
                                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                        <span className="text-blue-600 font-medium text-sm">
                                          {visitor.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                        </span>
                                      </div>
                                    )}
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">{visitor.name}</div>
                                      <div className="text-sm text-gray-500">{visitor.email}</div>
                                      <div className="text-sm text-gray-500">{visitor.phone}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{visitor.purpose}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{visitor.host}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{formatDate(visitor.check_in)}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">
                                    {visitor.check_out ? formatDate(visitor.check_out) : '-'}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">
                                    {calculateDuration(visitor.check_in, visitor.check_out)}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    visitor.status === 'active' 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {visitor.status === 'active' ? 'Active' : 'Completed'}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <button
                                    onClick={() => handleDeleteVisitor(visitor.id)}
                                    className="text-red-600 hover:text-red-900 flex items-center"
                                  >
                                    <Trash2 className="h-4 w-4 mr-1" />
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-gray-500">No visitors found</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Active Visitors Tab */}
                {activeTab === 'active' && (
                  <div className="bg-white rounded-lg shadow-md">
                    <div className="px-6 py-4 border-b border-gray-200">
                      <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <h2 className="text-xl font-semibold text-gray-800">Active Visitors</h2>
                        <div className="mt-3 md:mt-0 relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            placeholder="Search active visitors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      {isLoading ? (
                        <div className="flex justify-center items-center p-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                      ) : filteredActiveVisitors.length > 0 ? (
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Visitor
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Purpose
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Host
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Check In
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Duration
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {filteredActiveVisitors.map((visitor) => (
                              <tr key={visitor.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    {visitor.photo ? (
                                      <img 
                                        src={visitor.photo} 
                                        alt={visitor.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                      />
                                    ) : (
                                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                        <span className="text-blue-600 font-medium text-sm">
                                          {visitor.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                        </span>
                                      </div>
                                    )}
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">{visitor.name}</div>
                                      <div className="text-sm text-gray-500">{visitor.email}</div>
                                      <div className="text-sm text-gray-500">{visitor.phone}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{visitor.purpose}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{visitor.host}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{formatDate(visitor.check_in)}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">
                                    {(() => {
                                      const start = new Date(visitor.check_in).getTime();
                                      const now = new Date().getTime();
                                      const durationMs = now - start;
                                      
                                      const hours = Math.floor(durationMs / (1000 * 60 * 60));
                                      const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
                                      
                                      return `${hours}h ${minutes}m`;
                                    })()}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <div className="flex space-x-2">
                                    <button
                                      onClick={() => handleCheckout(visitor.id)}
                                      className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md flex items-center"
                                    >
                                      <LogOut className="h-4 w-4 mr-1" />
                                      Check Out
                                    </button>
                                    <button
                                      onClick={() => handleDeleteVisitor(visitor.id)}
                                      className="text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md flex items-center"
                                    >
                                      <Trash2 className="h-4 w-4 mr-1" />
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-gray-500">No active visitors</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                  <div className="bg-white rounded-lg shadow-md">
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h2 className="text-xl font-semibold text-gray-800">Settings</h2>
                    </div>
                    <div className="p-6">
                      <div className="mb-8">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Preferences</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Mail className="h-5 w-5 text-gray-500 mr-3" />
                              <span className="text-gray-700">Email Notifications</span>
                            </div>
                            <button 
                              onClick={toggleEmailNotifications}
                              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${
                                emailNotifications ? 'bg-blue-600' : 'bg-gray-300'
                              }`}
                            >
                              <span 
                                className={`inline-block w-4 h-4 transform transition-transform bg-white rounded-full ${
                                  emailNotifications ? 'translate-x-6' : 'translate-x-1'
                                }`} 
                              />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Phone className="h-5 w-5 text-gray-500 mr-3" />
                              <span className="text-gray-700">SMS Notifications</span>
                            </div>
                            <button 
                              onClick={toggleSmsNotifications}
                              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${
                                smsNotifications ? 'bg-blue-600' : 'bg-gray-300'
                              }`}
                            >
                              <span 
                                className={`inline-block w-4 h-4 transform transition-transform bg-white rounded-full ${
                                  smsNotifications ? 'translate-x-6' : 'translate-x-1'
                                }`} 
                              />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mb-8">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">System Settings</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Bell className="h-5 w-5 text-gray-500 mr-3" />
                              <span className="text-gray-700">Visitor Alerts</span>
                            </div>
                            <button className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none bg-blue-600">
                              <span className="inline-block w-4 h-4 transform translate-x-6 bg-white rounded-full" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Clock className="h-5 w-5 text-gray-500 mr-3" />
                              <span className="text-gray-700">Auto Check-out (after 8 hours)</span>
                            </div>
                            <button className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none bg-blue-600">
                              <span className="inline-block w-4 h-4 transform translate-x-6 bg-white rounded-full" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {settingsChanged && (
                        <div className="flex justify-end">
                          <button
                            onClick={handleSaveSettings}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                          >
                            Save Changes
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;