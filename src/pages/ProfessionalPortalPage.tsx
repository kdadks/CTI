import React, { useState, useEffect } from 'react';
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
  Filter,
  BookOpen,
  Play,
  CheckCircle,
  AlertCircle,
  Video,
  Award,
  User
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { TrainingRequest, ProtocolReview, ProtocolReviewResponse } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

const ProfessionalPortalPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [trainingRequests, setTrainingRequests] = useState<TrainingRequest[]>([]);
  const [selectedTraining, setSelectedTraining] = useState<TrainingRequest | null>(null);
  const [protocolReviews, setProtocolReviews] = useState<ProtocolReview[]>([]);
  const [selectedProtocolReview, setSelectedProtocolReview] = useState<ProtocolReview | null>(null);
  const [currentResponse, setCurrentResponse] = useState<ProtocolReviewResponse | null>(null);
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState<{ [key: string]: number }>({});
  const [assessmentStarted, setAssessmentStarted] = useState(false);
  const [assessmentCompleted, setAssessmentCompleted] = useState(false);
  const [showProtocolReviewModal, setShowProtocolReviewModal] = useState(false);
  const [showMyResponseModal, setShowMyResponseModal] = useState(false);
  const [protocolReviewAnswers, setProtocolReviewAnswers] = useState<{ [key: string]: number }>({});
  const [protocolReviewNotes, setProtocolReviewNotes] = useState<{ [key: string]: string }>({});
  const [generalNotes, setGeneralNotes] = useState('');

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

  // Load training requests and protocol reviews for the current user (assuming they are an investigator)
  useEffect(() => {
    const loadData = async () => {
      if (user?.email) {
        try {
          // For demo purposes, we'll find the investigator by email and get their training requests and protocol reviews
          const investigators = await dashboardService.getInvestigators();
          const currentInvestigator = investigators.find(inv => inv.email === user.email);
          
          if (currentInvestigator) {
            const [requests, reviews] = await Promise.all([
              dashboardService.getTrainingRequestsByInvestigator(currentInvestigator.id),
              dashboardService.getProtocolReviewsByProfessional(currentInvestigator.id)
            ]);
            setTrainingRequests(requests);
            setProtocolReviews(reviews);
          }
        } catch (error) {
          console.error('Error loading data:', error);
        }
      }
    };

    loadData();
  }, [user?.email]);

  const handleStartTraining = async (training: TrainingRequest) => {
    setSelectedTraining(training);
    setShowTrainingModal(true);
    setAssessmentAnswers({});
    setAssessmentStarted(false);
    setAssessmentCompleted(false);

    // Mark training as started if it's not already
    if (training.status === 'Sent') {
      try {
        await dashboardService.startTraining(training.id);
        // Refresh training requests
        if (user?.email) {
          const investigators = await dashboardService.getInvestigators();
          const currentInvestigator = investigators.find(inv => inv.email === user.email);
          if (currentInvestigator) {
            const requests = await dashboardService.getTrainingRequestsByInvestigator(currentInvestigator.id);
            setTrainingRequests(requests);
          }
        }
      } catch (error) {
        console.error('Error starting training:', error);
      }
    }
  };

  const handleStartAssessment = () => {
    setAssessmentStarted(true);
    setAssessmentAnswers({});
  };

  const handleAnswerChange = (questionId: string, selectedOption: number) => {
    setAssessmentAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  };

  const handleSubmitAssessment = async () => {
    if (!selectedTraining) return;

    try {
      const answers = Object.entries(assessmentAnswers).map(([questionId, selectedOption]) => ({
        questionId,
        selectedOption
      }));

      const result = await dashboardService.submitTrainingAssessment(selectedTraining.id, answers);
      
      setAssessmentCompleted(true);
      
      // Refresh training requests
      if (user?.email) {
        const investigators = await dashboardService.getInvestigators();
        const currentInvestigator = investigators.find(inv => inv.email === user.email);
        if (currentInvestigator) {
          const requests = await dashboardService.getTrainingRequestsByInvestigator(currentInvestigator.id);
          setTrainingRequests(requests);
        }
      }

      // Update the selected training with the result
      setSelectedTraining(result.request);
    } catch (error) {
      console.error('Error submitting assessment:', error);
    }
  };

  const handleStartProtocolReview = async (review: ProtocolReview) => {
    if (!user?.email) return;
    
    try {
      const investigators = await dashboardService.getInvestigators();
      const currentInvestigator = investigators.find(inv => inv.email === user.email);
      
      if (currentInvestigator) {
        const response = await dashboardService.startProtocolReview(review.id, currentInvestigator.id);
        setSelectedProtocolReview(review);
        setCurrentResponse(response);
        setShowProtocolReviewModal(true);
        setProtocolReviewAnswers({});
        setProtocolReviewNotes({});
        setGeneralNotes('');
      }
    } catch (error) {
      console.error('Error starting protocol review:', error);
    }
  };

  const handleProtocolReviewAnswerChange = (questionId: string, selectedOption: number) => {
    setProtocolReviewAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  };

  const handleProtocolReviewNoteChange = (questionId: string, note: string) => {
    setProtocolReviewNotes(prev => ({
      ...prev,
      [questionId]: note
    }));
  };

  const handleSubmitProtocolReview = async () => {
    if (!selectedProtocolReview || !user?.email) return;

    try {
      const investigators = await dashboardService.getInvestigators();
      const currentInvestigator = investigators.find(inv => inv.email === user.email);
      
      if (currentInvestigator) {
        const answers = Object.entries(protocolReviewAnswers).map(([questionId, selectedOption]) => ({
          questionId,
          selectedOption,
          notes: protocolReviewNotes[questionId] || undefined
        }));

        await dashboardService.submitProtocolReviewResponse(
          selectedProtocolReview.id,
          currentInvestigator.id,
          answers,
          generalNotes || undefined
        );

        // Refresh protocol reviews
        const updatedReviews = await dashboardService.getProtocolReviewsByProfessional(currentInvestigator.id);
        setProtocolReviews(updatedReviews);

        setShowProtocolReviewModal(false);
        setSelectedProtocolReview(null);
        setCurrentResponse(null);
      }
    } catch (error) {
      console.error('Error submitting protocol review:', error);
    }
  };

  const handleViewMyResponse = (review: ProtocolReview) => {
    setSelectedProtocolReview(review);
    setShowMyResponseModal(true);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'trials', label: 'Trial Management', icon: FileText },
    { id: 'patients', label: 'Patient Management', icon: Users },
    { id: 'training', label: 'Training', icon: BookOpen },
    { id: 'protocol-reviews', label: 'Protocol Reviews', icon: FileText },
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

            {activeTab === 'protocol-reviews' && (
              <div className="space-y-6">
                {protocolReviews.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {protocolReviews.map((review) => {
                      const dueDate = review.dueDate ? new Date(review.dueDate) : null;
                      const isOverdue = dueDate && dueDate < new Date();
                      const userResponse = review.responses.find(r => r.professionalName.includes(user?.firstName || ''));
                      
                      return (
                        <div key={review.id} className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col h-full">
                          <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">{review.title}</h3>
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                                    {review.protocol}
                                  </span>
                                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                                    userResponse?.status === 'Completed'
                                      ? 'bg-green-100 text-green-800'
                                      : userResponse?.status === 'In_Progress'
                                        ? 'bg-blue-100 text-blue-800'
                                        : review.status === 'Sent'
                                          ? 'bg-yellow-100 text-yellow-800'
                                          : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {userResponse?.status || 'Pending'}
                                  </span>
                                </div>
                                <p className="text-slate-600 text-sm line-clamp-3 mb-3">
                                  {review.description}
                                </p>
                                {dueDate && (
                                  <div className="flex items-center space-x-1 mb-3">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    <span className={`text-sm ${isOverdue ? 'text-red-600' : 'text-slate-600'}`}>
                                      Due: {dueDate.toLocaleDateString()}
                                      {isOverdue && ' (Overdue)'}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Review Details */}
                            <div className="space-y-3 mb-4 flex-1">
                              <div className="flex items-center space-x-2 text-sm text-slate-600">
                                <FileText className="h-4 w-4" />
                                <span>{review.questions.length} questions</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-slate-600">
                                <Users className="h-4 w-4" />
                                <span>Assigned to {review.assignedProfessionals.length} professional{review.assignedProfessionals.length !== 1 ? 's' : ''}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-slate-600">
                                <User className="h-4 w-4" />
                                <span>Created by {review.createdByName}</span>
                              </div>
                            </div>

                            {/* Progress/Results */}
                            <div className="mb-4">
                              {userResponse?.status === 'Completed' && userResponse.completedAt && (
                                <div className="p-3 bg-green-50 rounded-lg">
                                  <div className="flex items-center space-x-2 text-green-800">
                                    <CheckCircle className="h-4 w-4" />
                                    <span className="font-medium">Completed</span>
                                  </div>
                                  <p className="text-sm text-green-600 mt-1">
                                    Completed: {new Date(userResponse.completedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              )}

                              {userResponse?.status === 'In_Progress' && (
                                <div className="p-3 bg-blue-50 rounded-lg">
                                  <div className="flex items-center space-x-2 text-blue-800">
                                    <Clock className="h-4 w-4" />
                                    <span className="font-medium">In Progress</span>
                                  </div>
                                  {userResponse.startedAt && (
                                    <p className="text-sm text-blue-600 mt-1">
                                      Started: {new Date(userResponse.startedAt).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Action Button - Always at bottom */}
                          <div className="px-6 pb-6">
                            {userResponse?.status === 'Completed' ? (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleViewMyResponse(review)}
                                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                                >
                                  View My Response
                                </button>
                                <button
                                  disabled
                                  className="flex-1 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg cursor-default font-medium"
                                >
                                  Completed ✓
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleStartProtocolReview(review)}
                                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                              >
                                {userResponse?.status === 'In_Progress'
                                  ? 'Continue Review'
                                  : 'Start Review'
                                }
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                    <FileText className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No Protocol Reviews</h3>
                    <p className="text-slate-600">
                      You don't have any protocol reviews assigned at this time. Reviews from your project manager will appear here.
                    </p>
                  </div>
                )}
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

            {activeTab === 'training' && (
              <div className="space-y-6">
                {trainingRequests.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {trainingRequests.map((training) => {
                      const dueDate = training.dueDate ? new Date(training.dueDate) : null;
                      const isOverdue = dueDate && dueDate < new Date();
                      
                      return (
                        <div key={training.id} className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col h-full">
                          <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">{training.courseName}</h3>
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                    {training.trainingType.replace('_', ' ')}
                                  </span>
                                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                                    training.status === 'Sent' 
                                      ? 'bg-yellow-100 text-yellow-800'
                                      : training.status === 'In_Progress'
                                        ? 'bg-blue-100 text-blue-800'
                                        : training.status === 'Completed'
                                          ? 'bg-green-100 text-green-800'
                                          : training.status === 'Failed'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {training.status.replace('_', ' ')}
                                  </span>
                                </div>
                                <p className="text-slate-600 text-sm line-clamp-2 mb-3">
                                  {training.description}
                                </p>
                                {dueDate && (
                                  <div className="flex items-center space-x-1 mb-3">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    <span className={`text-sm ${isOverdue ? 'text-red-600' : 'text-slate-600'}`}>
                                      Due: {dueDate.toLocaleDateString()}
                                      {isOverdue && ' (Overdue)'}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Training Details */}
                            <div className="space-y-3 mb-4 flex-1">
                              {training.videoUrl && (
                                <div className="flex items-center space-x-2 text-sm text-slate-600">
                                  <Video className="h-4 w-4" />
                                  <span>Training video available</span>
                                </div>
                              )}
                              <div className="flex items-center space-x-2 text-sm text-slate-600">
                                <Award className="h-4 w-4" />
                                <span>Passing score: {training.passingScore}%</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-slate-600">
                                <FileText className="h-4 w-4" />
                                <span>{training.assessmentQuestions.length} assessment questions</span>
                              </div>
                            </div>

                            {/* Progress/Results */}
                            <div className="mb-4">
                              {training.status === 'Completed' && training.score !== undefined && (
                                <div className="p-3 bg-green-50 rounded-lg">
                                  <div className="flex items-center space-x-2 text-green-800">
                                    <CheckCircle className="h-4 w-4" />
                                    <span className="font-medium">Completed</span>
                                  </div>
                                  <p className="text-sm text-green-700 mt-1">
                                    Final Score: {training.score.toFixed(1)}% 
                                    {training.score >= training.passingScore ? ' ✓ Passed' : ' ✗ Failed'}
                                  </p>
                                  {training.completedAt && (
                                    <p className="text-sm text-green-600">
                                      Completed: {new Date(training.completedAt).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              )}

                              {training.status === 'Failed' && training.score !== undefined && (
                                <div className="p-3 bg-red-50 rounded-lg">
                                  <div className="flex items-center space-x-2 text-red-800">
                                    <AlertCircle className="h-4 w-4" />
                                    <span className="font-medium">Failed</span>
                                  </div>
                                  <p className="text-sm text-red-700 mt-1">
                                    Score: {training.score.toFixed(1)}% (Required: {training.passingScore}%)
                                  </p>
                                  <p className="text-sm text-red-600">
                                    Attempts: {training.attempts.length}
                                  </p>
                                </div>
                              )}

                              {training.status === 'In_Progress' && (
                                <div className="p-3 bg-blue-50 rounded-lg">
                                  <div className="flex items-center space-x-2 text-blue-800">
                                    <Clock className="h-4 w-4" />
                                    <span className="font-medium">In Progress</span>
                                  </div>
                                  {training.startedAt && (
                                    <p className="text-sm text-blue-600">
                                      Started: {new Date(training.startedAt).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Action Button - Always at bottom */}
                          <div className="px-6 pb-6">
                            <button
                              onClick={() => handleStartTraining(training)}
                              className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                                training.status === 'Completed' 
                                  ? 'bg-slate-100 text-slate-600 cursor-default'
                                  : training.status === 'Failed'
                                    ? 'bg-red-600 text-white hover:bg-red-700'
                                    : 'bg-blue-600 text-white hover:bg-blue-700'
                              }`}
                              disabled={training.status === 'Completed'}
                            >
                              {training.status === 'Completed' 
                                ? 'Training Completed'
                                : training.status === 'Failed'
                                  ? 'Retake Training'
                                  : training.status === 'In_Progress'
                                    ? 'Continue Training'
                                    : 'Start Training'
                              }
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                    <BookOpen className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No Training Requests</h3>
                    <p className="text-slate-600">
                      You don't have any training requests at this time. Training requests from your project manager will appear here.
                    </p>
                  </div>
                )}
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

      {/* Training Modal */}
      {showTrainingModal && selectedTraining && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 rounded-t-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{selectedTraining.courseName}</h2>
                  <p className="text-sm text-slate-600 mt-1">{selectedTraining.trainingType.replace('_', ' ')} Training</p>
                </div>
                <button
                  onClick={() => setShowTrainingModal(false)}
                  className="text-slate-400 hover:text-slate-600 p-2"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6">
              {!assessmentStarted ? (
                <div className="space-y-6">
                  {/* Training Description */}
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-3">Course Description</h3>
                    <p className="text-slate-700 leading-relaxed">{selectedTraining.description}</p>
                  </div>

                  {/* Training Video */}
                  {selectedTraining.videoUrl && (
                    <div>
                      <h3 className="text-lg font-medium text-slate-900 mb-3 flex items-center">
                        <Video className="h-5 w-5 mr-2" />
                        Training Video
                      </h3>
                      <div className="bg-slate-100 rounded-lg p-8 text-center">
                        <Play className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600 mb-4">Training video available</p>
                        <a
                          href={selectedTraining.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Watch Training Video
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Training Materials */}
                  {selectedTraining.documentUrls.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-slate-900 mb-3">Training Materials</h3>
                      <div className="space-y-2">
                        {selectedTraining.documentUrls.map((url, index) => (
                          <a
                            key={index}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                          >
                            <FileText className="h-4 w-4 text-slate-400 mr-3" />
                            <span className="text-slate-700">Training Document {index + 1}</span>
                            <Download className="h-4 w-4 text-slate-400 ml-auto" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Assessment Info */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-blue-900 mb-2">Assessment Information</h3>
                    <div className="space-y-2 text-sm text-blue-800">
                      <p>• {selectedTraining.assessmentQuestions.length} multiple choice questions</p>
                      <p>• Passing score: {selectedTraining.passingScore}%</p>
                      <p>• You can retake the assessment if needed</p>
                      {selectedTraining.dueDate && (
                        <p>• Due date: {new Date(selectedTraining.dueDate).toLocaleDateString()}</p>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  {selectedTraining.notes && (
                    <div>
                      <h3 className="text-lg font-medium text-slate-900 mb-3">Additional Instructions</h3>
                      <div className="bg-slate-50 rounded-lg p-4">
                        <p className="text-slate-700">{selectedTraining.notes}</p>
                      </div>
                    </div>
                  )}

                  {/* Start Assessment Button */}
                  <div className="flex justify-end pt-4 border-t border-slate-200">
                    <button
                      onClick={handleStartAssessment}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                      <Award className="h-4 w-4" />
                      <span>Start Assessment</span>
                    </button>
                  </div>
                </div>
              ) : !assessmentCompleted ? (
                <div className="space-y-6">
                  {/* Assessment Header */}
                  <div className="text-center pb-4 border-b border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900">Assessment</h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Answer all questions to complete the training. Passing score: {selectedTraining.passingScore}%
                    </p>
                  </div>

                  {/* Questions */}
                  <div className="space-y-6">
                    {selectedTraining.assessmentQuestions.map((question, qIndex) => (
                      <div key={question.id} className="bg-slate-50 rounded-lg p-6">
                        <h4 className="font-medium text-slate-900 mb-4">
                          Question {qIndex + 1} of {selectedTraining.assessmentQuestions.length}
                        </h4>
                        <p className="text-slate-800 mb-4">{question.question}</p>
                        
                        <div className="space-y-3">
                          {question.options.map((option, oIndex) => (
                            <label key={oIndex} className="flex items-start space-x-3 cursor-pointer">
                              <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={oIndex}
                                checked={assessmentAnswers[question.id] === oIndex}
                                onChange={() => handleAnswerChange(question.id, oIndex)}
                                className="mt-1 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-slate-700">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Submit Assessment */}
                  <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                    <p className="text-sm text-slate-600">
                      Progress: {Object.keys(assessmentAnswers).length} / {selectedTraining.assessmentQuestions.length} answered
                    </p>
                    <button
                      onClick={handleSubmitAssessment}
                      disabled={Object.keys(assessmentAnswers).length !== selectedTraining.assessmentQuestions.length}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                    >
                      Submit Assessment
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  {selectedTraining.score !== undefined && selectedTraining.score >= selectedTraining.passingScore ? (
                    <div>
                      <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-green-900 mb-2">Congratulations!</h3>
                      <p className="text-lg text-green-800 mb-4">You've successfully completed the training.</p>
                      <div className="bg-green-50 rounded-lg p-4 mb-6">
                        <p className="text-green-800">
                          <span className="font-semibold">Final Score: {selectedTraining.score.toFixed(1)}%</span>
                          <br />
                          <span className="text-sm">Required: {selectedTraining.passingScore}%</span>
                        </p>
                      </div>
                      <button
                        onClick={() => setShowTrainingModal(false)}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  ) : (
                    <div>
                      <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-red-900 mb-2">Assessment Not Passed</h3>
                      <p className="text-lg text-red-800 mb-4">You'll need to retake the training.</p>
                      <div className="bg-red-50 rounded-lg p-4 mb-6">
                        <p className="text-red-800">
                          <span className="font-semibold">Score: {selectedTraining.score?.toFixed(1)}%</span>
                          <br />
                          <span className="text-sm">Required: {selectedTraining.passingScore}%</span>
                        </p>
                      </div>
                      <div className="flex space-x-4 justify-center">
                        <button
                          onClick={() => setShowTrainingModal(false)}
                          className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          Close
                        </button>
                        <button
                          onClick={() => {
                            setAssessmentStarted(false);
                            setAssessmentCompleted(false);
                            setAssessmentAnswers({});
                          }}
                          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Try Again
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Protocol Review Modal */}
      {showProtocolReviewModal && selectedProtocolReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 rounded-t-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{selectedProtocolReview.title}</h2>
                  <p className="text-sm text-slate-600 mt-1">Protocol: {selectedProtocolReview.protocol}</p>
                </div>
                <button
                  onClick={() => setShowProtocolReviewModal(false)}
                  className="text-slate-400 hover:text-slate-600 p-2"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                {/* Review Description */}
                <div>
                  <h3 className="text-lg font-medium text-slate-900 mb-3">Review Description</h3>
                  <p className="text-slate-700 leading-relaxed">{selectedProtocolReview.description}</p>
                </div>

                {/* Due Date */}
                {selectedProtocolReview.dueDate && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-blue-900 mb-2">Due Date</h3>
                    <p className="text-blue-800">
                      {new Date(selectedProtocolReview.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                )}

                {/* Questions */}
                <div className="space-y-6">
                  <div className="text-center pb-4 border-b border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900">Protocol Review Questions</h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Please answer all questions and provide any additional feedback.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {selectedProtocolReview.questions.map((question, qIndex) => (
                      <div key={question.id} className="bg-slate-50 rounded-lg p-6">
                        <h4 className="font-medium text-slate-900 mb-4">
                          Question {qIndex + 1} of {selectedProtocolReview.questions.length}
                        </h4>
                        <p className="text-slate-800 mb-4">{question.question}</p>
                        
                        <div className="space-y-3 mb-4">
                          {question.options.map((option, oIndex) => (
                            <label key={oIndex} className="flex items-start space-x-3 cursor-pointer">
                              <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={oIndex}
                                checked={protocolReviewAnswers[question.id] === oIndex}
                                onChange={() => handleProtocolReviewAnswerChange(question.id, oIndex)}
                                className="mt-1 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-slate-700">{option}</span>
                            </label>
                          ))}
                        </div>

                        {/* Optional notes for each question */}
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Additional Notes (Optional)
                          </label>
                          <textarea
                            rows={2}
                            value={protocolReviewNotes[question.id] || ''}
                            onChange={(e) => handleProtocolReviewNoteChange(question.id, e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Any additional comments or concerns..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* General Notes */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    General Comments (Optional)
                  </label>
                  <textarea
                    rows={4}
                    value={generalNotes}
                    onChange={(e) => setGeneralNotes(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Overall comments about the protocol review..."
                  />
                </div>

                {/* Submit Section */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600">
                    Progress: {Object.keys(protocolReviewAnswers).length} / {selectedProtocolReview.questions.length} answered
                  </p>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowProtocolReviewModal(false)}
                      className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      Close
                    </button>
                    <button
                      onClick={handleSubmitProtocolReview}
                      disabled={Object.keys(protocolReviewAnswers).length !== selectedProtocolReview.questions.length}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                    >
                      Submit Review
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View My Response Modal */}
      {showMyResponseModal && selectedProtocolReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 rounded-t-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">My Response</h2>
                  <p className="text-sm text-slate-600 mt-1">{selectedProtocolReview.title}</p>
                  <p className="text-xs text-slate-500">Protocol: {selectedProtocolReview.protocol}</p>
                </div>
                <button
                  onClick={() => setShowMyResponseModal(false)}
                  className="text-slate-400 hover:text-slate-600 p-2"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6">
              {(() => {
                const userResponse = selectedProtocolReview.responses.find(r => 
                  r.professionalName.includes(user?.firstName || '')
                );

                if (!userResponse || userResponse.status !== 'Completed') {
                  return (
                    <div className="text-center py-12">
                      <AlertCircle className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-900 mb-2">No Response Found</h3>
                      <p className="text-slate-600">
                        You haven't completed this protocol review yet.
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-6">
                    {/* Response Summary */}
                    <div className="bg-green-50 rounded-lg p-4">
                      <h3 className="text-lg font-medium text-green-900 mb-2">Response Summary</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <span className="text-green-700 text-sm">Status:</span>
                          <p className="font-medium text-green-900">Completed ✓</p>
                        </div>
                        {userResponse.startedAt && (
                          <div>
                            <span className="text-green-700 text-sm">Started:</span>
                            <p className="font-medium text-green-900">
                              {new Date(userResponse.startedAt).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                        {userResponse.completedAt && (
                          <div>
                            <span className="text-green-700 text-sm">Completed:</span>
                            <p className="font-medium text-green-900">
                              {new Date(userResponse.completedAt).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Review Description */}
                    <div>
                      <h3 className="text-lg font-medium text-slate-900 mb-3">Review Description</h3>
                      <p className="text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-4">
                        {selectedProtocolReview.description}
                      </p>
                    </div>

                    {/* Questions and Answers */}
                    <div className="space-y-6">
                      <h3 className="text-lg font-medium text-slate-900">My Responses</h3>

                      <div className="space-y-6">
                        {selectedProtocolReview.questions.map((question, qIndex) => {
                          const answer = userResponse.answers.find(a => a.questionId === question.id);
                          
                          return (
                            <div key={question.id} className="bg-slate-50 rounded-lg p-6 border-l-4 border-green-500">
                              <h4 className="font-medium text-slate-900 mb-4">
                                Question {qIndex + 1} of {selectedProtocolReview.questions.length}
                              </h4>
                              <p className="text-slate-800 mb-4">{question.question}</p>
                              
                              {/* Options with selected answer highlighted */}
                              <div className="space-y-3 mb-4">
                                <p className="text-sm font-medium text-slate-700">Options:</p>
                                {question.options.map((option, oIndex) => (
                                  <div key={oIndex} className={`flex items-center space-x-3 p-3 rounded-lg ${
                                    answer && answer.selectedOption === oIndex 
                                      ? 'bg-green-100 border-2 border-green-300' 
                                      : 'bg-white border border-slate-200'
                                  }`}>
                                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                      answer && answer.selectedOption === oIndex
                                        ? 'border-green-600 bg-green-600'
                                        : 'border-slate-300'
                                    }`}>
                                      {answer && answer.selectedOption === oIndex && (
                                        <div className="w-2 h-2 rounded-full bg-white"></div>
                                      )}
                                    </div>
                                    <span className={`flex-1 ${
                                      answer && answer.selectedOption === oIndex 
                                        ? 'text-green-900 font-medium' 
                                        : 'text-slate-700'
                                    }`}>
                                      {option}
                                    </span>
                                    {answer && answer.selectedOption === oIndex && (
                                      <CheckCircle className="w-5 h-5 text-green-600" />
                                    )}
                                  </div>
                                ))}
                              </div>

                              {/* Question-specific notes */}
                              {answer && answer.notes && (
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">
                                    My Notes for this Question
                                  </label>
                                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                                    <p className="text-slate-700">{answer.notes}</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* General Notes */}
                    {userResponse.notes && (
                      <div>
                        <h3 className="text-lg font-medium text-slate-900 mb-3">My General Comments</h3>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                          <p className="text-slate-700">{userResponse.notes}</p>
                        </div>
                      </div>
                    )}

                    {/* Action Button */}
                    <div className="flex justify-center pt-4 border-t border-slate-200">
                      <button
                        onClick={() => setShowMyResponseModal(false)}
                        className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalPortalPage;