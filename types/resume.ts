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

// Longer write-up shown in the project's "Read more" window. Every field is optional:
// leave out any you don't need, and leave out "details" entirely to hide the button.
export type ProjectDetails = {
  summary?: string;      // one or two sentences: what it is and who it's for
  role?: string;         // what you personally did, especially on team projects
  how_it_works?: string; // the interesting technical decisions
  challenge?: string;    // a problem you hit and how you solved it
  result?: string;       // who used it, where you presented it, what's next
};

export type Project = {
  title: string;
  image: string;
  tech: string[];
  descr: string[];       // 2-3 short bullets shown on the slide
  demo?: string;         // link to the live project
  repo?: string;         // link to the code
  details?: ProjectDetails;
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
