'use client';

import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  User, 
  FileText, 
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  CheckCircle,
  Pause,
  Play
} from 'lucide-react';
import { Case, CaseStatus, Priority } from '@/types';
import { format } from 'date-fns';

interface CaseListProps {
  cases: Case[];
  onCaseSelect: (caseItem: Case) => void;
  selectedCase: Case | null;
}

export default function CaseList({ cases, onCaseSelect, selectedCase }: CaseListProps) {
  const getStatusColor = (status: CaseStatus) => {
    switch (status) {
      case CaseStatus.PENDING:
        return 'bg-yellow-100 text-yellow-800';
      case CaseStatus.IN_PROGRESS:
        return 'bg-blue-100 text-blue-800';
      case CaseStatus.HEARING_SCHEDULED:
        return 'bg-purple-100 text-purple-800';
      case CaseStatus.ADR_IN_PROGRESS:
        return 'bg-indigo-100 text-indigo-800';
      case CaseStatus.RESOLVED:
        return 'bg-green-100 text-green-800';
      case CaseStatus.DISMISSED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.URGENT:
        return 'bg-red-100 text-red-800 border-red-200';
      case Priority.HIGH:
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case Priority.MEDIUM:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case Priority.LOW:
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: CaseStatus) => {
    switch (status) {
      case CaseStatus.PENDING:
        return Pause;
      case CaseStatus.IN_PROGRESS:
        return Play;
      case CaseStatus.HEARING_SCHEDULED:
        return Calendar;
      case CaseStatus.ADR_IN_PROGRESS:
        return User;
      case CaseStatus.RESOLVED:
        return CheckCircle;
      case CaseStatus.DISMISSED:
        return AlertTriangle;
      default:
        return Clock;
    }
  };

  const formatDate = (date: Date) => {
    return format(date, 'MMM dd, yyyy');
  };

  const getDaysRemaining = (date: Date) => {
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (cases.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No cases found</h3>
        <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {cases.map((caseItem, index) => {
        const StatusIcon = getStatusIcon(caseItem.status);
        const isSelected = selectedCase?.id === caseItem.id;
        const daysRemaining = caseItem.nextHearingDate ? getDaysRemaining(caseItem.nextHearingDate) : null;

        return (
          <motion.div
            key={caseItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className={`judicial-card p-6 cursor-pointer transition-all duration-200 ${
              isSelected 
                ? 'ring-2 ring-blue-500 bg-blue-50' 
                : 'hover:shadow-md hover:bg-gray-50'
            }`}
            onClick={() => onCaseSelect(caseItem)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {caseItem.caseNumber}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(caseItem.status)}`}>
                    {caseItem.status.replace('_', ' ')}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(caseItem.priority)}`}>
                    {caseItem.priority}
                  </span>
                </div>

                <h4 className="text-base font-medium text-gray-900 mb-2">
                  {caseItem.title}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>
                      <span className="font-medium">Petitioner:</span> {caseItem.petitioner}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>
                      <span className="font-medium">Respondent:</span> {caseItem.respondent}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Filed: {formatDate(caseItem.filingDate)}</span>
                    </div>
                    {caseItem.nextHearingDate && (
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>Next: {formatDate(caseItem.nextHearingDate)}</span>
                        {daysRemaining !== null && (
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            daysRemaining <= 7 
                              ? 'bg-red-100 text-red-800' 
                              : daysRemaining <= 30 
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                          }`}>
                            {daysRemaining} days
                          </span>
                        )}
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <FileText className="w-4 h-4" />
                      <span>{caseItem.documents.length} docs</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <StatusIcon className="w-5 h-5 text-gray-400" />
                    <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>

                {/* AI Insights Preview */}
                {caseItem.aiInsights && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">AI Insights</span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {caseItem.aiInsights.complexity} complexity
                      </span>
                    </div>
                    <div className="mt-2 flex items-center space-x-4 text-xs text-gray-600">
                      <span>Est. Duration: {caseItem.aiInsights.estimatedDuration} days</span>
                      {caseItem.aiInsights.adrRecommendation.isRecommended && (
                        <span className="text-green-600 font-medium">ADR Recommended</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors">
                  <Eye className="w-4 h-4" />
                  <span>View</span>
                </button>
                <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded transition-colors">
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              </div>
              
              {caseItem.predictedResolutionDate && (
                <div className="text-xs text-gray-500">
                  Predicted: {formatDate(caseItem.predictedResolutionDate)}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}



