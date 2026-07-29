export interface Plant {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  description: string;
  benefits: string;
  usedParts: string;
  processing: string;
  harvest: string;
  cultivation: string;
}

import plantsData from './plants.json';

export const plants: Plant[] = plantsData;

export function getPlant(id: string): Plant | undefined {
  return plants.find(p => p.id === id);
}
