export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  icon: 'compass' | 'pen' | 'target' | 'spark' | 'coin' | 'plane' | 'chart' | 'book' | 'user' | 'star' | 'clipboard';
};

// The six specialisations from the original site, expanded.
export const SERVICES: Service[] = [
  {
    slug: 'academic-planning',
    title: 'Academic Planning',
    summary: 'Personalised roadmaps tailored to your career goals and academic strengths.',
    points: ['Strengths & interest assessment', 'Course and career mapping', 'Step-by-step admission roadmap'],
    icon: 'compass',
  },
  {
    slug: 'admission-assistance',
    title: 'Admission Assistance',
    summary: 'Hassle-free application processing for Engineering, Pharmacy and Arts & Science colleges.',
    points: ['Application filing & documentation', 'Counselling-round guidance', 'Direct coordination with partner colleges'],
    icon: 'clipboard',
  },
  {
    slug: 'scholarships-aid',
    title: 'Scholarships & Aid',
    summary: 'Guiding you through financial aid options and securing the scholarships available to you.',
    points: ['Merit & need-based scholarships', 'Government scheme guidance', 'Fee structure comparison'],
    icon: 'coin',
  },
  {
    slug: 'college-counselling',
    title: 'College Counselling',
    summary: 'One-on-one sessions to help you choose the right institution for your aspirations.',
    points: ['College & course shortlisting', 'Campus, placement & fee comparison', 'Parent consultations'],
    icon: 'user',
  },
  {
    slug: 'entrance-exam-support',
    title: 'Entrance Exam Support',
    summary: 'Preparation tips and material guidance for competitive entrance tests.',
    points: ['Exam selection & timelines', 'Study material guidance', 'Preparation strategy'],
    icon: 'pen',
  },
  {
    slug: 'specialised-needs',
    title: 'Specialised Needs',
    summary: 'Customised support for students with unique requirements or diverse backgrounds.',
    points: ['Lateral entry & transfers', 'Students from other states & boards', 'Individual accommodations'],
    icon: 'star',
  },
];

export const INTERESTS = ['Engineering Admissions', 'Pharmacy Admissions', 'Arts & Science Admissions', 'Scholarships & Aid', 'Study Abroad', 'Other'];
