import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Eye, 
  Trash2, 
  Users,
  MapPin,
  CheckCircle,
  XCircle,
  Building2,
  Award
} from 'lucide-react';
import { Site } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

const SitesListPage: React.FC = () => {
  const [sites, setSites] = useState<Site[]>([]);
  const [filteredSites, setFilteredSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [locationFilter, setLocationFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadSites();
  }, []);

  useEffect(() => {
    filterSites();
  }, [sites, searchTerm, statusFilter, locationFilter]);

  const loadSites = async () => {
    try {
      const data = await dashboardService.getSites();
      setSites(data);
    } catch (error) {
      console.error('Error loading sites:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterSites = () => {
    let filtered = [...sites];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(site =>
        site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        site.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        site.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        site.capabilities.some(cap => cap.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(site => 
        statusFilter === 'active' ? site.isActive : !site.isActive
      );
    }

    // Apply location filter
    if (locationFilter) {
      filtered = filtered.filter(site => 
        site.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    setFilteredSites(filtered);
  };

  const handleDeleteSite = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this site?')) {
      try {
        await dashboardService.deleteSite(id);
        await loadSites();
      } catch (error) {
        console.error('Error deleting site:', error);
      }
    }
  };

  const handleToggleStatus = async (site: Site) => {
    try {
      await dashboardService.updateSite({
        id: site.id,
        isActive: !site.isActive
      });
      await loadSites();
    } catch (error) {
      console.error('Error updating site status:', error);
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
                <h1 className="text-2xl font-bold text-slate-900">Research Sites</h1>
                <p className="mt-1 text-sm text-slate-600">
                  {filteredSites.length} of {sites.length} sites
                </p>
              </div>
              <a
                href="/dashboard/sites/new"
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Site
              </a>
            </div>

            {/* Search and Filters */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search sites by name, location, contact, or capabilities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="all">All Sites</option>
                      <option value="active">Active Only</option>
                      <option value="inactive">Inactive Only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                    <input
                      type="text"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Filter by location"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sites Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredSites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSites.map((site) => (
              <div key={site.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Site Header */}
                <div className="p-6 border-b border-slate-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <Building2 className="h-8 w-8 text-green-600 mr-3" />
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{site.name}</h3>
                        <div className="flex items-center text-sm text-slate-600 mt-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          {site.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleToggleStatus(site)}
                        className={`p-1 rounded-full transition-colors ${
                          site.isActive 
                            ? 'text-green-600 hover:text-green-800' 
                            : 'text-red-600 hover:text-red-800'
                        }`}
                        title={site.isActive ? 'Deactivate Site' : 'Activate Site'}
                      >
                        {site.isActive ? 
                          <CheckCircle className="h-5 w-5" /> : 
                          <XCircle className="h-5 w-5" />
                        }
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      site.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {site.isActive ? 'Active' : 'Inactive'}
                    </div>
                    <div className="text-sm text-slate-600">
                      {site.currentPatientCount}/{site.maxPatientCapacity} patients
                    </div>
                  </div>
                </div>

                {/* Site Details */}
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Contact Info */}
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 mb-2">Contact</h4>
                      <p className="text-sm text-slate-600">{site.contactPerson}</p>
                      <p className="text-sm text-slate-600">{site.contactEmail}</p>
                      <p className="text-sm text-slate-600">{site.contactPhone}</p>
                    </div>

                    {/* Capabilities */}
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 mb-2">Capabilities</h4>
                      <div className="flex flex-wrap gap-1">
                        {site.capabilities.slice(0, 3).map((capability, index) => (
                          <span
                            key={index}
                            className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-md"
                          >
                            {capability}
                          </span>
                        ))}
                        {site.capabilities.length > 3 && (
                          <span className="inline-flex px-2 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-md">
                            +{site.capabilities.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Certifications */}
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 mb-2">Certifications</h4>
                      <div className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-orange-500" />
                        <div className="flex flex-wrap gap-1">
                          {site.certifications.map((cert, index) => (
                            <span
                              key={index}
                              className="text-xs text-slate-600 bg-orange-50 px-2 py-1 rounded"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Patient Capacity */}
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 mb-2">Patient Capacity</h4>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${(site.currentPatientCount / site.maxPatientCapacity) * 100}%`
                          }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600 mt-1">
                        <span>{site.currentPatientCount} current</span>
                        <span>{site.maxPatientCapacity} max</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <div className="flex justify-end space-x-2">
                    <a
                      href={`/dashboard/sites/${site.id}`}
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                      title="View Site"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </a>
                    <a
                      href={`/dashboard/sites/${site.id}/edit`}
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                      title="Edit Site"
                    >
                      <Edit3 className="h-4 w-4 mr-1" />
                      Edit
                    </a>
                    <button
                      onClick={() => handleDeleteSite(site.id)}
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                      title="Delete Site"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No sites found</h3>
            <p className="text-slate-600 mb-4">
              {searchTerm || statusFilter !== 'all' || locationFilter
                ? 'Try adjusting your search or filters.' 
                : 'Get started by adding your first research site.'}
            </p>
            <a
              href="/dashboard/sites/new"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Site
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default SitesListPage;