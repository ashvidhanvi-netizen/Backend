/**
 * Major Indian city catalog and city alias normalization for AccessAble.
 * Custom city inputs outside this list are also fully supported in search.
 */

export const MAJOR_CITIES = [
  { name: 'Chennai', state: 'Tamil Nadu', aliases: ['madras'] },
  { name: 'Bangalore', state: 'Karnataka', aliases: ['bengaluru', 'blr'] },
  { name: 'Hyderabad', state: 'Telangana', aliases: ['hyd'] },
  { name: 'Mumbai', state: 'Maharashtra', aliases: ['bombay', 'bom'] },
  { name: 'Coimbatore', state: 'Tamil Nadu', aliases: ['kovai', 'cbe'] },
  { name: 'Delhi', state: 'Delhi NCR', aliases: ['new delhi', 'ncr', 'del'] },
  { name: 'Pune', state: 'Maharashtra', aliases: ['poona', 'pnq'] },
  { name: 'Kochi', state: 'Kerala', aliases: ['cochin', 'ernakulam'] },
  { name: 'Kolkata', state: 'West Bengal', aliases: ['calcutta', 'ccu'] },
  { name: 'Jaipur', state: 'Rajasthan', aliases: ['pink city'] },
];

export const SUGGESTED_CUSTOM_CITIES = [
  'Madurai',
  'Ahmedabad',
  'Chandigarh',
  'Trivandrum',
  'Visakhapatnam',
  'Nagpur',
  'Mysore',
  'Surat',
  'Lucknow',
  'Goa',
];

export function normalizeCityName(input) {
  const cleaned = String(input || '').trim();
  if (!cleaned) return '';
  const lower = cleaned.toLowerCase();
  const match = MAJOR_CITIES.find(
    (c) =>
      c.name.toLowerCase() === lower ||
      c.aliases.some((alias) => alias.toLowerCase() === lower)
  );
  return match ? match.name : cleaned;
}

export function cityMatchesQuery(placeCity, selectedCity) {
  if (!selectedCity) return true;
  const target = normalizeCityName(selectedCity).toLowerCase();
  const place = normalizeCityName(placeCity).toLowerCase();
  if (place === target) return true;
  // Support partial matching for custom typed city queries (e.g. "New Delhi")
  return place.includes(target);
}
