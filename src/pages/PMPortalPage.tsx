import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Building2, 
  Activity, 
  TrendingUp, 
  UserCheck,
  FileText,
  AlertCircle,
  Plus,
  Users,
  UserCog,
  User,
  X,
  Mail,
  Phone,
  Calendar,
  Award,
  BookOpen,
  MapPin,
  Send,
  Trash2,
  Video
} from 'lucide-react';
import { DashboardStats, Investigator, Site, Trial, CreateTrainingRequestData, ProtocolReview, CreateProtocolReviewData } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';
import { useAuth } from '../contexts/AuthContext';

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  change, 
  changeType = 'positive', 
  icon: Icon, 
  color 
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-slate-600 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-2">{value}</p>
        {change && (
          <p className={`text-sm mt-2 flex items-center ${
            changeType === 'positive' ? 'text-green-600' : 'text-red-600'
          }`}>
            <TrendingUp className="h-4 w-4 mr-1" />
            {change}
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
  </div>
);

const PMPortalPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [investigators, setInvestigators] = useState<Investigator[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAssociateModal, setShowAssociateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  const [showProtocolReviewModal, setShowProtocolReviewModal] = useState(false);
  const [showProtocolReviewDetailsModal, setShowProtocolReviewDetailsModal] = useState(false);
  const [showProtocolReviewResponsesModal, setShowProtocolReviewResponsesModal] = useState(false);
  const [selectedInvestigator, setSelectedInvestigator] = useState<Investigator | null>(null);
  const [selectedTrial, setSelectedTrial] = useState<Trial | null>(null);
  const [selectedProtocolReview, setSelectedProtocolReview] = useState<ProtocolReview | null>(null);
  const [protocolReviews, setProtocolReviews] = useState<ProtocolReview[]>([]);
  const [investigatorSiteAssociations, setInvestigatorSiteAssociations] = useState<any[]>([]);
  const [selectedSiteId, setSelectedSiteId] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<'Principal_Investigator' | 'Sub_Investigator' | 'Study_Coordinator'>('Principal_Investigator');
  const [newInvestigator, setNewInvestigator] = useState({
    firstName: '',
    lastName: '',
    title: 'Dr.',
    email: '',
    phone: '',
    medicalLicenseNumber: '',
    specializations: [] as string[],
    experience: '',
    notes: ''
  });
  const [trainingRequest, setTrainingRequest] = useState({
    courseName: '',
    trainingType: 'GCP' as CreateTrainingRequestData['trainingType'],
    description: '',
    videoUrl: '',
    documentUrls: [] as string[],
    dueDate: '',
    passingScore: 80,
    notes: '',
    assessmentQuestions: [
      {
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        explanation: ''
      }
    ]
  });
  const [protocolReviewRequest, setProtocolReviewRequest] = useState({
    title: '',
    description: '',
    dueDate: '',
    assignedProfessionals: [] as string[],
    questions: [
      {
        question: '',
        options: ['', '', '', '']
      }
    ]
  });

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'trials', label: 'Trial Management', icon: FileText },
    { id: 'sites', label: 'Site Management', icon: Building2 },
    { id: 'investigators', label: 'Investigator Management', icon: UserCog },
    { id: 'protocol-reviews', label: 'Protocol Reviews', icon: BookOpen },
    { id: 'analytics', label: 'Analytics & Reports', icon: TrendingUp },
    { id: 'users', label: 'User Management', icon: Users }
  ];

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [dashboardStats, investigatorsData, sitesData, trialsData, protocolReviewsData, associationsData] = await Promise.all([
          dashboardService.getDashboardStats(),
          dashboardService.getInvestigators(),
          dashboardService.getSites(),
          dashboardService.getTrials(),
          dashboardService.getProtocolReviews(),
          dashboardService.getInvestigatorSiteAssociations()
        ]);
        setStats(dashboardStats);
        setInvestigators(investigatorsData);
        setSites(sitesData);
        setTrials(trialsData);
        setProtocolReviews(protocolReviewsData);
        setInvestigatorSiteAssociations(associationsData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const handleAssociateSite = (investigator: Investigator) => {
    setSelectedInvestigator(investigator);
    setShowAssociateModal(true);
    setSelectedSiteId('');
    setSelectedRole('Principal_Investigator');
  };

  const handleConfirmAssociation = async () => {
    if (!selectedInvestigator || !selectedSiteId) return;

    try {
      await dashboardService.associateInvestigatorSite({
        investigatorId: selectedInvestigator.id,
        siteId: selectedSiteId,
        role: selectedRole,
        startDate: new Date(),
        isActive: true,
        trials: [],
        permissions: ['patient_enrollment', 'safety_reporting']
      });

      // Refresh investigators data
      const updatedInvestigators = await dashboardService.getInvestigators();
      setInvestigators(updatedInvestigators);
      
      setShowAssociateModal(false);
      setSelectedInvestigator(null);
    } catch (error) {
      console.error('Error associating investigator with site:', error);
    }
  };

  const handleViewDetails = (investigator: Investigator) => {
    setSelectedInvestigator(investigator);
    setShowDetailsModal(true);
  };

  const handleAddInvestigator = () => {
    setNewInvestigator({
      firstName: '',
      lastName: '',
      title: 'Dr.',
      email: '',
      phone: '',
      medicalLicenseNumber: '',
      specializations: [],
      experience: '',
      notes: ''
    });
    setShowAddModal(true);
  };

  const handleConfirmAdd = async () => {
    try {
      await dashboardService.createInvestigator(newInvestigator);
      
      // Refresh investigators data
      const updatedInvestigators = await dashboardService.getInvestigators();
      setInvestigators(updatedInvestigators);
      
      setShowAddModal(false);
    } catch (error) {
      console.error('Error creating investigator:', error);
    }
  };

  const handleSpecializationChange = (specialization: string, checked: boolean) => {
    if (checked) {
      setNewInvestigator(prev => ({
        ...prev,
        specializations: [...prev.specializations, specialization]
      }));
    } else {
      setNewInvestigator(prev => ({
        ...prev,
        specializations: prev.specializations.filter(s => s !== specialization)
      }));
    }
  };

  const handleSendTraining = (investigator: Investigator, specificTraining?: InvestigatorTraining) => {
    setSelectedInvestigator(investigator);
    setShowTrainingModal(true);
    
    // Pre-fill form with specific training details if provided
    if (specificTraining) {
      setTrainingRequest({
        courseName: specificTraining.courseName,
        trainingType: specificTraining.trainingType,
        description: `Training request for: ${specificTraining.courseName}\n\nProvider: ${specificTraining.provider}`,
        videoUrl: '',
        documentUrls: [],
        dueDate: '',
        passingScore: 80,
        notes: `Pre-existing training requirement from ${specificTraining.provider}`,
        assessmentQuestions: [
          {
            question: `What is the primary objective of ${specificTraining.courseName}?`,
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: 0,
            explanation: ''
          }
        ]
      });
    } else {
      // Default empty form for new training request
      setTrainingRequest({
        courseName: '',
        trainingType: 'GCP',
        description: '',
        videoUrl: '',
        documentUrls: [],
        dueDate: '',
        passingScore: 80,
        notes: '',
        assessmentQuestions: [
          {
            question: '',
            options: ['', '', '', ''],
            correctAnswer: 0,
            explanation: ''
          }
        ]
      });
    }
  };

  const handleConfirmTrainingRequest = async () => {
    if (!selectedInvestigator) return;

    try {
      const requestData: CreateTrainingRequestData = {
        investigatorId: selectedInvestigator.id,
        courseName: trainingRequest.courseName,
        trainingType: trainingRequest.trainingType,
        description: trainingRequest.description,
        videoUrl: trainingRequest.videoUrl || undefined,
        documentUrls: trainingRequest.documentUrls,
        dueDate: trainingRequest.dueDate ? new Date(trainingRequest.dueDate) : undefined,
        passingScore: trainingRequest.passingScore,
        notes: trainingRequest.notes || undefined,
        assessmentQuestions: trainingRequest.assessmentQuestions.filter(q => q.question.trim())
      };

      await dashboardService.createTrainingRequest(requestData);
      
      // Refresh investigators data
      const updatedInvestigators = await dashboardService.getInvestigators();
      setInvestigators(updatedInvestigators);
      
      // Show success message
      alert(`Training request "${trainingRequest.courseName}" has been sent successfully to ${selectedInvestigator.firstName} ${selectedInvestigator.lastName} (${selectedInvestigator.email})`);
      
      setShowTrainingModal(false);
      setSelectedInvestigator(null);
    } catch (error) {
      console.error('Error creating training request:', error);
    }
  };

  const addAssessmentQuestion = () => {
    setTrainingRequest(prev => ({
      ...prev,
      assessmentQuestions: [
        ...prev.assessmentQuestions,
        {
          question: '',
          options: ['', '', '', ''],
          correctAnswer: 0,
          explanation: ''
        }
      ]
    }));
  };

  const updateAssessmentQuestion = (index: number, field: string, value: any) => {
    setTrainingRequest(prev => ({
      ...prev,
      assessmentQuestions: prev.assessmentQuestions.map((q, i) => 
        i === index ? { ...q, [field]: value } : q
      )
    }));
  };

  const removeAssessmentQuestion = (index: number) => {
    if (trainingRequest.assessmentQuestions.length > 1) {
      setTrainingRequest(prev => ({
        ...prev,
        assessmentQuestions: prev.assessmentQuestions.filter((_, i) => i !== index)
      }));
    }
  };

  const handleInitiateProtocolReview = (trial: Trial) => {
    setSelectedTrial(trial);
    setProtocolReviewRequest({
      title: `Protocol Review for ${trial.title}`,
      description: '',
      dueDate: '',
      assignedProfessionals: [],
      questions: [
        {
          question: '',
          options: ['', '', '', '']
        }
      ]
    });
    setShowProtocolReviewModal(true);
  };

  const handleConfirmProtocolReview = async () => {
    if (!selectedTrial) return;

    try {
      const requestData: CreateProtocolReviewData = {
        trialId: selectedTrial.id,
        title: protocolReviewRequest.title,
        description: protocolReviewRequest.description,
        questions: protocolReviewRequest.questions.filter(q => q.question.trim()),
        dueDate: protocolReviewRequest.dueDate ? new Date(protocolReviewRequest.dueDate) : undefined,
        assignedProfessionals: protocolReviewRequest.assignedProfessionals
      };

      await dashboardService.createProtocolReview(requestData);
      
      // Refresh protocol reviews data
      const updatedProtocolReviews = await dashboardService.getProtocolReviews();
      setProtocolReviews(updatedProtocolReviews);
      
      // Show success message
      const assignedNames = protocolReviewRequest.assignedProfessionals
        .map(id => {
          const investigator = investigators.find(inv => inv.id === id);
          return investigator ? `${investigator.firstName} ${investigator.lastName}` : '';
        })
        .filter(Boolean);
      
      alert(`Protocol review "${protocolReviewRequest.title}" has been sent successfully to: ${assignedNames.join(', ')}`);
      
      setShowProtocolReviewModal(false);
      setSelectedTrial(null);
    } catch (error) {
      console.error('Error creating protocol review:', error);
    }
  };

  const addProtocolReviewQuestion = () => {
    setProtocolReviewRequest(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          question: '',
          options: ['', '', '', '']
        }
      ]
    }));
  };

  const updateProtocolReviewQuestion = (index: number, field: string, value: any) => {
    setProtocolReviewRequest(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === index ? { ...q, [field]: value } : q
      )
    }));
  };

  const removeProtocolReviewQuestion = (index: number) => {
    if (protocolReviewRequest.questions.length > 1) {
      setProtocolReviewRequest(prev => ({
        ...prev,
        questions: prev.questions.filter((_, i) => i !== index)
      }));
    }
  };

  const handleProfessionalSelectionChange = (professionalId: string, checked: boolean) => {
    if (checked) {
      setProtocolReviewRequest(prev => ({
        ...prev,
        assignedProfessionals: [...prev.assignedProfessionals, professionalId]
      }));
    } else {
      setProtocolReviewRequest(prev => ({
        ...prev,
        assignedProfessionals: prev.assignedProfessionals.filter(id => id !== professionalId)
      }));
    }
  };

  const handleViewProtocolReviewDetails = (review: ProtocolReview) => {
    setSelectedProtocolReview(review);
    setShowProtocolReviewDetailsModal(true);
  };

  const handleViewProtocolReviewResponses = (review: ProtocolReview) => {
    setSelectedProtocolReview(review);
    setShowProtocolReviewResponsesModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-900">Error Loading Dashboard</h2>
          <p className="text-slate-600">Unable to load dashboard statistics</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Clinical Research Dashboard</h1>
              <p className="text-slate-600 mt-1">Welcome, {user?.firstName} {user?.lastName} - Project Manager</p>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setActiveTab('trials')}
                className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors duration-200 flex items-center space-x-2"
              >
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
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatsCard
                    title="Total Clinical Trials"
                    value={stats.totalTrials.toString()}
                    change={`${stats.activeTrials} active`}
                    icon={FileText}
                    color="bg-blue-500"
                  />
                  <StatsCard
                    title="Research Sites"
                    value={stats.totalSites.toString()}
                    change={`${stats.activeSites} active`}
                    icon={Building2}
                    color="bg-green-500"
                  />
                  <StatsCard
                    title="Enrolled Patients"
                    value={stats.totalPatients.toString()}
                    change={`${stats.averageEnrollmentRate.toFixed(1)}% avg. rate`}
                    icon={UserCheck}
                    color="bg-purple-500"
                  />
                  <StatsCard
                    title="Recruiting Trials"
                    value={stats.recruitingTrials.toString()}
                    change={`${stats.completedTrials} completed`}
                    icon={Activity}
                    color="bg-orange-500"
                  />
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Trial Management */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-semibold text-slate-900">Trial Management</h2>
                      <BarChart3 className="h-6 w-6 text-slate-400" />
                    </div>
                    <div className="space-y-4">
                      <Link
                        to="/dashboard/trials"
                        className="block p-4 rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-slate-900 group-hover:text-red-700">
                              View All Trials
                            </h3>
                            <p className="text-sm text-slate-600">
                              Manage and monitor clinical trial progress
                            </p>
                          </div>
                          <div className="text-2xl font-bold text-slate-400 group-hover:text-red-500">
                            {stats.totalTrials}
                          </div>
                        </div>
                      </Link>
                      <Link
                        to="/dashboard/trials/new"
                        className="block p-4 rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-slate-900 group-hover:text-red-700">
                              Create New Trial
                            </h3>
                            <p className="text-sm text-slate-600">
                              Set up a new clinical research study
                            </p>
                          </div>
                          <div className="text-2xl font-bold text-green-500">+</div>
                        </div>
                      </Link>
                    </div>
                  </div>

                  {/* Site Management */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-semibold text-slate-900">Site Management</h2>
                      <Building2 className="h-6 w-6 text-slate-400" />
                    </div>
                    <div className="space-y-4">
                      <Link
                        to="/dashboard/sites"
                        className="block p-4 rounded-lg border border-slate-200 hover:border-green-300 hover:bg-green-50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-slate-900 group-hover:text-green-700">
                              View All Sites
                            </h3>
                            <p className="text-sm text-slate-600">
                              Manage research sites and capabilities
                            </p>
                          </div>
                          <div className="text-2xl font-bold text-slate-400 group-hover:text-green-500">
                            {stats.totalSites}
                          </div>
                        </div>
                      </Link>
                      <Link
                        to="/dashboard/sites/new"
                        className="block p-4 rounded-lg border border-slate-200 hover:border-green-300 hover:bg-green-50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-slate-900 group-hover:text-green-700">
                              Add New Site
                            </h3>
                            <p className="text-sm text-slate-600">
                              Register a new research facility
                            </p>
                          </div>
                          <div className="text-2xl font-bold text-green-500">+</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
                    <Activity className="h-6 w-6 text-slate-400" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">
                          Phase III Lung Cancer Study - New patient enrolled
                        </p>
                        <p className="text-xs text-slate-600">St. James's Hospital • 2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">
                          Site monitoring visit completed
                        </p>
                        <p className="text-xs text-slate-600">Cork University Hospital • 4 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">
                          Protocol amendment approved
                        </p>
                        <p className="text-xs text-slate-600">Breast Cancer Targeted Therapy • 1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'trials' && (
              <div className="space-y-6">
                {/* Header */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">Trial Management</h2>
                    <Link
                      to="/dashboard/trials/new"
                      className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>New Trial</span>
                    </Link>
                  </div>
                </div>

                {/* Trials List */}
                {trials.length > 0 ? (
                  <div className="space-y-4">
                    {trials.map((trial) => {
                      const enrollmentProgress = (trial.currentEnrolledCount / trial.targetPatientCount) * 100;
                      const statusColor = 
                        trial.status === 'Active' ? 'bg-green-100 text-green-800' :
                        trial.status === 'Recruiting' ? 'bg-blue-100 text-blue-800' :
                        trial.status === 'Planning' ? 'bg-yellow-100 text-yellow-800' :
                        trial.status === 'Completed' ? 'bg-slate-100 text-slate-800' :
                        trial.status === 'Suspended' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800';

                      return (
                        <div key={trial.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-lg font-semibold text-slate-900">{trial.title}</h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}>
                                  {trial.status}
                                </span>
                                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                                  {trial.phase}
                                </span>
                              </div>
                              <p className="text-slate-600 text-sm mb-3 line-clamp-2">{trial.description}</p>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                  <span className="text-slate-500">Protocol:</span>
                                  <p className="font-medium text-slate-900">{trial.protocol}</p>
                                </div>
                                <div>
                                  <span className="text-slate-500">Principal Investigator:</span>
                                  <p className="font-medium text-slate-900">{trial.principalInvestigator}</p>
                                </div>
                                <div>
                                  <span className="text-slate-500">Sponsor:</span>
                                  <p className="font-medium text-slate-900">{trial.sponsor}</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Enrollment Progress */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-slate-600">Enrollment Progress</span>
                              <span className="font-medium text-slate-900">
                                {trial.currentEnrolledCount} / {trial.targetPatientCount} patients
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2">
                              <div
                                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${Math.min(enrollmentProgress, 100)}%` }}
                              ></div>
                            </div>
                            <div className="flex justify-between text-xs text-slate-500 mt-1">
                              <span>{enrollmentProgress.toFixed(1)}% enrolled</span>
                              <span>{trial.sites.length} site{trial.sites.length !== 1 ? 's' : ''}</span>
                            </div>
                          </div>

                          {/* Trial Details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                            <div>
                              <span className="text-slate-500">Start Date:</span>
                              <p className="font-medium text-slate-900">{new Date(trial.startDate).toLocaleDateString()}</p>
                            </div>
                            <div>
                              <span className="text-slate-500">Expected End:</span>
                              <p className="font-medium text-slate-900">{new Date(trial.expectedEndDate).toLocaleDateString()}</p>
                            </div>
                          </div>

                          {/* Protocol Review Status */}
                          <div className="mb-4">
                            {(() => {
                              const trialReviews = protocolReviews.filter(pr => pr.trialId === trial.id);
                              if (trialReviews.length > 0) {
                                const completedReviews = trialReviews.filter(pr => pr.status === 'Completed').length;
                                const inProgressReviews = trialReviews.filter(pr => pr.status === 'In_Progress').length;
                                
                                return (
                                  <div className="bg-slate-50 rounded-lg p-3">
                                    <h4 className="text-sm font-medium text-slate-700 mb-2">Protocol Reviews</h4>
                                    <div className="flex items-center space-x-4 text-xs">
                                      <span className="text-slate-600">
                                        Total: {trialReviews.length}
                                      </span>
                                      {completedReviews > 0 && (
                                        <span className="text-green-600">
                                          ✓ {completedReviews} completed
                                        </span>
                                      )}
                                      {inProgressReviews > 0 && (
                                        <span className="text-blue-600">
                                          ⏳ {inProgressReviews} in progress
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              }
                              return null;
                            })()}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                            <div className="flex items-center space-x-4 text-sm text-slate-500">
                              <span>Updated: {new Date(trial.updatedAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleInitiateProtocolReview(trial)}
                                className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                              >
                                Initiate Protocol Review
                              </button>
                              <Link
                                to={`/dashboard/trials/${trial.id}`}
                                className="px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50 transition-colors duration-200"
                              >
                                View Details
                              </Link>
                              <Link
                                to={`/dashboard/trials/${trial.id}/edit`}
                                className="px-3 py-1 text-sm bg-red-700 text-white rounded-md hover:bg-red-800 transition-colors duration-200"
                              >
                                Edit Trial
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                    <FileText className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No Clinical Trials</h3>
                    <p className="text-slate-600 mb-4">You haven't created any clinical trials yet.</p>
                    <Link
                      to="/dashboard/trials/new"
                      className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create First Trial
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'sites' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Site Management</h2>
                    <Link
                      to="/dashboard/sites/new"
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>New Site</span>
                    </Link>
                  </div>

                  {/* Sites List */}
                  {sites.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {sites.map((site) => {
                        const patientCapacityUsed = (site.currentPatientCount / site.maxPatientCapacity) * 100;

                        return (
                          <div key={site.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-slate-900 mb-1">{site.name}</h3>
                                <div className="flex items-center text-slate-600 mb-2">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  <span className="text-sm">{site.location}</span>
                                </div>
                                <p className="text-slate-500 text-sm line-clamp-2">{site.address}</p>
                              </div>
                              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                                site.isActive 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {site.isActive ? 'Active' : 'Inactive'}
                              </div>
                            </div>

                            {/* Patient Capacity */}
                            <div className="mb-4">
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-slate-600">Patient Capacity</span>
                                <span className="font-medium text-slate-900">
                                  {site.currentPatientCount} / {site.maxPatientCapacity} patients
                                </span>
                              </div>
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all duration-300 ${
                                    patientCapacityUsed > 80 
                                      ? 'bg-red-500' 
                                      : patientCapacityUsed > 60 
                                        ? 'bg-yellow-500' 
                                        : 'bg-green-500'
                                  }`}
                                  style={{ width: `${Math.min(patientCapacityUsed, 100)}%` }}
                                ></div>
                              </div>
                              <div className="text-xs text-slate-500 mt-1">
                                {patientCapacityUsed.toFixed(1)}% capacity used
                              </div>
                            </div>

                            {/* Contact Information */}
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-slate-700 mb-2">Contact Information</h4>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center text-slate-600">
                                  <User className="h-3 w-3 mr-2" />
                                  <span>{site.contactPerson}</span>
                                </div>
                                <div className="flex items-center text-slate-600">
                                  <Mail className="h-3 w-3 mr-2" />
                                  <span>{site.contactEmail}</span>
                                </div>
                                <div className="flex items-center text-slate-600">
                                  <Phone className="h-3 w-3 mr-2" />
                                  <span>{site.contactPhone}</span>
                                </div>
                              </div>
                            </div>

                            {/* Capabilities */}
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-slate-700 mb-2">Research Capabilities</h4>
                              <div className="flex flex-wrap gap-1">
                                {site.capabilities.slice(0, 3).map((capability, index) => (
                                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                    {capability}
                                  </span>
                                ))}
                                {site.capabilities.length > 3 && (
                                  <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded">
                                    +{site.capabilities.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Certifications */}
                            <div className="mb-6">
                              <h4 className="text-sm font-medium text-slate-700 mb-2">Certifications</h4>
                              <div className="flex flex-wrap gap-1">
                                {site.certifications.slice(0, 2).map((cert, index) => (
                                  <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                                    {cert}
                                  </span>
                                ))}
                                {site.certifications.length > 2 && (
                                  <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded">
                                    +{site.certifications.length - 2} more
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-3 pt-4 border-t border-slate-100">
                              <button className="flex-1 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium">
                                View Details
                              </button>
                              <button className="flex-1 px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors text-sm font-medium">
                                Edit Site
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-900 mb-2">No sites yet</h3>
                      <p className="text-slate-600 mb-6">Get started by creating your first research site.</p>
                      <Link
                        to="/dashboard/sites/new"
                        className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create First Site
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'investigators' && (
              <div className="space-y-6">
                {/* Header with Add Investigator button */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Investigator Management</h2>
                    <button 
                      onClick={handleAddInvestigator}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Investigator</span>
                    </button>
                  </div>

                  {/* Investigators Grid */}
                  {investigators.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {investigators.map((investigator) => {
                        const activeCertifications = investigator.certifications.filter(cert => cert.status === 'Active').length;
                        const completedTraining = investigator.training.filter(training => training.status === 'Completed').length;
                        const pendingTraining = investigator.training.filter(training => training.status === 'Pending').length;
                        const affiliatedSiteNames = investigator.affiliatedSites
                          .map(siteId => sites.find(site => site.id === siteId)?.name)
                          .filter(Boolean);

                        return (
                          <div key={investigator.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow h-full flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">
                                  {investigator.title} {investigator.firstName} {investigator.lastName}
                                </h3>
                                <p className="text-slate-600 text-sm truncate">{investigator.email}</p>
                                <p className="text-slate-500 text-sm truncate">License: {investigator.medicalLicenseNumber}</p>
                              </div>
                              <div className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ml-2 ${
                                investigator.isActive 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {investigator.isActive ? 'Active' : 'Inactive'}
                              </div>
                            </div>

                            {/* Specializations */}
                            <div className="mb-4">
                              <p className="text-sm font-medium text-slate-700 mb-2">Specializations</p>
                              <div className="flex flex-wrap gap-1 min-h-[32px]">
                                {investigator.specializations.slice(0, 2).map((spec, index) => (
                                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                    {spec}
                                  </span>
                                ))}
                                {investigator.specializations.length > 2 && (
                                  <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded">
                                    +{investigator.specializations.length - 2} more
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div className="text-center">
                                <div className="text-lg font-semibold text-slate-900">{activeCertifications}</div>
                                <div className="text-xs text-slate-600">Active Certs</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-semibold text-slate-900">{completedTraining}</div>
                                <div className="text-xs text-slate-600">Training Done</div>
                              </div>
                            </div>

                            {/* Training Status - Fixed Height Section */}
                            <div className="mb-4 min-h-[28px]">
                              {pendingTraining > 0 ? (
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <AlertCircle className="h-4 w-4 text-orange-500" />
                                    <span className="text-sm text-orange-600">
                                      {pendingTraining} pending training{pendingTraining !== 1 ? 's' : ''}
                                    </span>
                                  </div>
                                  <button
                                    onClick={() => handleSendTraining(investigator)}
                                    className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded hover:bg-orange-200 transition-colors"
                                  >
                                    Send Training
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm text-green-600">All training up to date</span>
                                </div>
                              )}
                            </div>

                            {/* Affiliated Sites - Fixed Height Section */}
                            <div className="mb-4 min-h-[40px] flex-1">
                              {affiliatedSiteNames.length > 0 ? (
                                <div>
                                  <p className="text-sm font-medium text-slate-700 mb-1">Affiliated Sites</p>
                                  <p className="text-sm text-slate-600 line-clamp-2">
                                    {affiliatedSiteNames.slice(0, 2).join(', ')}
                                    {affiliatedSiteNames.length > 2 && ` (+${affiliatedSiteNames.length - 2} more)`}
                                  </p>
                                </div>
                              ) : (
                                <div>
                                  <p className="text-sm font-medium text-slate-700 mb-1">Affiliated Sites</p>
                                  <p className="text-sm text-slate-500">No sites associated</p>
                                </div>
                              )}
                            </div>

                            {/* Action Buttons - Always at bottom */}
                            <div className="flex space-x-2 mt-auto">
                              <button 
                                onClick={() => handleViewDetails(investigator)}
                                className="flex-1 px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                              >
                                View Details
                              </button>
                              <button 
                                onClick={() => handleAssociateSite(investigator)}
                                className="px-3 py-2 bg-slate-100 text-slate-700 text-sm rounded-lg hover:bg-slate-200 transition-colors"
                              >
                                Associate Site
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <UserCog className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-600 mb-4">No investigators found</p>
                      <button 
                        onClick={handleAddInvestigator}
                        className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        Add First Investigator
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'protocol-reviews' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Protocol Reviews Management</h2>
                  </div>

                  {protocolReviews.length > 0 ? (
                    <div className="space-y-4">
                      {protocolReviews.map((review) => {
                        const dueDate = review.dueDate ? new Date(review.dueDate) : null;
                        const isOverdue = dueDate && dueDate < new Date();
                        const completedResponses = review.responses.filter(r => r.status === 'Completed').length;
                        const totalResponses = review.assignedProfessionals.length;
                        const progressPercentage = totalResponses > 0 ? (completedResponses / totalResponses) * 100 : 0;

                        return (
                          <div key={review.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h3 className="text-lg font-semibold text-slate-900">{review.title}</h3>
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    review.status === 'Completed' 
                                      ? 'bg-green-100 text-green-800'
                                      : review.status === 'In_Progress'
                                        ? 'bg-blue-100 text-blue-800'
                                        : review.status === 'Sent'
                                          ? 'bg-yellow-100 text-yellow-800'
                                          : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {review.status.replace('_', ' ')}
                                  </span>
                                </div>
                                <p className="text-slate-600 text-sm mb-3 line-clamp-2">{review.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                  <div>
                                    <span className="text-slate-500">Trial:</span>
                                    <p className="font-medium text-slate-900">{review.trialTitle}</p>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Protocol:</span>
                                    <p className="font-medium text-slate-900">{review.protocol}</p>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Questions:</span>
                                    <p className="font-medium text-slate-900">{review.questions.length} questions</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Progress Section */}
                            <div className="mb-4">
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-slate-600">Response Progress</span>
                                <span className="font-medium text-slate-900">
                                  {completedResponses} / {totalResponses} completed
                                </span>
                              </div>
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div
                                  className="bg-green-600 h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${progressPercentage}%` }}
                                ></div>
                              </div>
                              <div className="text-xs text-slate-500 mt-1">
                                {progressPercentage.toFixed(1)}% response rate
                              </div>
                            </div>

                            {/* Due Date and Created Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                              {dueDate && (
                                <div>
                                  <span className="text-slate-500">Due Date:</span>
                                  <p className={`font-medium ${isOverdue ? 'text-red-600' : 'text-slate-900'}`}>
                                    {dueDate.toLocaleDateString()}
                                    {isOverdue && ' (Overdue)'}
                                  </p>
                                </div>
                              )}
                              <div>
                                <span className="text-slate-500">Created:</span>
                                <p className="font-medium text-slate-900">{new Date(review.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>

                            {/* Assigned Professionals */}
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-slate-700 mb-2">Assigned Professionals:</h4>
                              <div className="flex flex-wrap gap-2">
                                {review.assignedProfessionals.map(profId => {
                                  const investigator = investigators.find(inv => inv.id === profId);
                                  const response = review.responses.find(r => r.professionalId === profId);
                                  
                                  if (investigator) {
                                    return (
                                      <span 
                                        key={profId} 
                                        className={`px-2 py-1 text-xs rounded-full ${
                                          response?.status === 'Completed'
                                            ? 'bg-green-100 text-green-800'
                                            : response?.status === 'In_Progress'
                                              ? 'bg-blue-100 text-blue-800'
                                              : 'bg-gray-100 text-gray-800'
                                        }`}
                                      >
                                        {investigator.firstName} {investigator.lastName}
                                        {response?.status === 'Completed' && ' ✓'}
                                        {response?.status === 'In_Progress' && ' ⏳'}
                                      </span>
                                    );
                                  }
                                  return null;
                                })}
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                              <div className="flex items-center space-x-4 text-sm text-slate-500">
                                <span>Updated: {new Date(review.createdAt).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <button 
                                  onClick={() => handleViewProtocolReviewDetails(review)}
                                  className="px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50 transition-colors duration-200"
                                >
                                  View Details
                                </button>
                                <button 
                                  onClick={() => handleViewProtocolReviewResponses(review)}
                                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                                >
                                  View Responses
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <BookOpen className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-900 mb-2">No Protocol Reviews</h3>
                      <p className="text-slate-600 mb-6">You haven't created any protocol reviews yet.</p>
                      <button 
                        onClick={() => setActiveTab('trials')}
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Go to Trials to Create Review
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Analytics & Reports</h2>
                <div className="text-center py-12">
                  <TrendingUp className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">Advanced analytics coming soon</p>
                  <p className="text-sm text-slate-500">Comprehensive reporting and data visualization tools will be available in future updates.</p>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-6">User Management</h2>
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">User management coming soon</p>
                  <p className="text-sm text-slate-500">Role-based user management and permissions will be available in future updates.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Associate Site Modal */}
      {showAssociateModal && selectedInvestigator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Associate Site with Investigator
              </h3>
              <button
                onClick={() => setShowAssociateModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-2">Investigator</p>
              <p className="text-slate-900 font-medium">
                {selectedInvestigator.title} {selectedInvestigator.firstName} {selectedInvestigator.lastName}
              </p>
            </div>

            <div className="mb-4">
              <label htmlFor="site-select" className="block text-sm font-medium text-slate-700 mb-2">
                Select Site
              </label>
              <select
                id="site-select"
                value={selectedSiteId}
                onChange={(e) => setSelectedSiteId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Choose a site...</option>
                {sites
                  .filter(site => !selectedInvestigator.affiliatedSites.includes(site.id))
                  .map(site => (
                    <option key={site.id} value={site.id}>
                      {site.name} - {site.location}
                    </option>
                  ))
                }
              </select>
            </div>

            <div className="mb-6">
              <label htmlFor="role-select" className="block text-sm font-medium text-slate-700 mb-2">
                Role at Site
              </label>
              <select
                id="role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="Principal_Investigator">Principal Investigator</option>
                <option value="Sub_Investigator">Sub-Investigator</option>
                <option value="Study_Coordinator">Study Coordinator</option>
              </select>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowAssociateModal(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssociation}
                disabled={!selectedSiteId}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
              >
                Associate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && selectedInvestigator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Investigator Details
              </h3>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-6">
                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-slate-900 mb-4">Basic Information</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-slate-700">Name</p>
                      <p className="text-slate-900">
                        {selectedInvestigator.title} {selectedInvestigator.firstName} {selectedInvestigator.lastName}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-slate-400" />
                      <p className="text-slate-900">{selectedInvestigator.email}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-slate-400" />
                      <p className="text-slate-900">{selectedInvestigator.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Medical License</p>
                      <p className="text-slate-900">{selectedInvestigator.medicalLicenseNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Experience</p>
                      <p className="text-slate-900">{selectedInvestigator.experience}</p>
                    </div>
                    <div className={`inline-flex px-2 py-1 rounded-full text-sm font-medium ${
                      selectedInvestigator.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedInvestigator.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </div>

                {/* Specializations */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-slate-900 mb-4">Specializations</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedInvestigator.specializations.map((spec, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Affiliated Sites */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-slate-900 mb-4">Affiliated Sites</h4>
                  <div className="space-y-2">
                    {selectedInvestigator.affiliatedSites.length > 0 ? (
                      selectedInvestigator.affiliatedSites.map(siteId => {
                        const site = sites.find(s => s.id === siteId);
                        return site ? (
                          <div key={siteId} className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-slate-400" />
                            <span className="text-slate-900">{site.name}</span>
                            <span className="text-slate-500 text-sm">({site.location})</span>
                          </div>
                        ) : null;
                      })
                    ) : (
                      <p className="text-slate-500 text-sm">No sites associated</p>
                    )}
                  </div>
                </div>

                {selectedInvestigator.notes && (
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h4 className="text-lg font-medium text-slate-900 mb-2">Notes</h4>
                    <p className="text-slate-700">{selectedInvestigator.notes}</p>
                  </div>
                )}
              </div>

              {/* Certifications and Training */}
              <div className="space-y-6">
                {/* Certifications */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Award className="h-5 w-5 text-slate-600" />
                    <h4 className="text-lg font-medium text-slate-900">Certifications</h4>
                  </div>
                  <div className="space-y-3">
                    {selectedInvestigator.certifications.length > 0 ? (
                      selectedInvestigator.certifications.map((cert) => (
                        <div key={cert.id} className="border border-slate-200 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-slate-900">{cert.name}</h5>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              cert.status === 'Active' 
                                ? 'bg-green-100 text-green-800'
                                : cert.status === 'Expired' 
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {cert.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-1">{cert.issuingOrganization}</p>
                          <p className="text-sm text-slate-500">
                            Issued: {new Date(cert.issueDate).toLocaleDateString()}
                          </p>
                          {cert.expiryDate && (
                            <p className="text-sm text-slate-500">
                              Expires: {new Date(cert.expiryDate).toLocaleDateString()}
                            </p>
                          )}
                          <p className="text-sm text-slate-500">Cert #: {cert.certificateNumber}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-500 text-sm">No certifications recorded</p>
                    )}
                  </div>
                </div>

                {/* Training */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-slate-600" />
                      <h4 className="text-lg font-medium text-slate-900">Training</h4>
                    </div>
                    <button
                      onClick={() => handleSendTraining(selectedInvestigator)}
                      className="px-3 py-1.5 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-1"
                    >
                      <Send className="h-3 w-3" />
                      <span>Send Training Request</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    {selectedInvestigator.training.length > 0 ? (
                      selectedInvestigator.training.map((training) => (
                        <div key={training.id} className="border border-slate-200 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-slate-900">{training.courseName}</h5>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                training.status === 'Completed' 
                                  ? 'bg-green-100 text-green-800'
                                  : training.status === 'Pending' 
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : training.status === 'In_Progress'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-red-100 text-red-800'
                              }`}>
                                {training.status.replace('_', ' ')}
                              </span>
                              {training.status === 'Pending' && (
                                <button
                                  onClick={() => handleSendTraining(selectedInvestigator, training)}
                                  className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded hover:bg-orange-200 transition-colors"
                                  title="Send formal training request for this pending training"
                                >
                                  Send Request
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 mb-1">
                            Type: {training.trainingType.replace('_', ' ')}
                          </p>
                          <p className="text-sm text-slate-600 mb-1">Provider: {training.provider}</p>
                          {training.completionDate && (
                            <p className="text-sm text-slate-500">
                              Completed: {new Date(training.completionDate).toLocaleDateString()}
                            </p>
                          )}
                          {training.expiryDate && (
                            <p className="text-sm text-slate-500">
                              Expires: {new Date(training.expiryDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-500 text-sm">No training recorded</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-slate-200">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                Edit Investigator
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Investigator Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Add New Investigator
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleConfirmAdd(); }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
                  <select
                    value={newInvestigator.title}
                    onChange={(e) => setNewInvestigator(prev => ({...prev, title: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Dr.">Dr.</option>
                    <option value="Prof.">Prof.</option>
                    <option value="Mr.">Mr.</option>
                    <option value="Ms.">Ms.</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    required
                    value={newInvestigator.firstName}
                    onChange={(e) => setNewInvestigator(prev => ({...prev, firstName: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  required
                  value={newInvestigator.lastName}
                  onChange={(e) => setNewInvestigator(prev => ({...prev, lastName: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={newInvestigator.email}
                    onChange={(e) => setNewInvestigator(prev => ({...prev, email: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={newInvestigator.phone}
                    onChange={(e) => setNewInvestigator(prev => ({...prev, phone: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Medical License Number *</label>
                <input
                  type="text"
                  required
                  value={newInvestigator.medicalLicenseNumber}
                  onChange={(e) => setNewInvestigator(prev => ({...prev, medicalLicenseNumber: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Experience</label>
                <input
                  type="text"
                  placeholder="e.g., 10 years"
                  value={newInvestigator.experience}
                  onChange={(e) => setNewInvestigator(prev => ({...prev, experience: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Specializations</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['Medical Oncology', 'Surgical Oncology', 'Radiation Oncology', 'Hematology', 'Lung Cancer', 'Breast Cancer', 'Colorectal Cancer', 'Immunotherapy', 'Targeted Therapy', 'Cell Therapy', 'Phase I Trials', 'Phase II Trials', 'Phase III Trials'].map(spec => (
                    <label key={spec} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={newInvestigator.specializations.includes(spec)}
                        onChange={(e) => handleSpecializationChange(spec, e.target.checked)}
                        className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm text-slate-700">{spec}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
                <textarea
                  rows={3}
                  value={newInvestigator.notes}
                  onChange={(e) => setNewInvestigator(prev => ({...prev, notes: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Additional notes about the investigator..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newInvestigator.firstName || !newInvestigator.lastName || !newInvestigator.email}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                >
                  Add Investigator
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Send Training Modal */}
      {showTrainingModal && selectedInvestigator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Send Training Request
              </h3>
              <button
                onClick={() => setShowTrainingModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-2">Send training to:</p>
              <p className="text-slate-900 font-medium">
                {selectedInvestigator.title} {selectedInvestigator.firstName} {selectedInvestigator.lastName}
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleConfirmTrainingRequest(); }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Course Name *</label>
                  <input
                    type="text"
                    required
                    value={trainingRequest.courseName}
                    onChange={(e) => setTrainingRequest(prev => ({...prev, courseName: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="e.g., GCP Refresher Training"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Training Type</label>
                  <select
                    value={trainingRequest.trainingType}
                    onChange={(e) => setTrainingRequest(prev => ({...prev, trainingType: e.target.value as any}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="GCP">Good Clinical Practice (GCP)</option>
                    <option value="Protocol_Specific">Protocol Specific</option>
                    <option value="Safety">Safety Training</option>
                    <option value="Regulatory">Regulatory</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={trainingRequest.description}
                  onChange={(e) => setTrainingRequest(prev => ({...prev, description: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Provide a detailed description of the training content and objectives..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Video className="h-4 w-4 inline mr-2" />
                    Training Video URL
                  </label>
                  <input
                    type="url"
                    value={trainingRequest.videoUrl}
                    onChange={(e) => setTrainingRequest(prev => ({...prev, videoUrl: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="https://example.com/training-video.mp4"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    value={trainingRequest.dueDate}
                    onChange={(e) => setTrainingRequest(prev => ({...prev, dueDate: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Passing Score ({trainingRequest.passingScore}%)
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="5"
                  value={trainingRequest.passingScore}
                  onChange={(e) => setTrainingRequest(prev => ({...prev, passingScore: parseInt(e.target.value)}))}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-slate-500 mt-1">
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Assessment Questions */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-slate-900">Assessment Questions</h4>
                  <button
                    type="button"
                    onClick={addAssessmentQuestion}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    Add Question
                  </button>
                </div>

                {trainingRequest.assessmentQuestions.map((question, qIndex) => (
                  <div key={qIndex} className="border border-slate-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium text-slate-800">Question {qIndex + 1}</h5>
                      {trainingRequest.assessmentQuestions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeAssessmentQuestion(qIndex)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Question</label>
                        <input
                          type="text"
                          value={question.question}
                          onChange={(e) => updateAssessmentQuestion(qIndex, 'question', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Enter your question..."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Options</label>
                        {question.options.map((option, oIndex) => (
                          <div key={oIndex} className="flex items-center space-x-2 mb-2">
                            <input
                              type="radio"
                              name={`correct-${qIndex}`}
                              checked={question.correctAnswer === oIndex}
                              onChange={() => updateAssessmentQuestion(qIndex, 'correctAnswer', oIndex)}
                              className="text-green-600 focus:ring-green-500"
                            />
                            <input
                              type="text"
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...question.options];
                                newOptions[oIndex] = e.target.value;
                                updateAssessmentQuestion(qIndex, 'options', newOptions);
                              }}
                              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                              placeholder={`Option ${oIndex + 1}`}
                            />
                          </div>
                        ))}
                        <p className="text-xs text-slate-500 mt-1">Select the correct answer with the radio button</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Explanation (Optional)</label>
                        <textarea
                          rows={2}
                          value={question.explanation}
                          onChange={(e) => updateAssessmentQuestion(qIndex, 'explanation', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Explain why this is the correct answer..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Additional Notes</label>
                <textarea
                  rows={2}
                  value={trainingRequest.notes}
                  onChange={(e) => setTrainingRequest(prev => ({...prev, notes: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Any additional instructions or notes for the investigator..."
                />
              </div>

              <div className="flex space-x-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowTrainingModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!trainingRequest.courseName || !trainingRequest.description}
                  className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Training Request</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Protocol Review Modal */}
      {showProtocolReviewModal && selectedTrial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Initiate Protocol Review
              </h3>
              <button
                onClick={() => setShowProtocolReviewModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-2">Trial:</p>
              <p className="text-slate-900 font-medium">{selectedTrial.title}</p>
              <p className="text-slate-600 text-sm">Protocol: {selectedTrial.protocol}</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleConfirmProtocolReview(); }} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Review Title *</label>
                <input
                  type="text"
                  required
                  value={protocolReviewRequest.title}
                  onChange={(e) => setProtocolReviewRequest(prev => ({...prev, title: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Protocol Review for Phase III Study"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={protocolReviewRequest.description}
                  onChange={(e) => setProtocolReviewRequest(prev => ({...prev, description: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Provide details about what needs to be reviewed..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Due Date</label>
                <input
                  type="date"
                  value={protocolReviewRequest.dueDate}
                  onChange={(e) => setProtocolReviewRequest(prev => ({...prev, dueDate: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Assign Professionals */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Assign to Professionals</label>
                <div className="max-h-40 overflow-y-auto border border-slate-300 rounded-lg p-3">
                  {investigators.map(investigator => {
                    const trialProfessionals = selectedTrial.sites.flatMap(siteId => 
                      investigatorSiteAssociations
                        .filter(isa => isa.siteId === siteId && isa.trials.includes(selectedTrial.id))
                        .map(isa => isa.investigatorId)
                    );
                    
                    const isRelevant = trialProfessionals.includes(investigator.id);
                    
                    return (
                      <label key={investigator.id} className={`flex items-center space-x-2 p-2 rounded ${isRelevant ? 'bg-blue-50' : ''}`}>
                        <input
                          type="checkbox"
                          checked={protocolReviewRequest.assignedProfessionals.includes(investigator.id)}
                          onChange={(e) => handleProfessionalSelectionChange(investigator.id, e.target.checked)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <span className="text-sm font-medium text-slate-700">
                            {investigator.title} {investigator.firstName} {investigator.lastName}
                          </span>
                          {isRelevant && <span className="ml-2 text-xs text-blue-600">(Assigned to this trial)</span>}
                          <p className="text-xs text-slate-500">{investigator.email}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Review Questions */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-slate-900">Review Questions</h4>
                  <button
                    type="button"
                    onClick={addProtocolReviewQuestion}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    Add Question
                  </button>
                </div>

                {protocolReviewRequest.questions.map((question, qIndex) => (
                  <div key={qIndex} className="border border-slate-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium text-slate-800">Question {qIndex + 1}</h5>
                      {protocolReviewRequest.questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeProtocolReviewQuestion(qIndex)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Question</label>
                        <input
                          type="text"
                          value={question.question}
                          onChange={(e) => updateProtocolReviewQuestion(qIndex, 'question', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter your question..."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Options</label>
                        {question.options.map((option, oIndex) => (
                          <div key={oIndex} className="mb-2">
                            <input
                              type="text"
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...question.options];
                                newOptions[oIndex] = e.target.value;
                                updateProtocolReviewQuestion(qIndex, 'options', newOptions);
                              }}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={`Option ${oIndex + 1}`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowProtocolReviewModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!protocolReviewRequest.title || !protocolReviewRequest.description || protocolReviewRequest.assignedProfessionals.length === 0}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Protocol Review</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Protocol Review Details Modal */}
      {showProtocolReviewDetailsModal && selectedProtocolReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Protocol Review Details
              </h3>
              <button
                onClick={() => setShowProtocolReviewDetailsModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Basic Information */}
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="text-lg font-medium text-slate-900 mb-4">Review Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Title</p>
                    <p className="text-slate-900">{selectedProtocolReview.title}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Protocol</p>
                    <p className="text-slate-900">{selectedProtocolReview.protocol}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Trial</p>
                    <p className="text-slate-900">{selectedProtocolReview.trialTitle}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Status</p>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      selectedProtocolReview.status === 'Completed' 
                        ? 'bg-green-100 text-green-800'
                        : selectedProtocolReview.status === 'In_Progress'
                          ? 'bg-blue-100 text-blue-800'
                          : selectedProtocolReview.status === 'Sent'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedProtocolReview.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Created</p>
                    <p className="text-slate-900">{new Date(selectedProtocolReview.createdAt).toLocaleDateString()}</p>
                  </div>
                  {selectedProtocolReview.dueDate && (
                    <div>
                      <p className="text-sm font-medium text-slate-700">Due Date</p>
                      <p className="text-slate-900">{new Date(selectedProtocolReview.dueDate).toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-lg font-medium text-slate-900 mb-3">Description</h4>
                <p className="text-slate-700 bg-slate-50 rounded-lg p-4">{selectedProtocolReview.description}</p>
              </div>

              {/* Assigned Professionals */}
              <div>
                <h4 className="text-lg font-medium text-slate-900 mb-3">Assigned Professionals</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProtocolReview.assignedProfessionals.map(profId => {
                    const investigator = investigators.find(inv => inv.id === profId);
                    const response = selectedProtocolReview.responses.find(r => r.professionalId === profId);
                    
                    if (investigator) {
                      return (
                        <div key={profId} className="border border-slate-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-slate-900">
                              {investigator.title} {investigator.firstName} {investigator.lastName}
                            </h5>
                            <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                              response?.status === 'Completed'
                                ? 'bg-green-100 text-green-800'
                                : response?.status === 'In_Progress'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-800'
                            }`}>
                              {response?.status || 'Pending'}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600">{investigator.email}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {investigator.specializations.slice(0, 2).map((spec, index) => (
                              <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                                {spec}
                              </span>
                            ))}
                          </div>
                          {response?.completedAt && (
                            <p className="text-xs text-slate-500 mt-2">
                              Completed: {new Date(response.completedAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>

              {/* Questions */}
              <div>
                <h4 className="text-lg font-medium text-slate-900 mb-3">Review Questions</h4>
                <div className="space-y-4">
                  {selectedProtocolReview.questions.map((question, index) => (
                    <div key={question.id} className="border border-slate-200 rounded-lg p-4">
                      <h5 className="font-medium text-slate-900 mb-3">
                        Question {index + 1}
                      </h5>
                      <p className="text-slate-700 mb-3">{question.question}</p>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-slate-700">Options:</p>
                        {question.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center space-x-2">
                            <span className="text-sm text-slate-500 w-6">{String.fromCharCode(65 + optIndex)}.</span>
                            <span className="text-sm text-slate-700">{option}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-200">
                <button
                  onClick={() => setShowProtocolReviewDetailsModal(false)}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Protocol Review Responses Modal */}
      {showProtocolReviewResponsesModal && selectedProtocolReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Protocol Review Responses
                </h3>
                <p className="text-sm text-slate-600">{selectedProtocolReview.title}</p>
              </div>
              <button
                onClick={() => setShowProtocolReviewResponsesModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Summary */}
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="text-lg font-medium text-slate-900 mb-3">Response Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900">{selectedProtocolReview.assignedProfessionals.length}</div>
                    <div className="text-sm text-slate-600">Total Assigned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {selectedProtocolReview.responses.filter(r => r.status === 'Completed').length}
                    </div>
                    <div className="text-sm text-slate-600">Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {selectedProtocolReview.responses.filter(r => r.status === 'In_Progress').length}
                    </div>
                    <div className="text-sm text-slate-600">In Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-600">
                      {selectedProtocolReview.assignedProfessionals.length - selectedProtocolReview.responses.length}
                    </div>
                    <div className="text-sm text-slate-600">Pending</div>
                  </div>
                </div>
              </div>

              {/* Individual Responses */}
              <div>
                <h4 className="text-lg font-medium text-slate-900 mb-3">Individual Responses</h4>
                <div className="space-y-4">
                  {selectedProtocolReview.assignedProfessionals.map(profId => {
                    const investigator = investigators.find(inv => inv.id === profId);
                    const response = selectedProtocolReview.responses.find(r => r.professionalId === profId);
                    
                    if (!investigator) return null;

                    return (
                      <div key={profId} className="border border-slate-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h5 className="font-semibold text-slate-900">
                              {investigator.title} {investigator.firstName} {investigator.lastName}
                            </h5>
                            <p className="text-sm text-slate-600">{investigator.email}</p>
                          </div>
                          <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                            response?.status === 'Completed'
                              ? 'bg-green-100 text-green-800'
                              : response?.status === 'In_Progress'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-gray-100 text-gray-800'
                          }`}>
                            {response?.status || 'Pending'}
                          </span>
                        </div>

                        {response && response.status === 'Completed' ? (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              {response.startedAt && (
                                <div>
                                  <span className="text-slate-500">Started:</span>
                                  <p className="font-medium text-slate-900">
                                    {new Date(response.startedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              )}
                              {response.completedAt && (
                                <div>
                                  <span className="text-slate-500">Completed:</span>
                                  <p className="font-medium text-slate-900">
                                    {new Date(response.completedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* Answers */}
                            <div>
                              <h6 className="font-medium text-slate-700 mb-3">Answers</h6>
                              <div className="space-y-3">
                                {response.answers.map((answer, answerIndex) => {
                                  const question = selectedProtocolReview.questions.find(q => q.id === answer.questionId);
                                  if (!question) return null;

                                  return (
                                    <div key={answer.questionId} className="bg-slate-50 rounded-lg p-3">
                                      <p className="text-sm font-medium text-slate-800 mb-2">
                                        Q{answerIndex + 1}: {question.question}
                                      </p>
                                      <p className="text-sm text-slate-700 mb-2">
                                        <span className="font-medium">Answer:</span> {question.options[answer.selectedOption]}
                                      </p>
                                      {answer.notes && (
                                        <p className="text-sm text-slate-600">
                                          <span className="font-medium">Notes:</span> {answer.notes}
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* General Notes */}
                            {response.notes && (
                              <div>
                                <h6 className="font-medium text-slate-700 mb-2">General Comments</h6>
                                <div className="bg-slate-50 rounded-lg p-3">
                                  <p className="text-sm text-slate-700">{response.notes}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        ) : response && response.status === 'In_Progress' ? (
                          <div className="text-sm text-slate-600">
                            <p>Review started on {response.startedAt ? new Date(response.startedAt).toLocaleDateString() : 'N/A'}</p>
                            <p className="mt-2">Current progress: {response.answers.length} of {selectedProtocolReview.questions.length} questions answered</p>
                          </div>
                        ) : (
                          <div className="text-sm text-slate-500">
                            <p>No response submitted yet</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-200">
                <button
                  onClick={() => setShowProtocolReviewResponsesModal(false)}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PMPortalPage;