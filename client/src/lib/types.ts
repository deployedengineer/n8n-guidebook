export interface CardLink {
  text: string;
  url: string;
}

export interface Card {
  id: string;
  title: string;
  category: string;
  themes: string[];
  notes: string;
  links?: CardLink[];
}
