import type { Scholarship } from '../types'

export const DEMO_NOTICE =
  'Demo data for illustration only. Deadlines and amounts are fictional examples and are NOT verified or real offers.'

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'demo-merit-excellence',
    name: 'Merit Excellence Grant',
    provider: 'Demo Education Foundation',
    description:
      'A demonstration scholarship for high-achieving undergraduate students. Shows how the eligibility checker compares CGPA and education level against a minimum requirement.',
    amount: 'Up to 50% tuition (demo)',
    deadline: 'March 15, 2026',
    category: 'Merit-based',
    country: 'Pakistan',
    criteria: {
      educationLevels: ['Bachelor ( pursuing )', "Bachelor's Degree"],
      minCgpa: 3.5,
      maxFamilyIncome: 150000,
    },
    documents: [
      'Academic transcripts',
      'Enrollment certificate',
      'CNIC copy',
      'Guardian income certificate',
    ],
  },
  {
    id: 'demo-need-based-support',
    name: 'Need-Based Tuition Support',
    provider: 'Demo Welfare Trust',
    description:
      'A demo scholarship focused on financial need rather than academic performance. Useful to see how income-based criteria are checked against the profile.',
    amount: 'Flat 30,000 per semester (demo)',
    deadline: 'April 1, 2026',
    category: 'Need-based',
    country: 'Pakistan',
    criteria: {
      educationLevels: ['Intermediate / A-Levels', 'Bachelor ( pursuing )'],
      minCgpa: 2.0,
      maxFamilyIncome: 60000,
    },
    documents: [
      'Family income certificate',
      'Utility bills (last 3 months)',
      'Enrollment certificate',
      'CNIC copy',
    ],
  },
  {
    id: 'demo-stem-women',
    name: 'Women in STEM Award',
    provider: 'Demo STEM Alliance',
    description:
      'A demo award encouraging female students in science, technology, engineering and mathematics fields. Shows field-specific criteria in action.',
    amount: 'Full tuition (demo)',
    deadline: 'February 20, 2026',
    category: 'Field-specific',
    country: 'Pakistan',
    criteria: {
      educationLevels: ['Bachelor ( pursuing )', 'Master ( pursuing )'],
      minCgpa: 3.0,
      maxFamilyIncome: 200000,
      fields: ['Computer Science', 'Engineering', 'Mathematics', 'Physics', 'Biology'],
    },
    documents: [
      'Academic transcripts',
      'Personal statement',
      'Two recommendation letters',
      'CNIC copy',
    ],
  },
  {
    id: 'demo-future-leaders',
    name: 'Future Leaders Fellowship',
    provider: 'Demo Leadership Institute',
    description:
      'A demo fellowship for postgraduate students with strong academic records and leadership interest. Illustrates education-level gating for Masters students.',
    amount: '100,000 per year (demo)',
    deadline: 'May 10, 2026',
    category: 'Fellowship',
    country: 'Pakistan',
    criteria: {
      educationLevels: ['Master ( pursuing )', "Master's Degree", 'PhD'],
      minCgpa: 3.2,
      maxFamilyIncome: 250000,
    },
    documents: [
      'Latest degree certificate',
      'Research proposal',
      'Two recommendation letters',
      'CV / Resume',
    ],
  },
  {
    id: 'demo-open-access',
    name: 'Open Access Bursary',
    provider: 'Demo Community Fund',
    description:
      'A demo bursary with relaxed requirements, open to most students. Good example of a scholarship nearly every profile matches.',
    amount: '15,000 one-time (demo)',
    deadline: 'June 30, 2026',
    category: 'Need-based',
    country: 'Pakistan',
    criteria: {
      educationLevels: [
        'Intermediate / A-Levels',
        'Bachelor ( pursuing )',
        "Bachelor's Degree",
        'Master ( pursuing )',
        "Master's Degree",
        'PhD',
      ],
      minCgpa: 2.0,
      maxFamilyIncome: 300000,
    },
    documents: ['Enrollment certificate', 'CNIC copy', 'Short statement of need'],
  },
  {
    id: 'demo-tech-innovators',
    name: 'Tech Innovators Scholarship',
    provider: 'Demo Software Council',
    description:
      'A demo scholarship for computer science and software engineering students. Shows how field lists narrow eligibility.',
    amount: '40% tuition (demo)',
    deadline: 'March 5, 2026',
    category: 'Field-specific',
    country: 'Pakistan',
    criteria: {
      educationLevels: ['Bachelor ( pursuing )', "Bachelor's Degree"],
      minCgpa: 2.8,
      maxFamilyIncome: 180000,
      fields: ['Computer Science', 'Software Engineering'],
    },
    documents: [
      'Academic transcripts',
      'Project portfolio',
      'Enrollment certificate',
      'CNIC copy',
    ],
  },
]
