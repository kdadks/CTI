import React, { useState, useEffect } from 'react';
import { ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import TrialForm from '../components/forms/TrialForm';
import { Trial, UpdateTrialRequest } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

interface EditTrialPageProps {
  trialId: string;
}

const EditTrialPage: React.FC<EditTrialPageProps> = ({ trialId }) => {
  const [trial, setTrial] = useState<Trial | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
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

  const handleSave = async (data: UpdateTrialRequest) => {
    setSaving(true);
    setError(null);
    
    try {
      const updatedTrial = await dashboardService.updateTrial(data);
      if (updatedTrial) {
        setTrial(updatedTrial);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Failed to update trial');
      }
    } catch (error) {
      console.error('Error updating trial:', error);
      setError('Failed to update trial. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    window.location.href = `/dashboard/trials/${trialId}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (error && !trial) {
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
                  href={`/dashboard/trials/${trialId}`}
                  className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mr-4"
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Trial
                </a>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Edit Clinical Trial</h1>
                  <p className="mt-1 text-sm text-slate-600">
                    {trial?.title}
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

        {trial && (
          <TrialForm
            trial={trial}
            onSave={handleSave}
            onCancel={handleCancel}
            loading={saving}
          />
        )}
      </div>
    </div>
  );
};

export default EditTrialPage;