import type { AcademicArea, AcademicRecognition, AcademicTerm, CourseRecord, CourseStatus } from '../lib/academic-types';

const course = (id: string, code: string, title: string, credits: number, grade: string | null, status: CourseStatus, termId: string, extra: Partial<CourseRecord> = {}): CourseRecord => ({ id, code, title, credits, grade, status, termId, ...extra });

export const academicProfile = {
  institution: 'University of North Georgia',
  degree: 'Bachelor of Science',
  major: 'Cybersecurity',
  status: 'In Progress',
  expectedGraduation: 'May 2027',
  institutionGpa: '2.94',
  overallGpa: '2.94',
  transferHours: '0.000',
} as const;

export const academicTerms: readonly AcademicTerm[] = [
  { id: 'fall-2021', label: 'Fall 2021', year: 2021, state: 'recorded', termGpa: '2.66', courses: [course('engl1101-f21','ENGL 1101','English Composition I',3,'C','completed','fall-2021'),course('hist2112-f21','HIST 2112','U.S. History II',3,'W','withdrawn','fall-2021'),course('math1111-f21','MATH 1111','College Algebra',3,'B','completed','fall-2021'),course('soci1101-f21','SOCI 1101','Introduction to Sociology',3,'B','completed','fall-2021')] },
  { id: 'spring-2022', label: 'Spring 2022', year: 2022, state: 'recorded', termGpa: '2.00', courses: [course('engl1102-s22','ENGL 1102','English Composition II',3,'C','completed','spring-2022'),course('hist2111-s22','HIST 2111','U.S. History I',3,'F','not-completed','spring-2022')] },
  { id: 'fall-2022', label: 'Fall 2022', year: 2022, state: 'recorded', termGpa: '2.00', courses: [course('enst2030-f22','ENST 2030','Environmental Studies & Sustainability',3,'C','completed','fall-2022'),course('math1113-f22','MATH 1113','Precalculus',3,'W','withdrawn','fall-2022'),course('musc1100-f22','MUSC 1100','Music Appreciation',3,'C','completed','fall-2022')] },
  { id: 'spring-2023', label: 'Spring 2023', year: 2023, state: 'recorded', termGpa: '2.00', courses: [course('biol1260-s23','BIOL 1260','Environmental Science',3,'C','completed','spring-2023'),course('biol1260l-s23','BIOL 1260L','Environmental Science Lab',1,'C','completed','spring-2023'),course('csci1301-s23','CSCI 1301','Computer Science I',4,'W','withdrawn','spring-2023'),course('hist1112-s23','HIST 1112','World History II',3,'C','completed','spring-2023'),course('math1113-s23','MATH 1113','Precalculus',3,'W','withdrawn','spring-2023')] },
  { id: 'fall-2023', label: 'Fall 2023', year: 2023, state: 'recorded', termGpa: '3.00', courses: [course('csci1301-f23','CSCI 1301','Computer Science I',4,'B','completed','fall-2023',{ area:'Programming',featured:true }),course('math1113-f23','MATH 1113','Precalculus',3,'B','completed','fall-2023')] },
  { id: 'spring-2024', label: 'Spring 2024', year: 2024, state: 'recorded', termGpa: '2.36', courses: [course('biol1011k-s24','BIOL 1011K','Introduction to Biology',4,'C','completed','spring-2024'),course('csci1302-s24','CSCI 1302','Computer Science II',4,'D','not-completed','spring-2024'),course('hist2111-s24','HIST 2111','U.S. History I',3,'C','completed','spring-2024'),course('math1450-s24','MATH 1450','Calculus I',4,'B','completed','spring-2024')] },
  { id: 'summer-2024', label: 'Summer 2024', year: 2024, state: 'recorded', termGpa: '2.57', courses: [course('csci1302-su24','CSCI 1302','Computer Science II',4,'B','completed','summer-2024',{ area:'Programming',featured:true }),course('math2510-su24','MATH 2510','Introduction to Discrete Mathematics',3,'C','completed','summer-2024',{ area:'Computing Foundations',featured:true })] },
  { id: 'fall-2024', label: 'Fall 2024', year: 2024, state: 'recorded', termGpa: '4.00', courses: [course('csci2150-f24','CSCI 2150','Computer Ethics / Social Issues',3,'A','completed','fall-2024',{ area:'Computing Foundations',featured:true }),course('math1401-f24','MATH 1401','Elementary Statistics',3,'A','completed','fall-2024',{ area:'Computing Foundations',featured:true })] },
  { id: 'spring-2025', label: 'Spring 2025', year: 2025, state: 'recorded', termGpa: '4.00', courses: [course('engl2131-s25','ENGL 2131','American Literature I',3,'A','completed','spring-2025')] },
  { id: 'summer-2025', label: 'Summer 2025', year: 2025, state: 'recorded', termGpa: '0.00', courses: [course('japn1001-su25','JAPN 1001','Elementary Japanese I',4,'W','withdrawn','summer-2025')] },
  { id: 'fall-2025', label: 'Fall 2025', year: 2025, state: 'recorded', termGpa: '3.75', courses: [course('crju1100-f25','CRJU 1100','Introduction to Criminal Justice',3,'A','completed','fall-2025'),course('csci1411-f25','CSCI 1411','Script Programming',3,'A','completed','fall-2025',{ area:'Programming',featured:true }),course('cybr2050-f25','CYBR 2050','Applied Cybersecurity',3,'A','completed','fall-2025',{ area:'Cybersecurity',featured:true,relation:{type:'project',target:'stuxnet-anomaly-demo',label:'Stuxnet Anomaly Demo'} }),course('cybr3510-f25','CYBR 3510','Data Networks',3,'B','completed','fall-2025',{ area:'Networking',featured:true })] },
  { id: 'spring-2026', label: 'Spring 2026', year: 2026, state: 'recorded', termGpa: '3.40', courses: [course('csci3000-s26','CSCI 3000','Web Programming',3,'A','completed','spring-2026',{ area:'Web / Database',featured:true }),course('csci3250-s26','CSCI 3250','Computer Security',3,'B','completed','spring-2026',{ area:'Cybersecurity',featured:true }),course('csci4200-s26','CSCI 4200','Programming Languages',3,'B','completed','spring-2026',{ area:'Programming',featured:true }),course('csci4650-s26','CSCI 4650','Network Security',3,'B','completed','spring-2026',{ area:'Networking',featured:true }),course('cybr3410-s26','CYBR 3410','Database Security',3,'A','completed','spring-2026',{ area:'Web / Database',featured:true })] },
  { id: 'fall-2026', label: 'Fall 2026', year: 2026, state: 'in-progress', termGpa: null, courses: [course('csci3350-f26','CSCI 3350','Computer Forensics',3,null,'in-progress','fall-2026',{ area:'Cybersecurity',featured:true }),course('csci3550-f26','CSCI 3550','Management of Information Security',3,null,'in-progress','fall-2026',{ area:'Cybersecurity',featured:true }),course('csci4450-f26','CSCI 4450','Secure Software Development',3,null,'in-progress','fall-2026',{ area:'Programming',featured:true }),course('csci4830-f26','CSCI 4830','Cloud Computing Security',3,null,'in-progress','fall-2026',{ area:'Systems',featured:true }),course('cybr3800-f26','CYBR 3800','Linux Operating System',3,null,'in-progress','fall-2026',{ area:'Systems',featured:true })] },
];

export const academicRecognitions: readonly AcademicRecognition[] = [{ id:'deans-list-fall-2025',title:"Dean's List",termId:'fall-2025',description:"The unofficial transcript records Dean's List as an additional standing for Fall 2025." }];
export const academicAreas: readonly AcademicArea[] = ['Cybersecurity','Networking','Programming','Systems','Web / Database','Computing Foundations'];
export const allCourses = academicTerms.flatMap((term) => term.courses);
export const featuredCourses = allCourses.filter((item) => item.featured);
export const findCourse = (id: string | null) => allCourses.find((item) => item.id === id) ?? null;
export const findTerm = (id: string) => academicTerms.find((item) => item.id === id);
