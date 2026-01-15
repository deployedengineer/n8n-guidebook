import { parseCards } from "../lib/card-parser";
import { Card, CardLink } from "../lib/types";
import rawCardsMarkdown from "@shared/cards.md?raw";

export type { Card, CardLink };

export const cards: Card[] = parseCards(rawCardsMarkdown);

export const CATEGORIES = ['Policies & Best Practice', 'Technical Enforcement', 'User Education'];
export const THEMES = ['Security', 'Reliability', 'Cost Control'];
