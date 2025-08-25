// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  courtId?: string;
  designation: string;
  avatar?: string;
  createdAt: Date;
  lastLogin: Date;
  isActive: boolean;
}

export enum UserRole {
  JUDGE = 'judge',
  COURT_STAFF = 'court_staff',
  ADMINISTRATOR = 'administrator',
  CLERK = 'clerk'
}

// Case Types
export interface Case {
  id: string;
  caseNumber: string;
  title: string;
  petitioner: string;
  respondent: string;
  caseType: CaseType;
  category: CaseCategory;
  status: CaseStatus;
  priority: Priority;
  filingDate: Date;
  lastHearingDate?: Date;
  nextHearingDate?: Date;
  assignedJudgeId: string;
  assignedJudgeName: string;
  courtId: string;
  courtName: string;
  documents: Document[];
  timeline: TimelineEvent[];
  aiInsights: AIInsights;
  predictedResolutionDate?: Date;
  adrStatus: ADRStatus;
  createdAt: Date;
  updatedAt: Date;
}

export enum CaseType {
  CIVIL = 'civil',
  CRIMINAL = 'criminal',
  FAMILY = 'family',
  COMMERCIAL = 'commercial',
  CONSTITUTIONAL = 'constitutional',
  LABOR = 'labor',
  TAX = 'tax',
  ENVIRONMENTAL = 'environmental'
}

export enum CaseCategory {
  LAND_DISPUTE = 'land_dispute',
  CONTRACT_BREACH = 'contract_breach',
  DIVORCE = 'divorce',
  MAINTENANCE = 'maintenance',
  THEFT = 'theft',
  ASSAULT = 'assault',
  FRAUD = 'fraud',
  CORPORATE_DISPUTE = 'corporate_dispute',
  INTELLECTUAL_PROPERTY = 'intellectual_property',
  OTHER = 'other'
}

export enum CaseStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  HEARING_SCHEDULED = 'hearing_scheduled',
  ADR_IN_PROGRESS = 'adr_in_progress',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  TRANSFERRED = 'transferred'
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum ADRStatus {
  NOT_APPLICABLE = 'not_applicable',
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  SUCCESSFUL = 'successful',
  FAILED = 'failed'
}

// Document Types
export interface Document {
  id: string;
  caseId: string;
  name: string;
  type: DocumentType;
  url: string;
  size: number;
  uploadedBy: string;
  uploadedAt: Date;
  aiExtractedData?: ExtractedData;
  isProcessed: boolean;
}

export enum DocumentType {
  PETITION = 'petition',
  AFFIDAVIT = 'affidavit',
  EVIDENCE = 'evidence',
  ORDER = 'order',
  JUDGMENT = 'judgment',
  OTHER = 'other'
}

export interface ExtractedData {
  keyFacts: string[];
  parties: string[];
  claims: string[];
  reliefs: string[];
  dates: Date[];
  amounts: number[];
  confidence: number;
}

// Timeline Types
export interface TimelineEvent {
  id: string;
  caseId: string;
  type: TimelineEventType;
  title: string;
  description: string;
  date: Date;
  createdBy: string;
  metadata?: Record<string, any>;
}

export enum TimelineEventType {
  FILING = 'filing',
  HEARING = 'hearing',
  ORDER = 'order',
  ADR_SESSION = 'adr_session',
  DOCUMENT_UPLOAD = 'document_upload',
  STATUS_CHANGE = 'status_change'
}

// AI Insights Types
export interface AIInsights {
  caseId: string;
  complexity: Complexity;
  estimatedDuration: number; // in days
  recommendedActions: RecommendedAction[];
  riskFactors: RiskFactor[];
  similarCases: SimilarCase[];
  legalResearch: LegalResearch[];
  adrRecommendation: ADRRecommendation;
  lastUpdated: Date;
}

export enum Complexity {
  SIMPLE = 'simple',
  MODERATE = 'moderate',
  COMPLEX = 'complex',
  VERY_COMPLEX = 'very_complex'
}

export interface RecommendedAction {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  estimatedTime: number; // in hours
  category: ActionCategory;
}

export enum ActionCategory {
  DOCUMENTATION = 'documentation',
  HEARING = 'hearing',
  ADR = 'adr',
  RESEARCH = 'research',
  ADMINISTRATIVE = 'administrative'
}

export interface RiskFactor {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  mitigation: string;
}

export interface SimilarCase {
  id: string;
  caseNumber: string;
  title: string;
  outcome: string;
  duration: number;
  similarity: number; // percentage
}

export interface LegalResearch {
  id: string;
  topic: string;
  summary: string;
  relevantStatutes: string[];
  precedents: string[];
  confidence: number;
}

export interface ADRRecommendation {
  isRecommended: boolean;
  reason: string;
  type: ADRType;
  estimatedSuccessRate: number;
  estimatedDuration: number;
}

export enum ADRType {
  MEDIATION = 'mediation',
  ARBITRATION = 'arbitration',
  CONCILIATION = 'conciliation',
  LOK_ADALAT = 'lok_adalat'
}

// Dashboard Types
export interface DashboardMetrics {
  totalCases: number;
  pendingCases: number;
  resolvedCases: number;
  averageResolutionTime: number;
  backlogReduction: number;
  adrSuccessRate: number;
  caseDistribution: CaseDistribution[];
  monthlyTrends: MonthlyTrend[];
  priorityBreakdown: PriorityBreakdown[];
}

export interface CaseDistribution {
  category: CaseCategory;
  count: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: string;
  filed: number;
  resolved: number;
  backlog: number;
}

export interface PriorityBreakdown {
  priority: Priority;
  count: number;
  percentage: number;
}

// API Response Types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface CaseForm {
  title: string;
  petitioner: string;
  respondent: string;
  caseType: CaseType;
  category: CaseCategory;
  priority: Priority;
  description: string;
  documents: File[];
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  metadata?: Record<string, any>;
}

export enum NotificationType {
  CASE_ASSIGNED = 'case_assigned',
  HEARING_SCHEDULED = 'hearing_scheduled',
  DOCUMENT_UPLOADED = 'document_uploaded',
  STATUS_CHANGED = 'status_changed',
  ADR_UPDATE = 'adr_update',
  SYSTEM_ALERT = 'system_alert'
}



