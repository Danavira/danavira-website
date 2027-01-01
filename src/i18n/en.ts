// English text. Headings, menu labels and page intros come from src/data/text/,
// which the CMS at /admin/ edits (Home page, Site text). What is written out
// below is small interface wording and text the build depends on.
import home from '../data/text/home.json';
import labels from '../data/text/labels.json';
import pages from '../data/text/pages.json';

export const en = {
  skipToContent: 'Skip to content',
  nav: { label: 'Main', ...labels.nav },
  langSwitch: { label: '日本語', hreflang: 'ja' },
  home,
  links: labels.links,
  project: {
    readCaseStudy: labels.readCaseStudy,
    stack: 'Stack',
    // Every case study must contain these h2 headings, in any order. The build
    // fails if one is missing so the template cannot drift.
    requiredSections: [
      'Context',
      'Architecture',
      'Decisions and tradeoffs',
      'What broke and how I fixed it',
      'Results',
    ],
  },
  projectsIndex: pages.projects,
  journal: { ...pages.journal, back: 'Journal' },
  writingIndex: {
    ...pages.writing,
    tags: 'Tags',
    allPosts: 'All posts',
    taggedTitle: (tag: string) => `Posts tagged “${tag}”`,
    taggedDescription: (tag: string) => `Every post on this site tagged ${tag}.`,
  },
  post: { published: 'Published', updated: 'Updated', draft: 'Draft', tags: 'Tags' },
  cv: {
    download: 'Download as PDF',
    experience: 'Experience',
    projects: 'Selected projects',
    certifications: 'Certifications',
    skills: 'Skills',
    education: 'Education',
    present: 'Present',
    graduated: 'Graduated',
  },
  certifications: {
    ...pages.certifications,
    categories: {
      kubernetes: 'Kubernetes and cloud native',
      cloud: 'Cloud',
      language: 'Languages',
      skills: 'Skills',
    },
    earned: 'Earned',
    expires: 'Valid until',
    credentialId: 'Credential ID',
    verify: 'Verify',
    credly: 'Credly badge',
    pdf: 'Certificate (PDF)',
  },
  contact: pages.contact,
  notFound: pages.notFound,
  footer: { source: labels.source },
};

export type Dictionary = typeof en;
