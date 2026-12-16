export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  icon: 'compass' | 'pen' | 'target' | 'spark' | 'coin' | 'plane' | 'chart' | 'book';
};

export const SERVICES: Service[] = [
  {
    slug: 'career-counselling',
    title: 'Career & Stream Counselling',
    summary:
      'Clarity before commitment. We help students in grades 8–12 discover their strengths and choose the right stream, major and career direction.',
    points: ['Psychometric & interest assessment', 'Stream and subject selection', 'Major and career mapping'],
    icon: 'compass',
  },
  {
    slug: 'profile-building',
    title: 'Profile Building',
    summary:
      'Admissions officers look for depth, not a checklist. We design a multi-year roadmap of academics, projects, research and leadership that tells a coherent story.',
    points: ['Extracurricular & leadership strategy', 'Research and passion projects', 'Summer programme guidance'],
    icon: 'chart',
  },
  {
    slug: 'university-shortlisting',
    title: 'University Shortlisting',
    summary:
      'A balanced list of reach, target and likely universities, matched to academic fit, budget, location and long-term goals across the US, UK, Canada, Europe, Asia and India.',
    points: ['Data-driven fit analysis', 'Country & course comparison', 'Early Decision / Early Action strategy'],
    icon: 'target',
  },
  {
    slug: 'essays-applications',
    title: 'Essays & Applications',
    summary:
      'Personal statements, supplements and SOPs that sound like you — only sharper. We coach, review and refine every draft until it is ready to submit.',
    points: ['Brainstorming & narrative coaching', 'Multi-round essay reviews', 'Common App, UCAS & portal management'],
    icon: 'pen',
  },
  {
    slug: 'test-prep',
    title: 'Test Planning',
    summary:
      'The right test, the right timeline. Guidance and preparation planning for SAT, ACT, AP, IELTS, TOEFL and Duolingo English Test.',
    points: ['Diagnostic and test selection', 'Score targets per university', 'Prep schedule & resources'],
    icon: 'book',
  },
  {
    slug: 'interview-prep',
    title: 'Interview Preparation',
    summary:
      'Mock interviews with structured feedback so students walk into alumni and admissions interviews calm, confident and articulate.',
    points: ['Mock interviews', 'Communication coaching', 'University-specific preparation'],
    icon: 'spark',
  },
  {
    slug: 'scholarships',
    title: 'Scholarships & Financial Aid',
    summary:
      'Studying abroad is a major investment. We identify merit and need-based scholarships and guide families through financial aid forms like CSS Profile.',
    points: ['Scholarship search & applications', 'Financial aid documentation', 'Offer comparison'],
    icon: 'coin',
  },
  {
    slug: 'visa-pre-departure',
    title: 'Visa & Pre-Departure',
    summary:
      'From acceptance to arrival. Visa documentation, mock visa interviews, accommodation and pre-departure orientation for a smooth transition.',
    points: ['Visa documentation & mock interviews', 'Accommodation guidance', 'Pre-departure orientation'],
    icon: 'plane',
  },
];
