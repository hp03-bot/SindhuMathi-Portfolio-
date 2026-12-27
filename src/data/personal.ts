export interface SocialLink {
  label: string;
  href: string;
  platform: 'linkedin' | 'github' | 'email' | 'website' | 'other';
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field?: string;
  period: string;
  location?: string;
  score?: string;
  highlights?: string[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  type: 'internship' | 'full-time' | 'contract' | 'research';
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  achievement?: string;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  issuedDate?: string;
  credentialUrl?: string;
}

export interface LanguageEntry {
  name: string;
  proficiency: string;
}

export interface PersonalProfile {
  fullName: string;
  displayName: string;
  monogram: string;
  role: string;
  headline: string;
  intro: string;
  summary: string;
  aboutQuote: string;
  aboutParagraphs: string[];
  analyticalInterests: string[];
  technicalInterests: string[];
  hobbies: string[];
  languages: LanguageEntry[];
  careerDirection: string;
  identityTags: string[];
  heroPhrases: string[];
  location: string;
  email: string;
  phone: string;
  availability: string;
  /** Optional path or URL to the real resume PDF (e.g. '/resume/Sindhumathi_K_Resume.pdf'). */
  resumeUrl: string;
  /** Optional path or URL to a real professional portrait. */
  portraitUrl: string;
  socialLinks: SocialLink[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  certifications: CertificationEntry[];
  isResumeVerified: boolean;
}

export const personalProfile: PersonalProfile = {
  fullName: 'Sindhumathi K',
  displayName: 'Sindhumathi K',
  monogram: 'SK',
  role: 'Data Analyst',
  headline: 'Turning Data Into Decisions.',
  intro:
    "Hi, I'm Sindhumathi K — a Data Analyst passionate about transforming raw data into meaningful insights through Python, SQL, Excel, and Power BI.",
  summary:
    'Motivated Data Analyst with a B.Tech. in Agricultural Engineering and six months of hands-on Data Analytics internship experience. Proficient in Python, SQL, MySQL, Advanced Excel and Power BI, with practical knowledge of data cleaning, exploratory data analysis, statistical analysis, data visualization and machine learning. Experienced in analytical projects involving customer behaviour, retail sales analysis and forecasting. Eager to transform data into actionable insights and support data-driven business decisions.',
  aboutQuote:
    'Data is more than numbers. It is a story waiting to be discovered.',
  aboutParagraphs: [
    'Motivated Data Analyst with a B.Tech. in Agricultural Engineering from VSB College of Engineering Technical Campus (2022–2026) and six months of hands-on Data Analytics internship experience.',
    'Proficient in Python, SQL, MySQL, Advanced Excel, and Power BI—with practical knowledge of data cleaning, exploratory data analysis, statistical analysis, data visualization, and machine learning backed by a Data Science Certification from Profenaa Technologies, Tiruppur.',
  ],
  analyticalInterests: [
    'Exploratory Data Analysis',
    'Statistical Analysis & ANOVA',
    'Time-Series Forecasting',
    'Customer Cohort & Retention Patterns',
  ],
  technicalInterests: [
    'Python Data Workflows',
    'MySQL Databases',
    'Power BI Dashboards',
    'Advanced Excel Analysis',
  ],
  hobbies: ['Reading books', 'Playing carrom and chess', 'Listening to music'],
  languages: [
    { name: 'Tamil', proficiency: 'Native' },
    { name: 'English', proficiency: 'Proficient' },
  ],
  careerDirection:
    'Eager to apply analytical and technical skills to real-world business challenges and contribute to data-driven decision-making and organizational growth.',
  identityTags: [
    'DATA ANALYST',
    'PYTHON',
    'SQL',
    'POWER BI',
    'ADVANCED EXCEL',
  ],
  heroPhrases: [
    'Decisions.',
    'Clear Insights.',
    'Hidden Patterns.',
    'Meaningful Stories.',
  ],
  location: 'Tirupur, Tamil Nadu, India',
  email: 'sindhumathik0203@gmail.com',
  phone: '+91 9566420860',
  availability: 'OPEN TO DATA ANALYST OPPORTUNITIES',
  resumeUrl: '/resume/Sindhumathi_K_Resume.pdf',
  portraitUrl: '/images/profile.jpg',
  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sindhumathi-k-045678325/',
      platform: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/sindhu205',
      platform: 'github',
    },
    {
      label: 'Email',
      href: 'mailto:sindhumathik0203@gmail.com',
      platform: 'email',
    },
  ],
  education: [
    {
      institution: 'VSB College of Engineering Technical Campus',
      degree: 'B.Tech. in Agricultural Engineering',
      field: 'Agricultural Engineering',
      period: '11/2022 – 05/2026',
      location: 'Tamil Nadu, India',
      highlights: [
        'Grounded in structured engineering reasoning and quantitative problem-solving.',
        'Applied domain curiosity directly to agricultural market price analysis and forecasting.',
      ],
    },
    {
      institution: 'Blue Bird Matriculation Higher Secondary School',
      degree: 'Higher Secondary Certificate (HSC)',
      period: '06/2021 – 05/2022',
      location: 'Tamil Nadu, India',
    },
    {
      institution: 'Blue Bird Matriculation Higher Secondary School',
      degree: 'Secondary School Leaving Certificate (SSLC)',
      period: '06/2019 – 05/2020',
      location: 'Tamil Nadu, India',
    },
  ],
  experience: [
    {
      role: 'Data Analytics Intern',
      organization: 'Vizweb Solutions, Tirupur',
      type: 'internship',
      period: 'June 2026 – December 2026',
      location: 'Tirupur, Tamil Nadu, India',
      summary:
        'Successfully completed a six-month Data Analytics internship with an A Grade evaluation.',
      achievement: 'Completed internship with an A Grade evaluation.',
      highlights: [
        'Successfully completed a six-month Data Analytics internship with an A Grade evaluation.',
        'Gained practical knowledge of Data Analysis and Data Visualization using analytical tools.',
      ],
    },
  ],
  certifications: [
    {
      name: 'Data Science Certification',
      issuer: 'Profenaa Technologies, Tiruppur',
    },
  ],
  isResumeVerified: true,
};
