import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Edit3, 
  Calendar, 
  Users, 
  MapPin, 
  User, 
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  Building2,
  DollarSign,
  Activity
} from 'lucide-react';
import { Trial } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';
import TrialSiteAssociation from '../components/TrialSiteAssociation';

interface TrialDetailViewPageProps {
  trialId: string;
}

const TrialDetailViewPage: React.FC<TrialDetailViewPageProps> = ({ trialId }) => {
  const [trial, setTrial] = useState<Trial | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTrial();
  }, [trialId]);

  const loadTrial = async () => {
    try {
      const data = await dashboardService.getTrial(trialId);
      if (data) {
        setTrial(data);
      } else {
        setError('Trial not found');
      }
    } catch (error) {
      console.error('Error loading trial:', error);
      setError('Failed to load trial');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: Trial['status']) => {
    switch (status) {
      case 'Planning':
        return 'bg-gray-100 text-gray-800';
      case 'Recruiting':
        return 'bg-blue-100 text-blue-800';
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Suspended':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-purple-100 text-purple-800';
      case 'Terminated':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPhaseColor = (phase: Trial['phase']) => {
    switch (phase) {
      case 'Phase I':
        return 'bg-indigo-100 text-indigo-800';
      case 'Phase II':
        return 'bg-blue-100 text-blue-800';
      case 'Phase III':
        return 'bg-green-100 text-green-800';
      case 'Phase IV':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (error || !trial) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">Error</h2>
          <p className="text-slate-600 mb-4">{error}</p>
          <a
            href="/dashboard/trials"
            className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Trials
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <a
                  href="/dashboard/trials"
                  className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mr-4"
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Trials
                </a>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">{trial.title}</h1>
                  <div className="flex items-center mt-2 space-x-4">
                    <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${getPhaseColor(trial.phase)}`}>
                      {trial.phase}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${getStatusColor(trial.status)}`}>
                      {trial.status}
                    </span>
                    <span className="text-sm text-slate-600">{trial.protocol}</span>
                  </div>
                </div>
              </div>
              <a
                href={`/dashboard/trials/${trial.id}/edit`}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Trial
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trial Image and Description */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
              {trial.image && (
                <div className="h-64 bg-gray-200">
                  <img
                    src={trial.image}
                    alt={trial.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">About This Trial</h2>
                <p className="text-slate-700 leading-relaxed mb-6">{trial.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Cancer Type</h3>
                    <p className="text-slate-700">{trial.cancerType}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Study Design</h3>
                    <p className="text-slate-700">{trial.studyDesign}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Sponsor</h3>
                    <p className="text-slate-700">{trial.sponsor}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Principal Investigator</h3>
                    <p className="text-slate-700">{trial.principalInvestigator}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Endpoints */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Study Endpoints</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-slate-900 mb-2">Primary Endpoint</h3>
                  <p className="text-slate-700">{trial.primaryEndpoint}</p>
                </div>
                {trial.secondaryEndpoints.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Secondary Endpoints</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {trial.secondaryEndpoints.map((endpoint, index) => (
                        <li key={index} className="text-slate-700">{endpoint}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Eligibility Criteria</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-green-900 mb-3 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    Inclusion Criteria
                  </h3>
                  <ul className="space-y-2">
                    {trial.inclusionCriteria.map((criterion, index) => (
                      <li key={index} className="text-sm text-slate-700 flex items-start">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {criterion}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-red-900 mb-3 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-2 text-red-600" />
                    Exclusion Criteria
                  </h3>
                  <ul className="space-y-2">
                    {trial.exclusionCriteria.map((criterion, index) => (
                      <li key={index} className="text-sm text-slate-700 flex items-start">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {criterion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Site Associations */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <TrialSiteAssociation trial={trial} onUpdate={loadTrial} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Key Information */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Key Information</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-slate-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Start Date</p>
                    <p className="text-sm text-slate-600">{trial.startDate.toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-slate-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Expected End</p>
                    <p className="text-sm text-slate-600">{trial.expectedEndDate.toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Activity className="h-5 w-5 text-slate-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Duration</p>
                    <p className="text-sm text-slate-600">{trial.estimatedDuration}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Building2 className="h-5 w-5 text-slate-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Sites</p>
                    <p className="text-sm text-slate-600">{trial.sites.length} research sites</p>
                  </div>
                </div>
                {trial.budget && (
                  <div className="flex items-center">
                    <DollarSign className="h-5 w-5 text-slate-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Budget</p>
                      <p className="text-sm text-slate-600">€{trial.budget.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Enrollment Progress */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Enrollment Progress</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-slate-400 mr-2" />
                    <span className="text-sm font-medium text-slate-900">Current Enrollment</span>
                  </div>
                  <span className="text-lg font-bold text-slate-900">
                    {trial.currentEnrolledCount}/{trial.targetPatientCount}
                  </span>
                </div>
                
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className="bg-red-600 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min((trial.currentEnrolledCount / trial.targetPatientCount) * 100, 100)}%`
                    }}
                  ></div>
                </div>
                
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">
                    {((trial.currentEnrolledCount / trial.targetPatientCount) * 100).toFixed(1)}%
                  </p>
                  <p className="text-sm text-slate-600">enrollment complete</p>
                </div>
              </div>
            </div>

            {/* Documents */}
            {trial.documents.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Documents
                </h2>
                <div className="space-y-3">
                  {trial.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-600">{doc.type}</p>
                      </div>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Last Updated */}
            <div className="bg-slate-50 rounded-lg p-4 text-center">
              <p className="text-xs text-slate-500">
                Last updated: {trial.updatedAt.toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrialDetailViewPage;