import React, { useState } from 'react';
import { Search, MapPin, Users, ChevronRight, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Trial {
  id: string;
  title: string;
  phase: string;
  condition: string;
  location: string;
  status: 'recruiting' | 'active' | 'completed';
  participants: number;
  maxParticipants: number;
  sponsor: string;
  description: string;
  eligibility: string[];
  lastUpdated: string;
  rating: number;
}

const TrialsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPhase, setSelectedPhase] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const trials: Trial[] = [
    {
      id: '1',
      title: 'Phase II Immunotherapy Trial for Advanced Lung Cancer',
      phase: 'Phase II',
      condition: 'Lung Cancer',
      location: 'Dublin',
      status: 'recruiting',
      participants: 45,
      maxParticipants: 60,
      sponsor: 'Cancer Institute Ireland',
      description: 'A randomized, double-blind, placebo-controlled study evaluating the efficacy and safety of pembrolizumab in combination with chemotherapy for advanced non-small cell lung cancer.',
      eligibility: ['Age 18-75', 'Histologically confirmed NSCLC', 'ECOG Performance Status 0-1', 'Adequate organ function'],
      lastUpdated: '2025-01-08',
      rating: 4.8
    },
    {
      id: '2',
      title: 'CAR-T Cell Therapy for Relapsed B-Cell Lymphoma',
      phase: 'Phase I/II',
      condition: 'Lymphoma',
      location: 'Cork',
      status: 'recruiting',
      participants: 12,
      maxParticipants: 25,
      sponsor: 'Irish Cancer Research Centre',
      description: 'First-in-human study of CD19-directed CAR-T cell therapy in patients with relapsed or refractory B-cell lymphoma.',
      eligibility: ['Age 18-70', 'Relapsed/refractory B-cell lymphoma', 'Prior standard therapy', 'Adequate cardiac function'],
      lastUpdated: '2025-01-07',
      rating: 4.9
    },
    {
      id: '3',
      title: 'Novel Targeted Therapy for HER2+ Breast Cancer',
      phase: 'Phase III',
      condition: 'Breast Cancer',
      location: 'Galway',
      status: 'active',
      participants: 180,
      maxParticipants: 200,
      sponsor: 'European Cancer Consortium',
      description: 'Multicenter study comparing trastuzumab deruxtecan vs. trastuzumab emtansine in patients with HER2-positive metastatic breast cancer.',
      eligibility: ['HER2-positive breast cancer', 'Metastatic disease', 'Prior trastuzumab therapy', 'ECOG PS 0-2'],
      lastUpdated: '2025-01-06',
      rating: 4.7
    }
  ];

  const phases = ['Phase I', 'Phase I/II', 'Phase II', 'Phase III', 'Phase IV'];
  const conditions = ['Breast Cancer', 'Lung Cancer', 'Lymphoma', 'Colorectal Cancer', 'Prostate Cancer'];
  const locations = ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford'];

  const filteredTrials = trials.filter(trial => {
    const matchesSearch = trial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trial.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trial.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPhase = !selectedPhase || trial.phase === selectedPhase;
    const matchesCondition = !selectedCondition || trial.condition === selectedCondition;
    const matchesLocation = !selectedLocation || trial.location === selectedLocation;
    
    return matchesSearch && matchesPhase && matchesCondition && matchesLocation;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recruiting':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'active':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'recruiting':
        return 'Actively Recruiting';
      case 'active':
        return 'Active, Not Recruiting';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Find Clinical Trials
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover groundbreaking cancer research opportunities that could change your treatment journey. 
              Use our advanced search to find trials that match your specific needs.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
                Search Trials
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                  placeholder="Search by condition, treatment, keywords..."
                />
              </div>
            </div>

            {/* Phase Filter */}
            <div>
              <label htmlFor="phase" className="block text-sm font-medium text-slate-700 mb-2">
                Trial Phase
              </label>
              <select
                id="phase"
                value={selectedPhase}
                onChange={(e) => setSelectedPhase(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
              >
                <option value="">All Phases</option>
                {phases.map(phase => (
                  <option key={phase} value={phase}>{phase}</option>
                ))}
              </select>
            </div>

            {/* Condition Filter */}
            <div>
              <label htmlFor="condition" className="block text-sm font-medium text-slate-700 mb-2">
                Cancer Type
              </label>
              <select
                id="condition"
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
              >
                <option value="">All Types</option>
                {conditions.map(condition => (
                  <option key={condition} value={condition}>{condition}</option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-2">
                Location
              </label>
              <select
                id="location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-slate-600">
              Showing <span className="font-semibold text-slate-900">{filteredTrials.length}</span> clinical trials
              {searchTerm && (
                <span> matching "<span className="font-semibold">{searchTerm}</span>"</span>
              )}
            </p>
          </div>
        </div>

        {/* Trial Cards */}
        <div className="space-y-6">
          {filteredTrials.map((trial) => (
            <div key={trial.id} className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(trial.status)}`}>
                        {getStatusText(trial.status)}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                        {trial.phase}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium text-slate-700">{trial.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {trial.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-4">
                      {trial.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Heart className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Condition</p>
                      <p className="font-medium text-slate-900">{trial.condition}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Location</p>
                      <p className="font-medium text-slate-900">{trial.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Enrollment</p>
                      <p className="font-medium text-slate-900">{trial.participants}/{trial.maxParticipants} participants</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <span>Sponsor: {trial.sponsor}</span>
                      <span>•</span>
                      <span>Updated: {new Date(trial.lastUpdated).toLocaleDateString()}</span>
                    </div>
                    <Link
                      to={`/trials/${trial.id}`}
                      className="inline-flex items-center px-4 py-2 bg-red-700 text-white font-medium rounded-lg hover:bg-red-800 transition-colors duration-200 group"
                    >
                      View Details
                      <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTrials.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-12 w-12 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No trials found</h3>
            <p className="text-slate-600 mb-6">
              Try adjusting your search criteria or filters to find more clinical trials.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedPhase('');
                setSelectedCondition('');
                setSelectedLocation('');
              }}
              className="inline-flex items-center px-6 py-3 bg-red-700 text-white font-medium rounded-lg hover:bg-red-800 transition-colors duration-200"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrialsPage;