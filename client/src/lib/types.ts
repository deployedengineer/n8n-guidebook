export interface CardLink {
  text: string;
  url: string;
}

export interface Card {
  id: string;
  title: string;
  category: string;
  themes: string[];
  level?: 'Basic' | 'Intermediate' | 'Advanced';
  notes: string;
  links?: CardLink[];
}
