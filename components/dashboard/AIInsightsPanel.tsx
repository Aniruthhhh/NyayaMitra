'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  Users,
  FileText,
  Calendar,
  ArrowRight,
  Lightbulb,
  Target,
  Shield,
  Zap
} from 'lucide-react';
import { Case, User, Complexity, Priority } from '@/types';

interface AIInsightsPanelProps {
  selectedCase: Case | null;
  user: User;
}

export default function AIInsightsPanel({ selectedCase, user }: AIInsightsPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!selectedCase) {
    return (
      <div className="judicial-card p-6">
        <div className="text-center py-8">
          <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            AI Insights Panel
          </h3>
          <p className="text-gray-500 text-sm">
            Select a case to view AI-powered insights and recommendations
          </p>
        </div>
      </div>
    );
  }

  const { aiInsights } = selectedCase;

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Brain },
    { id: 'actions', name: 'Actions', icon: Target },
    { id: 'risks', name: 'Risks', icon: AlertTriangle },
    { id: 'research', name: 'Research', icon: FileText },
    { id: 'adr', name: 'ADR', icon: Users }
  ];

  const getComplexityColor = (complexity: Complexity) => {
    switch (complexity) {
      case Complexity.SIMPLE:
        return 'text-green-600 bg-green-100';
      case Complexity.MODERATE:
        return 'text-yellow-600 bg-yellow-100';
      case Complexity.COMPLEX:
        return 'text-orange-600 bg-orange-100';
      case Complexity.VERY_COMPLEX:
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case Priority.URGENT:
        return AlertTriangle;
      case Priority.HIGH:
        return TrendingUp;
      case Priority.MEDIUM:
        return Clock;
      case Priority.LOW:
        return CheckCircle;
      default:
        return Clock;
    }
  };

  return (
    <div className="judicial-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">AI Insights</h2>
            <p className="text-sm text-gray-500">Case {selectedCase.caseNumber}</p>
          </div>
        </div>
        <div className="ai-processing px-3 py-1 rounded-full text-white text-xs font-medium">
          Live Analysis
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
        {tabs.map((tab) => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Case Summary */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">Case Summary</h3>
              <p className="text-sm text-blue-800">
                {selectedCase.title} involves a {selectedCase.category.replace('_', ' ')} dispute 
                between {selectedCase.petitioner} and {selectedCase.respondent}. 
                AI analysis indicates {aiInsights.complexity} complexity with an estimated 
                resolution time of {aiInsights.estimatedDuration} days.
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{aiInsights.estimatedDuration}</div>
                <div className="text-xs text-gray-500">Days to Resolution</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className={`text-sm font-medium px-2 py-1 rounded-full inline-block ${getComplexityColor(aiInsights.complexity)}`}>
                  {aiInsights.complexity}
                </div>
                <div className="text-xs text-gray-500 mt-1">Complexity</div>
              </div>
            </div>

            {/* ADR Recommendation */}
            {aiInsights.adrRecommendation.isRecommended && (
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="text-sm font-semibold text-green-900">ADR Recommended</h3>
                </div>
                <p className="text-sm text-green-800 mb-2">
                  {aiInsights.adrRecommendation.reason}
                </p>
                <div className="flex items-center justify-between text-xs text-green-700">
                  <span>Type: {aiInsights.adrRecommendation.type}</span>
                  <span>Success Rate: {Math.round(aiInsights.adrRecommendation.estimatedSuccessRate * 100)}%</span>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'actions' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Recommended Actions</h3>
            {aiInsights.recommendedActions.map((action, index) => {
              const PriorityIcon = getPriorityIcon(action.priority);
              return (
                <div key={action.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{action.title}</h4>
                    <div className="flex items-center space-x-1">
                      <PriorityIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-500 capitalize">{action.priority}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{action.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Est. Time: {action.estimatedTime}h</span>
                    <span className="capitalize">{action.category}</span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {activeTab === 'risks' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Risk Factors</h3>
            {aiInsights.riskFactors.map((risk) => (
              <div key={risk.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{risk.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    risk.severity === 'high' ? 'bg-red-100 text-red-800' :
                    risk.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {risk.severity}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{risk.description}</p>
                <p className="text-xs text-gray-500">
                  <span className="font-medium">Mitigation:</span> {risk.mitigation}
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'research' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Legal Research</h3>
            {aiInsights.legalResearch.map((research) => (
              <div key={research.id} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">{research.topic}</h4>
                <p className="text-sm text-gray-600 mb-3">{research.summary}</p>
                
                <div className="space-y-2">
                  <div>
                    <h5 className="text-xs font-medium text-gray-700 mb-1">Relevant Statutes:</h5>
                    <div className="space-y-1">
                      {research.relevantStatutes.map((statute, index) => (
                        <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          {statute}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-xs font-medium text-gray-700 mb-1">Precedents:</h5>
                    <div className="space-y-1">
                      {research.precedents.map((precedent, index) => (
                        <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          {precedent}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-3 text-xs text-gray-500">
                  Confidence: {Math.round(research.confidence * 100)}%
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'adr' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-4">ADR Analysis</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-3">
                <Users className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-blue-900">ADR Recommendation</h4>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">Recommended:</span>
                  <span className={`text-sm font-medium ${
                    aiInsights.adrRecommendation.isRecommended ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {aiInsights.adrRecommendation.isRecommended ? 'Yes' : 'No'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">Type:</span>
                  <span className="text-sm font-medium text-blue-900">
                    {aiInsights.adrRecommendation.type}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">Success Rate:</span>
                  <span className="text-sm font-medium text-blue-900">
                    {Math.round(aiInsights.adrRecommendation.estimatedSuccessRate * 100)}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">Duration:</span>
                  <span className="text-sm font-medium text-blue-900">
                    {aiInsights.adrRecommendation.estimatedDuration} days
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-blue-800 mt-3">
                {aiInsights.adrRecommendation.reason}
              </p>
            </div>

            {/* Similar Cases */}
            {aiInsights.similarCases.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Similar Cases</h4>
                <div className="space-y-3">
                  {aiInsights.similarCases.map((similarCase) => (
                    <div key={similarCase.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-sm font-medium text-gray-900">{similarCase.caseNumber}</h5>
                        <span className="text-xs text-gray-500">{similarCase.similarity}% similar</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{similarCase.title}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Outcome: {similarCase.outcome}</span>
                        <span>{similarCase.duration} days</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            <Zap className="w-4 h-4" />
            <span>Generate Report</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
            <Calendar className="w-4 h-4" />
            <span>Schedule ADR</span>
          </button>
        </div>
      </div>
    </div>
  );
}



