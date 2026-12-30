import { BOATS } from '../data/boats';
import type { Boat, BoatSection } from '../types';

export const ALL_COUNTRIES = 'Tümü';

export function getAllBoats(): Boat[] {
  return BOATS;
}

export function getBoatById(id: string): Boat | undefined {
  return BOATS.find((boat) => boat.id === id);
}

export function getCountries(): string[] {
  const unique = Array.from(new Set(BOATS.map((boat) => boat.country)));
  return unique.sort((a, b) => a.localeCompare(b, 'tr'));
}

export function filterBoats(
  boats: Boat[],
  query: string,
  country: string,
): Boat[] {
  const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');
  return boats.filter((boat) => {
    if (country !== ALL_COUNTRIES && boat.country !== country) {
      return false;
    }
    if (normalizedQuery === '') {
      return true;
    }
    const searchText =
      `${boat.brand} ${boat.series} ${boat.model} ${boat.engine}`.toLocaleLowerCase(
        'tr-TR',
      );
    return normalizedQuery.split(' ').every((word) => searchText.includes(word));
  });
}

export function groupByBrand(boats: Boat[]): BoatSection[] {
  const groups = new Map<string, Boat[]>();
  boats.forEach((boat) => {
    const list = groups.get(boat.brand) ?? [];
    list.push(boat);
    groups.set(boat.brand, list);
  });
  return Array.from(groups.entries()).map(([title, data]) => ({ title, data }));
}
