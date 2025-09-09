export interface Site {
  id: string;
  name: string;
  location: string;
  address: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  isActive: boolean;
  capabilities: string[];
  maxPatientCapacity: number;
  currentPatientCount: number;
  certifications: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Trial {
  id: string;
  title: string;
  protocol: string;
  description: string;
  phase: 'Phase I' | 'Phase II' | 'Phase III' | 'Phase IV';
  status: 'Planning' | 'Recruiting' | 'Active' | 'Suspended' | 'Completed' | 'Terminated';
  cancerType: string;
  principalInvestigator: string;
  sponsor: string;
  studyDesign: string;
  primaryEndpoint: string;
  secondaryEndpoints: string[];
  inclusionCriteria: string[];
  exclusionCriteria: string[];
  targetPatientCount: number;
  currentEnrolledCount: number;
  image?: string;
  startDate: Date;
  expectedEndDate: Date;
  actualEndDate?: Date;
  sites: string[]; // Site IDs
  estimatedDuration: string;
  budget?: number;
  documents: TrialDocument[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TrialDocument {
  id: string;
  name: string;
  type: 'Protocol' | 'Consent Form' | 'Amendment' | 'Report' | 'Other';
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface TrialSiteAssociation {
  trialId: string;
  siteId: string;
  status: 'Pending' | 'Approved' | 'Active' | 'Suspended' | 'Completed';
  patientTarget: number;
  patientEnrolled: number;
  startDate?: Date;
  principalInvestigator: string;
  coordinators: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvestigatorCertification {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: Date;
  expiryDate?: Date;
  certificateNumber: string;
  status: 'Active' | 'Expired' | 'Pending_Renewal';
}

export interface InvestigatorTraining {
  id: string;
  courseName: string;
  trainingType: 'GCP' | 'Protocol_Specific' | 'Safety' | 'Regulatory' | 'Other';
  completionDate?: Date;
  expiryDate?: Date;
  status: 'Completed' | 'Pending' | 'In_Progress' | 'Expired';
  provider: string;
  certificateUrl?: string;
}

export interface Investigator {
  id: string;
  firstName: string;
  lastName: string;
  title: string; // Dr., Prof., etc.
  email: string;
  phone: string;
  medicalLicenseNumber: string;
  specializations: string[];
  experience: string; // Years of experience
  affiliatedSites: string[]; // Site IDs
  certifications: InvestigatorCertification[];
  training: InvestigatorTraining[];
  cv?: string; // CV file URL
  isActive: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvestigatorSiteAssociation {
  investigatorId: string;
  siteId: string;
  role: 'Principal_Investigator' | 'Sub_Investigator' | 'Study_Coordinator';
  startDate: Date;
  endDate?: Date;
  isActive: boolean;
  trials: string[]; // Trial IDs where this investigator is involved at this site
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option
  explanation?: string;
}

export interface TrainingRequest {
  id: string;
  investigatorId: string;
  investigatorName: string;
  courseName: string;
  trainingType: 'GCP' | 'Protocol_Specific' | 'Safety' | 'Regulatory' | 'Other';
  description: string;
  videoUrl?: string;
  documentUrls: string[];
  assessmentQuestions: AssessmentQuestion[];
  dueDate?: Date;
  status: 'Sent' | 'In_Progress' | 'Completed' | 'Failed' | 'Expired';
  sentBy: string; // Project Manager ID
  sentAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  score?: number; // Assessment score out of 100
  passingScore: number;
  attempts: TrainingAttempt[];
  notes?: string;
}

export interface TrainingAttempt {
  id: string;
  attemptNumber: number;
  startedAt: Date;
  completedAt?: Date;
  answers: { questionId: string; selectedOption: number }[];
  score?: number;
  passed: boolean;
}

export interface CreateTrainingRequestData {
  investigatorId: string;
  courseName: string;
  trainingType: TrainingRequest['trainingType'];
  description: string;
  videoUrl?: string;
  documentUrls: string[];
  assessmentQuestions: Omit<AssessmentQuestion, 'id'>[];
  dueDate?: Date;
  passingScore: number;
  notes?: string;
}

export interface DashboardStats {
  totalTrials: number;
  activeTrials: number;
  totalSites: number;
  activeSites: number;
  totalPatients: number;
  recruitingTrials: number;
  completedTrials: number;
  averageEnrollmentRate: number;
}

export interface CreateTrialRequest {
  title: string;
  protocol: string;
  description: string;
  phase: Trial['phase'];
  cancerType: string;
  principalInvestigator: string;
  sponsor: string;
  studyDesign: string;
  primaryEndpoint: string;
  secondaryEndpoints: string[];
  inclusionCriteria: string[];
  exclusionCriteria: string[];
  targetPatientCount: number;
  startDate: Date;
  expectedEndDate: Date;
  estimatedDuration: string;
  budget?: number;
  image?: string;
}

export interface CreateSiteRequest {
  name: string;
  location: string;
  address: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  capabilities: string[];
  maxPatientCapacity: number;
  certifications: string[];
}

export interface UpdateTrialRequest extends Partial<CreateTrialRequest> {
  id: string;
  status?: Trial['status'];
  currentEnrolledCount?: number;
  actualEndDate?: Date;
}

export interface UpdateSiteRequest extends Partial<CreateSiteRequest> {
  id: string;
  isActive?: boolean;
  currentPatientCount?: number;
}

export interface CreateInvestigatorRequest {
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  medicalLicenseNumber: string;
  specializations: string[];
  experience: string;
  cv?: string;
  notes?: string;
}

export interface UpdateInvestigatorRequest extends Partial<CreateInvestigatorRequest> {
  id: string;
  isActive?: boolean;
  certifications?: InvestigatorCertification[];
  training?: InvestigatorTraining[];
}

export interface DashboardFilters {
  trialPhase?: Trial['phase'][];
  trialStatus?: Trial['status'][];
  cancerType?: string[];
  siteLocation?: string[];
  siteStatus?: ('Active' | 'Inactive')[];
  dateRange?: {
    startDate: Date;
    endDate: Date;
  };
}

export type SortField = 'title' | 'phase' | 'status' | 'startDate' | 'targetPatientCount' | 'currentEnrolledCount';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

// Protocol Review interfaces
export interface ProtocolReviewQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer?: number; // Optional - for PM to set if needed
}

export interface ProtocolReview {
  id: string;
  trialId: string;
  trialTitle: string;
  protocol: string;
  title: string;
  description: string;
  questions: ProtocolReviewQuestion[];
  createdBy: string; // PM ID
  createdByName: string;
  createdAt: Date;
  status: 'Draft' | 'Sent' | 'In_Progress' | 'Completed' | 'Overdue';
  dueDate?: Date;
  assignedProfessionals: string[]; // Investigator IDs
  responses: ProtocolReviewResponse[];
}

export interface ProtocolReviewResponse {
  id: string;
  protocolReviewId: string;
  professionalId: string;
  professionalName: string;
  answers: { questionId: string; selectedOption: number; notes?: string }[];
  status: 'Pending' | 'In_Progress' | 'Completed';
  startedAt?: Date;
  completedAt?: Date;
  notes?: string;
}

export interface CreateProtocolReviewData {
  trialId: string;
  title: string;
  description: string;
  questions: Omit<ProtocolReviewQuestion, 'id'>[];
  dueDate?: Date;
  assignedProfessionals: string[];
}

// Notification interfaces
export interface Notification {
  id: string;
  userId: string;
  type: 'activity' | 'task' | 'alert' | 'reminder';
  category: 'protocol_review' | 'training' | 'trial' | 'site' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  isImportant: boolean;
  actionUrl?: string;
  actionLabel?: string;
  createdAt: Date;
  expiresAt?: Date;
  metadata?: {
    trialId?: string;
    siteId?: string;
    protocolReviewId?: string;
    trainingRequestId?: string;
    [key: string]: any;
  };
}