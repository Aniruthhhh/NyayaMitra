'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Scale, 
  Menu, 
  Bell, 
  Search, 
  Plus, 
  Filter,
  Calendar,
  TrendingUp,
  Users,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  MoreVertical
} from 'lucide-react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import Sidebar from '@/components/dashboard/Sidebar';
import MetricsCards from '@/components/dashboard/MetricsCards';
import CaseList from '@/components/dashboard/CaseList';
import AIInsightsPanel from '@/components/dashboard/AIInsightsPanel';
import { mockCases, mockDashboardMetrics, getUserById } from '@/lib/mock-data';
import { User, Case } from '@/types';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [cases, setCases] = useState<Case[]>([]);
  const [metrics, setMetrics] = useState(mockDashboardMetrics);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    // Simulate getting user from auth context
    const currentUser = getUserById('judge-1');
    setUser(currentUser || null);
    
    // Get cases for the current user
    const userCases = mockCases.filter(c => c.assignedJudgeId === 'judge-1');
    setCases(userCases);
  }, []);

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.caseNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || caseItem.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        user={user} 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <DashboardHeader 
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Dashboard content */}
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user.name}
              </h1>
              <p className="text-gray-600">
                Here's what's happening with your cases today
              </p>
            </motion.div>

            {/* Metrics Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <MetricsCards metrics={metrics} />
            </motion.div>

            {/* Main content grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cases Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2"
              >
                <div className="judicial-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 mb-1">
                        My Cases
                      </h2>
                      <p className="text-sm text-gray-600">
                        {filteredCases.length} of {cases.length} cases
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <Plus className="w-4 h-4" />
                      <span>New Case</span>
                    </button>
                  </div>

                  {/* Search and filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search cases..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="hearing_scheduled">Hearing Scheduled</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>

                  {/* Case List */}
                  <CaseList 
                    cases={filteredCases}
                    onCaseSelect={setSelectedCase}
                    selectedCase={selectedCase}
                  />
                </div>
              </motion.div>

              {/* AI Insights Panel */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <AIInsightsPanel 
                  selectedCase={selectedCase}
                  user={user}
                />
              </motion.div>
            </div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <div className="judicial-card p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {cases.slice(0, 5).map((caseItem, index) => (
                    <div key={caseItem.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Case {caseItem.caseNumber} updated
                        </p>
                        <p className="text-xs text-gray-500">
                          {caseItem.title}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400">
                        {index === 0 ? '2 hours ago' : 
                         index === 1 ? '4 hours ago' : 
                         index === 2 ? '1 day ago' : 
                         index === 3 ? '2 days ago' : '3 days ago'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}



