import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { applyListingFilters, type ListingFilters } from './listings';
import type { Property } from '../types';

const listings: Property[] = [
  {
    id: '1',
    title: 'Maitama Duplex',
    price: '₦15,000,000',
    location: 'Maitama, Abuja',
    beds: 4,
    image: '',
    verified: true,
    baths: 4,
    amenities: ['Security', 'Power Supply'],
    createdAt: '2026-05-10T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'Lugbe Studio',
    price: '₦1,200,000',
    location: 'Lugbe, Abuja',
    beds: 1,
    image: '',
    verified: false,
    baths: 1,
    amenities: ['Water'],
    createdAt: '2026-05-11T10:00:00.000Z',
  },
  {
    id: '3',
    title: 'Wuse Flat',
    price: '₦3,500,000',
    location: 'Wuse 2, Abuja',
    beds: 2,
    image: '',
    verified: true,
    baths: 2,
    amenities: ['Water', 'Security'],
    createdAt: '2026-05-09T10:00:00.000Z',
  },
];

describe('applyListingFilters', () => {
  it('filters by query, budget, bedrooms, verified status, and amenities', () => {
    const filters: ListingFilters = {
      query: 'wuse',
      maxBudget: 5_000_000,
      bedrooms: '2',
      verifiedOnly: true,
      amenities: ['Security'],
      sort: 'latest',
    };

    assert.deepEqual(applyListingFilters(listings, filters).map((listing) => listing.id), ['3']);
  });

  it('sorts by lowest price', () => {
    const result = applyListingFilters(listings, {
      query: '',
      maxBudget: 20_000_000,
      bedrooms: 'any',
      verifiedOnly: false,
      amenities: [],
      sort: 'price-asc',
    });

    assert.deepEqual(result.map((listing) => listing.id), ['2', '3', '1']);
  });
});
