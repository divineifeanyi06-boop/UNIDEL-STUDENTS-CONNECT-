import {
  CalendarMilestone,
  CampusInfo,
  CircularDocumentData,
  ClearanceDocumentItem,
  DepartmentInfo,
  FacultyInfo,
  FaqItem,
  FeeCategory,
  HandbookConductEntry,
  HandbookOffenceEntry,
  NewsArticle,
  OfficeDirectoryItem,
} from '../types/university';

export const UNIVERSITY_ASSETS = {
  crestLogo: 'https://i.postimg.cc/fRfGd2FT/images.jpg',
  crestLogoLocal: '/assets/unidel/unidel-crest.jpg',
  mainGate: '/assets/unidel/unidel-gate.jpg',
  latestMemoImage: '/assets/memo-0018.jpg',
};

export const LATEST_OFFICIAL_MEMO = {
  title: 'Upward Review of Payment for Portal Reopening Beyond the Deadline',
  reference: 'UNIDEL/REG/CIR/VOL.I/26/10/0018',
  date: '15 October 2026',
  issuingAuthority: 'Office of the Registrar',
  imageUrl: UNIVERSITY_ASSETS.latestMemoImage,
  filename: 'UNIDEL_Circular_0018.pdf',
};

export const UNIVERSITY_CONTACT = {
  institutionShort: 'UNIDEL',
  institutionFull: 'University of Delta, Agbor',
  motto: 'Knowledge',
  tagline: 'Knowledge • Innovation • Excellence',
  addressShort: 'UNIDEL, Agbor, Delta State, Nigeria',
  mailingAddress: 'University of Delta, P.M.B 2090, Agbor, Delta State, Nigeria',
  email: 'info@unidel.edu.ng',
  vcEmail: 'vc.info@unidel.edu.ng',
  dvcEmail: 'dvc@unidel.edu.ng',
  officialWebsite: 'https://unidel.edu.ng',
  academicsUrl: 'https://unidel.edu.ng/academics/',
  kofaPortalUrl: 'https://unidel.waeup.org',
  hours: 'Monday – Friday (Standard Administrative Hours)',
  phoneStatusNote: 'No verified central telephone hotline published; use official email or faculty desks.',
};

export const VICE_CHANCELLOR_INFO = {
  name: 'Professor Eric Chiedum Eboh',
  title: 'Vice-Chancellor, University of Delta (UNIDEL), Agbor',
  visionTitle: 'Project RAISE UNIDEL Higher',
  bioSummary:
    'Second substantive Vice-Chancellor of the University of Delta, Agbor. Leading the five-pillar institutional blueprint ("Project RAISE UNIDEL Higher") focused on research and innovation, academic excellence, ICT optimisation, staff development and welfare, and a conducive campus environment.',
  pillars: [
    'Research and Innovation',
    'Academic Excellence',
    'ICT Optimisation across teaching, learning and administration',
    'Staff Professional Development and Welfare',
    'Conducive Physical and Social Environment',
  ],
  officialProfileUrl: 'https://unidel.edu.ng',
};

export const NEWS_STORIES: NewsArticle[] = [
  {
    id: 'news-raise-unidel',
    slug: 'vice-chancellor-project-raise-unidel-higher',
    title: 'Vice-Chancellor’s Vision: Project RAISE UNIDEL Higher',
    summary:
      'Professor Eric Chiedum Eboh’s strategic five-pillar framework prioritises Research & Innovation, Academic Excellence, ICT Optimisation, Staff Welfare, and Campus Environment.',
    category: 'Official Memos',
    sourceLabel: 'Official University Reference',
    publishedDate: 'Official University Briefing',
    shortDate: 'Official Briefing',
    lastUpdated: 'Verified via unidel.edu.ng',
    publishingOffice: 'Office of the Vice-Chancellor (UNIDEL)',
    externalVerificationUrl: 'https://unidel.edu.ng',
    content: [
      'Upon assuming duty as the second substantive Vice-Chancellor of the University of Delta (UNIDEL), Agbor, Professor Eric Chiedum Eboh introduced the institutional development blueprint titled "Project RAISE UNIDEL Higher".',
      'The blueprint centres on five strategic pillars: Research and Innovation, Academic Excellence, ICT Optimisation across teaching and administration, Staff Professional Development and Welfare, and a conducive campus Environment for students and staff.',
      'Students seeking verified announcements directly from the Vice-Chancellor’s office and Management should consult the official university website at unidel.edu.ng.',
    ],
  },
  {
    id: 'news-screening-clearance',
    slug: 'online-screening-jamb-caps-and-clearance-guidance',
    title: 'Admissions Screening, JAMB CAPS & Online Clearance Process',
    summary:
      'UNIDEL conducts screening without a physical Post-UTME exam and requires candidates to upload O’Level results on JAMB CAPS and complete online clearance on unidel.waeup.org.',
    category: 'Registration Notices',
    sourceLabel: 'Portal Guidance Summary',
    publishedDate: 'Ongoing Admissions Cycle',
    shortDate: 'Registration Guide',
    lastUpdated: 'Verified via unidel.edu.ng / unidel.waeup.org',
    publishingOffice: 'Admissions & Student Records Guidance',
    externalVerificationUrl: 'https://unidel.waeup.org',
    content: [
      'Newly admitted and prospective candidates at the University of Delta, Agbor process their screening and registration exclusively through the official UNIDEL student portal (unidel.waeup.org) alongside JAMB CAPS.',
      'As announced in UNIDEL screening guidance, admission screening does not require candidates to travel for a physical written examination unless explicitly instructed otherwise by an official Registrar circular.',
      'Candidates must ensure their O’Level results are uploaded accurately to JAMB CAPS and submit examination verification scratch card details and National Identification Number (NIN) data during portal clearance before paying school charges.',
      'Exact closing dates for any admission batch or clearance round are published strictly on unidel.edu.ng and unidel.waeup.org.',
    ],
  },
  {
    id: 'news-registration-exams',
    slug: 'course-registration-fees-and-examination-eligibility',
    title: 'Important Notice: Fee Clearance & Course Registration for Examinations',
    summary:
      'Completed school charge payments and approved online course registration on the UNIDEL Kofa portal are mandatory prerequisites for matriculation and examination hall entry.',
    category: 'Examination Updates',
    sourceLabel: 'Portal Guidance Summary',
    publishedDate: 'Standing Academic Policy',
    shortDate: 'Exam Eligibility',
    lastUpdated: 'Verified Institutional Policy',
    publishingOffice: 'Directorate of Academic Planning & Registry',
    externalVerificationUrl: 'https://unidel.edu.ng',
    content: [
      'In line with standing academic regulations at the University of Delta, Agbor, all undergraduate students must complete school charge payments and submit their online course registration via unidel.waeup.org within the officially approved registration period.',
      'Only registered students who have satisfied fee and portal clearance requirements are eligible to participate in Matriculation ceremonies, collect academic gowns, or sit semester examinations.',
      'Students experiencing difficulties with portal registration or fee confirmation should contact the Bursary or ICT Help Desk rather than relying on unofficial third-party sources.',
    ],
  },
  {
    id: 'news-multi-campus-academics',
    slug: 'unidel-three-campus-academic-directory',
    title: 'Guide to UNIDEL Faculties Across Agbor, Owa-Alero & Owa-Oyibu Campuses',
    summary:
      'Explore how undergraduate and postgraduate faculties are structured across the Main Campus (Agbor), Owa-Alero Campus, and Owa-Oyibu Campus.',
    category: 'Academic Updates',
    sourceLabel: 'Portal Guidance Summary',
    publishedDate: '2025/2026 Academic Directory',
    shortDate: 'Directory Guide',
    lastUpdated: 'Verified via unidel.edu.ng/academics/',
    publishingOffice: 'Directorate of Academic Planning (DAP)',
    externalVerificationUrl: 'https://unidel.edu.ng/academics/',
    content: [
      'The University of Delta, Agbor operates across three campuses in Delta State: Main Campus (Agbor / Alihame), Owa-Alero Campus, and Owa-Oyibu Campus.',
      'Because faculty building allocations and new NUC-accredited programmes develop progressively, students are encouraged to check the interactive Explore UNIDEL directory on this portal and confirm specific lecture hall locations directly at unidel.edu.ng/academics/.',
    ],
  },
];

// Printable Student Guide Sheet (explicitly marked as Student Guide — NOT a fabricated Registrar signature)
export const STUDENT_PREPARATION_GUIDES: CircularDocumentData[] = [
  {
    id: 'guide-checklist-01',
    slug: 'freshers-registration-and-clearance-checklist-sheet',
    filename: 'UNIDEL_Freshers_Preparation_Guide.pdf',
    reference: 'UNIDEL-PORTAL-GUIDE/01',
    shortTitle: 'Freshers Screening, Clearance & Portal Checklist (Student Guide)',
    date: 'Current Academic Session',
    shortDate: 'Student Guide',
    office: 'UNIDEL STUDENT INFORMATION PORTAL',
    institution: 'UNIVERSITY OF DELTA, AGBOR',
    location: 'P.M.B 2090, AGBOR, DELTA STATE, NIGERIA',
    heading: 'STUDENT PREPARATION CHECKLIST (INFORMATIONAL GUIDE ONLY)',
    subject: 'SUBJECT: ONLINE SCREENING, JAMB CAPS & FACULTY CLEARANCE STEPS',
    paragraphs: [
      'This document is a formatting reference checklist prepared to assist newly admitted University of Delta (UNIDEL) students with screening and clearance readiness.',
      '1. Confirm your admission status on JAMB CAPS and ensure your O’Level results (WAEC/NECO/NABTEB) are uploaded to JAMB CAPS.',
      '2. Log into the official UNIDEL Kofa Student Portal (https://unidel.waeup.org) to complete online clearance using your National Identification Number (NIN) and O’Level verification scratch card details.',
      '3. Prepare clean physical copies of your Birth Certificate, LGA Certificate of Origin, Admission Letter, Acceptance Receipt, and O’Level credentials for verification at your Faculty Officer’s desk.',
      'Note: This checklist does not replace official circulars signed by the Registrar. Always verify live dates and schedules on https://unidel.edu.ng.',
    ],
    closingLine: 'Prepared for student readiness — verify official dates on unidel.edu.ng.',
    signatureText: 'Student Info Desk',
    signatoryName: 'UNIDEL STUDENT INFORMATION PORTAL',
    signatoryTitle: 'GUIDANCE SUMMARY (NON-CIRCULAR REFERENCE)',
    forTitle: 'Academic Reference Only',
    responsibleOffice: 'Admissions & Faculty Clearance Desks',
  },
];

export const CAMPUSES: CampusInfo[] = [
  {
    id: 'agbor',
    name: 'Main Campus, Agbor',
    subtitle: 'Agbor / Alihame Administrative & Academic Hub',
    image: UNIVERSITY_ASSETS.mainGate,
    imageAlt: 'University of Delta (UNIDEL) Main Campus Gatehouse, Agbor',
    imageStatus: 'Verified Gate Asset',
    shortDescription:
      'Central administrative hub housing Management, Central Registry, Computing, Science, Agriculture, Arts, Education, and Basic Medical Sciences.',
    overview:
      'The Main Campus at Agbor (Alihame) serves as the administrative heart of the University of Delta, Agbor, developed on the historic College of Education grounds alongside modern university buildings. It houses the Vice-Chancellor’s Office, Senate Chamber, Central Registry, University Library, and major academic faculties.',
    location: 'P.M.B 2090, Agbor (Alihame), Ika South LGA, Delta State, Nigeria',
    directions:
      'Located along the Agbor–Alihame corridor in Ika South Local Government Area. Official visitor gates and shuttle bays connect central Agbor to the main university gatehouse.',
    academicFacilities: [
      'Faculty Complexes for Science, Computing, Arts, Agriculture, Education & Basic Medical Sciences',
      'University Central Library & ICT/CBT Facilities',
      'Centre for General Studies (CGS) & Centre for Entrepreneurship Development (CED)',
    ],
    administrativeOffices: [
      'Office of the Vice-Chancellor & Deputy Vice-Chancellors',
      'Office of the Registrar & Central Registry',
      'Directorate of Academic Planning (DAP) & Admissions',
      'Bursary & Student Affairs Division',
    ],
    contactEmail: 'info@unidel.edu.ng',
  },
  {
    id: 'owa-alero',
    name: 'Owa-Alero Campus',
    subtitle: 'Engineering & Environmental Sciences Campus',
    imageAlt: 'University of Delta Owa-Alero Campus placeholder',
    imageStatus: 'Official Campus Photograph Pending',
    shortDescription:
      'Houses technical, design, and infrastructure-focused academic faculties including Engineering and Environmental Sciences.',
    overview:
      'Owa-Alero Campus accommodates UNIDEL’s expanding engineering workshops, studio spaces, and built-environment programmes. Note: Some institutional updates also reference specialized law or agricultural annex structures during phased infrastructure completion; students should verify specific lecture hall schedules with their Faculty Officer.',
    location: 'Owa-Alero, Ika North-East LGA, Delta State, Nigeria',
    directions:
      'Situated in Owa-Alero along the Agbor / Owa-Alero corridor. Confirm campus transport schedules through Student Affairs or your Faculty Office.',
    academicFacilities: [
      'Faculty of Engineering Workshops & Design Laboratories',
      'Faculty of Environmental Sciences Architecture & Urban Studios',
      'Lecture Theatres & Campus Administrative Annex',
    ],
    administrativeOffices: [
      'Owa-Alero Campus Coordinator Desk',
      'Faculty Office — Faculty of Engineering',
      'Faculty Office — Faculty of Environmental Sciences',
    ],
    contactEmail: 'info@unidel.edu.ng',
  },
  {
    id: 'owa-oyibu',
    name: 'Owa-Oyibu Campus',
    subtitle: 'Law, Management & Social Sciences Campus',
    imageAlt: 'University of Delta Owa-Oyibu Campus placeholder',
    imageStatus: 'Official Campus Photograph Pending',
    shortDescription:
      'Houses legal, management, and social science academic faculties in Ika North-East LGA.',
    overview:
      'Owa-Oyibu Campus supports UNIDEL’s academic clusters in Management Sciences, Social Sciences, and Legal Studies. Students in Accounting, Business Administration, Economics, Mass Communication, Political Science, and Law should check faculty timetables directly for Owa-Oyibu lecture venues.',
    location: 'Owa-Oyibu, Ika North-East LGA, Delta State, Nigeria',
    directions:
      'Located in Owa-Oyibu, Ika North-East LGA, Delta State. Verify current session lecture venue notices on unidel.edu.ng.',
    academicFacilities: [
      'Management Sciences & Social Sciences Lecture Complexes',
      'Law Lecture Facilities & Seminar Rooms',
      'Campus Administrative Support Desk',
    ],
    administrativeOffices: [
      'Owa-Oyibu Campus Coordinator Desk',
      'Faculty Offices — Management Sciences, Social Sciences & Law',
    ],
    contactEmail: 'info@unidel.edu.ng',
  },
];

// Official UNIDEL Faculties verified against unidel.edu.ng & unidel.edu.ng/academics/
export const FACULTIES: FacultyInfo[] = [
  {
    id: 'agriculture',
    name: 'Faculty of Agriculture',
    primaryCampusId: 'agbor',
    officeLocation: 'Faculty of Agriculture Complex, Main Campus, Agbor',
    officialUrl: 'https://unidel.edu.ng/academics/',
  },
  {
    id: 'arts',
    name: 'Faculty of Arts',
    primaryCampusId: 'agbor',
    officeLocation: 'Faculty of Arts Complex, Main Campus, Agbor',
    officialUrl: 'https://unidel.edu.ng/academics/',
  },
  {
    id: 'basic-medical-sciences',
    name: 'Faculty of Basic Medical Sciences & College of Medicine',
    primaryCampusId: 'agbor',
    officeLocation: 'College of Medicine / Health Sciences Complex, Main Campus, Agbor',
    officialUrl: 'https://unidel.edu.ng/academics/',
    verificationNote: 'Medical and Health Science programmes undergo periodic MDCN/NMCN/NUC clinical accreditation reviews; confirm current clinical postings via unidel.edu.ng.',
  },
  {
    id: 'computing',
    name: 'Faculty of Computing',
    primaryCampusId: 'agbor',
    officeLocation: 'Faculty of Computing Building, Main Campus, Agbor',
    officialUrl: 'https://unidel.edu.ng/academics/',
  },
  {
    id: 'education',
    name: 'Faculty of Education (Arts, Foundations, Science & Vocational Education)',
    primaryCampusId: 'agbor',
    officeLocation: 'Education Academic Complex, Main Campus, Agbor',
    officialUrl: 'https://unidel.edu.ng/academics/',
    verificationNote: 'UNIDEL academics listings organise education specializations across Arts & Social Science Education, Educational Foundations, Science Education, and Vocational & Technical Education.',
  },
  {
    id: 'engineering',
    name: 'Faculty of Engineering',
    primaryCampusId: 'owa-alero',
    officeLocation: 'Engineering Complex, Owa-Alero Campus',
    officialUrl: 'https://unidel.edu.ng/academics/',
  },
  {
    id: 'environmental-sciences',
    name: 'Faculty of Environmental Sciences',
    primaryCampusId: 'owa-alero',
    officeLocation: 'Environmental Sciences Studios, Owa-Alero Campus',
    officialUrl: 'https://unidel.edu.ng/academics/',
    verificationNote: 'Confirm active departmental intake allocation per session via unidel.edu.ng/academics/.',
  },
  {
    id: 'law',
    name: 'Faculty of Law',
    primaryCampusId: 'owa-oyibu',
    officeLocation: 'Faculty of Law Complex (Verify current lecture hall between Owa-Oyibu & Owa-Alero)',
    officialUrl: 'https://unidel.edu.ng/academics/',
    verificationNote: 'Published university updates cite Law facilities at both Owa-Oyibu and Owa-Alero during campus expansion — verify current class venue with the Faculty Officer.',
  },
  {
    id: 'management-sciences',
    name: 'Faculty of Management Sciences',
    primaryCampusId: 'owa-oyibu',
    officeLocation: 'Management Sciences Complex, Owa-Oyibu Campus',
    officialUrl: 'https://unidel.edu.ng/academics/',
  },
  {
    id: 'science',
    name: 'Faculty of Science',
    primaryCampusId: 'agbor',
    officeLocation: 'Science Complex, Main Campus, Agbor',
    officialUrl: 'https://unidel.edu.ng/academics/',
  },
  {
    id: 'social-sciences',
    name: 'Faculty of Social Sciences',
    primaryCampusId: 'owa-oyibu',
    officeLocation: 'Social Sciences Complex, Owa-Oyibu Campus',
    officialUrl: 'https://unidel.edu.ng/academics/',
    verificationNote: 'Note: Some course guides place Economics, Mass Communication, or Criminology jointly across Social and Management desks — confirm departmental registration code on unidel.waeup.org.',
  },
];

// Official UNIDEL Departments verified from unidel.edu.ng/academics/
export const DEPARTMENTS: DepartmentInfo[] = [
  // Faculty of Agriculture
  {
    id: 'agr-econ',
    name: 'Agricultural Economics',
    facultyId: 'agriculture',
    campusId: 'agbor',
    degreeAwarded: 'B.Agric. Agricultural Economics',
    overview: 'Studies agribusiness finance, farm resource management, agricultural markets, and rural policy.',
  },
  {
    id: 'agr-ext',
    name: 'Agricultural Extension',
    facultyId: 'agriculture',
    campusId: 'agbor',
    degreeAwarded: 'B.Agric. Agricultural Extension',
    overview: 'Focuses on rural advisory communication, agricultural technology adoption, and community outreach.',
  },
  {
    id: 'agr-animal',
    name: 'Animal Science',
    facultyId: 'agriculture',
    campusId: 'agbor',
    degreeAwarded: 'B.Agric. Animal Science',
    overview: 'Covers livestock genetics, nutrition, animal health management, and sustainable pasture systems.',
  },
  {
    id: 'agr-crop',
    name: 'Crop Science',
    facultyId: 'agriculture',
    campusId: 'agbor',
    degreeAwarded: 'B.Agric. Crop Science',
    overview: 'Trains students in agronomy, soil fertility, plant breeding, and tropical crop protection.',
  },
  {
    id: 'agr-fcs',
    name: 'Family and Consumer Science',
    facultyId: 'agriculture',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Family and Consumer Science',
    overview: 'Integrates human nutrition, food processing, home management, and consumer welfare studies.',
  },

  // Faculty of Arts
  {
    id: 'arts-eng',
    name: 'English and Literary Studies',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. English and Literary Studies',
    overview: 'Examines African and world literature, applied linguistics, grammar, and critical discourse.',
  },
  {
    id: 'arts-french',
    name: 'French',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. French',
    overview: 'Develops bilingual proficiency, Francophone literature, translation, and intercultural communication.',
  },
  {
    id: 'arts-his',
    name: 'History and International Studies',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. History and International Studies',
    overview: 'Explores Nigerian, African, and global history alongside diplomacy and foreign policy studies.',
  },
  {
    id: 'arts-ling',
    name: 'Linguistics',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. Linguistics',
    overview: 'Investigates phonetics, syntax, morphology, sociolinguistics, and Nigerian language documentation.',
  },
  {
    id: 'arts-music',
    name: 'Music',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. Music',
    overview: 'Combines music theory, ethnomusicology, composition, choral conducting, and performance practice.',
  },
  {
    id: 'arts-phil',
    name: 'Philosophy',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. Philosophy',
    overview: 'Engages formal logic, ethics, epistemology, metaphysics, and African social thought.',
  },
  {
    id: 'arts-rhr',
    name: 'Religion and Human Relations',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. Religion and Human Relations',
    overview: 'Studies comparative religion, ethics, interfaith dialogue, and societal moral cohesion.',
  },
  {
    id: 'arts-theatre',
    name: 'Theatre Arts',
    facultyId: 'arts',
    campusId: 'agbor',
    degreeAwarded: 'B.A. Theatre Arts',
    overview: 'Covers dramatic literature, stagecraft, directing, film production, and cultural performance.',
  },

  // Faculty of Basic Medical Sciences & College of Medicine
  {
    id: 'med-mbbs',
    name: 'Medicine and Surgery (MBBS)',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'M.B., B.S.',
    overview: 'Pre-clinical and clinical medical training in human health, diagnosis, therapeutics, and surgery.',
  },
  {
    id: 'med-nursing',
    name: 'Nursing Science',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.N.Sc. Nursing Science',
    overview: 'Prepares professional nurses in clinical patient care, maternal health, and community healthcare.',
  },
  {
    id: 'med-mls',
    name: 'Medical Laboratory Science',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.MLS. Medical Laboratory Science',
    overview: 'Covers clinical chemistry, haematology, medical microbiology, and diagnostic histopathology.',
  },
  {
    id: 'med-anat',
    name: 'Anatomy',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Anatomy',
    overview: 'Focuses on gross human anatomy, histology, embryology, and neuroanatomy.',
  },
  {
    id: 'med-physio',
    name: 'Physiology',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Physiology',
    overview: 'Studies systemic physiological mechanisms, cellular function, and neuro-endocrine regulation.',
  },
  {
    id: 'med-biochem',
    name: 'Medical Biochemistry',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Medical Biochemistry',
    overview: 'Examines molecular medicine, enzymology, metabolic pathways, and clinical biochemical markers.',
  },
  {
    id: 'med-pubhealth',
    name: 'Public Health',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Public Health',
    overview: 'Addresses epidemiology, biostatistics, environmental health, and preventive health policy.',
  },
  {
    id: 'med-rad',
    name: 'Radiography and Radiation Sciences',
    facultyId: 'basic-medical-sciences',
    campusId: 'agbor',
    degreeAwarded: 'B.Rad. Radiography',
    overview: 'Trains students in diagnostic medical imaging, radiation protection, and radiographic technology.',
  },

  // Faculty of Computing
  {
    id: 'cmp-cs',
    name: 'Computer Science',
    facultyId: 'computing',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Computer Science',
    overview: 'Studies algorithms, data structures, databases, operating systems, and artificial intelligence.',
  },
  {
    id: 'cmp-se',
    name: 'Software Engineering',
    facultyId: 'computing',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Software Engineering',
    overview: 'Focuses on software design patterns, testing, reliability, and large-scale systems engineering.',
  },
  {
    id: 'cmp-cyber',
    name: 'Cyber Security',
    facultyId: 'computing',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Cyber Security',
    overview: 'Covers network defense, cryptography, digital forensics, and information security governance.',
  },
  {
    id: 'cmp-ict',
    name: 'Information and Communication Technology (ICT)',
    facultyId: 'computing',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Information and Communication Technology',
    overview: 'Trains students in enterprise networks, web infrastructures, cloud services, and systems administration.',
  },

  // Faculty of Education
  {
    id: 'edu-arts-soc',
    name: 'Arts and Social Science Education',
    facultyId: 'education',
    campusId: 'agbor',
    degreeAwarded: 'B.A.(Ed.) / B.Sc.(Ed.)',
    overview: 'Includes English Education, History Education, Economics Education, Political Science Education, and Social Studies Education.',
  },
  {
    id: 'edu-foundations',
    name: 'Educational Foundations',
    facultyId: 'education',
    campusId: 'agbor',
    degreeAwarded: 'B.Ed. Educational Foundations',
    overview: 'Covers Guidance and Counselling, Educational Administration, Early Childhood Care, Special Education, and Adult Education.',
  },
  {
    id: 'edu-science',
    name: 'Science Education & Human Kinetics',
    facultyId: 'education',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc.(Ed.) Science / Health Education',
    overview: 'Includes Biology, Chemistry, Physics, Mathematics, Computer Science Education, and Human Kinetics & Health Education.',
  },
  {
    id: 'edu-voctech',
    name: 'Vocational and Technical Education',
    facultyId: 'education',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc.(Ed.) Vocational & Technical Education',
    overview: 'Prepares specialist educators in Agricultural Education, Business Education, and Home Economics.',
  },

  // Faculty of Engineering (Owa-Alero Campus)
  {
    id: 'eng-chem',
    name: 'Chemical Engineering',
    facultyId: 'engineering',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Eng. Chemical Engineering',
    overview: 'Covers process thermodynamics, transport phenomena, reaction kinetics, and industrial plant design.',
  },
  {
    id: 'eng-civil',
    name: 'Civil Engineering',
    facultyId: 'engineering',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Eng. Civil Engineering',
    overview: 'Studies structural analysis, geotechnical engineering, highway infrastructure, and hydraulics.',
  },
  {
    id: 'eng-comp',
    name: 'Computer Engineering',
    facultyId: 'engineering',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Eng. Computer Engineering',
    overview: 'Bridges embedded digital hardware systems, microprocessor architecture, and systems programming.',
  },
  {
    id: 'eng-eee',
    name: 'Electrical and Electronics Engineering',
    facultyId: 'engineering',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Eng. Electrical and Electronics Engineering',
    overview: 'Addresses electrical power generation, control automation, telecommunications, and electronic circuits.',
  },
  {
    id: 'eng-mech',
    name: 'Mechanical Engineering',
    facultyId: 'engineering',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Eng. Mechanical Engineering',
    overview: 'Covers fluid mechanics, engineering design, thermodynamics, and manufacturing engineering.',
  },
  {
    id: 'eng-mecha',
    name: 'Mechatronics Engineering',
    facultyId: 'engineering',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Eng. Mechatronics Engineering',
    overview: 'Integrates mechanical engineering, sensors, actuators, and automated digital control.',
  },

  // Faculty of Environmental Sciences (Owa-Alero Campus)
  {
    id: 'env-arch',
    name: 'Architecture',
    facultyId: 'environmental-sciences',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Sc. Architecture',
    overview: 'Combines architectural studio design, building systems, environmental sustainability, and spatial history.',
  },
  {
    id: 'env-est',
    name: 'Estate Management',
    facultyId: 'environmental-sciences',
    campusId: 'owa-alero',
    degreeAwarded: 'B.Sc. Estate Management',
    overview: 'Covers property valuation, land economics, facility management, and real estate law.',
  },
  {
    id: 'env-urp',
    name: 'Urban and Regional Planning',
    facultyId: 'environmental-sciences',
    campusId: 'owa-alero',
    degreeAwarded: 'B.URP. Urban and Regional Planning',
    overview: 'Addresses spatial development plans, housing systems, transport planning, and land-use policy.',
  },
  {
    id: 'env-fineart',
    name: 'Fine and Applied Arts',
    facultyId: 'environmental-sciences',
    campusId: 'owa-alero',
    degreeAwarded: 'B.A. Fine and Applied Arts',
    overview: 'Develops visual design, painting, sculpture, ceramics, graphics, and industrial studio practice.',
  },

  // Faculty of Law (Owa-Oyibu Campus)
  {
    id: 'law-llb',
    name: 'Law',
    facultyId: 'law',
    campusId: 'owa-oyibu',
    degreeAwarded: 'LL.B. Bachelor of Laws',
    overview: 'Provides core legal training in Nigerian constitutional, criminal, equity, property, and commercial law.',
    campusNote: 'Confirm current session Moot Court & Law Complex venue with the Faculty Officer.',
  },

  // Faculty of Management Sciences (Owa-Oyibu Campus)
  {
    id: 'mgt-acc',
    name: 'Accounting',
    facultyId: 'management-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Accounting',
    overview: 'Covers financial reporting standards, auditing, taxation, cost management, and public sector accounts.',
  },
  {
    id: 'mgt-bnk',
    name: 'Banking and Finance',
    facultyId: 'management-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Banking and Finance',
    overview: 'Studies capital markets, financial intermediation, corporate finance, and risk management.',
  },
  {
    id: 'mgt-bus',
    name: 'Business Administration',
    facultyId: 'management-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Business Administration',
    overview: 'Examines strategic management, operations, organisational leadership, and human resource systems.',
  },
  {
    id: 'mgt-ent',
    name: 'Entrepreneurship',
    facultyId: 'management-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Entrepreneurship',
    overview: 'Develops enterprise formation, feasibility analysis, SME finance, and innovation strategy.',
  },
  {
    id: 'mgt-mkt',
    name: 'Marketing',
    facultyId: 'management-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Marketing',
    overview: 'Covers consumer behaviour, brand strategy, digital commerce, and market analytics.',
  },
  {
    id: 'mgt-pad',
    name: 'Public Administration',
    facultyId: 'management-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Public Administration',
    overview: 'Addresses public policy formulation, civil service governance, and local government management.',
  },

  // Faculty of Science (Main Campus, Agbor)
  {
    id: 'sci-bio',
    name: 'Biological Sciences (Biology / Botany / Zoology)',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Biology',
    overview: 'Studies cellular genetics, biodiversity, ecology, plant sciences, and animal biology.',
  },
  {
    id: 'sci-biochem',
    name: 'Biochemistry',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Biochemistry',
    overview: 'Investigates molecular cell processes, metabolism, enzymology, and biotechnological applications.',
  },
  {
    id: 'sci-microbio',
    name: 'Microbiology',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Microbiology',
    overview: 'Examines bacteriology, virology, food/industrial microbiology, and environmental pathogens.',
  },
  {
    id: 'sci-chem',
    name: 'Chemistry',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Chemistry',
    overview: 'Covers organic, inorganic, analytical, physical, and industrial chemical principles.',
  },
  {
    id: 'sci-geol',
    name: 'Geology',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Geology',
    overview: 'Studies mineralogy, stratigraphy, hydrogeology, structural mapping, and earth resources.',
  },
  {
    id: 'sci-math',
    name: 'Mathematics & Statistics',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Mathematics / Statistics',
    overview: 'Combines pure mathematical reasoning with probability, statistical inference, and data modelling.',
  },
  {
    id: 'sci-phys',
    name: 'Physics',
    facultyId: 'science',
    campusId: 'agbor',
    degreeAwarded: 'B.Sc. Physics',
    overview: 'Explores mechanics, electromagnetism, solid-state electronics, optics, and energy physics.',
  },

  // Faculty of Social Sciences (Owa-Oyibu Campus)
  {
    id: 'soc-econ',
    name: 'Economics',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Economics',
    overview: 'Analyses microeconomics, macroeconomics, econometrics, and development policy.',
  },
  {
    id: 'soc-pol',
    name: 'Political Science',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Political Science',
    overview: 'Studies constitutional systems, comparative politics, public policy, and civic institutions.',
  },
  {
    id: 'soc-masscomm',
    name: 'Mass Communication',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Mass Communication',
    overview: 'Covers journalism, broadcasting, corporate public relations, and media ethics.',
  },
  {
    id: 'soc-soc',
    name: 'Sociology',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Sociology',
    overview: 'Examines social change, demography, family institutions, and community research.',
  },
  {
    id: 'soc-psych',
    name: 'Psychology',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Psychology',
    overview: 'Explores cognitive, developmental, social, and organisational human behaviour.',
  },
  {
    id: 'soc-ir',
    name: 'International Relations',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. International Relations',
    overview: 'Investigates foreign policy analysis, global governance, diplomacy, and international institutions.',
  },
  {
    id: 'soc-crim',
    name: 'Criminology and Security Studies',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.Sc. Criminology and Security Studies',
    overview: 'Studies justice institutions, crime prevention, security policy, and forensic criminology.',
  },
  {
    id: 'soc-lis',
    name: 'Library and Information Science',
    facultyId: 'social-sciences',
    campusId: 'owa-oyibu',
    degreeAwarded: 'B.LIS. Library and Information Science',
    overview: 'Focuses on knowledge organisation, digital libraries, cataloguing, and archive management.',
  },
];

export const ONLINE_CLEARANCE_DOCUMENTS: ClearanceDocumentItem[] = [
  {
    id: 'jamb-admission',
    name: 'JAMB Admission Letter & Result Slip',
    explanation: 'Verifies official JAMB CAPS admission approval and UTME/Direct Entry subject scores.',
    verificationNote: 'Ensure your O’Level result is visibly uploaded on JAMB CAPS prior to screening.',
  },
  {
    id: 'olevel-scratch',
    name: 'O’Level Result (WAEC / NECO / NABTEB) & Verification PIN/Serial',
    explanation: 'Permits UNIDEL admissions officers to authenticate your O’Level credit passes directly on the Kofa portal.',
    verificationNote: 'Enter accurate e-PIN and card serial details inside unidel.waeup.org.',
  },
  {
    id: 'nin',
    name: 'National Identification Number (NIN)',
    explanation: 'Mandatory national identity verification required on the UNIDEL online portal.',
    verificationNote: 'Names and dates of birth must align across JAMB CAPS, NIN, and Birth Certificate.',
  },
  {
    id: 'birth-lga',
    name: 'Birth Certificate & LGA Certificate of Origin',
    explanation: 'Statutory age confirmation and Local Government / State of Origin identification for student files.',
    verificationNote: 'Present clear originals and multiple photocopies during faculty physical clearance.',
  },
  {
    id: 'acceptance-receipt',
    name: 'Acceptance Fee Payment Receipt & Bio-Data Printout',
    explanation: 'Generated via unidel.waeup.org once cleared to proceed with admission acceptance.',
    verificationNote: 'Keep printed receipts safely for Faculty Officer and Bursary endorsement.',
  },
];

export const PHYSICAL_CLEARANCE_INSTRUCTIONS = [
  'Complete online screening and upload required records at https://unidel.waeup.org first.',
  'Confirm your acceptance and school fee clearance slips before visiting your Faculty Office.',
  'Arrange printed clearance files cleanly in the number of copies specified by your Faculty Officer (confirm exact copy count at your faculty desk).',
  'Always verify opening dates and deadlines via https://unidel.edu.ng rather than informal social media chats.',
];

export const HANDBOOK_EXPECTED_CONDUCT: HandbookConductEntry[] = [
  {
    id: 'conduct-1',
    number: 1,
    title: 'Integrity and Respect on Campus',
    explanation:
      'Students of the University of Delta, Agbor are expected to uphold courtesy, mutual respect, and peaceful coexistence across Agbor, Owa-Alero, and Owa-Oyibu campuses.',
    expectedBehaviour:
      'Follow lawful instructions from lecturers and staff, use university spaces responsibly, and settle disagreements through official student affairs channels.',
    consequence: 'Referrals or sanctions under approved UNIDEL Student Handbook disciplinary procedures.',
    responsibleOffice: 'Student Affairs Division & Faculty Offices',
  },
  {
    id: 'conduct-2',
    number: 2,
    title: 'Academic Attire and Decency',
    explanation:
      'UNIDEL upholds decent, respectable dressing appropriate for an academic community across lecture theatres, laboratories, libraries, and administrative offices.',
    expectedBehaviour:
      'Observe official campus dress expectations and required laboratory, clinical, moot court, or workshop safety attire.',
    consequence: 'Denial of entry into lectures, labs, or offices in accordance with university rules.',
    responsibleOffice: 'Student Affairs Division & Campus Security',
  },
  {
    id: 'conduct-3',
    number: 3,
    title: 'Registration, Attendance & Examination Conduct',
    explanation:
      'Full course registration on unidel.waeup.org, regular attendance at lectures/practicals, and strict honesty in assessments are fundamental student obligations.',
    expectedBehaviour:
      'Complete registration within published windows, attend classes diligently, and carry valid Student ID cards for examinations.',
    consequence: 'Disqualification from examination hall entry for unregistered courses or disciplinary committee action for malpractice.',
    responsibleOffice: 'Directorate of Academic Planning, Registry & Examination Officers',
  },
  {
    id: 'conduct-4',
    number: 4,
    title: 'Care of University Facilities & Shared Spaces',
    explanation:
      'Lecture halls, CBT centres, libraries, laboratories, and campus shuttle stops belong to the entire university community.',
    expectedBehaviour:
      'Protect shared ICT, lab, and library equipment and avoid vandalism, littering, or unauthorised alteration of campus property.',
    consequence: 'Formal disciplinary review and restitution where established by the Student Disciplinary Committee.',
    responsibleOffice: 'Physical Planning, ICT Directorate & Library',
  },
];

export const HANDBOOK_PUNISHABLE_OFFENCES: HandbookOffenceEntry[] = [
  {
    id: 'offence-1',
    number: 1,
    title: 'Examination Malpractice & Impersonation',
    meaning: 'Unauthorised materials, electronic devices, copying, or sitting examinations on behalf of another candidate.',
    simpleExplanation: 'Violating UNIDEL examination hall regulations or falsifying identity in tests or CBT assessments.',
    typicalSanctions: 'Handled strictly by the University Examination Malpractice / Student Disciplinary Committee under Senate regulations.',
    responsibleOffice: 'Senate Examination Committee & Central Registry',
  },
  {
    id: 'offence-2',
    number: 2,
    title: 'Cultism, Violence & Unlawful Assemblies',
    meaning: 'Membership in, support for, or coercion linked to secret societies, violence, or intimidation on campus.',
    simpleExplanation: 'Zero tolerance across all UNIDEL campuses to protect student and staff safety.',
    typicalSanctions: 'Immediate suspension pending investigation and referral under university regulations and statutory law.',
    responsibleOffice: 'Student Affairs Division & University Security',
  },
  {
    id: 'offence-3',
    number: 3,
    title: 'Bullying, Harassment & Discrimination',
    meaning: 'Verbal, physical, sexual, or online harassment, intimidation, or unfair discrimination against any member of the community.',
    simpleExplanation: 'Incidents can be reported via the Student Welfare & Feedback Centre for restricted review.',
    typicalSanctions: 'Disciplinary panel investigation and protective action under university policy.',
    responsibleOffice: 'Student Affairs Division & Welfare Desk',
  },
  {
    id: 'offence-4',
    number: 4,
    title: 'Plagiarism & Academic Falsification',
    meaning: 'Submitting uncredited copied work, forged fee receipts, altered transcripts, or falsified documents.',
    simpleExplanation: 'Always cite sources properly in projects/assignments and pay fees solely through official portal channels.',
    typicalSanctions: 'Grade cancellation, clearance revocation, or disciplinary referral.',
    responsibleOffice: 'Academic Departments, Bursary & Central Registry',
  },
];

export const FEE_CATEGORIES: FeeCategory[] = [
  {
    id: 'school-charges',
    title: 'Acceptance & School Charges',
    whatIsIt:
      'Official university tuition and mandatory session charges approved by the Governing Council and Management of UNIDEL.',
    whyItExists:
      'Supports academic instruction, laboratory access, ICT/portal infrastructure, library resources, and examinations.',
    whoCollectsIt: 'UNIDEL Bursary solely through the official Kofa portal payment gateway.',
    whereToPay: 'https://unidel.waeup.org (generate your official payment invoice directly on the portal).',
    whereToConfirmAmount: 'Verify exact current programme-specific fee figures directly on unidel.edu.ng or unidel.waeup.org.',
    pointsCovered: [
      'Never transfer university charges into personal bank accounts or unverified third-party handles.',
      'Print and retain your official portal payment receipt for clearance and examination hall verification.',
    ],
  },
  {
    id: 'faculty-departmental-dues',
    title: 'Faculty, Departmental & Student Association Levies',
    whatIsIt:
      'Faculty or departmental handbook/association dues where officially approved by the respective Faculty Office and Student Affairs.',
    whyItExists:
      'Supports verified departmental handbooks, practical manuals, and approved faculty student body activities.',
    whoCollectsIt: 'Designated Faculty Finance Officers or approved association receipt desks (confirm receipts).',
    whereToPay: 'Confirm official payment instructions directly at your Faculty Officer’s desk.',
    whereToConfirmAmount: 'Faculty Notice Board or Faculty Officer (Agbor, Owa-Alero, or Owa-Oyibu Campus).',
  },
];

export const CALENDAR_MILESTONES: CalendarMilestone[] = [
  {
    id: 'cal-portal-reg',
    title: 'Online Clearance & Kofa Course Registration',
    semester: 'First Semester',
    category: 'Registration',
    dateDisplay: 'Confirm Live Dates on unidel.edu.ng',
    description:
      'Freshers and returning students complete screening, school fee clearance, and online course registration on unidel.waeup.org within the officially published session dates.',
  },
  {
    id: 'cal-matric',
    title: 'Matriculation Ceremony (Newly Admitted Students)',
    semester: 'First Semester',
    category: 'Orientation',
    dateDisplay: 'Typically First Semester (Confirm Senate Date)',
    description:
      'Compulsory formal induction ceremony for newly admitted undergraduate students who have completed registration and fee clearance.',
  },
  {
    id: 'cal-exams',
    title: 'First & Second Semester Examinations',
    semester: 'General',
    category: 'Examinations',
    dateDisplay: 'Scheduled per Senate Academic Calendar',
    description:
      'End-of-semester written and CBT examinations. Completed course registration and fee clearance are strictly required for entry.',
  },
  {
    id: 'cal-siwes',
    title: 'SIWES & Final-Year Research Projects',
    semester: 'Second Semester',
    category: 'SIWES',
    dateDisplay: 'Confirmed by Departmental Coordinators',
    description:
      'Industrial attachment placement letters, logbook supervision, and final-year research project submission windows managed per faculty.',
  },
];

export const HELP_OFFICES: OfficeDirectoryItem[] = [
  {
    id: 'central-registry',
    group: 'University Office',
    name: 'General University Enquiries & Registry Desk',
    problemsHandled: [
      'Official university circulars and academic regulations',
      'General institutional verification and Senate records guidance',
      'Transcript, student record, and formal correspondence',
    ],
    whenToContact: 'When you need formal verification of policies, circulars, or academic records.',
    officeLocation: 'Central Administration, Main Campus, Agbor (P.M.B 2090)',
    email: 'info@unidel.edu.ng',
    portalUrl: 'https://unidel.edu.ng',
    verificationNote: 'Verified institutional email and mailing address.',
  },
  {
    id: 'vc-office',
    group: 'University Office',
    name: 'Office of the Vice-Chancellor',
    problemsHandled: [
      'Institutional strategic initiatives (Project RAISE UNIDEL Higher)',
      'Executive university matters and external partnerships',
    ],
    whenToContact: 'For formal institutional correspondence directed to the Office of the Vice-Chancellor.',
    officeLocation: 'Senate & Administrative Complex, Main Campus, Agbor',
    email: 'vc.info@unidel.edu.ng',
    portalUrl: 'https://unidel.edu.ng',
    verificationNote: 'Official email published on unidel.edu.ng.',
  },
  {
    id: 'dvc-office',
    group: 'University Office',
    name: 'Office of the Deputy Vice-Chancellor',
    problemsHandled: [
      'Academic and administrative coordination across faculties',
      'Escalated academic policy matters',
    ],
    whenToContact: 'For academic or administrative referrals escalated through Faculty Deans.',
    officeLocation: 'Administrative Complex, Main Campus, Agbor',
    email: 'dvc@unidel.edu.ng',
    portalUrl: 'https://unidel.edu.ng',
    verificationNote: 'Official email published on unidel.edu.ng.',
  },
  {
    id: 'kofa-ict',
    group: 'Verified Online Channel',
    name: 'UNIDEL Kofa Student Portal & ICT Support Desk',
    problemsHandled: [
      'Online screening uploads (NIN & O’Level scratch card verification)',
      'School charges invoice generation and fee receipts',
      'Course registration, portal login issues, and academic transcripts preview',
    ],
    whenToContact: 'Whenever accessing application, clearance, fee payment, or course registration portals.',
    officeLocation: 'Online at unidel.waeup.org & Campus ICT Desk, Agbor',
    portalUrl: 'https://unidel.waeup.org',
    verificationNote: 'Official UNIDEL Student Information Portal.',
  },
  {
    id: 'campus-desk-agbor',
    group: 'Campus',
    name: 'Campus Administrative Desks (Agbor, Owa-Alero & Owa-Oyibu)',
    problemsHandled: [
      'Physical directions and lecture venue enquiries per campus',
      'Campus coordinator support across Agbor, Owa-Alero, and Owa-Oyibu',
    ],
    whenToContact: 'When locating lecture complexes or faculty offices across any of the three campuses.',
    officeLocation: 'Agbor (Main Campus), Owa-Alero Campus, and Owa-Oyibu Campus',
    email: 'info@unidel.edu.ng',
    portalUrl: 'https://unidel.edu.ng',
    verificationNote: 'Specific campus building extension numbers awaiting official confirmation.',
  },
  {
    id: 'faculty-desks',
    group: 'Faculty',
    name: 'Faculty Officer & Departmental Coordinator Desks (All 11 Faculties)',
    problemsHandled: [
      'Physical clearance file checks and course registration guidance',
      'Faculty timetables, SIWES introductions, and change-of-course eligibility',
    ],
    whenToContact: 'First point of call for programme-specific academic questions.',
    officeLocation: 'Respective Faculty Complexes (Agbor, Owa-Alero, Owa-Oyibu)',
    portalUrl: 'https://unidel.edu.ng/academics/',
    verificationNote: 'Individual Faculty Officer email extensions pending direct directory release.',
  },
  {
    id: 'student-union-desk',
    group: 'Student Union',
    name: 'Student Union Government (SUG) & Student Affairs Liaison',
    problemsHandled: [
      'Student representation, welfare advocacy, and orientation support',
      'Student clubs, associations, and faculty sports coordination',
    ],
    whenToContact: 'For student representation queries or union welfare correspondence.',
    officeLocation: 'Student Affairs Division / Student Union Centre, Main Campus, Agbor',
    email: 'info@unidel.edu.ng',
    verificationNote: 'Direct SUG executive phone numbers are intentionally omitted unless officially verified.',
  },
  {
    id: 'student-services-welfare',
    group: 'Student Services',
    name: 'Library, CED, SIWES & Student Welfare Desk',
    problemsHandled: [
      'University Library registration, Centre for Entrepreneurship Development (CED), and SIWES',
      'Confidential welfare, harassment, accommodation, and academic difficulty reports',
    ],
    whenToContact: 'When seeking academic support units or submitting a confidential welfare report.',
    officeLocation: 'Agbor Main Campus & Welfare Portal Form',
    email: 'info@unidel.edu.ng',
    portalUrl: 'https://unidel.edu.ng',
    verificationNote: 'Welfare reports can also be filed directly via the Student Welfare & Feedback Centre page.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: 1,
    category: 'Admissions & Clearance',
    question: 'Does UNIDEL conduct a physical Post-UTME written exam?',
    answer:
      'No. As communicated by UNIDEL admissions guidance, Post-UTME screening is conducted online without requiring candidates to travel for a physical written exam unless officially stated otherwise on unidel.edu.ng.',
    route: '/freshers-guide',
    routeLabel: "Open Freshers' Guide",
  },
  {
    id: 'faq-2',
    number: 2,
    category: 'Admissions & Clearance',
    question: 'Where do I complete my online clearance and course registration?',
    answer:
      'All admission screening, O’Level scratch card uploads, NIN verification, fee payments, and course registrations are processed on the official UNIDEL Kofa portal: https://unidel.waeup.org.',
    route: '/freshers-guide',
    routeLabel: "Open Freshers' Guide",
  },
  {
    id: 'faq-3',
    number: 3,
    category: 'Fees & Portal',
    question: 'Where can I confirm official school charges and fee deadlines?',
    answer:
      'Always verify current school charges, acceptance fees, and payment deadlines directly inside your unidel.waeup.org student portal or official circulars published on unidel.edu.ng. Never pay fees into personal accounts.',
    route: '/fees',
    routeLabel: 'Fees & Dues Guidance',
  },
  {
    id: 'faq-4',
    number: 4,
    category: 'CGPA & Change of Course',
    question: 'Does the CGPA calculator match my exact UNIDEL faculty grading policy?',
    answer:
      'Our CGPA calculator lets you compute semester GPAs and cumulative CGPA using selectable 5.0-point, 4.0-point, or custom grade weights. Confirm your exact grade boundaries and minimum transfer CGPA requirements in your official Faculty Handbook.',
    route: '/cgpa',
    routeLabel: 'Open CGPA Calculator',
  },
  {
    id: 'faq-5',
    number: 5,
    category: 'CGPA & Change of Course',
    question: 'How does Change of Course work at UNIDEL?',
    answer:
      'Programme transfers depend on departmental vacancy, O’Level/UTME subject compatibility, minimum CGPA standing, and formal approval through the Admissions Office / Senate Committee. Consult your Faculty Officer for current session windows.',
    route: '/change-of-course',
    routeLabel: 'Change of Course Guide',
  },
  {
    id: 'faq-6',
    number: 6,
    category: 'Campuses, Faculties & Calendar',
    question: 'Which three campuses make up the University of Delta, Agbor?',
    answer:
      'UNIDEL operates across three campuses in Delta State: Main Campus (Agbor / Alihame), Owa-Alero Campus, and Owa-Oyibu Campus. Use the Explore UNIDEL directory to browse faculties and departments across campuses.',
    route: '/campuses',
    routeLabel: 'Explore UNIDEL Campuses',
  },
  {
    id: 'faq-7',
    number: 7,
    category: 'Rules & Student Conduct',
    question: 'Why are fee clearance and course registration strictly enforced before exams?',
    answer:
      'University policy mandates completed online course registration and payment clearance before matriculation participation or entry into semester examination halls.',
    route: '/handbook',
    routeLabel: 'Student Handbook',
  },
  {
    id: 'faq-8',
    number: 8,
    category: 'SIWES, Projects & CED',
    question: 'What academic support units help with entrepreneurship, research, and training?',
    answer:
      'Students are supported by the University Library, Centre for Entrepreneurship Development (CED), Centre for General Studies (CGS), Directorate of Academic Planning (DAP), and SIWES coordinators.',
    route: '/academic-resources',
    routeLabel: 'Academic Resources Hub',
  },
  {
    id: 'faq-9',
    number: 9,
    category: 'Campus Life & Opportunities',
    question: 'Why are some scholarship, club, or leadership pages showing pending notices?',
    answer:
      'This portal never invents unverified scholarships, fake deadlines, unconfirmed club charters, or fabricated contact numbers. Only verified opportunities and associations are shown as open or active.',
    route: '/opportunities',
    routeLabel: 'Open Opportunities',
  },
  {
    id: 'faq-10',
    number: 10,
    category: 'Welfare & Help Centre',
    question: 'Can I report bullying, harassment, or academic difficulties confidentially?',
    answer:
      'Yes. The Student Welfare & Feedback Centre supports named and anonymous reporting with optional supporting evidence uploads. Reports are handled strictly by authorised personnel and never appear on public pages.',
    route: '/welfare',
    routeLabel: 'Student Welfare Centre',
  },
];
