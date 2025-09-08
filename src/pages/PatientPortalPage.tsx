import React, { useState } from 'react';
import { 
  User, 
  Heart, 
  Calendar, 
  FileText, 
  MessageSquare, 
  Bell, 
  Settings,
  Download,
  ChevronRight,
  Clock,
  CheckCircle,
  Plus
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const PatientPortalPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const upcomingAppointments = [
    {
      id: '1',
      title: 'Screening Visit - Phase II Trial',
      date: '2025-01-15',
      time: '10:00 AM',
      location: 'Cancer Institute Dublin',
      type: 'screening',
      coordinator: 'Emma Walsh, RN'
    },
    {
      id: '2',
      title: 'Treatment Cycle 1',
      date: '2025-01-22',
      time: '2:00 PM',
      location: 'Cancer Institute Dublin',
      type: 'treatment',
      coordinator: 'Dr. Sarah Johnson'
    }
  ];

  const myTrials = [
    {
      id: '1',
      title: 'Phase II Immunotherapy Trial',
      status: 'screening',
      phase: 'Phase II',
      condition: 'Lung Cancer',
      enrollmentDate: '2025-01-08',
      nextAppointment: '2025-01-15',
      coordinator: 'Emma Walsh, RN'
    }
  ];

  const recentMessages = [
    {
      id: '1',
      from: 'Emma Walsh, RN',
      subject: 'Screening Appointment Confirmation',
      date: '2025-01-08',
      read: false,
      preview: 'Your screening appointment is confirmed for January 15th...'
    },
    {
      id: '2',
      from: 'Clinical Research Team',
      subject: 'Pre-screening Lab Results',
      date: '2025-01-07',
      read: true,
      preview: 'Your recent lab work looks good. Please continue...'
    }
  ];

  const documents = [
    {
      id: '1',
      name: 'Informed Consent Form',
      type: 'PDF',
      date: '2025-01-08',
      status: 'signed',
      size: '2.3 MB'
    },
    {
      id: '2',
      name: 'Study Information Sheet',
      type: 'PDF',
      date: '2025-01-08',
      status: 'downloaded',
      size: '1.8 MB'
    },
    {
      id: '3',
      name: 'Lab Results - January 2025',
      type: 'PDF',
      date: '2025-01-07',
      status: 'new',
      size: '456 KB'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'screening':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAppointmentTypeColor = (type: string) => {
    switch (type) {
      case 'screening':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'treatment':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'followup':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: User },
    { id: 'trials', label: 'My Trials', icon: Heart },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'profile', label: 'Profile', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.firstName}!</h1>
              <p className="text-slate-600 mt-1">Manage your clinical trial participation and health information.</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors duration-200">
                <Bell className="h-6 w-6" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <IconComponent className={`h-5 w-5 ${activeTab === tab.id ? 'text-red-600' : 'text-slate-400'}`} />
                      <span className="font-medium">{tab.label}</span>
                      {tab.id === 'messages' && (
                        <div className="ml-auto w-2 h-2 bg-red-500 rounded-full"></div>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                        <Heart className="h-6 w-6 text-red-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-2xl font-bold text-slate-900">1</p>
                        <p className="text-slate-600">Active Trial</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-2xl font-bold text-slate-900">2</p>
                        <p className="text-slate-600">Upcoming Appointments</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MessageSquare className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-2xl font-bold text-slate-900">1</p>
                        <p className="text-slate-600">Unread Messages</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upcoming Appointments */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Upcoming Appointments</h3>
                    <button
                      onClick={() => setActiveTab('appointments')}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {upcomingAppointments.slice(0, 2).map((appointment) => (
                      <div key={appointment.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="font-semibold text-slate-900">{appointment.title}</h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getAppointmentTypeColor(appointment.type)}`}>
                                {appointment.type}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-slate-600">
                              <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                {new Date(appointment.date).toLocaleDateString()}
                              </span>
                              <span className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {appointment.time}
                              </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-1">{appointment.location}</p>
                          </div>
                          <ChevronRight className="h-5 w-5 text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Messages */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Recent Messages</h3>
                    <button
                      onClick={() => setActiveTab('messages')}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recentMessages.slice(0, 2).map((message) => (
                      <div key={message.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <div className={`w-3 h-3 rounded-full mt-2 ${message.read ? 'bg-slate-300' : 'bg-red-500'}`}></div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-medium text-slate-900">{message.subject}</h4>
                              <span className="text-xs text-slate-500">{new Date(message.date).toLocaleDateString()}</span>
                            </div>
                            <p className="text-sm text-slate-600 mb-1">From: {message.from}</p>
                            <p className="text-sm text-slate-500">{message.preview}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'trials' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">My Clinical Trials</h2>
                </div>
                
                <div className="space-y-4">
                  {myTrials.map((trial) => (
                    <div key={trial.id} className="border border-slate-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900">{trial.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(trial.status)}`}>
                              {trial.status === 'screening' ? 'In Screening' : trial.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-6 text-sm text-slate-600">
                            <span>{trial.phase}</span>
                            <span>{trial.condition}</span>
                            <span>Enrolled: {new Date(trial.enrollmentDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                        <div>
                          <p className="text-sm text-slate-500">Trial Coordinator</p>
                          <p className="font-medium text-slate-900">{trial.coordinator}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Next Appointment</p>
                          <p className="font-medium text-slate-900">{new Date(trial.nextAppointment).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'appointments' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Appointments</h2>
                  <button className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors duration-200 flex items-center space-x-2">
                    <Plus className="h-4 w-4" />
                    <span>Schedule Appointment</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="border border-slate-200 rounded-lg p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <h3 className="text-lg font-semibold text-slate-900">{appointment.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getAppointmentTypeColor(appointment.type)}`}>
                              {appointment.type}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center text-slate-600">
                                <Calendar className="h-4 w-4 mr-2" />
                                <span>{new Date(appointment.date).toLocaleDateString('en-US', { 
                                  weekday: 'long', 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}</span>
                              </div>
                              <div className="flex items-center text-slate-600">
                                <Clock className="h-4 w-4 mr-2" />
                                <span>{appointment.time}</span>
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-start text-slate-600">
                                <User className="h-4 w-4 mr-2 mt-0.5" />
                                <span>{appointment.coordinator}</span>
                              </div>
                              <div className="flex items-start text-slate-600">
                                <span className="text-sm">{appointment.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <button className="px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50 transition-colors duration-200">
                            Reschedule
                          </button>
                          <button className="px-3 py-1 text-sm bg-red-700 text-white rounded-md hover:bg-red-800 transition-colors duration-200">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Messages</h2>
                  <button className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors duration-200">
                    New Message
                  </button>
                </div>
                
                <div className="space-y-4">
                  {recentMessages.map((message) => (
                    <div key={message.id} className={`border rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                      message.read ? 'border-slate-200 bg-white' : 'border-red-200 bg-red-50'
                    }`}>
                      <div className="flex items-start space-x-3">
                        <div className={`w-3 h-3 rounded-full mt-2 ${message.read ? 'bg-slate-300' : 'bg-red-500'}`}></div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className={`font-medium ${message.read ? 'text-slate-900' : 'text-red-900 font-semibold'}`}>
                              {message.subject}
                            </h4>
                            <span className="text-sm text-slate-500">{new Date(message.date).toLocaleDateString()}</span>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">From: {message.from}</p>
                          <p className="text-sm text-slate-500">{message.preview}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-slate-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Documents</h2>
                </div>
                
                <div className="space-y-4">
                  {documents.map((document) => (
                    <div key={document.id} className="border border-slate-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                            <FileText className="h-6 w-6 text-red-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-900">{document.name}</h4>
                            <div className="flex items-center space-x-3 text-sm text-slate-500">
                              <span>{document.type}</span>
                              <span>•</span>
                              <span>{document.size}</span>
                              <span>•</span>
                              <span>{new Date(document.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          {document.status === 'new' && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full border border-green-200">
                              New
                            </span>
                          )}
                          {document.status === 'signed' && (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          )}
                          <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors duration-200">
                            <Download className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Profile Settings</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                      <input
                        type="text"
                        value={user?.firstName || ''}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        value={user?.lastName || ''}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div className="pt-6 border-t border-slate-200">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientPortalPage;