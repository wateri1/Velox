export interface Instructor {
  id: string;
  name: string;
  role: string;
  ieltsScore: number;
  experienceYears: number;
  certificates: string[];
  bio: string;
  avatar: string;
  studentsPassed7Plus: number;
  specialty: string;
}

export const INSTRUCTORS_DATA: Instructor[] = [
  {
    id: 'inst-1',
    name: 'Джеймс Торнтон (James Thornton)',
    role: 'Lead Academic Director & Ex-Examiner',
    ieltsScore: 9.0,
    experienceYears: 12,
    certificates: ['Cambridge CELTA', 'Delta Module 1-3', 'Official IELTS Examiner (2016-2022)'],
    bio: 'Носитель языка из Великобритании (Лондон). Более 6 лет лично принимал и оценивал официальные экзамены IELTS в Британском Совете.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    studentsPassed7Plus: 940,
    specialty: 'Speaking Part 3 & Writing Task 2 Complex Cohesion'
  },
  {
    id: 'inst-2',
    name: 'Виктория Громова',
    role: 'Senior IELTS Writing Mentor',
    ieltsScore: 8.5,
    experienceYears: 9,
    certificates: ['CELTA (Pass A)', 'IELTS Academic 8.5 (Writing 8.5)', 'MA Applied Linguistics'],
    bio: 'Автор спринт-методики «Writing 7.5 Matrix». Более 85% её студентов получают 7.0+ по письменной части с первой сдачи.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    studentsPassed7Plus: 810,
    specialty: 'Task 1 Academic Data Analysis & Task 2 Argumentation'
  },
  {
    id: 'inst-3',
    name: 'Роберт Миллер (Robert Miller)',
    role: 'Speaking Fluency & Pronunciation Coach',
    ieltsScore: 9.0,
    experienceYears: 8,
    certificates: ['Trinity DipTESOL', 'Oxford TEFL Certified', 'Phonetics & Accent Trainer'],
    bio: 'Преподаватель из Канады. Специализируется на снятии языкового барьера, постановке естественной интонации и расширении C1 идиоматической лексики.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    studentsPassed7Plus: 730,
    specialty: 'Spontaneous Speaking Fluency & Stress Management'
  }
];
