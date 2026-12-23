import catHospital from '../assets/cat-hospital.jpg';
import catRestaurant from '../assets/cat-restaurant.jpg';
import catMall from '../assets/cat-mall.jpg';
import catHotel from '../assets/cat-hotel.jpg';
import catEducation from '../assets/cat-education.jpg';
import extraCafe from '../assets/extra-cafe.jpg';
import catAttraction from '../assets/cat-attraction.svg';
import catTransport from '../assets/cat-transport.svg';
import catPublic from '../assets/cat-public.svg';
import { CITY_META, CITY_PLACE_SEEDS } from './cityPlaceSeeds';
import { cityMatchesQuery, normalizeCityName, MAJOR_CITIES } from './cities';
import { getCategoryById } from './categories';

/**
 * DEMONSTRATION SAMPLE DATASET ONLY.
 * All records below are illustrative/fictional frontend sample entries across
 * major Indian cities. None of the accessibility statuses, hours, contacts, or
 * facilities represent officially verified real-world business information.
 */

const CATEGORY_IMAGES = {
  hotels: {
    images: [catHotel, catRestaurant, extraCafe],
    alts: [
      'Serene modern hotel lobby with lowered accessible reception desk and step-free marble floor',
      'Hotel dining area with generous aisle spacing and pedestal tables',
      'Calm courtyard terrace with flat limestone paving',
    ],
  },
  hospitals: {
    images: [catHospital, catEducation, catMall],
    alts: [
      'Modern accessible hospital entrance with wide concrete ramp and handrails',
      'Sunlit medical campus courtyard illustrating step-free walkways',
      'Bright indoor atrium illustrating wide lift access inside the building',
    ],
  },
  restaurants: {
    images: [catRestaurant, extraCafe],
    alts: [
      'Airy modern restaurant interior with flush pathways and wheelchair-friendly pedestal tables',
      'Sunlit outdoor dining terrace with flat paving and generous table spacing',
    ],
  },
  'shopping-malls': {
    images: [catMall, catHotel],
    alts: [
      'Bright multi-level shopping mall atrium with panoramic glass lifts and smooth walkways',
      'Comfortable lounge seating illustrating accessible rest zones',
    ],
  },
  'tourist-attractions': {
    images: [catAttraction, catPublic],
    alts: [
      'Illustration of an accessible waterfront pavilion and curved viewing promenade',
      'Illustration of an inclusive public garden walkway with shaded benches',
    ],
  },
  'railway-stations': {
    images: [catTransport, catMall],
    alts: [
      'Illustration of a modern accessible rail station with tactile guidance strips, wide gates and glass elevator',
      'Wide bright concourse illustrating unobstructed station pathways',
    ],
  },
  airports: {
    images: [catTransport, catMall, catHotel],
    alts: [
      'Illustration of a bright accessible transit terminal with tactile paving and panoramic lifts',
      'Spacious sunlit terminal atrium with wide step-free walkways',
      'Calm accessible lounge seating area',
    ],
  },
  'educational-institutions': {
    images: [catEducation, catMall],
    alts: [
      'Contemporary sunlit library and campus building with sweeping accessible entrance ramp',
      'Open multi-level interior illustrating spacious lift lobbies',
    ],
  },
  'public-parks': {
    images: [catPublic, extraCafe],
    alts: [
      'Illustration of an inclusive botanical park with smooth winding paths, lavender borders and pergola',
      'Smooth limestone outdoor seating terrace',
    ],
  },
  'public-facilities': {
    images: [catEducation, catHotel],
    alts: [
      'Modern civic building with glass facade and gentle accessible entrance ramp',
      'Clean welcoming step-free lobby with lowered reception counter',
    ],
  },
};

const CATEGORY_HOURS = {
  hotels: '24-hour front desk & concierge (Check-in: 14:00)',
  hospitals: 'Open 24 hours (Outpatient: Mon–Sat, 08:00–19:00)',
  restaurants: 'Daily, 08:30–22:30',
  'shopping-malls': 'Daily, 10:00–22:00',
  'tourist-attractions': 'Tue–Sun, 09:30–18:00',
  'railway-stations': 'Open 24 hours (Assistance desk: 06:00–22:30)',
  airports: 'Open 24 hours (PRMS desk active all flights)',
  'educational-institutions': 'Mon–Sat, 08:30–20:30',
  'public-parks': 'Daily, 05:30–20:30',
  'public-facilities': 'Mon–Sat, 09:30–18:00',
};

const CATEGORY_DESC = {
  hotels: (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample hospitality listing noting lobby flow, lowered counter availability, lift connectivity, and suite access details.`,
  hospitals: (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample medical facility profile highlighting entrance ramp slope, dual-bank lifts, drop-off zones, and patient assistance availability.`,
  restaurants: (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample dining listing detailing floor surface, table clearance, doorway width, and accessible washroom information.`,
  'shopping-malls': (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample retail destination profile covering panoramic lifts, wide corridors, parking bays, and rest benches.`,
  'tourist-attractions': (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample visitor attraction entry noting pathway gradients, seating stops, viewing sightlines, and escort options.`,
  'railway-stations': (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample rail/metro transit record showing tactile guidance paths, platform lift access, wide gates, and buggy desk notes.`,
  airports: (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample airport terminal record noting kerbside drop-off, PRMS escort services, ambulift readiness, and accessible lounges.`,
  'educational-institutions': (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample campus and library record highlighting entrance ramps, height-adjustable desks, lifts, and quiet study rooms.`,
  'public-parks': (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample public green space profile documenting smooth walking loops, shaded seating, gate widths, and park washroom notes.`,
  'public-facilities': (name, neighborhood, city) =>
    `${name} in ${neighborhood}, ${city} is a sample civic facility record noting counter heights, ramp entry, lift operation, and accessible parking bays.`,
};

function buildFacilities(tier, category, index) {
  const isSingleLevelOutdoor = category === 'public-parks';
  if (tier === 'A') {
    return {
      wheelchairAccessible: 'yes',
      rampAvailability: 'yes',
      liftAvailability: isSingleLevelOutdoor && index % 2 === 1 ? 'no' : 'yes',
      accessibleWashrooms: 'yes',
      accessibleParking: 'yes',
      wheelchairFriendlyEntrance: 'yes',
      assistanceAvailability: 'yes',
      accessiblePathways: 'yes',
    };
  }
  if (tier === 'B') {
    return {
      wheelchairAccessible: 'yes',
      rampAvailability: 'yes',
      liftAvailability: isSingleLevelOutdoor ? 'no' : 'yes',
      accessibleWashrooms: index % 3 === 0 ? 'limited' : 'yes',
      accessibleParking: index % 2 === 0 ? 'yes' : 'limited',
      wheelchairFriendlyEntrance: 'yes',
      assistanceAvailability: index % 3 === 1 ? 'limited' : 'yes',
      accessiblePathways: 'yes',
    };
  }
  if (tier === 'C') {
    return {
      wheelchairAccessible: index % 2 === 0 ? 'yes' : 'limited',
      rampAvailability: 'yes',
      liftAvailability: category === 'restaurants' || isSingleLevelOutdoor ? 'no' : 'limited',
      accessibleWashrooms: 'limited',
      accessibleParking: index % 2 === 0 ? 'limited' : 'no',
      wheelchairFriendlyEntrance: 'yes',
      assistanceAvailability: index % 2 === 0 ? 'yes' : 'unknown',
      accessiblePathways: 'limited',
    };
  }
  if (tier === 'D') {
    return {
      wheelchairAccessible: 'limited',
      rampAvailability: 'unknown',
      liftAvailability: 'no',
      accessibleWashrooms: 'unknown',
      accessibleParking: 'no',
      wheelchairFriendlyEntrance: 'limited',
      assistanceAvailability: 'limited',
      accessiblePathways: 'unknown',
    };
  }
  return {
    wheelchairAccessible: 'unknown',
    rampAvailability: 'unknown',
    liftAvailability: isSingleLevelOutdoor ? 'no' : 'unknown',
    accessibleWashrooms: 'unknown',
    accessibleParking: 'unknown',
    wheelchairFriendlyEntrance: 'unknown',
    assistanceAvailability: 'unknown',
    accessiblePathways: 'unknown',
  };
}

function tierToStatus(tier) {
  if (tier === 'A' || tier === 'B') return 'available';
  if (tier === 'C') return 'partial';
  if (tier === 'D') return 'needed';
  return 'unknown';
}

function tierToSource(tier) {
  if (tier === 'A' || tier === 'B') return 'Sample Demonstration Record — Not Officially Verified';
  if (tier === 'C') return 'Mock Community Submission — Demo Data Only';
  if (tier === 'D') return 'Placeholder Directory Entry — Unverified Demo Data';
  return 'No Accessibility Report Submitted — Demo Placeholder';
}

function tierToNotes(tier, name) {
  if (tier === 'A') {
    return `Sample record for ${name} lists comprehensive step-free access, wide doors, and accessible facilities. Always confirm day-of operational status (such as lift maintenance) before travelling.`;
  }
  if (tier === 'B') {
    return `Most key facilities appear available in this illustrative entry. One or two items (such as peak-hour parking width or washroom rails) are listed as limited.`;
  }
  if (tier === 'C') {
    return `Some step-free features are present in this mock record while others remain limited or unconfirmed. Consider using the enquiry builder to verify exact details.`;
  }
  if (tier === 'D') {
    return `Key accessibility measurements are missing in this sample entry. Contact the venue directly to confirm doorway thresholds, ramps, or ground-floor access before visiting.`;
  }
  return `Information not yet available in this demonstration dataset. Avoid assuming step-free entry without confirming directly.`;
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const UPDATED_DATES = [
  '2026-12-08', '2026-12-04', '2026-11-29', '2026-11-22', '2026-11-14',
  '2026-11-02', '2026-10-25', '2026-10-12', '2026-09-28', '2026-09-09',
  '2026-08-21', '2026-07-19',
];

function compileSamplePlaces() {
  const seenIds = new Set();
  const records = [];
  let globalIdx = 0;

  Object.entries(CITY_PLACE_SEEDS).forEach(([cityName, categoryMap]) => {
    const meta = CITY_META[cityName] || { state: 'India', pinPrefix: '100', phoneCode: '22' };

    Object.entries(categoryMap).forEach(([categoryId, entries]) => {
      const catImgMeta = CATEGORY_IMAGES[categoryId] || CATEGORY_IMAGES['public-facilities'];

      entries.forEach(([name, neighborhood, tier, tags = []], localIdx) => {
        globalIdx += 1;
        let id = `${slugify(cityName)}-${slugify(name)}`;
        if (seenIds.has(id)) id = `${id}-${globalIdx}`;
        seenIds.add(id);

        const pin = `${meta.pinPrefix}${String(((localIdx + 1) * 13 + globalIdx) % 90 + 10).padStart(3, '0')}`;
        const roadNo = ((localIdx + 1) * 7 + globalIdx) % 98 + 4;
        const phoneSuffix = `${String(400 + (globalIdx % 490)).padStart(3, '0')} ${String(1000 + ((globalIdx * 37) % 8999)).padStart(4, '0')}`;
        const emailSlug = slugify(name).slice(0, 20);
        const isRestaurantAlternate = categoryId === 'restaurants' && localIdx % 2 === 1;
        const images = isRestaurantAlternate
          ? [extraCafe, catRestaurant]
          : catImgMeta.images;
        const imageAlts = isRestaurantAlternate
          ? [catImgMeta.alts[1], catImgMeta.alts[0]]
          : catImgMeta.alts;

        const facilities = buildFacilities(tier, categoryId, localIdx);
        const status = tierToStatus(tier);
        const lastUpdated =
          tier === 'D'
            ? '2026-07-28'
            : tier === 'E'
              ? '2026-05-14'
              : UPDATED_DATES[globalIdx % UPDATED_DATES.length];

        records.push({
          id,
          name,
          category: categoryId,
          city: cityName,
          state: meta.state,
          country: 'India',
          neighborhood,
          address: `${roadNo} ${neighborhood} Main Promenade, ${cityName} ${pin} (Sample)`,
          description: CATEGORY_DESC[categoryId](name, neighborhood, cityName),
          images,
          imageAlts,
          openingHours: CATEGORY_HOURS[categoryId],
          contact:
            tier === 'E'
              ? { phone: '', email: '', website: '' }
              : {
                  phone: `+91 ${meta.phoneCode} ${phoneSuffix}`,
                  email: `access@${emailSlug}.example`,
                  website: `${emailSlug}-demo.example`,
                },
          confirmationStatus: status,
          informationSource: tierToSource(tier),
          lastUpdated,
          accessibilityNotes: tierToNotes(tier, name),
          facilities,
          featured: tier === 'A' && localIdx === 0 && ['Chennai', 'Bangalore', 'Hyderabad', 'Mumbai'].includes(cityName),
          tags,
        });
      });
    });
  });

  return records;
}

export const SAMPLE_PLACES = compileSamplePlaces();

export function getPlaceById(id) {
  return SAMPLE_PLACES.find((p) => p.id === id) || null;
}

export function getUniqueCities() {
  return [...new Set(SAMPLE_PLACES.map((p) => p.city))].sort();
}

export function getCityCounts() {
  const counts = {};
  SAMPLE_PLACES.forEach((p) => {
    counts[p.city] = (counts[p.city] || 0) + 1;
  });
  return counts;
}

export function getCategoryCountsForCity(cityInput = '') {
  const counts = {};
  const list = cityInput
    ? SAMPLE_PLACES.filter((p) => cityMatchesQuery(p.city, cityInput))
    : SAMPLE_PLACES;
  list.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
}

export function isKnownMajorCity(cityInput) {
  const norm = normalizeCityName(cityInput).toLowerCase();
  return MAJOR_CITIES.some((c) => c.name.toLowerCase() === norm);
}

export function getPlaceCategoryLabel(categoryId) {
  return getCategoryById(categoryId)?.label || categoryId;
}
