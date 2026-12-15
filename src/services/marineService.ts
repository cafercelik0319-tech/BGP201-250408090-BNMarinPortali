import {MarineItem, ListingCategory} from '../types/marine';

const SAMPLE_MARINE_ITEMS: readonly MarineItem[] = [
  {
    id: 'bn-01',
    title: 'BN Marin Motoryat Kataloğu',
    category: 'yacht',
    location: 'Göcek / Muğla',
    priceText: 'Bilgi Alınız',
    summary: 'Uzun yol konforu ve denizcilik standartlarına uygun seçkin motoryat modelleri.',
    sourceUrl: 'https://bnmarin.com.tr',
  },
  {
    id: 'bn-02',
    title: 'Deniz Dizel & Dıştan Takma Motorlar',
    category: 'engine',
    location: 'Bodrum / Muğla',
    priceText: 'Fiyat Sorunuz',
    summary: 'Yüksek tork, yakıt verimliliği ve servis desteği sunan deniz motor seçenekleri.',
    sourceUrl: 'https://bnmarin.com.tr',
  },
  {
    id: 'bn-03',
    title: 'Kıyı & Marina Bağlama Rehberi',
    category: 'marina',
    location: 'Marmaris / Muğla',
    priceText: 'Portal Bilgisi',
    summary: 'Kışlama, bakım ve kıyı tesisleri hakkında temel portal duyuruları.',
    sourceUrl: 'https://bnmarin.com.tr',
  },
  {
    id: 'bn-04',
    title: 'Gezi ve Balıkçı Tekneleri Seçkisi',
    category: 'boat',
    location: 'Fethiye / Muğla',
    priceText: 'Bilgi Alınız',
    summary: 'Kıyı gezileri ve amatör/ticari kullanıma uygun pratik tekne modelleri.',
    sourceUrl: 'https://bnmarin.com.tr',
  },
];

export function getMarineItems(category?: ListingCategory): MarineItem[] {
  if (!category) {
    return [...SAMPLE_MARINE_ITEMS];
  }
  return SAMPLE_MARINE_ITEMS.filter(item => item.category === category);
}