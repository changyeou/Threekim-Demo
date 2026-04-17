export type Page = 'home' | 'about' | 'services' | 'projects' | 'contact';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}
