import React, { useState } from 'react';
import { 
  BarChart3,
  Users,
  FileText,
  Calendar,
  TrendingUp,
  Clock,
  Download,
  Plus,
  Search,
  Filter
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const ProfessionalPortalPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const dashboardStats = [
    { label: 'Active Trials', value: 12, change: '+2', trend: 'up', icon: FileText },
    { label: 'Total Patients', value: 284, change: '+18', trend: 'up', icon: Users },
    { label: 'Enrollment Rate', value: '87%', change: '+5%', trend: 'up', icon: TrendingUp },
    { label: 'Pending Reviews', value: 8, change: '-3', trend: 'down', icon: Clock }
  ];

  const activeTrials = [
    {
      id: '1',
      title: 'Phase II Immunotherapy Trial - Advanced NSCLC',
      phase: 'Phase II',
      status: 'recruiting',
      enrolled: 45,
      target: 60,
      startDate: '2024-03-15',
      sponsor: 'Cancer Institute Ireland',
      coordinator: 'Emma Walsh, RN'
    },
    {
      id: '2',
      title: 'CAR-T Cell Therapy for B-Cell Lymphoma',
      phase: 'Phase I/II',
      status: 'active',
      enrolled: 12,
      target: 25,
      startDate: '2024-01-20',
      sponsor: 'Irish Cancer Research Centre',
      coordinator: 'Mark O\'Connor, RN'
    },
    {
      id: '3',
      title: 'HER2+ Breast Cancer Targeted Therapy',
      phase: 'Phase III',
      status: 'recruiting',
      enrolled: 180,
      target: 200,
      startDate: '2023-11-10',
      sponsor: 'European Cancer Consortium',
      coordinator: 'Lisa Murphy, RN'
    }
  ];

  const recentPatients = [
    {
      id: '1',
      name: 'Patient #2024-0156',
      trial: 'Phase II Immunotherapy Trial',
      status: 'screening',
      lastVisit: '2025-01-08',
      nextVisit: '2025-01-15',
      coordinator: 'Emma Walsh, RN'
    },
    {
      id: '2',
      name: 'Patient #2024-0157',
      trial: 'CAR-T Cell Therapy',
      status: 'treatment',
      lastVisit: '2025-01-07',
      nextVisit: '2025-01-14',
      coordinator: 'Mark O\'Connor, RN'
    }
  ];

  const pendingTasks = [
    {
      id: '1',
      type: 'review',
      title: 'Review Adverse Event Report',
      priority: 'high',
      dueDate: '2025-01-10',
      patient: 'Patient #2024-0145',
      trial: 'Phase II Immunotherapy Trial'
    },
    {
      id: '2',
      type: 'approval',
      title: 'Protocol Amendment Review',
      priority: 'medium',
      dueDate: '2025-01-12',
      trial: 'CAR-T Cell Therapy'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recruiting':
        return 'bg-success-100 text-success-800 border-success-200';
      case 'active':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'screening':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'treatment':
        return 'bg-accent-100 text-accent-800 border-accent-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-success-100 text-success-800 border-success-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'trials', label: 'Trial Management', icon: FileText },
    { id: 'patients', label: 'Patient Management', icon: Users },
    { id: 'calendar', label: 'Schedule', icon: Calendar },
    { id: 'reports', label: 'Reports & Analytics', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Professional Portal</h1>
              <p className="text-slate-600 mt-1">Welcome, {user?.firstName} {user?.lastName}</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors duration-200 flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>New Trial</span>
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {dashboardStats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                      <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-slate-500">{stat.label}</p>
                            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                            <div className={`flex items-center text-sm ${
                              stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              <span>{stat.change}</span>
                            </div>
                          </div>
                          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                            <IconComponent className="h-6 w-6 text-red-600" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Active Trials Overview */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Active Trials</h3>
                    <button
                      onClick={() => setActiveTab('trials')}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {activeTrials.slice(0, 3).map((trial) => (
                      <div key={trial.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-slate-900">{trial.title}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(trial.status)}`}>
                            {trial.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-slate-600">
                          <span>{trial.phase}</span>
                          <span>Enrolled: {trial.enrolled}/{trial.target}</span>
                        </div>
                        <div className="mt-2">
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div
                              className="bg-red-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${(trial.enrolled / trial.target) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pending Tasks */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Pending Tasks</h3>
                  <div className="space-y-4">
                    {pendingTasks.map((task) => (
                      <div key={task.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="font-semibold text-slate-900">{task.title}</h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                            </div>
                            <p className="text-sm text-slate-600">{task.trial}</p>
                            {task.patient && <p className="text-sm text-slate-500">{task.patient}</p>}
                            <p className="text-xs text-slate-500 mt-1">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                          </div>
                          <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                            Review
                          </button>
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
                  <h2 className="text-xl font-bold text-slate-900">Trial Management</h2>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Search className="h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search trials..."
                        className="px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <button className="p-2 border border-slate-300 rounded-md hover:bg-slate-50">
                      <Filter className="h-4 w-4 text-slate-600" />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {activeTrials.map((trial) => (
                    <div key={trial.id} className="border border-slate-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900">{trial.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(trial.status)}`}>
                              {trial.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
                            <div>
                              <span className="font-medium">Phase:</span> {trial.phase}
                            </div>
                            <div>
                              <span className="font-medium">Sponsor:</span> {trial.sponsor}
                            </div>
                            <div>
                              <span className="font-medium">Coordinator:</span> {trial.coordinator}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-slate-600">Enrollment Progress</span>
                            <span className="font-medium">{trial.enrolled}/{trial.target}</span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div
                              className="bg-red-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${(trial.enrolled / trial.target) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-sm">
                          <div className="flex justify-between mb-1">
                            <span className="text-slate-600">Start Date:</span>
                            <span className="font-medium">{new Date(trial.startDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                          <span>Updated: 2 days ago</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50 transition-colors duration-200">
                            View Patients
                          </button>
                          <button className="px-3 py-1 text-sm bg-red-700 text-white rounded-md hover:bg-red-800 transition-colors duration-200">
                            Manage Trial
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'patients' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Patient Management</h2>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Search className="h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search patients..."
                        className="px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {recentPatients.map((patient) => (
                    <div key={patient.id} className="border border-slate-200 rounded-lg p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900">{patient.name}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(patient.status)}`}>
                              {patient.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
                            <div>
                              <span className="font-medium">Trial:</span> {patient.trial}
                            </div>
                            <div>
                              <span className="font-medium">Coordinator:</span> {patient.coordinator}
                            </div>
                            <div>
                              <span className="font-medium">Last Visit:</span> {new Date(patient.lastVisit).toLocaleDateString()}
                            </div>
                            <div>
                              <span className="font-medium">Next Visit:</span> {new Date(patient.nextVisit).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button className="px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50 transition-colors duration-200">
                            View Records
                          </button>
                          <button className="px-3 py-1 text-sm bg-red-700 text-white rounded-md hover:bg-red-800 transition-colors duration-200">
                            Schedule Visit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Schedule Management</h2>
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">Calendar view coming soon</p>
                  <p className="text-sm text-slate-500">Full scheduling and appointment management features will be available in the next update.</p>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Reports & Analytics</h2>
                  <button className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200">
                    <Download className="h-4 w-4" />
                    <span>Export Report</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h4 className="font-semibold text-slate-900 mb-4">Enrollment Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Monthly Enrollment</span>
                        <span className="font-semibold">18 patients</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Screen Failure Rate</span>
                        <span className="font-semibold">15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Average Time to Enroll</span>
                        <span className="font-semibold">12 days</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h4 className="font-semibold text-slate-900 mb-4">Safety Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Adverse Events</span>
                        <span className="font-semibold">3 reported</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Protocol Deviations</span>
                        <span className="font-semibold">1 minor</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Compliance Rate</span>
                        <span className="font-semibold">98.5%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center py-12 border border-slate-200 rounded-lg">
                  <BarChart3 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">Advanced analytics dashboard coming soon</p>
                  <p className="text-sm text-slate-500">Interactive charts, detailed reports, and data visualization tools will be available in future updates.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalPortalPage;