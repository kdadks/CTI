import React, { useState, useEffect } from 'react';
import { Save, X, Calendar, Users, FileText, AlertCircle } from 'lucide-react';
import { Trial, CreateTrialRequest, UpdateTrialRequest } from '../../types/dashboard';

interface TrialFormProps {
  trial?: Trial;
  onSave: (data: CreateTrialRequest | UpdateTrialRequest) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const TrialForm: React.FC<TrialFormProps> = ({ 
  trial, 
  onSave, 
  onCancel, 
  loading = false 
}) => {
  const [formData, setFormData] = useState({
    title: '',
    protocol: '',
    description: '',
    phase: 'Phase I' as Trial['phase'],
    cancerType: '',
    principalInvestigator: '',
    sponsor: '',
    studyDesign: '',
    primaryEndpoint: '',
    secondaryEndpoints: [''],
    inclusionCriteria: [''],
    exclusionCriteria: [''],
    targetPatientCount: 0,
    startDate: '',
    expectedEndDate: '',
    estimatedDuration: '',
    budget: 0,
    image: '',
    status: 'Planning' as Trial['status']
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (trial) {
      setFormData({
        title: trial.title,
        protocol: trial.protocol,
        description: trial.description,
        phase: trial.phase,
        cancerType: trial.cancerType,
        principalInvestigator: trial.principalInvestigator,
        sponsor: trial.sponsor,
        studyDesign: trial.studyDesign,
        primaryEndpoint: trial.primaryEndpoint,
        secondaryEndpoints: trial.secondaryEndpoints.length > 0 ? trial.secondaryEndpoints : [''],
        inclusionCriteria: trial.inclusionCriteria.length > 0 ? trial.inclusionCriteria : [''],
        exclusionCriteria: trial.exclusionCriteria.length > 0 ? trial.exclusionCriteria : [''],
        targetPatientCount: trial.targetPatientCount,
        startDate: trial.startDate.toISOString().split('T')[0],
        expectedEndDate: trial.expectedEndDate.toISOString().split('T')[0],
        estimatedDuration: trial.estimatedDuration,
        budget: trial.budget || 0,
        image: trial.image || '',
        status: trial.status
      });
    }
  }, [trial]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleArrayFieldChange = (field: 'secondaryEndpoints' | 'inclusionCriteria' | 'exclusionCriteria', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayField = (field: 'secondaryEndpoints' | 'inclusionCriteria' | 'exclusionCriteria') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayField = (field: 'secondaryEndpoints' | 'inclusionCriteria' | 'exclusionCriteria', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.protocol.trim()) newErrors.protocol = 'Protocol number is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.cancerType.trim()) newErrors.cancerType = 'Cancer type is required';
    if (!formData.principalInvestigator.trim()) newErrors.principalInvestigator = 'Principal Investigator is required';
    if (!formData.sponsor.trim()) newErrors.sponsor = 'Sponsor is required';
    if (!formData.studyDesign.trim()) newErrors.studyDesign = 'Study design is required';
    if (!formData.primaryEndpoint.trim()) newErrors.primaryEndpoint = 'Primary endpoint is required';
    if (formData.targetPatientCount <= 0) newErrors.targetPatientCount = 'Target patient count must be greater than 0';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.expectedEndDate) newErrors.expectedEndDate = 'Expected end date is required';
    if (!formData.estimatedDuration.trim()) newErrors.estimatedDuration = 'Estimated duration is required';

    // Validate date range
    if (formData.startDate && formData.expectedEndDate) {
      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.expectedEndDate);
      if (startDate >= endDate) {
        newErrors.expectedEndDate = 'End date must be after start date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const submitData = {
        ...formData,
        startDate: new Date(formData.startDate),
        expectedEndDate: new Date(formData.expectedEndDate),
        secondaryEndpoints: formData.secondaryEndpoints.filter(item => item.trim() !== ''),
        inclusionCriteria: formData.inclusionCriteria.filter(item => item.trim() !== ''),
        exclusionCriteria: formData.exclusionCriteria.filter(item => item.trim() !== ''),
        budget: formData.budget > 0 ? formData.budget : undefined,
        image: formData.image.trim() !== '' ? formData.image : undefined,
        ...(trial ? { id: trial.id, currentEnrolledCount: trial.currentEnrolledCount } : {})
      };

      await onSave(submitData);
    } catch (error) {
      console.error('Error saving trial:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Trial Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.title ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Enter trial title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Protocol Number *
              </label>
              <input
                type="text"
                value={formData.protocol}
                onChange={(e) => handleInputChange('protocol', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.protocol ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="e.g., CTI-LUNG-2024-001"
              />
              {errors.protocol && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.protocol}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Phase *
              </label>
              <select
                value={formData.phase}
                onChange={(e) => handleInputChange('phase', e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="Phase I">Phase I</option>
                <option value="Phase II">Phase II</option>
                <option value="Phase III">Phase III</option>
                <option value="Phase IV">Phase IV</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Cancer Type *
              </label>
              <input
                type="text"
                value={formData.cancerType}
                onChange={(e) => handleInputChange('cancerType', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.cancerType ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="e.g., Lung Cancer"
              />
              {errors.cancerType && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.cancerType}
                </p>
              )}
            </div>

            {trial && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="Planning">Planning</option>
                  <option value="Recruiting">Recruiting</option>
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Completed">Completed</option>
                  <option value="Terminated">Terminated</option>
                </select>
              </div>
            )}

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description *
              </label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.description ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Detailed description of the trial"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Study Details */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Study Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Principal Investigator *
              </label>
              <input
                type="text"
                value={formData.principalInvestigator}
                onChange={(e) => handleInputChange('principalInvestigator', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.principalInvestigator ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Dr. John Doe"
              />
              {errors.principalInvestigator && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.principalInvestigator}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Sponsor *
              </label>
              <input
                type="text"
                value={formData.sponsor}
                onChange={(e) => handleInputChange('sponsor', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.sponsor ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Cancer Trials Ireland"
              />
              {errors.sponsor && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.sponsor}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Study Design *
              </label>
              <input
                type="text"
                value={formData.studyDesign}
                onChange={(e) => handleInputChange('studyDesign', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.studyDesign ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Randomized Controlled Trial"
              />
              {errors.studyDesign && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.studyDesign}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Target Patient Count *
              </label>
              <input
                type="number"
                min="1"
                value={formData.targetPatientCount}
                onChange={(e) => handleInputChange('targetPatientCount', parseInt(e.target.value) || 0)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.targetPatientCount ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="100"
              />
              {errors.targetPatientCount && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.targetPatientCount}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Primary Endpoint *
              </label>
              <input
                type="text"
                value={formData.primaryEndpoint}
                onChange={(e) => handleInputChange('primaryEndpoint', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.primaryEndpoint ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Overall Survival"
              />
              {errors.primaryEndpoint && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.primaryEndpoint}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Budget (€)
              </label>
              <input
                type="number"
                min="0"
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', parseInt(e.target.value) || 0)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="1000000"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => handleInputChange('image', e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Secondary Endpoints */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Secondary Endpoints
              </label>
              {formData.secondaryEndpoints.map((endpoint, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={endpoint}
                    onChange={(e) => handleArrayFieldChange('secondaryEndpoints', index, e.target.value)}
                    className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Progression-free Survival"
                  />
                  {formData.secondaryEndpoints.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField('secondaryEndpoints', index)}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField('secondaryEndpoints')}
                className="text-sm text-red-600 hover:text-red-800 transition-colors"
              >
                + Add Secondary Endpoint
              </button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Timeline
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Start Date *
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.startDate ? 'border-red-300' : 'border-slate-300'
                }`}
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.startDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Expected End Date *
              </label>
              <input
                type="date"
                value={formData.expectedEndDate}
                onChange={(e) => handleInputChange('expectedEndDate', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.expectedEndDate ? 'border-red-300' : 'border-slate-300'
                }`}
              />
              {errors.expectedEndDate && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.expectedEndDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Estimated Duration *
              </label>
              <input
                type="text"
                value={formData.estimatedDuration}
                onChange={(e) => handleInputChange('estimatedDuration', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
                  errors.estimatedDuration ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="24 months"
              />
              {errors.estimatedDuration && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.estimatedDuration}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Criteria */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Eligibility Criteria
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Inclusion Criteria */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Inclusion Criteria
              </label>
              {formData.inclusionCriteria.map((criterion, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={criterion}
                    onChange={(e) => handleArrayFieldChange('inclusionCriteria', index, e.target.value)}
                    className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Age ≥ 18 years"
                  />
                  {formData.inclusionCriteria.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField('inclusionCriteria', index)}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField('inclusionCriteria')}
                className="text-sm text-red-600 hover:text-red-800 transition-colors"
              >
                + Add Inclusion Criterion
              </button>
            </div>

            {/* Exclusion Criteria */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Exclusion Criteria
              </label>
              {formData.exclusionCriteria.map((criterion, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={criterion}
                    onChange={(e) => handleArrayFieldChange('exclusionCriteria', index, e.target.value)}
                    className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Pregnancy or nursing"
                  />
                  {formData.exclusionCriteria.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField('exclusionCriteria', index)}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField('exclusionCriteria')}
                className="text-sm text-red-600 hover:text-red-800 transition-colors"
              >
                + Add Exclusion Criterion
              </button>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {trial ? 'Update Trial' : 'Create Trial'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TrialForm;