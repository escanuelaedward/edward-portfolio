import type { PortfolioData } from '../lib/portfolio-types';
import { publicIdentity } from './public-identity';

/** Only facts explicitly supplied in the product specification belong here. */
export const portfolio: PortfolioData = {
  profile: {
    name: 'Edward Escanuela',
    role: 'Cybersecurity Student',
    institution: 'University of North Georgia',
    degree: 'B.S. Cybersecurity',
    expectedGraduation: 'May 2027',
    about: null,
    links: {
      email: { label: 'Email', href: publicIdentity.contacts.find((item) => item.type === 'email')?.href ?? null, status: 'verified' },
      github: { label: 'GitHub', href: publicIdentity.contacts.find((item) => item.type === 'github')?.href ?? null, status: 'verified' },
      linkedin: { label: 'LinkedIn', href: publicIdentity.contacts.find((item) => item.type === 'linkedin')?.href ?? null, status: 'verified' },
      resume: { label: 'Resume', href: null, status: 'awaiting-source' },
    },
  },
  nodes: [
    { id: 'identity', systemLabel: 'IDENTITY.NODE', navigationLabel: 'Identity', heading: 'Identity', purpose: 'Public professional identity and verified contact channels.', status: 'verified' },
    { id: 'experience', systemLabel: 'EXPERIENCE.NODE', navigationLabel: 'Experience', heading: 'Experience', purpose: 'A chronological record of verified employment.', status: 'verified', recordCount: 4 },
    { id: 'case-files', systemLabel: 'CASE_FILES.NODE', navigationLabel: 'Case Files', heading: 'Case Files', purpose: 'Original coursework and lab evidence.', status: 'verified', recordCount: 6 },
    { id: 'projects', systemLabel: 'PROJECTS.NODE', navigationLabel: 'Projects', heading: 'Projects', purpose: 'Verified projects with repository references.', status: 'verified', recordCount: 5 },
    { id: 'education', systemLabel: 'EDUCATION.NODE', navigationLabel: 'Education', heading: 'Education', purpose: 'Academic records and course relationships.', status: 'verified', recordCount: 40 },
    { id: 'capabilities', systemLabel: 'CAPABILITIES.NODE', navigationLabel: 'Capabilities', heading: 'Capabilities', purpose: 'Evidence-backed technical capabilities.', status: 'verified', recordCount: 12 },
  ],
  achievements: [
    { id: 'fall-2025-deans-list', title: "Dean's List", institution: 'University of North Georgia', term: 'Fall 2025', status: 'verified' },
  ],
};
