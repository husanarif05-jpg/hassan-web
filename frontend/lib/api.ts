const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface Bio {
  id: number;
  name: string;
  job_title: string;
  profile_picture: string | null;
  description: string;
  email: string;
  phone: string;
  location: string;
  linkedin_url: string;
  github_url: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  field_of_study: string;
  start_year: number;
  end_year: number | null;
  is_current: boolean;
  gpa: string;
  description: string;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency: number;
  icon: string;
  order: number;
}

export interface Experience {
  id: number;
  title: string;
  company_or_institution: string;
  type: string;
  location: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  technologies: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string;
  tech_list: string[];
  thumbnail: string | null;
  github_url: string;
  live_url: string;
  is_featured: boolean;
  order: number;
}

async function fetchData<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/api/${endpoint}/`, {
    next: { revalidate: 60 }, // revalidate every 60 seconds
  });
  if (!res.ok) throw new Error(`Failed to fetch ${endpoint}: ${res.status}`);
  return res.json();
}

export const getBio = () => fetchData<Bio[]>('bio');
export const getEducation = () => fetchData<Education[]>('education');
export const getSkills = () => fetchData<Skill[]>('skills');
export const getExperience = () => fetchData<Experience[]>('experience');
export const getProjects = () => fetchData<Project[]>('projects');

export function getMediaUrl(path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${BASE_URL}${path}`;
}
