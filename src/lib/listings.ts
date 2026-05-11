import type { Property } from '../types';
import { parseNairaPrice } from './financials';

export type BedroomFilter = 'any' | 'studio' | '1' | '2' | '3' | '4+';
export type ListingSort = 'latest' | 'price-asc' | 'price-desc' | 'verified';

export interface ListingFilters {
  query: string;
  maxBudget: number;
  bedrooms: BedroomFilter;
  verifiedOnly: boolean;
  amenities: string[];
  sort: ListingSort;
}

export const DEFAULT_LISTING_FILTERS: ListingFilters = {
  query: '',
  maxBudget: 20_000_000,
  bedrooms: 'any',
  verifiedOnly: false,
  amenities: [],
  sort: 'latest',
};

function matchesBedroomFilter(property: Property, bedrooms: BedroomFilter) {
  if (bedrooms === 'any') return true;
  if (bedrooms === 'studio') return property.beds <= 1;
  if (bedrooms === '4+') return property.beds >= 4;
  return property.beds === Number(bedrooms);
}

export function applyListingFilters(properties: Property[], filters: ListingFilters) {
  const query = filters.query.trim().toLowerCase();

  const filtered = properties
    .filter((property) => {
      const haystack = `${property.title} ${property.location}`.toLowerCase();
      const amenities = new Set(property.amenities ?? []);
      const price = parseNairaPrice(property.price);

      return (
        (!query || haystack.includes(query)) &&
        price <= filters.maxBudget &&
        matchesBedroomFilter(property, filters.bedrooms) &&
        (!filters.verifiedOnly || property.verified) &&
        filters.amenities.every((amenity) => amenities.has(amenity))
      );
    });

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'price-asc') return parseNairaPrice(a.price) - parseNairaPrice(b.price);
    if (filters.sort === 'price-desc') return parseNairaPrice(b.price) - parseNairaPrice(a.price);
    if (filters.sort === 'verified') return Number(b.verified) - Number(a.verified);
    return new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();
  });
}
