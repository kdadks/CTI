import React, { useState, useEffect } from 'react';
import { ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import SiteForm from '../components/forms/SiteForm';
import { Site, UpdateSiteRequest } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

interface EditSitePageProps {
  siteId: string;
}

const EditSitePage: React.FC<EditSitePageProps> = ({ siteId }) => {
  const [site, setSite] = useState<Site | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSite();
  }, [siteId]);

  const loadSite = async () => {
    try {
      const data = await dashboardService.getSite(siteId);
      if (data) {
        setSite(data);
      } else {
        setError('Site not found');
      }
    } catch (error) {
      console.error('Error loading site:', error);
      setError('Failed to load site');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data: UpdateSiteRequest) => {
    setSaving(true);
    setError(null);
    
    try {
      const updatedSite = await dashboardService.updateSite(data);
      if (updatedSite) {
        setSite(updatedSite);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Failed to update site');
      }
    } catch (error) {
      console.error('Error updating site:', error);
      setError('Failed to update site. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    window.location.href = `/dashboard/sites/${siteId}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error && !site) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">Error</h2>
          <p className="text-slate-600 mb-4">{error}</p>
          <a
            href="/dashboard/sites"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Sites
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
                  href={`/dashboard/sites/${siteId}`}
                  className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mr-4"
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Site
                </a>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Edit Research Site</h1>
                  <p className="mt-1 text-sm text-slate-600">
                    {site?.name}
                  </p>
                </div>
              </div>
              {success && (
                <div className="flex items-center text-green-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="font-medium">Changes saved successfully</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
            <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {site && (
          <SiteForm
            site={site}
            onSave={handleSave}
            onCancel={handleCancel}
            loading={saving}
          />
        )}
      </div>
    </div>
  );
};

export default EditSitePage;