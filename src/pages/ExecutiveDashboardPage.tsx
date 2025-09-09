import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  FileText, 
  Building2, 
  Download,
  Calendar,
  DollarSign,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Filter,
  RefreshCw,
  PieChart,
  LineChart,
  MapPin,
  UserCheck,
  Target,
  Award
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { Trial, Site, DashboardStats } from '../types/dashboard';

interface ExecutiveStats {
  totalTrials: number;
  activeTrials: number;
  totalSites: number;
  activeSites: number;
  totalPatients: number;
  totalBudget: number;
  averageEnrollmentRate: number;
  completionRate: number;
  monthlyEnrollments: number[];
  trialsByPhase: { phase: string; count: number }[];
  sitePerformance: { siteId: string; siteName: string; enrollments: number; target: number }[];
  budgetUtilization: { 
    allocated: number; 
    spent: number; 
    remaining: number;
    breakdown: {
      dataManagement: number;
      projectManagement: number;
      logistics: number;
      regulatory: number;
      siteManagement: number;
      other: number;
    };
  };
  complianceScore: number;
}

const ExecutiveDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<ExecutiveStats | null>(null);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('enrollment');

  useEffect(() => {
    const loadExecutiveData = async () => {
      try {
        const [dashboardStats, trialsData, sitesData] = await Promise.all([
          dashboardService.getDashboardStats(),
          dashboardService.getTrials(),
          dashboardService.getSites()
        ]);

        // Calculate executive-specific metrics
        const totalBudget = trialsData.reduce((sum, trial) => sum + (trial.budget || 0), 0);
        const completedTrials = trialsData.filter(t => t.status === 'Completed').length;
        const completionRate = trialsData.length > 0 ? (completedTrials / trialsData.length) * 100 : 0;
        
        // Mock data for charts and advanced metrics
        const monthlyEnrollments = [45, 52, 48, 61, 67, 59]; // Last 6 months
        const trialsByPhase = [
          { phase: 'Phase I', count: trialsData.filter(t => t.phase === 'Phase I').length },
          { phase: 'Phase II', count: trialsData.filter(t => t.phase === 'Phase II').length },
          { phase: 'Phase III', count: trialsData.filter(t => t.phase === 'Phase III').length },
          { phase: 'Phase IV', count: trialsData.filter(t => t.phase === 'Phase IV').length }
        ];

        const sitePerformance = sitesData.map(site => ({
          siteId: site.id,
          siteName: site.name,
          enrollments: site.currentPatientCount,
          target: Math.floor(site.maxPatientCapacity * 0.8) // 80% of capacity as target
        }));

        const budgetUtilization = {
          allocated: totalBudget,
          spent: totalBudget * 0.65, // 65% spent
          remaining: totalBudget * 0.35,
          breakdown: {
            dataManagement: totalBudget * 0.18, // 18% of total budget
            projectManagement: totalBudget * 0.15, // 15% of total budget
            logistics: totalBudget * 0.12, // 12% of total budget
            regulatory: totalBudget * 0.10, // 10% of total budget
            siteManagement: totalBudget * 0.08, // 8% of total budget
            other: totalBudget * 0.02 // 2% of total budget
          }
        };

        setStats({
          ...dashboardStats,
          totalBudget,
          completionRate,
          monthlyEnrollments,
          trialsByPhase,
          sitePerformance,
          budgetUtilization,
          complianceScore: 96.5 // Mock compliance score
        });

        setTrials(trialsData);
        setSites(sitesData);
      } catch (error) {
        console.error('Error loading executive data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadExecutiveData();
  }, []);

  const exportData = (format: 'csv' | 'pdf' | 'xlsx') => {
    // Mock export functionality
    const data = {
      trials: trials.length,
      sites: sites.length,
      patients: stats?.totalPatients || 0,
      budget: stats?.totalBudget || 0
    };
    
    const exportContent = JSON.stringify(data, null, 2);
    const blob = new Blob([exportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `executive-report-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Executive Dashboard</h1>
              <p className="text-slate-600 mt-1">Welcome, {user?.firstName} {user?.lastName} - Clinical Research Executive</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <select 
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                  className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="1month">Last Month</option>
                  <option value="3months">Last 3 Months</option>
                  <option value="6months">Last 6 Months</option>
                  <option value="1year">Last Year</option>
                </select>
                <button className="p-2 text-slate-600 hover:text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => exportData('csv')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Total Trials</p>
                <p className="text-2xl font-bold text-slate-900">{stats?.totalTrials || 0}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from last quarter
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Patient Enrollments</p>
                <p className="text-2xl font-bold text-slate-900">{stats?.totalPatients || 0}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% from last month
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Total Budget</p>
                <p className="text-2xl font-bold text-slate-900">€{((stats?.totalBudget || 0) / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-blue-600 flex items-center">
                  <Activity className="h-3 w-3 mr-1" />
                  65% utilized
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Target className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Enrollment Rate</p>
                <p className="text-2xl font-bold text-slate-900">{stats?.averageEnrollmentRate.toFixed(1) || 0}%</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Above target
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Enrollment Trend */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Patient Enrollment Trends</h3>
              <div className="flex items-center space-x-2">
                <LineChart className="h-5 w-5 text-slate-500" />
                <select 
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                  className="text-sm border border-slate-300 rounded px-2 py-1"
                >
                  <option value="enrollment">Enrollments</option>
                  <option value="screening">Screenings</option>
                  <option value="completion">Completions</option>
                </select>
              </div>
            </div>
            <div className="h-64 flex items-end space-x-2">
              {stats?.monthlyEnrollments.map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-blue-500 rounded-t-lg transition-all duration-500 hover:bg-blue-600"
                    style={{ height: `${(value / Math.max(...stats.monthlyEnrollments)) * 200}px` }}
                  ></div>
                  <span className="text-xs text-slate-500 mt-2">
                    {new Date(Date.now() - (5 - index) * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Trials by Phase */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Trials by Phase</h3>
              <PieChart className="h-5 w-5 text-slate-500" />
            </div>
            <div className="space-y-4">
              {stats?.trialsByPhase.map((item, index) => {
                const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500'];
                const total = stats.trialsByPhase.reduce((sum, phase) => sum + phase.count, 0);
                const percentage = total > 0 ? (item.count / total) * 100 : 0;
                
                return (
                  <div key={item.phase} className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full ${colors[index]}`}></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-700">{item.phase}</span>
                        <span className="text-sm text-slate-600">{item.count} trials</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${colors[index]}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm text-slate-500">{percentage.toFixed(0)}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Site Performance & Budget Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Site Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Site Performance</h3>
              <Building2 className="h-5 w-5 text-slate-500" />
            </div>
            <div className="space-y-4">
              {stats?.sitePerformance.slice(0, 4).map((site) => {
                const performanceRate = site.target > 0 ? (site.enrollments / site.target) * 100 : 0;
                const isGoodPerformance = performanceRate >= 80;
                
                return (
                  <div key={site.siteId} className="border border-slate-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-slate-900 truncate">{site.siteName}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        isGoodPerformance ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {performanceRate.toFixed(0)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                      <span>Enrolled: {site.enrollments}</span>
                      <span>Target: {site.target}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${isGoodPerformance ? 'bg-green-500' : 'bg-yellow-500'}`}
                        style={{ width: `${Math.min(performanceRate, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Budget Utilization */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Budget Utilization by Function</h3>
              <DollarSign className="h-5 w-5 text-slate-500" />
            </div>
            <div className="space-y-6">
              {/* Summary */}
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-slate-600">Allocated</p>
                    <p className="text-lg font-semibold text-slate-900">€{((stats?.budgetUtilization.allocated || 0) / 1000000).toFixed(1)}M</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Spent</p>
                    <p className="text-lg font-semibold text-blue-600">€{((stats?.budgetUtilization.spent || 0) / 1000000).toFixed(1)}M</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Remaining</p>
                    <p className="text-lg font-semibold text-green-600">€{((stats?.budgetUtilization.remaining || 0) / 1000000).toFixed(1)}M</p>
                  </div>
                </div>
              </div>

              {/* Functional Breakdown */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-3">Spending Breakdown by Function</h4>
                {stats?.budgetUtilization.breakdown && [
                  { key: 'dataManagement', label: 'Data Management', color: 'bg-blue-500', value: stats.budgetUtilization.breakdown.dataManagement },
                  { key: 'projectManagement', label: 'Project Management', color: 'bg-green-500', value: stats.budgetUtilization.breakdown.projectManagement },
                  { key: 'logistics', label: 'Logistics & Operations', color: 'bg-yellow-500', value: stats.budgetUtilization.breakdown.logistics },
                  { key: 'regulatory', label: 'Regulatory Affairs', color: 'bg-purple-500', value: stats.budgetUtilization.breakdown.regulatory },
                  { key: 'siteManagement', label: 'Site Management', color: 'bg-red-500', value: stats.budgetUtilization.breakdown.siteManagement },
                  { key: 'other', label: 'Other Expenses', color: 'bg-gray-500', value: stats.budgetUtilization.breakdown.other }
                ].map((item) => {
                  const percentage = ((item.value / stats.budgetUtilization.allocated) * 100).toFixed(1);
                  return (
                    <div key={item.key} className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-700 truncate">{item.label}</span>
                          <span className="text-sm text-slate-600 ml-2">€{(item.value / 1000000).toFixed(2)}M ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${item.color}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity & Compliance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Trials Overview */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Active Trials Overview</h3>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 text-sm font-medium text-slate-600">Trial</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-600">Phase</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-600">Enrollment</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-600">Status</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-600">Budget</th>
                  </tr>
                </thead>
                <tbody>
                  {trials.filter(t => ['Active', 'Recruiting'].includes(t.status)).slice(0, 5).map((trial) => (
                    <tr key={trial.id} className="border-b border-slate-100">
                      <td className="py-3">
                        <div>
                          <p className="font-medium text-slate-900 truncate">{trial.title}</p>
                          <p className="text-xs text-slate-500">{trial.protocol}</p>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                          {trial.phase}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{trial.currentEnrolledCount}/{trial.targetPatientCount}</span>
                          <div className="w-16 bg-slate-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-500 h-1.5 rounded-full"
                              style={{ width: `${Math.min((trial.currentEnrolledCount / trial.targetPatientCount) * 100, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          trial.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {trial.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="text-sm font-medium">
                          €{trial.budget ? (trial.budget / 1000000).toFixed(1) + 'M' : 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compliance & Quality Metrics */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Compliance</h3>
              <Award className="h-5 w-5 text-slate-500" />
            </div>
            
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{stats?.complianceScore}%</div>
                <p className="text-sm text-slate-600">Overall Score</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Regulatory Compliance</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <span className="text-xs font-medium">98%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Data Quality</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                    <span className="text-xs font-medium">95%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Protocol Adherence</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                      <div className="bg-yellow-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <span className="text-xs font-medium">92%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Safety Reporting</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '99%' }}></div>
                    </div>
                    <span className="text-xs font-medium">99%</span>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Excellent Performance</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">All metrics above industry standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveDashboardPage;