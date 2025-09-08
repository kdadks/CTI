import React, { useState } from 'react';
import { ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import TrialForm from '../components/forms/TrialForm';
import { CreateTrialRequest } from '../types/dashboard';
import { dashboardService } from '../services/dashboardService';

const CreateTrialPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (data: CreateTrialRequest) => {
    setLoading(true);
    setError(null);
    
    try {
      const newTrial = await dashboardService.createTrial(data);
      setSuccess(true);
      setTimeout(() => {
        window.location.href = `/dashboard/trials/${newTrial.id}`;
      }, 2000);
    } catch (error) {
      console.error('Error creating trial:', error);
      setError('Failed to create trial. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    window.location.href = '/dashboard/trials';
  };

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">Trial Created Successfully!</h2>
          <p className="text-slate-600 mb-4">Redirecting to trial details...</p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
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
            <div className="flex items-center">
              <a
                href="/dashboard/trials"
                className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mr-4"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Trials
              </a>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Create New Clinical Trial</h1>
                <p className="mt-1 text-sm text-slate-600">
                  Set up a new clinical research study
                </p>
              </div>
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

        <TrialForm
          onSave={handleSave}
          onCancel={handleCancel}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default CreateTrialPage;