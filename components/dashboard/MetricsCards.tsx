'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Users, 
  FileText, 
  CheckCircle,
  AlertTriangle,
  Brain
} from 'lucide-react';
import { DashboardMetrics } from '@/types';

interface MetricsCardsProps {
  metrics: DashboardMetrics;
}

export default function MetricsCards({ metrics }: MetricsCardsProps) {
  const cards = [
    {
      title: 'Total Cases',
      value: metrics.totalCases.toLocaleString(),
      change: '+12.5%',
      changeType: 'increase' as const,
      icon: FileText,
      color: 'blue',
      description: 'Total cases in the system'
    },
    {
      title: 'Pending Cases',
      value: metrics.pendingCases.toLocaleString(),
      change: '-8.2%',
      changeType: 'decrease' as const,
      icon: Clock,
      color: 'yellow',
      description: 'Cases awaiting resolution'
    },
    {
      title: 'Resolved Cases',
      value: metrics.resolvedCases.toLocaleString(),
      change: '+15.3%',
      changeType: 'increase' as const,
      icon: CheckCircle,
      color: 'green',
      description: 'Successfully resolved cases'
    },
    {
      title: 'Backlog Reduction',
      value: `${metrics.backlogReduction}%`,
      change: '+2.1%',
      changeType: 'increase' as const,
      icon: TrendingUp,
      color: 'purple',
      description: 'Reduction in case backlog'
    },
    {
      title: 'ADR Success Rate',
      value: `${metrics.adrSuccessRate}%`,
      change: '+5.7%',
      changeType: 'increase' as const,
      icon: Users,
      color: 'indigo',
      description: 'Alternative dispute resolution success'
    },
    {
      title: 'Avg Resolution Time',
      value: `${metrics.averageResolutionTime} days`,
      change: '-12.3%',
      changeType: 'decrease' as const,
      icon: Brain,
      color: 'pink',
      description: 'Average time to resolve cases'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-50',
        icon: 'text-blue-600',
        border: 'border-blue-200'
      },
      yellow: {
        bg: 'bg-yellow-50',
        icon: 'text-yellow-600',
        border: 'border-yellow-200'
      },
      green: {
        bg: 'bg-green-50',
        icon: 'text-green-600',
        border: 'border-green-200'
      },
      purple: {
        bg: 'bg-purple-50',
        icon: 'text-purple-600',
        border: 'border-purple-200'
      },
      indigo: {
        bg: 'bg-indigo-50',
        icon: 'text-indigo-600',
        border: 'border-indigo-200'
      },
      pink: {
        bg: 'bg-pink-50',
        icon: 'text-pink-600',
        border: 'border-pink-200'
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => {
        const colorClasses = getColorClasses(card.color);
        
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`judicial-card p-6 border ${colorClasses.border} hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${colorClasses.bg} rounded-lg flex items-center justify-center`}>
                <card.icon className={`w-6 h-6 ${colorClasses.icon}`} />
              </div>
              <div className="flex items-center space-x-1">
                {card.changeType === 'increase' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <span className={`text-sm font-medium ${
                  card.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {card.change}
                </span>
              </div>
            </div>

            <div className="mb-2">
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {card.value}
              </h3>
              <p className="text-sm text-gray-600">
                {card.title}
              </p>
            </div>

            <p className="text-xs text-gray-500">
              {card.description}
            </p>

            {/* Progress indicator for some cards */}
            {card.title === 'Backlog Reduction' && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{metrics.backlogReduction}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.backlogReduction}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full"
                  />
                </div>
              </div>
            )}

            {card.title === 'ADR Success Rate' && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Success Rate</span>
                  <span>{metrics.adrSuccessRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.adrSuccessRate}%` }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full"
                  />
                </div>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}



