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
// Each section is either a paragraph (a string) or a bulleted list (an array of strings).
export type DetailText = string | string[];

export type ProjectDetails = {
  summary?: string;           // one or two sentences: what it is and who it's for
  background?: DetailText;    // where the project came from, e.g. an earlier version
  role?: DetailText;          // what you personally did, especially on team projects
  how_it_works?: DetailText;  // the interesting technical decisions
  challenge?: DetailText;     // a problem you hit and how you solved it
  result?: DetailText;        // who used it, where you presented it, what's next
  learned?: DetailText;       // what you took away from it
};

export type Project = {
  title: string;
  image: string;
  tech: string[];
  descr: string[];       // 2-3 short bullets shown on the slide
  demo?: string;         // link to the live project
  repo?: string;         // link to the code
  details?: ProjectDetails;
  gallery?: Screenshot[]; // extra pictures shown in the "Read more" window
};

export type Screenshot = {
  src: string;     // e.g. "/images/projects/my-game.jpg"
  caption: string; // what the picture shows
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
