import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Eye, 
  Trash2, 
  Users,
  Clock,
  MapPin,
  Activity
} from 'lucide-react';
import { Trial, DashboardFilters, SortConfig } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

const TrialsListPage: React.FC = () => {
  const [trials, setTrials] = useState<Trial[]>([]);
  const [filteredTrials, setFilteredTrials] = useState<Trial[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<DashboardFilters>({});
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: 'title', direction: 'asc' });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadTrials();
  }, []);

  useEffect(() => {
    filterAndSortTrials();
  }, [trials, searchTerm, filters, sortConfig]);

  const loadTrials = async () => {
    try {
      const data = await dashboardService.getTrials();
      setTrials(data);
    } catch (error) {
      console.error('Error loading trials:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortTrials = () => {
    let filtered = [...trials];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(trial =>
        trial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trial.protocol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trial.cancerType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trial.principalInvestigator.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply phase filter
    if (filters.trialPhase && filters.trialPhase.length > 0) {
      filtered = filtered.filter(trial => filters.trialPhase!.includes(trial.phase));
    }

    // Apply status filter
    if (filters.trialStatus && filters.trialStatus.length > 0) {
      filtered = filtered.filter(trial => filters.trialStatus!.includes(trial.status));
    }

    // Apply cancer type filter
    if (filters.cancerType && filters.cancerType.length > 0) {
      filtered = filtered.filter(trial => filters.cancerType!.includes(trial.cancerType));
    }

    // Sort trials
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.field];
      const bValue = b[sortConfig.field];
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredTrials(filtered);
  };

  const handleSort = (field: keyof Trial) => {
    setSortConfig(prev => ({
      field: field as SortConfig['field'],
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleDeleteTrial = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this trial?')) {
      try {
        await dashboardService.deleteTrial(id);
        await loadTrials();
      } catch (error) {
        console.error('Error deleting trial:', error);
      }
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

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Clinical Trials</h1>
                <p className="mt-1 text-sm text-slate-600">
                  {filteredTrials.length} of {trials.length} trials
                </p>
              </div>
              <a
                href="/dashboard/trials/new"
                className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Trial
              </a>
            </div>

            {/* Search and Filters */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search trials by title, protocol, cancer type, or investigator..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2 border border-slate-300 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phase</label>
                    <select
                      multiple
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      onChange={(e) => {
                        const values = Array.from(e.target.selectedOptions, option => option.value) as Trial['phase'][];
                        setFilters(prev => ({ ...prev, trialPhase: values }));
                      }}
                    >
                      <option value="Phase I">Phase I</option>
                      <option value="Phase II">Phase II</option>
                      <option value="Phase III">Phase III</option>
                      <option value="Phase IV">Phase IV</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                    <select
                      multiple
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      onChange={(e) => {
                        const values = Array.from(e.target.selectedOptions, option => option.value) as Trial['status'][];
                        setFilters(prev => ({ ...prev, trialStatus: values }));
                      }}
                    >
                      <option value="Planning">Planning</option>
                      <option value="Recruiting">Recruiting</option>
                      <option value="Active">Active</option>
                      <option value="Suspended">Suspended</option>
                      <option value="Completed">Completed</option>
                      <option value="Terminated">Terminated</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Cancer Type</label>
                    <select
                      multiple
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      onChange={(e) => {
                        const values = Array.from(e.target.selectedOptions, option => option.value);
                        setFilters(prev => ({ ...prev, cancerType: values }));
                      }}
                    >
                      {Array.from(new Set(trials.map(t => t.cancerType))).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trials List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th 
                    onClick={() => handleSort('title')}
                    className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  >
                    Trial
                  </th>
                  <th 
                    onClick={() => handleSort('phase')}
                    className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  >
                    Phase
                  </th>
                  <th 
                    onClick={() => handleSort('status')}
                    className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  >
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Enrollment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Sites
                  </th>
                  <th 
                    onClick={() => handleSort('startDate')}
                    className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  >
                    Start Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {filteredTrials.map((trial) => (
                  <tr key={trial.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        {trial.image && (
                          <img
                            src={trial.image}
                            alt=""
                            className="h-12 w-12 rounded-lg object-cover mr-4"
                          />
                        )}
                        <div>
                          <div className="text-sm font-medium text-slate-900">{trial.title}</div>
                          <div className="text-sm text-slate-500">{trial.protocol}</div>
                          <div className="text-xs text-slate-500">{trial.cancerType}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPhaseColor(trial.phase)}`}>
                        {trial.phase}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(trial.status)}`}>
                        {trial.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-slate-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-slate-900">
                            {trial.currentEnrolledCount}/{trial.targetPatientCount}
                          </div>
                          <div className="text-xs text-slate-500">
                            {((trial.currentEnrolledCount / trial.targetPatientCount) * 100).toFixed(0)}% enrolled
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-slate-400 mr-2" />
                        <span className="text-sm text-slate-900">{trial.sites.length} sites</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-slate-400 mr-2" />
                        <span className="text-sm text-slate-900">
                          {trial.startDate.toLocaleDateString()}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <a
                          href={`/dashboard/trials/${trial.id}`}
                          className="text-slate-400 hover:text-slate-600 transition-colors"
                          title="View Trial"
                        >
                          <Eye className="h-4 w-4" />
                        </a>
                        <a
                          href={`/dashboard/trials/${trial.id}/edit`}
                          className="text-blue-400 hover:text-blue-600 transition-colors"
                          title="Edit Trial"
                        >
                          <Edit3 className="h-4 w-4" />
                        </a>
                        <button
                          onClick={() => handleDeleteTrial(trial.id)}
                          className="text-red-400 hover:text-red-600 transition-colors"
                          title="Delete Trial"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredTrials.length === 0 && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No trials found</h3>
            <p className="text-slate-600 mb-4">
              {searchTerm || Object.keys(filters).length > 0 
                ? 'Try adjusting your search or filters.' 
                : 'Get started by creating your first clinical trial.'}
            </p>
            <a
              href="/dashboard/trials/new"
              className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create New Trial
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrialsListPage;