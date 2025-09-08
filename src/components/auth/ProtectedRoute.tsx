import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Shield, Lock, ArrowRight } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ('patient' | 'professional' | 'project_manager' | 'admin')[];
  fallbackMessage?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles = ['admin'], 
  fallbackMessage = 'Access denied. You need appropriate permissions to view this content.' 
}) => {
  const { user } = useAuth();

  // Not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <Lock className="h-16 w-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Authentication Required</h2>
            <p className="text-slate-600 mb-6">
              Please sign in to access the Clinical Research Dashboard.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">Demo Accounts</h3>
              <div className="text-sm text-blue-800 space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Project Manager:</span>
                  <code className="bg-blue-100 px-2 py-1 rounded">manager@cti.ie</code>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Password:</span>
                  <code className="bg-blue-100 px-2 py-1 rounded">demo123</code>
                </div>
              </div>
            </div>
            <a
              href="/"
              className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
            >
              Go to Sign In
              <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Check if user has required role
  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <Shield className="h-16 w-16 text-orange-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Access Restricted</h2>
            <p className="text-slate-600 mb-4">
              {fallbackMessage}
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-amber-900 mb-2">Your Access Level</h3>
              <p className="text-amber-800">
                <span className="font-medium">Role:</span> {user.role.replace('_', ' ').toUpperCase()}
              </p>
              <p className="text-amber-800">
                <span className="font-medium">Required:</span> {allowedRoles.map(role => role.replace('_', ' ').toUpperCase()).join(' or ')}
              </p>
            </div>
            <div className="space-y-2">
              <a
                href={user.role === 'professional' ? '/professional-portal' : '/patient-portal'}
                className="block w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Go to My Portal
              </a>
              <a
                href="/"
                className="block w-full px-4 py-2 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // User has appropriate access
  return <>{children}</>;
};

export default ProtectedRoute;