import React, { useState, useEffect } from 'react';
import { Save, X, Building2, User, Phone, Mail, MapPin, Award, AlertCircle } from 'lucide-react';
import { Site, CreateSiteRequest, UpdateSiteRequest } from '../../types/dashboard';

interface SiteFormProps {
  site?: Site;
  onSave: (data: CreateSiteRequest | UpdateSiteRequest) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const SiteForm: React.FC<SiteFormProps> = ({ 
  site, 
  onSave, 
  onCancel, 
  loading = false 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    address: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    capabilities: [''],
    maxPatientCapacity: 0,
    certifications: [''],
    isActive: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableCapabilities = [
    'Phase I',
    'Phase II',
    'Phase III',
    'Phase IV',
    'Immunotherapy',
    'Targeted Therapy',
    'Cell Therapy',
    'Gene Therapy',
    'Radiation Therapy',
    'Surgical Oncology',
    'Medical Oncology',
    'Hematology',
    'Pediatric Oncology',
    'Genomics',
    'Biomarker Testing',
    'Clinical Pathology',
    'Radiology',
    'Nuclear Medicine'
  ];

  const availableCertifications = [
    'GCP (Good Clinical Practice)',
    'ISO 13485',
    'ISO 15189',
    'FDA Inspection Ready',
    'JACIE Accredited',
    'OECI Accredited',
    'CAP Certified',
    'CLIA Certified',
    'JCI Accredited'
  ];

  useEffect(() => {
    if (site) {
      setFormData({
        name: site.name,
        location: site.location,
        address: site.address,
        contactPerson: site.contactPerson,
        contactEmail: site.contactEmail,
        contactPhone: site.contactPhone,
        capabilities: site.capabilities.length > 0 ? site.capabilities : [''],
        maxPatientCapacity: site.maxPatientCapacity,
        certifications: site.certifications.length > 0 ? site.certifications : [''],
        isActive: site.isActive
      });
    }
  }, [site]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleArrayFieldChange = (field: 'capabilities' | 'certifications', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayField = (field: 'capabilities' | 'certifications') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayField = (field: 'capabilities' | 'certifications', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Site name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }
    if (!formData.contactPhone.trim()) newErrors.contactPhone = 'Contact phone is required';
    if (formData.maxPatientCapacity <= 0) newErrors.maxPatientCapacity = 'Patient capacity must be greater than 0';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const submitData = {
        ...formData,
        capabilities: formData.capabilities.filter(item => item.trim() !== ''),
        certifications: formData.certifications.filter(item => item.trim() !== ''),
        ...(site ? { id: site.id, currentPatientCount: site.currentPatientCount } : {})
      };

      await onSave(submitData);
    } catch (error) {
      console.error('Error saving site:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
            <Building2 className="h-5 w-5 mr-2" />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Site Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                  errors.name ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="St. James's Hospital Cancer Research Centre"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    errors.location ? 'border-red-300' : 'border-slate-300'
                  }`}
                  placeholder="Dublin"
                />
              </div>
              {errors.location && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.location}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Max Patient Capacity *
              </label>
              <input
                type="number"
                min="1"
                value={formData.maxPatientCapacity}
                onChange={(e) => handleInputChange('maxPatientCapacity', parseInt(e.target.value) || 0)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                  errors.maxPatientCapacity ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="100"
              />
              {errors.maxPatientCapacity && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.maxPatientCapacity}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Address *
              </label>
              <textarea
                rows={3}
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                  errors.address ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="James's Street, Dublin 8, Ireland"
              />
              {errors.address && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.address}
                </p>
              )}
            </div>

            {site && (
              <div className="md:col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleInputChange('isActive', e.target.checked)}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-slate-300 rounded"
                  />
                  <span className="ml-2 text-sm font-medium text-slate-700">Site is active</span>
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
            <User className="h-5 w-5 mr-2" />
            Contact Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Contact Person *
              </label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                  errors.contactPerson ? 'border-red-300' : 'border-slate-300'
                }`}
                placeholder="Dr. Sarah Johnson"
              />
              {errors.contactPerson && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.contactPerson}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                  className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    errors.contactEmail ? 'border-red-300' : 'border-slate-300'
                  }`}
                  placeholder="sarah.johnson@example.com"
                />
              </div>
              {errors.contactEmail && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.contactEmail}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                  className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    errors.contactPhone ? 'border-red-300' : 'border-slate-300'
                  }`}
                  placeholder="+353-1-410-3000"
                />
              </div>
              {errors.contactPhone && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.contactPhone}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
            <Award className="h-5 w-5 mr-2" />
            Capabilities & Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Capabilities */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Research Capabilities
              </label>
              {formData.capabilities.map((capability, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <select
                    value={capability}
                    onChange={(e) => handleArrayFieldChange('capabilities', index, e.target.value)}
                    className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select capability</option>
                    {availableCapabilities.map((cap) => (
                      <option key={cap} value={cap}>{cap}</option>
                    ))}
                  </select>
                  {formData.capabilities.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField('capabilities', index)}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField('capabilities')}
                className="text-sm text-green-600 hover:text-green-800 transition-colors"
              >
                + Add Capability
              </button>
            </div>

            {/* Certifications */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Certifications
              </label>
              {formData.certifications.map((certification, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <select
                    value={certification}
                    onChange={(e) => handleArrayFieldChange('certifications', index, e.target.value)}
                    className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select certification</option>
                    {availableCertifications.map((cert) => (
                      <option key={cert} value={cert}>{cert}</option>
                    ))}
                  </select>
                  {formData.certifications.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField('certifications', index)}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField('certifications')}
                className="text-sm text-green-600 hover:text-green-800 transition-colors"
              >
                + Add Certification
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
            className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {site ? 'Update Site' : 'Create Site'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SiteForm;