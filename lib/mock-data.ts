import { 
  User, 
  UserRole, 
  Case, 
  CaseType, 
  CaseCategory, 
  CaseStatus, 
  Priority, 
  ADRStatus,
  Document,
  DocumentType,
  TimelineEvent,
  TimelineEventType,
  DashboardMetrics,
  CaseDistribution,
  MonthlyTrend,
  PriorityBreakdown,
  AIInsights,
  Complexity,
  ADRType
} from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'judge-1',
    email: 'justice.sharma@courts.gov.in',
    name: 'Hon\'ble Justice Rajesh Sharma',
    role: UserRole.JUDGE,
    courtId: 'delhi-hc',
    designation: 'High Court Judge',
    avatar: '/avatars/judge-1.jpg',
    createdAt: new Date('2020-01-15'),
    lastLogin: new Date(),
    isActive: true
  },
  {
    id: 'judge-2',
    email: 'justice.patel@courts.gov.in',
    name: 'Hon\'ble Justice Priya Patel',
    role: UserRole.JUDGE,
    courtId: 'mumbai-hc',
    designation: 'High Court Judge',
    avatar: '/avatars/judge-2.jpg',
    createdAt: new Date('2019-03-20'),
    lastLogin: new Date(),
    isActive: true
  },
  {
    id: 'staff-1',
    email: 'clerk.kumar@courts.gov.in',
    name: 'Ramesh Kumar',
    role: UserRole.COURT_STAFF,
    courtId: 'delhi-hc',
    designation: 'Senior Court Clerk',
    avatar: '/avatars/staff-1.jpg',
    createdAt: new Date('2018-06-10'),
    lastLogin: new Date(),
    isActive: true
  },
  {
    id: 'admin-1',
    email: 'admin@nyayamitra.gov.in',
    name: 'System Administrator',
    role: UserRole.ADMINISTRATOR,
    designation: 'System Administrator',
    avatar: '/avatars/admin-1.jpg',
    createdAt: new Date('2020-01-01'),
    lastLogin: new Date(),
    isActive: true
  }
];

// Mock Cases
export const mockCases: Case[] = [
  {
    id: 'case-1',
    caseNumber: 'CS/2023/001',
    title: 'ABC Corporation vs XYZ Industries Ltd',
    petitioner: 'ABC Corporation',
    respondent: 'XYZ Industries Ltd',
    caseType: CaseType.COMMERCIAL,
    category: CaseCategory.CONTRACT_BREACH,
    status: CaseStatus.IN_PROGRESS,
    priority: Priority.HIGH,
    filingDate: new Date('2023-03-15'),
    lastHearingDate: new Date('2023-11-20'),
    nextHearingDate: new Date('2023-12-15'),
    assignedJudgeId: 'judge-1',
    assignedJudgeName: 'Hon\'ble Justice Rajesh Sharma',
    courtId: 'delhi-hc',
    courtName: 'Delhi High Court',
    documents: [
      {
        id: 'doc-1',
        caseId: 'case-1',
        name: 'Original Petition',
        type: DocumentType.PETITION,
        url: '/documents/petition-1.pdf',
        size: 2048576,
        uploadedBy: 'staff-1',
        uploadedAt: new Date('2023-03-15'),
        isProcessed: true,
        aiExtractedData: {
          keyFacts: ['Contract breach', 'Payment default', 'Damages claimed'],
          parties: ['ABC Corporation', 'XYZ Industries Ltd'],
          claims: ['Breach of contract', 'Non-payment'],
          reliefs: ['Specific performance', 'Damages'],
          dates: [new Date('2023-03-15')],
          amounts: [5000000],
          confidence: 0.92
        }
      }
    ],
    timeline: [
      {
        id: 'timeline-1',
        caseId: 'case-1',
        type: TimelineEventType.FILING,
        title: 'Case Filed',
        description: 'Original petition filed by ABC Corporation',
        date: new Date('2023-03-15'),
        createdBy: 'staff-1'
      },
      {
        id: 'timeline-2',
        caseId: 'case-1',
        type: TimelineEventType.HEARING,
        title: 'First Hearing',
        description: 'Preliminary hearing conducted',
        date: new Date('2023-11-20'),
        createdBy: 'judge-1'
      }
    ],
    aiInsights: {
      caseId: 'case-1',
      complexity: Complexity.MODERATE,
      estimatedDuration: 120,
      recommendedActions: [
        {
          id: 'action-1',
          title: 'Document Review',
          description: 'Review submitted documents for completeness',
          priority: Priority.HIGH,
          estimatedTime: 2,
          category: 'documentation' as any
        }
      ],
      riskFactors: [
        {
          id: 'risk-1',
          title: 'Document Incompleteness',
          description: 'Some key documents may be missing',
          severity: 'medium',
          mitigation: 'Request additional documentation'
        }
      ],
      similarCases: [
        {
          id: 'sim-1',
          caseNumber: 'CS/2022/045',
          title: 'Similar commercial dispute',
          outcome: 'Resolved through mediation',
          duration: 90,
          similarity: 0.85
        }
      ],
      legalResearch: [
        {
          id: 'lr-1',
          topic: 'Commercial contract disputes',
          summary: 'Relevant legal framework identified',
          relevantStatutes: ['Indian Contract Act, 1872'],
          precedents: ['Hadley v Baxendale (1854)'],
          confidence: 0.88
        }
      ],
      adrRecommendation: {
        isRecommended: true,
        reason: 'Commercial dispute with settlement potential',
        type: ADRType.MEDIATION,
        estimatedSuccessRate: 0.75,
        estimatedDuration: 45
      },
      lastUpdated: new Date()
    },
    predictedResolutionDate: new Date('2024-03-15'),
    adrStatus: ADRStatus.PENDING,
    createdAt: new Date('2023-03-15'),
    updatedAt: new Date()
  },
  {
    id: 'case-2',
    caseNumber: 'CS/2023/002',
    title: 'Land Dispute - Village Panchayat vs Developers',
    petitioner: 'Village Panchayat, Ramnagar',
    respondent: 'Greenfield Developers Pvt Ltd',
    caseType: CaseType.CIVIL,
    category: CaseCategory.LAND_DISPUTE,
    status: CaseStatus.PENDING,
    priority: Priority.URGENT,
    filingDate: new Date('2023-06-10'),
    assignedJudgeId: 'judge-2',
    assignedJudgeName: 'Hon\'ble Justice Priya Patel',
    courtId: 'mumbai-hc',
    courtName: 'Mumbai High Court',
    documents: [],
    timeline: [
      {
        id: 'timeline-3',
        caseId: 'case-2',
        type: TimelineEventType.FILING,
        title: 'Case Filed',
        description: 'Land dispute petition filed',
        date: new Date('2023-06-10'),
        createdBy: 'staff-1'
      }
    ],
    aiInsights: {
      caseId: 'case-2',
      complexity: Complexity.COMPLEX,
      estimatedDuration: 240,
      recommendedActions: [],
      riskFactors: [],
      similarCases: [],
      legalResearch: [],
      adrRecommendation: {
        isRecommended: false,
        reason: 'Complex land dispute requiring judicial intervention',
        type: ADRType.MEDIATION,
        estimatedSuccessRate: 0.3,
        estimatedDuration: 90
      },
      lastUpdated: new Date()
    },
    adrStatus: ADRStatus.NOT_APPLICABLE,
    createdAt: new Date('2023-06-10'),
    updatedAt: new Date()
  },
  {
    id: 'case-3',
    caseNumber: 'CS/2023/003',
    title: 'Intellectual Property - TechCorp vs StartupXYZ',
    petitioner: 'TechCorp Solutions Ltd',
    respondent: 'StartupXYZ Innovations',
    caseType: CaseType.COMMERCIAL,
    category: CaseCategory.INTELLECTUAL_PROPERTY,
    status: CaseStatus.HEARING_SCHEDULED,
    priority: Priority.MEDIUM,
    filingDate: new Date('2023-08-20'),
    nextHearingDate: new Date('2023-12-20'),
    assignedJudgeId: 'judge-1',
    assignedJudgeName: 'Hon\'ble Justice Rajesh Sharma',
    courtId: 'delhi-hc',
    courtName: 'Delhi High Court',
    documents: [],
    timeline: [],
    aiInsights: {
      caseId: 'case-3',
      complexity: Complexity.VERY_COMPLEX,
      estimatedDuration: 365,
      recommendedActions: [],
      riskFactors: [],
      similarCases: [],
      legalResearch: [],
      adrRecommendation: {
        isRecommended: true,
        reason: 'IP disputes often benefit from expert mediation',
        type: ADRType.ARBITRATION,
        estimatedSuccessRate: 0.65,
        estimatedDuration: 120
      },
      lastUpdated: new Date()
    },
    adrStatus: ADRStatus.IN_PROGRESS,
    createdAt: new Date('2023-08-20'),
    updatedAt: new Date()
  }
];

// Mock Dashboard Metrics
export const mockDashboardMetrics: DashboardMetrics = {
  totalCases: 1547,
  pendingCases: 892,
  resolvedCases: 655,
  averageResolutionTime: 180,
  backlogReduction: 15.5,
  adrSuccessRate: 68.2,
  caseDistribution: [
    { category: CaseCategory.CONTRACT_BREACH, count: 234, percentage: 15.1 },
    { category: CaseCategory.LAND_DISPUTE, count: 189, percentage: 12.2 },
    { category: CaseCategory.DIVORCE, count: 156, percentage: 10.1 },
    { category: CaseCategory.CORPORATE_DISPUTE, count: 134, percentage: 8.7 },
    { category: CaseCategory.INTELLECTUAL_PROPERTY, count: 89, percentage: 5.8 },
    { category: CaseCategory.OTHER, count: 745, percentage: 48.1 }
  ],
  monthlyTrends: [
    { month: 'Jan 2023', filed: 45, resolved: 38, backlog: 892 },
    { month: 'Feb 2023', filed: 52, resolved: 41, backlog: 903 },
    { month: 'Mar 2023', filed: 48, resolved: 44, backlog: 907 },
    { month: 'Apr 2023', filed: 55, resolved: 47, backlog: 915 },
    { month: 'May 2023', filed: 51, resolved: 49, backlog: 917 },
    { month: 'Jun 2023', filed: 58, resolved: 52, backlog: 923 },
    { month: 'Jul 2023', filed: 54, resolved: 56, backlog: 921 },
    { month: 'Aug 2023', filed: 61, resolved: 58, backlog: 924 },
    { month: 'Sep 2023', filed: 57, resolved: 61, backlog: 920 },
    { month: 'Oct 2023', filed: 63, resolved: 64, backlog: 919 },
    { month: 'Nov 2023', filed: 59, resolved: 67, backlog: 911 },
    { month: 'Dec 2023', filed: 66, resolved: 70, backlog: 907 }
  ],
  priorityBreakdown: [
    { priority: Priority.URGENT, count: 89, percentage: 5.8 },
    { priority: Priority.HIGH, count: 234, percentage: 15.1 },
    { priority: Priority.MEDIUM, count: 567, percentage: 36.7 },
    { priority: Priority.LOW, count: 657, percentage: 42.4 }
  ]
};

// Mock Courts
export const mockCourts = [
  { id: 'delhi-hc', name: 'Delhi High Court', location: 'New Delhi' },
  { id: 'mumbai-hc', name: 'Mumbai High Court', location: 'Mumbai' },
  { id: 'bangalore-hc', name: 'Karnataka High Court', location: 'Bangalore' },
  { id: 'chennai-hc', name: 'Madras High Court', location: 'Chennai' },
  { id: 'kolkata-hc', name: 'Calcutta High Court', location: 'Kolkata' }
];

// Mock Notifications
export const mockNotifications = [
  {
    id: 'notif-1',
    userId: 'judge-1',
    type: 'case_assigned' as any,
    title: 'New Case Assigned',
    message: 'Case CS/2023/004 has been assigned to you',
    isRead: false,
    createdAt: new Date(),
    metadata: { caseId: 'case-4' }
  },
  {
    id: 'notif-2',
    userId: 'judge-1',
    type: 'hearing_scheduled' as any,
    title: 'Hearing Scheduled',
    message: 'Hearing for case CS/2023/001 scheduled for Dec 15, 2023',
    isRead: true,
    createdAt: new Date('2023-11-25'),
    metadata: { caseId: 'case-1', hearingDate: '2023-12-15' }
  }
];

// Helper function to get user by ID
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

// Helper function to get case by ID
export const getCaseById = (id: string): Case | undefined => {
  return mockCases.find(caseItem => caseItem.id === id);
};

// Helper function to get cases by judge ID
export const getCasesByJudgeId = (judgeId: string): Case[] => {
  return mockCases.filter(caseItem => caseItem.assignedJudgeId === judgeId);
};

// Helper function to get notifications by user ID
export const getNotificationsByUserId = (userId: string) => {
  return mockNotifications.filter(notification => notification.userId === userId);
};



