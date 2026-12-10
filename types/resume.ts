export type Honor = {
  honor: string;
  date: string;
};

export type ExperienceItem = {
  position: string;
  organization: string;
  location: string;
  date: string;
  bullets: string[];
  link?: string;
};

export type Project = {
  title: string;
  image: string;
  tech: string[];
  descr: string[];
  link?: string;
};

export type Education = {
  school: string;
  location: string;
  degree: string;
  gpa: string;
  graduation_date: string;
  coursework: string[];
};

export type Contact = {
  phone: string;
  email: string;
  linkedin: string;
  github: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Resume = {
  name: string;
  tagline: string;
  about: string;
  headshot: string;
  contact: Contact;
  education: Education;
  honors_and_awards: Honor[];
  skills: SkillGroup[];
  leadership_and_experience: ExperienceItem[];
  projects: Project[];
};
