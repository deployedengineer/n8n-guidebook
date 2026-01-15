import { Card, CardLink } from "./types";

export function parseCards(markdown: string): Card[] {
  // Split by the document separator "---"
  const rawBlocks = markdown.split(/^---$/m).map(b => b.trim()).filter(b => b.length > 0);
  
  return rawBlocks.map(block => parseBlock(block)).filter((c): c is Card => c !== null);
}

function parseBlock(block: string): Card | null {
  const lines = block.split('\n');
  const card: Partial<Card> = { themes: [], links: [] };
  
  let currentField: string | null = null;
  let inNotesBlock = false;
  let notesBuffer: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]; // Don't trim yet, indentation matters for yaml-like structure
    const trimmed = line.trim();

    if (!trimmed) {
      if (inNotesBlock) notesBuffer.push("");
      continue;
    }

    // Handle notes block scalar
    if (inNotesBlock) {
      // Check if we hit a new top-level key (heuristic: starts with non-space char and contains :)
      if (line.match(/^[a-z]+:/i)) {
        inNotesBlock = false;
        if (card.notes === undefined) card.notes = notesBuffer.join('\n').trim();
      } else {
        notesBuffer.push(line); // Preserve indentation relative to block? usually yaml strips parent indent
        continue;
      }
    }

    // Parse Key-Value pairs
    const kvMatch = line.match(/^([a-z]+):\s*(.*)$/i);
    if (kvMatch) {
      const key = kvMatch[1].toLowerCase();
      let value = kvMatch[2];

      if (key === 'notes' && value.trim() === '|') {
        inNotesBlock = true;
        currentField = 'notes';
        continue;
      }

      if (key === 'links') {
        currentField = 'links';
        continue;
      }

      if (key === 'themes') {
        currentField = 'themes';
        continue;
      }

      // Simple fields
      if (key === 'id') card.id = value;
      if (key === 'title') card.title = value;
      if (key === 'category') card.category = value;
    } 
    // Handle List Items
    else if (trimmed.startsWith('-')) {
      const itemValue = trimmed.substring(1).trim();
      
      if (currentField === 'themes') {
        card.themes?.push(itemValue);
      }
      
      if (currentField === 'links') {
        // Parse link object: "- text: Foo\n    url: Bar" or "- text: Foo" then next line "url: Bar"
        // The simple parser in the prompt handled mixed lines.
        // Let's assume the format in cards.md is consistent:
        // - text: ...
        //   url: ...
        
        // This parser is getting complex. Let's look at the file structure again.
        // links:
        //   - text: Azure AD MFA Setup Guide
        //     url: ...
        
        if (line.includes('- text:')) {
           const text = line.split('text:')[1].trim();
           // Look ahead for url
           let url = '';
           if (i + 1 < lines.length && lines[i+1].trim().startsWith('url:')) {
             url = lines[i+1].split('url:')[1].trim();
             i++; // Skip next line
           }
           card.links?.push({ text, url });
        }
      }
    }
  }

  // Flush notes if ended at EOF
  if (inNotesBlock && card.notes === undefined) {
    card.notes = notesBuffer.join('\n').trim();
  }

  // Validate required fields
  if (!card.id || !card.title || !card.category) return null;

  return card as Card;
}
