export interface Project {
  id: number;
  name: string;
  tools: string[];
  role: string;
  description: string;
  code: string;
  demo: string;
  date: string;
  images: string[];
  videos?: string[];
  /** Still in development: shows a "Coming Soon" badge instead of a live demo. */
  comingSoon?: boolean;
}
export interface ProjectCardProps {
  project: Project;
}
