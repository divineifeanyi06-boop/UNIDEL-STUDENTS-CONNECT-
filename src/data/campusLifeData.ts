import {PageRoute} from '../types/university';

export interface CampusLifeStream {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  route: PageRoute;
  statusNote: string;
}

export const CAMPUS_LIFE_STREAMS: CampusLifeStream[] = [
  {
    id: 'sug',
    title: 'Student Union Government (SUG)',
    shortTitle: 'Student Union Government',
    description:
      'Explore the Executive and representative student governance structure, roles, verified leadership notice status, and official student enquiry form.',
    route: '/sug',
    statusNote: 'Governance & Representation',
  },
  {
    id: 'sports',
    title: 'Sports & Faculty Registration',
    shortTitle: 'Football & Basketball Registration',
    description:
      'Register interest for Football, Basketball, or Faculty Sports across Agbor, Owa-Alero, and Owa-Oyibu campuses.',
    route: '/sports',
    statusNote: 'Player Registration Open',
  },
  {
    id: 'associations',
    title: 'Sociocultural Associations',
    shortTitle: 'Sociocultural Associations',
    description:
      'Discover proposed cultural student communities and submit membership enquiries to the Student Affairs Associations Desk.',
    route: '/associations',
    statusNote: 'Status Verified / Proposed',
  },
  {
    id: 'clubs',
    title: 'Clubs, Societies & Creative Communities',
    shortTitle: 'Clubs & Societies',
    description:
      'Explore literary, technology, entrepreneurship, creative, and volunteer societies with honest recognition distinction.',
    route: '/clubs',
    statusNote: 'Awaiting Official Charter Verification',
  },
];

export const SUG_ARMS = [
  {
    id: 'executive',
    code: 'A',
    title: 'Executive Structure',
    summary:
      'Coordinates daily union operations, student welfare advocacy, orientation engagement, and official dialogue with Student Affairs and University Management.',
    responsibilities: [
      'General student leadership and union administration.',
      'Welfare advocacy and campus service representation.',
      'Coordination of approved student union programmes.',
    ],
  },
  {
    id: 'legislative',
    code: 'B',
    title: 'Legislative / Representative Structure',
    summary:
      'Faculty and constituency representatives deliberate on student welfare bills, union budgets, and policy resolutions where officially constituted under Student Affairs.',
    responsibilities: [
      'Equitable representation across faculties and campuses.',
      'Deliberation on student welfare policies and resolutions.',
      'Oversight of union accountability where officially confirmed.',
    ],
  },
];

export const SUG_CONTACT_OFFICES = [
  'Student Union Government (General Secretariat)',
  'Office of the SUG President',
  'Office of the SUG Welfare Director',
  'Office of the SUG Director of Sports',
  'Students’ Representative Council (Legislative Desk)',
  'Student Affairs Division (Advisory Channel)',
];

export const SUG_MESSAGE_CATEGORIES = [
  'Student welfare enquiry',
  'Academic or portal registration concern',
  'Campus shuttle & facilities feedback',
  'Sports & student union activities',
  'General enquiry to Student Government',
];

export const SPORTS_FOOTBALL_POSITIONS = [
  'Goalkeeper',
  'Defender',
  'Midfielder',
  'Forward',
  'Not decided yet',
];

export const SPORTS_BASKETBALL_POSITIONS = [
  'Point Guard',
  'Shooting Guard',
  'Small Forward',
  'Power Forward',
  'Centre',
  'Not decided yet',
];

export const SPORTS_CAMPUS_OPTIONS = [
  'Main Campus, Agbor',
  'Owa-Alero Campus',
  'Owa-Oyibu Campus',
];

// Section 10: Opportunities — Scholarships, Competitions & Awards, Innovation & Student Achievements
export interface OpportunityNotice {
  id: string;
  section: 'Scholarships' | 'Competitions & Awards' | 'Innovation & Achievements';
  title: string;
  sponsor: string;
  eligibility: string;
  deadline: string;
  status: 'Open' | 'Closed' | 'Upcoming';
  applicationUrl?: string;
  enquiryChannel: string;
}

// Section 10 STRICT RULE:
// "Only display opportunities whose current status can be verified. Do not invent scholarship programmes, deadlines, eligibility requirements or application links. If there are no currently verified opportunities, display a helpful message such as: 'No verified open opportunities are currently listed. Please check again for updates.'"
export const VERIFIED_SCHOLARSHIPS: OpportunityNotice[] = [];
export const VERIFIED_COMPETITIONS: OpportunityNotice[] = [];

export interface SocioculturalAssociation {
  id: string;
  name: string;
  status: 'Awaiting Student Affairs Verification';
  shortDescription: string;
  enquiryNote: string;
}

export const SOCIOCULTURAL_ASSOCIATIONS: SocioculturalAssociation[] = [
  {
    id: 'anioma-ika',
    name: 'Anioma / Ika Cultural Students Community',
    status: 'Awaiting Student Affairs Verification',
    shortDescription:
      'Host-community and Anioma cultural fellowship welcoming fellow students, celebrating local heritage, and supporting student orientation.',
    enquiryNote: 'Verification & official association executive contacts pending Student Affairs release.',
  },
  {
    id: 'urhobo-isoko',
    name: 'Urhobo & Isoko Cultural Students Community',
    status: 'Awaiting Student Affairs Verification',
    shortDescription:
      'Cultural camaraderie, mutual academic support, and heritage showcases across UNIDEL campuses.',
    enquiryNote: 'Verification & official association executive contacts pending Student Affairs release.',
  },
  {
    id: 'ijaw-itsekiri',
    name: 'Ijaw & Itsekiri Students Cultural Community',
    status: 'Awaiting Student Affairs Verification',
    shortDescription:
      'Cross-campus cultural heritage community fostering student solidarity and orientation peer mentorship.',
    enquiryNote: 'Verification & official association executive contacts pending Student Affairs release.',
  },
  {
    id: 'igbo-edo-wider',
    name: 'Other Ethnic & Regional Cultural Associations (Igbo, Edo, Pan-Nigerian)',
    status: 'Awaiting Student Affairs Verification',
    shortDescription:
      'Inclusive recognition channel for Igbo, Edo, and wider Nigerian sociocultural student associations operating in Delta State.',
    enquiryNote: 'Specify your community or association name in the enquiry form below.',
  },
];

export interface ClubCategory {
  id: string;
  name: string;
  status: 'Recognition Verification Pending';
  description: string;
  focusAreas: string[];
}

export const CLUB_CATEGORIES: ClubCategory[] = [
  {
    id: 'tech-computing',
    name: 'Innovation, Software & Computing Communities',
    status: 'Recognition Verification Pending',
    description:
      'Student software engineering circles, cybersecurity study teams, and digital skills peer initiatives aligned with Project RAISE ICT goals.',
    focusAreas: ['Peer coding sessions', 'Digital skills clinics', 'Campus software ideas'],
  },
  {
    id: 'literary-debate',
    name: 'Literary, Debate & Press Societies',
    status: 'Recognition Verification Pending',
    description:
      'Oratory, parliamentary debate, creative writing, and ethical campus journalism clubs.',
    focusAreas: ['Public speaking', 'Creative writing', 'Debate training'],
  },
  {
    id: 'entrepreneurship-ced',
    name: 'Entrepreneurship & Enterprise Networks',
    status: 'Recognition Verification Pending',
    description:
      'Student business and innovation collectives complementing formal UNIDEL Centre for Entrepreneurship Development (CED) programmes.',
    focusAreas: ['Enterprise ideation', 'CED skill showcase', 'Peer mentoring'],
  },
  {
    id: 'creative-performing',
    name: 'Drama, Music, Fine Arts & Media',
    status: 'Recognition Verification Pending',
    description:
      'Theatrical troupes, choral ensembles, visual arts workshops, and cultural dance collectives.',
    focusAreas: ['Theatre & choral arts', 'Visual studio workshops', 'Event media'],
  },
  {
    id: 'civic-volunteer',
    name: 'Civic Service & Environmental Volunteers',
    status: 'Recognition Verification Pending',
    description:
      'Community outreach, campus sanitation, health awareness, and peer mentoring initiatives.',
    focusAreas: ['Community health drives', 'Campus sustainability', 'Freshers mentoring'],
  },
];

// Section 12 Exact 8 Student Welfare & Feedback Centre Categories
export const WELFARE_CATEGORIES = [
  {
    title: 'Bullying or harassment',
    routingNote: 'Handled confidentially by Student Affairs Division & Welfare Review Panel.',
  },
  {
    title: 'Student Union concerns',
    routingNote: 'Directed to Student Affairs Division — Union Advisory Desk.',
  },
  {
    title: 'Faculty-related concerns',
    routingNote: 'Directed to Directorate of Academic Affairs & relevant Faculty Office.',
  },
  {
    title: 'Academic difficulties',
    routingNote: 'Directed to Academic Advisory & Faculty Support Desk.',
  },
  {
    title: 'Accommodation and welfare',
    routingNote: 'Directed to Student Affairs Welfare & Housing Liaison Desk.',
  },
  {
    title: 'Discrimination',
    routingNote: 'Handled strictly by Student Affairs Division & Equity Review Panel.',
  },
  {
    title: 'General enquiries',
    routingNote: 'Directed to UNIDEL Information & Student Help Desk.',
  },
  {
    title: 'Other concerns',
    routingNote: 'Directed to Student Affairs Division for appropriate triage.',
  },
];

export const INNOVATION_CATEGORIES = [
  'Technology & ICT Solution (RAISE Pillar)',
  'Research Initiative',
  'Social & Campus Environment Improvement',
  'Entrepreneurship Concept',
  'Verified Student Achievement Nomination',
];

export const ACHIEVEMENT_CATEGORIES = [
  {
    id: 'academic',
    title: 'Academic Excellence & Research',
    summary: 'Senate-recognised academic awards, undergraduate research grants, and scholarly publications.',
    verificationOffice: 'Directorate of Academic Planning & Senate Records',
    requirements: 'Verified Dean’s commendation, published paper citation, or official Senate award notice.',
  },
  {
    id: 'innovation',
    title: 'Technology & Campus Innovation',
    summary: 'Student-built digital tools, engineering prototypes, and entrepreneurship solutions aligned with Project RAISE.',
    verificationOffice: 'CED & ICT Optimisation / Faculty Engineering Desks',
    requirements: 'Faculty Patron endorsement and prototype/project verification documentation.',
  },
  {
    id: 'sports-creative',
    title: 'Sports, Competitions & Creative Distinction',
    summary: 'Inter-university sports honours, moot court distinctions, debate trophies, and cultural awards.',
    verificationOffice: 'Student Affairs Division & Sports Coordinator Desk',
    requirements: 'Official competition medal certificate or Student Affairs verification record.',
  },
];
