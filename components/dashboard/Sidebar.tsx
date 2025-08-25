'use client';

import { motion } from 'framer-motion';
import { 
  X,
  Home,
  FileText,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  Calendar,
  Brain,
  Scale,
  Clock,
  TrendingUp,
  Shield,
  BookOpen
} from 'lucide-react';
import { User, UserRole } from '@/types';
import NyayaMitraLogo from '@/components/NyayaMitraLogo';

interface SidebarProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ user, isOpen, onClose }: SidebarProps) {
  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      current: true
    },
    {
      name: 'Cases',
      href: '/cases',
      icon: FileText,
      current: false
    },
    {
      name: 'AI Insights',
      href: '/ai-insights',
      icon: Brain,
      current: false
    },
    {
      name: 'ADR Management',
      href: '/adr',
      icon: Scale,
      current: false
    },
    {
      name: 'Calendar',
      href: '/calendar',
      icon: Calendar,
      current: false
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      current: false
    },
    {
      name: 'Legal Research',
      href: '/research',
      icon: BookOpen,
      current: false
    },
    {
      name: 'Users',
      href: '/users',
      icon: Users,
      current: false,
      adminOnly: true
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
      current: false
    }
  ];

  const quickActions = [
    {
      name: 'New Case',
      icon: FileText,
      action: () => console.log('New case')
    },
    {
      name: 'Schedule Hearing',
      icon: Calendar,
      action: () => console.log('Schedule hearing')
    },
    {
      name: 'AI Analysis',
      icon: Brain,
      action: () => console.log('AI analysis')
    }
  ];

  const filteredNavigation = navigationItems.filter(item => 
    !item.adminOnly || user.role === UserRole.ADMINISTRATOR
  );

  return (
    <>
      {/* Mobile sidebar */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 lg:hidden"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <NyayaMitraLogo size="sm" showText={true} />
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* User profile */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.designation}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {filteredNavigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.current
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <button
                  key={action.name}
                  onClick={action.action}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <action.icon className="w-4 h-4" />
                  <span>{action.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:bg-white lg:border-r lg:border-gray-200">
        <div className="flex flex-col flex-1">
          {/* Header */}
          <div className="flex items-center p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <NyayaMitraLogo size="sm" showText={true} />
            </div>
          </div>

          {/* User profile */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.designation}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {filteredNavigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.current
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <button
                  key={action.name}
                  onClick={action.action}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <action.icon className="w-4 h-4" />
                  <span>{action.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Help */}
          <div className="p-4 border-t border-gray-200">
            <a
              href="/help"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Help & Support</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}



