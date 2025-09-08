import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Heart, 
  Phone, 
  Mail, 
  CheckCircle, 
  AlertTriangle,
  Download,
  Share2,
  Star,
  Calendar
} from 'lucide-react';

const TrialDetailPage: React.FC = () => {
  useParams();
  const [showContactForm, setShowContactForm] = useState(false);

  // Mock trial data (in a real app, this would come from an API)
  const trial = {
    id: '1',
    title: 'Phase II Immunotherapy Trial for Advanced Lung Cancer',
    phase: 'Phase II',
    condition: 'Non-Small Cell Lung Cancer',
    location: 'Dublin, Ireland',
    status: 'recruiting',
    participants: 45,
    maxParticipants: 60,
    sponsor: 'Cancer Institute Ireland',
    principalInvestigator: 'Dr. Sarah Johnson, MD, PhD',
    studyStart: '2024-03-15',
    estimatedCompletion: '2026-03-15',
    lastUpdated: '2025-01-08',
    rating: 4.8,
    reviewCount: 24,
    description: 'A randomized, double-blind, placebo-controlled study evaluating the efficacy and safety of pembrolizumab in combination with chemotherapy for advanced non-small cell lung cancer. This study aims to improve overall survival and progression-free survival compared to standard chemotherapy alone.',
    objectives: {
      primary: 'To evaluate the overall survival (OS) of participants treated with pembrolizumab plus chemotherapy versus chemotherapy alone.',
      secondary: [
        'Progression-free survival (PFS)',
        'Overall response rate (ORR)',
        'Duration of response',
        'Safety and tolerability',
        'Quality of life measures'
      ]
    },
    eligibility: {
      inclusion: [
        'Age 18 to 75 years',
        'Histologically or cytologically confirmed non-small cell lung cancer',
        'Stage IIIB/IV or recurrent NSCLC not amenable to curative surgery or radiation',
        'ECOG Performance Status 0-1',
        'Adequate organ and marrow function',
        'Life expectancy of at least 12 weeks'
      ],
      exclusion: [
        'Prior treatment with PD-1/PD-L1 inhibitors',
        'Active autoimmune disease',
        'Active central nervous system metastases',
        'Severe cardiac conditions',
        'Pregnancy or breastfeeding'
      ]
    },
    procedures: [
      'Initial screening and eligibility assessment',
      'Baseline imaging studies (CT, PET scan)',
      'Blood tests and biomarker analysis',
      'Treatment administration every 3 weeks',
      'Regular follow-up visits and monitoring',
      'Long-term survival follow-up'
    ],
    risks: [
      'Common side effects: fatigue, nausea, decreased appetite',
      'Immune-related adverse events',
      'Infusion reactions',
      'Potential for disease progression',
      'Unknown long-term effects'
    ],
    contact: {
      coordinatorName: 'Emma Walsh, RN',
      phone: '+353 1 234 5678',
      email: 'trials@cancerireland.ie',
      address: 'Cancer Institute Ireland, Dublin 2, Ireland'
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! A trial coordinator will contact you within 24 hours.');
    setShowContactForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/trials"
            className="inline-flex items-center text-red-600 hover:text-red-700 transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Clinical Trials
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                      Actively Recruiting
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                      {trial.phase}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-slate-700">{trial.rating}</span>
                      <span className="text-sm text-slate-500">({trial.reviewCount} reviews)</span>
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-4">
                    {trial.title}
                  </h1>
                  <p className="text-lg text-slate-600 leading-relaxed mb-6">
                    {trial.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Heart className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Condition</p>
                    <p className="font-semibold text-slate-900">{trial.condition}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="font-semibold text-slate-900">{trial.location}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Enrollment</p>
                    <p className="font-semibold text-slate-900">{trial.participants}/{trial.maxParticipants} participants</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Duration</p>
                    <p className="font-semibold text-slate-900">24 months</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Study Objectives */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Study Objectives</h2>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Primary Objective</h3>
                <p className="text-slate-700 leading-relaxed">{trial.objectives.primary}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Secondary Objectives</h3>
                <ul className="space-y-2">
                  {trial.objectives.secondary.map((objective, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Eligibility Criteria</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Inclusion Criteria
                  </h3>
                  <ul className="space-y-3">
                    {trial.eligibility.inclusion.map((criteria, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-slate-700 text-sm leading-relaxed">{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-red-900 mb-4 flex items-center">
                    <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                    Exclusion Criteria
                  </h3>
                  <ul className="space-y-3">
                    {trial.eligibility.exclusion.map((criteria, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-slate-700 text-sm leading-relaxed">{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Study Procedures */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Study Procedures</h2>
              <div className="space-y-4">
                {trial.procedures.map((procedure, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-semibold text-red-600">{index + 1}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{procedure}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Risks and Side Effects */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Risks and Side Effects</h2>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <p className="text-yellow-800 text-sm">
                    As with any clinical trial, there are potential risks and side effects. Please discuss all risks and benefits with your healthcare provider.
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {trial.risks.map((risk, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-slate-700">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Interested in This Trial?</h3>
                <p className="text-slate-600">Contact our research team to learn more and see if you qualify.</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium text-slate-900">{trial.contact.phone}</p>
                    <p className="text-sm text-slate-500">Call for immediate assistance</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium text-slate-900">{trial.contact.email}</p>
                    <p className="text-sm text-slate-500">Email for detailed information</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Study Location</p>
                    <p className="text-sm text-slate-500">{trial.contact.address}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowContactForm(true)}
                className="w-full bg-red-700 text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-800 transition-colors duration-200"
              >
                Express Interest
              </button>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Trial Coordinator</span>
                  <span className="font-medium text-slate-900">{trial.contact.coordinatorName}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h4 className="font-semibold text-slate-900 mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200">
                  <Download className="h-4 w-4" />
                  <span>Download Study Info</span>
                </button>
                <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200">
                  <Share2 className="h-4 w-4" />
                  <span>Share with Doctor</span>
                </button>
              </div>
            </div>

            {/* Study Details */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h4 className="font-semibold text-slate-900 mb-4">Study Details</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Principal Investigator</span>
                  <span className="font-medium text-slate-900">{trial.principalInvestigator}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sponsor</span>
                  <span className="font-medium text-slate-900">{trial.sponsor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Study Start</span>
                  <span className="font-medium text-slate-900">{new Date(trial.studyStart).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Estimated Completion</span>
                  <span className="font-medium text-slate-900">{new Date(trial.estimatedCompletion).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Last Updated</span>
                  <span className="font-medium text-slate-900">{new Date(trial.lastUpdated).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-slate-500 bg-opacity-75 transition-opacity" onClick={() => setShowContactForm(false)} />

            <div className="inline-block w-full max-w-lg transform overflow-hidden rounded-xl bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:align-middle">
              <form onSubmit={handleContactSubmit} className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Express Interest in This Trial</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                      <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                      <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input type="tel" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message (Optional)</label>
                    <textarea rows={3} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Tell us about your specific situation or questions..."></textarea>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowContactForm(false)}
                    className="px-4 py-2 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-red-700 text-white font-medium rounded-lg hover:bg-red-800 transition-colors duration-200"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrialDetailPage;