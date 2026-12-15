export type ListingCategory = 'yacht' | 'boat' | 'engine' | 'marina';

export interface MarineItem {
  id: string;
  title: string;
  category: ListingCategory;
  location: string;
  priceText: string;
  summary: string;
  sourceUrl?: string;
}

export interface UserSession {
  uid: string;
  email: string | null;
}