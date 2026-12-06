export type PageRoute =
  | '/'
  | '/about'
  | '/academics'
  | '/academic-resources'
  | '/freshers-guide'
  | '/fees'
  | '/handbook'
  | '/cgpa'
  | '/change-of-course'
  | '/calendar'
  | '/projects-siwes'
  | '/library'
  | '/ced'
  | '/news'
  | '/campuses'
  | '/help'
  | '/faq'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/accessibility'
  | '/campus-life'
  | '/sug'
  | '/opportunities'
  | '/sports'
  | '/sports/football'
  | '/sports/basketball'
  | '/associations'
  | '/clubs'
  | '/innovation'
  | '/welfare'
  | '/achievements'
  | '/sitemap';

export type NewsCategory =
  | 'Official Memos'
  | 'Academic Updates'
  | 'Important Notices'
  | 'University Events'
  | 'Registration Notices'
  | 'Examination Updates'
  | 'Other Official Announcements';

export interface CircularDocumentData {
  id: string;
  slug: string;
  filename: string;
  reference: string;
  shortTitle: string;
  date: string;
  shortDate: string;
  office: string;
  institution: string;
  location: string;
  heading: string;
  subject: string;
  paragraphs: string[];
  closingLine: string;
  signatureText: string;
  signatoryName: string;
  signatoryTitle: string;
  forTitle: string;
  responsibleOffice: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: NewsCategory;
  sourceLabel: 'Official University Reference' | 'Portal Guidance Summary';
  publishedDate: string;
  shortDate: string;
  lastUpdated: string;
  publishingOffice: string;
  externalVerificationUrl?: string;
  content: string[];
}

export type CampusId = 'agbor' | 'owa-alero' | 'owa-oyibu';

export interface DepartmentInfo {
  id: string;
  name: string;
  facultyId: string;
  campusId: CampusId;
  degreeAwarded: string;
  overview: string;
  campusNote?: string;
}

export interface FacultyInfo {
  id: string;
  name: string;
  primaryCampusId: CampusId;
  officeLocation: string;
  officialUrl: string;
  verificationNote?: string;
}

export interface CampusInfo {
  id: CampusId;
  name: string;
  subtitle: string;
  image?: string;
  imageAlt: string;
  imageStatus: 'Verified Gate Asset' | 'Official Campus Photograph Pending';
  shortDescription: string;
  overview: string;
  location: string;
  directions: string;
  academicFacilities: string[];
  administrativeOffices: string[];
  contactEmail: string;
}

export interface ClearanceDocumentItem {
  id: string;
  name: string;
  explanation: string;
  verificationNote: string;
}

export interface HandbookConductEntry {
  id: string;
  number: number;
  title: string;
  explanation: string;
  expectedBehaviour: string;
  bullets?: string[];
  consequence: string;
  responsibleOffice: string;
}

export interface HandbookOffenceEntry {
  id: string;
  number: number;
  title: string;
  meaning: string;
  simpleExplanation: string;
  typicalSanctions: string;
  responsibleOffice: string;
}

export interface FeeCategory {
  id: string;
  title: string;
  whatIsIt: string;
  whyItExists: string;
  whoCollectsIt: string;
  whereToPay: string;
  whereToConfirmAmount: string;
  pointsCovered?: string[];
}

export interface CalendarMilestone {
  id: string;
  title: string;
  semester: 'First Semester' | 'Second Semester' | 'General';
  category:
    | 'Registration'
    | 'Orientation'
    | 'Lectures'
    | 'Continuous Assessment'
    | 'Examinations'
    | 'Break'
    | 'Projects'
    | 'SIWES'
    | 'Results';
  dateDisplay: string;
  description: string;
}

export interface OfficeDirectoryItem {
  id: string;
  group:
    | 'University Office'
    | 'Campus'
    | 'Faculty'
    | 'Student Union'
    | 'Student Services'
    | 'Verified Online Channel';
  name: string;
  problemsHandled: string[];
  whenToContact: string;
  officeLocation: string;
  email?: string;
  portalUrl?: string;
  verificationNote: string;
}

export interface FaqItem {
  id: string;
  number: number;
  category:
    | 'Admissions & Clearance'
    | 'Fees & Portal'
    | 'CGPA & Change of Course'
    | 'Rules & Student Conduct'
    | 'SIWES, Projects & CED'
    | 'Campuses, Faculties & Calendar'
    | 'Campus Life & Opportunities'
    | 'Welfare & Help Centre';
  question: string;
  answer: string;
  route?: PageRoute;
  routeLabel?: string;
}
