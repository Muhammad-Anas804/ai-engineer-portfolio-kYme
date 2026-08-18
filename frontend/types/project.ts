export interface Project {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  problem: string | null;
  solution: string | null;
  architecture: string | null;
  implementation_notes: string | null;
  challenges: string | null;
  results: string | null;
  technologies: string[];
  key_features: string[];
  github_url: string | null;
  live_demo_url: string | null;
  cover_image_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}
