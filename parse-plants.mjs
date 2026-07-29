import mammoth from 'mammoth';
import { writeFileSync } from 'fs';

const result = await mammoth.extractRawText({ path: 'data/Website-TOGA-c22352.docx' });
const text = result.value;

// Parse plants
const plants = [];
const plantSections = text.split('\n\n').filter(section => section.trim().length > 0);

let currentPlant = null;

for (const section of plantSections) {
  const lines = section.split('\n').map(l => l.trim()).filter(l => l);
  
  if (lines.length === 0) continue;
  
  // Check if this is a plant entry (has common name, scientific name, and family)
  const scientificMatch = section.match(/^[A-Z][a-z]+\s+[a-z]+/m);
  const familyMatch = section.match(/Famili[^:]*:\s*([^\n]+)/);
  
  if (familyMatch && lines.length > 2) {
    const commonName = lines[0];
    const scientificName = lines[1] || '';
    const family = familyMatch[1].trim();
    
    // Extract sections
    const description = extractSection(section, 'Famili', '→Manfaat');
    const benefits = extractSection(section, '→Manfaat', '→Bagian');
    const usedParts = extractSection(section, '→Bagian yang Dimanfaatkan', '→Cara Pengolahan');
    const processing = extractSection(section, '→Cara Pengolahan', '→Masa Panen');
    const harvest = extractSection(section, '→Masa Panen', '→Cara Budidaya');
    const cultivation = extractSection(section, '→Cara Budidaya', '$');
    
    if (commonName && scientificName) {
      plants.push({
        id: commonName.toLowerCase().replace(/\s+/g, '-'),
        commonName,
        scientificName,
        family,
        description: description.trim(),
        benefits: benefits.trim(),
        usedParts: usedParts.trim(),
        processing: processing.trim(),
        harvest: harvest.trim(),
        cultivation: cultivation.trim()
      });
    }
  }
}

function extractSection(text, start, end) {
  const startIndex = text.indexOf(start);
  if (startIndex === -1) return '';
  
  let content = text.substring(startIndex + start.length);
  const endIndex = end === '$' ? content.length : content.indexOf(end);
  
  if (endIndex !== -1) {
    content = content.substring(0, endIndex);
  }
  
  return content
    .replace(/^[→:]*\s*/gm, '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && l !== '→Manfaat' && l !== '→Bagian yang Dimanfaatkan' && l !== '→Cara Pengolahan' && l !== '→Masa Panen' && l !== '→Cara Budidaya')
    .join('\n');
}

console.log('Found', plants.length, 'plants');
writeFileSync('lib/plants.json', JSON.stringify(plants, null, 2));
