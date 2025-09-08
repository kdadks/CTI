import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  X, 
  MapPin, 
  Users, 
  Calendar, 
  User,
  CheckCircle,
  AlertCircle,
  Search,
  Building2
} from 'lucide-react';
import { 
  Trial, 
  Site, 
  TrialSiteAssociation as TrialSiteAssociationType
} from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

interface TrialSiteAssociationProps {
  trial: Trial;
  onUpdate: () => void;
}

const TrialSiteAssociation: React.FC<TrialSiteAssociationProps> = ({ trial, onUpdate }) => {
  const [associations, setAssociations] = useState<TrialSiteAssociationType[]>([]);
  const [availableSites, setAvailableSites] = useState<Site[]>([]);
  const [allSites, setAllSites] = useState<Site[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newAssociation, setNewAssociation] = useState({
    siteId: '',
    patientTarget: 0,
    principalInvestigator: '',
    coordinators: [''],
    notes: ''
  });

  useEffect(() => {
    loadData();
  }, [trial.id]);

  const loadData = async () => {
    try {
      const [assocs, sites] = await Promise.all([
        dashboardService.getTrialSites(trial.id),
        dashboardService.getSites()
      ]);

      setAssociations(assocs);
      setAllSites(sites);
      
      // Filter out already associated sites
      const associatedSiteIds = assocs.map(a => a.siteId);
      const available = sites.filter(s => !associatedSiteIds.includes(s.id) && s.isActive);
      setAvailableSites(available);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAssociation = async () => {
    if (!newAssociation.siteId || !newAssociation.principalInvestigator || newAssociation.patientTarget <= 0) {
      return;
    }

    try {
      await dashboardService.associateTrialSite({
        trialId: trial.id,
        siteId: newAssociation.siteId,
        status: 'Pending',
        patientTarget: newAssociation.patientTarget,
        patientEnrolled: 0,
        principalInvestigator: newAssociation.principalInvestigator,
        coordinators: newAssociation.coordinators.filter(c => c.trim() !== ''),
        notes: newAssociation.notes || undefined
      });

      // Reset form
      setNewAssociation({
        siteId: '',
        patientTarget: 0,
        principalInvestigator: '',
        coordinators: [''],
        notes: ''
      });
      setShowAddForm(false);
      
      await loadData();
      onUpdate();
    } catch (error) {
      console.error('Error adding association:', error);
    }
  };

  const handleRemoveAssociation = async (siteId: string) => {
    if (window.confirm('Are you sure you want to remove this site from the trial?')) {
      try {
        await dashboardService.removeTrialSiteAssociation(trial.id, siteId);
        await loadData();
        onUpdate();
      } catch (error) {
        console.error('Error removing association:', error);
      }
    }
  };

  const handleUpdateStatus = async (siteId: string, status: TrialSiteAssociationType['status']) => {
    try {
      await dashboardService.updateTrialSiteAssociation(trial.id, siteId, { status });
      await loadData();
      onUpdate();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getSiteById = (siteId: string) => {
    return allSites.find(s => s.id === siteId);
  };

  const getStatusColor = (status: TrialSiteAssociationType['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Approved':
        return 'bg-blue-100 text-blue-800';
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Suspended':
        return 'bg-red-100 text-red-800';
      case 'Completed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSites = availableSites.filter(site =>
    site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    site.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 flex items-center">
          <Building2 className="h-5 w-5 mr-2" />
          Associated Sites ({associations.length})
        </h3>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Site
          </button>
        )}
      </div>

      {/* Add Site Form */}
      {showAddForm && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-slate-900">Add Site to Trial</h4>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Site Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Site
              </label>
              <div className="relative mb-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search sites..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <select
                value={newAssociation.siteId}
                onChange={(e) => setNewAssociation(prev => ({ ...prev, siteId: e.target.value }))}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select a site</option>
                {filteredSites.map(site => (
                  <option key={site.id} value={site.id}>
                    {site.name} - {site.location}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Patient Target
                </label>
                <input
                  type="number"
                  min="1"
                  value={newAssociation.patientTarget}
                  onChange={(e) => setNewAssociation(prev => ({ 
                    ...prev, 
                    patientTarget: parseInt(e.target.value) || 0 
                  }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Principal Investigator
                </label>
                <input
                  type="text"
                  value={newAssociation.principalInvestigator}
                  onChange={(e) => setNewAssociation(prev => ({ 
                    ...prev, 
                    principalInvestigator: e.target.value 
                  }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Dr. John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Study Coordinators
              </label>
              {newAssociation.coordinators.map((coordinator, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={coordinator}
                    onChange={(e) => {
                      const newCoordinators = [...newAssociation.coordinators];
                      newCoordinators[index] = e.target.value;
                      setNewAssociation(prev => ({ ...prev, coordinators: newCoordinators }));
                    }}
                    className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ms. Jane Smith"
                  />
                  {newAssociation.coordinators.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const newCoordinators = newAssociation.coordinators.filter((_, i) => i !== index);
                        setNewAssociation(prev => ({ ...prev, coordinators: newCoordinators }));
                      }}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setNewAssociation(prev => ({ 
                  ...prev, 
                  coordinators: [...prev.coordinators, ''] 
                }))}
                className="text-sm text-green-600 hover:text-green-800 transition-colors"
              >
                + Add Coordinator
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Notes (Optional)
              </label>
              <textarea
                rows={3}
                value={newAssociation.notes}
                onChange={(e) => setNewAssociation(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Any additional notes..."
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAssociation}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Add Site
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Associated Sites List */}
      {associations.length > 0 ? (
        <div className="space-y-4">
          {associations.map((association) => {
            const site = getSiteById(association.siteId);
            if (!site) return null;

            return (
              <div key={association.siteId} className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start">
                    <Building2 className="h-6 w-6 text-green-600 mr-3 mt-1" />
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">{site.name}</h4>
                      <div className="flex items-center text-sm text-slate-600 mt-1">
                        <MapPin className="h-4 w-4 mr-1" />
                        {site.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <select
                      value={association.status}
                      onChange={(e) => handleUpdateStatus(association.siteId, e.target.value as TrialSiteAssociationType['status'])}
                      className="text-sm border border-slate-300 rounded-md px-2 py-1"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Active">Active</option>
                      <option value="Suspended">Suspended</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <button
                      onClick={() => handleRemoveAssociation(association.siteId)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                      title="Remove Site"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Status</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(association.status)}`}>
                      {association.status}
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Enrollment</label>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-slate-400 mr-1" />
                      <span className="text-sm font-medium text-slate-900">
                        {association.patientEnrolled}/{association.patientTarget}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Progress</label>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min((association.patientEnrolled / association.patientTarget) * 100, 100)}%`
                        }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Start Date</label>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-slate-400 mr-1" />
                      <span className="text-sm text-slate-900">
                        {association.startDate ? association.startDate.toLocaleDateString() : 'Not set'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Principal Investigator</label>
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-slate-400 mr-2" />
                      <span className="text-sm text-slate-900">{association.principalInvestigator}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Study Coordinators</label>
                    <div className="text-sm text-slate-900">
                      {association.coordinators.join(', ')}
                    </div>
                  </div>
                </div>

                {association.notes && (
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Notes</label>
                    <p className="text-sm text-slate-700">{association.notes}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
          <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-slate-900 mb-2">No Sites Associated</h4>
          <p className="text-slate-600 mb-4">This trial hasn't been associated with any research sites yet.</p>
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add First Site
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TrialSiteAssociation;