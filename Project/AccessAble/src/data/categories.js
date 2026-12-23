export const CATEGORIES = [
  {
    id: 'hotels',
    label: 'Hotels',
    shortLabel: 'Hotels',
    icon: 'BedDouble',
    description: 'Stays with step-free lobbies, accessible rooms and drop-off points.',
    accent: '#8C3F82',
    bg: '#F9EDF7',
  },
  {
    id: 'hospitals',
    label: 'Hospitals',
    shortLabel: 'Hospitals',
    icon: 'Hospital',
    description: 'Clinics, care centres and medical campuses with entry and lift details.',
    accent: '#6C43B5',
    bg: '#F1EBFC',
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    shortLabel: 'Restaurants',
    icon: 'UtensilsCrossed',
    description: 'Dining rooms and cafés noting step-free seating and washroom access.',
    accent: '#B85784',
    bg: '#FCEEF5',
  },
  {
    id: 'shopping-malls',
    label: 'Shopping malls',
    shortLabel: 'Malls',
    icon: 'ShoppingBag',
    description: 'Retail destinations highlighting lifts, parking bays and wide walkways.',
    accent: '#5A349E',
    bg: '#ECE6FA',
  },
  {
    id: 'tourist-attractions',
    label: 'Tourist attractions',
    shortLabel: 'Attractions',
    icon: 'Landmark',
    description: 'Museums, galleries and landmarks with route and assistance notes.',
    accent: '#6C43B5',
    bg: '#F3EEFC',
  },
  {
    id: 'railway-stations',
    label: 'Railway stations',
    shortLabel: 'Railways',
    icon: 'TrainFront',
    description: 'Rail junctions, metro stations and interchanges with lifts and ramps.',
    accent: '#3B185F',
    bg: '#EAE4F6',
  },
  {
    id: 'airports',
    label: 'Airports',
    shortLabel: 'Airports',
    icon: 'Plane',
    description: 'Terminals with step-free drop-off, escort desks and boarding bridges.',
    accent: '#5B399E',
    bg: '#EFEAFA',
  },
  {
    id: 'educational-institutions',
    label: 'Educational institutions',
    shortLabel: 'Education',
    icon: 'GraduationCap',
    description: 'Libraries, colleges and campuses with ramps, lifts and quiet spaces.',
    accent: '#A94F7B',
    bg: '#FCEEF5',
  },
  {
    id: 'public-parks',
    label: 'Public parks',
    shortLabel: 'Parks',
    icon: 'Trees',
    description: 'Parks, botanical gardens and promenades with smooth paths and seating.',
    accent: '#7A4BB8',
    bg: '#F4EEFC',
  },
  {
    id: 'public-facilities',
    label: 'Public facilities',
    shortLabel: 'Public Facilities',
    icon: 'Building2',
    description: 'Libraries, civic centres, post offices and community halls.',
    accent: '#623BA8',
    bg: '#F2ECFB',
  },
];

// Backward-compatible aliases for any legacy links
export const CATEGORY_ALIASES = {
  'transportation-facilities': 'railway-stations',
  'public-spaces': 'public-parks',
};

export function normalizeCategoryId(id) {
  if (!id || id === 'all') return 'all';
  return CATEGORY_ALIASES[id] || id;
}

export const ACCESSIBILITY_FEATURES = [
  {
    key: 'wheelchairAccessible',
    label: 'Wheelchair accessibility',
    shortLabel: 'Wheelchair access',
    keywords: ['wheelchair', 'step-free', 'step free', 'mobility', 'accessible'],
    icon: 'Accessibility',
    description: 'General step-free circulation noted in sample data.',
  },
  {
    key: 'rampAvailability',
    label: 'Ramp availability',
    shortLabel: 'Ramps',
    keywords: ['ramp', 'ramps', 'slope', 'sloped', 'incline'],
    icon: 'ArrowUpRight',
    description: 'Sloped ramp access at entry or level transitions.',
  },
  {
    key: 'liftAvailability',
    label: 'Lift availability',
    shortLabel: 'Lifts',
    keywords: ['lift', 'lifts', 'elevator', 'elevators'],
    icon: 'ArrowUpDown',
    description: 'Elevator access connecting multiple floors.',
  },
  {
    key: 'accessibleWashrooms',
    label: 'Accessible washrooms',
    shortLabel: 'Washrooms',
    keywords: ['washroom', 'washrooms', 'toilet', 'restroom', 'bathroom'],
    icon: 'Bath',
    description: 'Spacious washroom stalls with support rails.',
  },
  {
    key: 'accessibleParking',
    label: 'Accessible parking',
    shortLabel: 'Parking',
    keywords: ['parking', 'bay', 'drop-off', 'dropoff', 'valet'],
    icon: 'ParkingCircle',
    description: 'Designated wider bays or step-free drop-off zones.',
  },
  {
    key: 'wheelchairFriendlyEntrance',
    label: 'Wheelchair-friendly entrance',
    shortLabel: 'Friendly entrance',
    keywords: ['entrance', 'door', 'doorway', 'entry', 'threshold', 'automatic door'],
    icon: 'DoorOpen',
    description: 'Wide doorways, level threshold or automatic entry.',
  },
  {
    key: 'assistanceAvailability',
    label: 'Assistance availability',
    shortLabel: 'Assistance',
    keywords: ['assistance', 'escort', 'staff', 'help', 'helpdesk', 'support'],
    icon: 'HelpingHand',
    description: 'On-site staff help or escort noted where confirmed.',
  },
  {
    key: 'accessiblePathways',
    label: 'Accessible pathways',
    shortLabel: 'Pathways',
    keywords: ['pathway', 'pathways', 'path', 'walkway', 'tactile', 'corridor', 'aisle'],
    icon: 'Footprints',
    description: 'Smooth, unobstructed indoor or outdoor routes.',
  },
];

export const CONFIRMATION_STATUSES = {
  available: {
    key: 'available',
    label: 'Accessibility information available',
    shortLabel: 'Info available',
    className: 'status-badge--available',
    description:
      'Detailed sample accessibility attributes are present in this demonstration record. Always verify directly before travel.',
  },
  partial: {
    key: 'partial',
    label: 'Partially confirmed',
    shortLabel: 'Partially confirmed',
    className: 'status-badge--partial',
    description:
      'Some sample facility notes are present while others remain unconfirmed or limited. Consider checking before visiting.',
  },
  needed: {
    key: 'needed',
    label: 'Confirmation needed',
    shortLabel: 'Confirmation needed',
    className: 'status-badge--needed',
    description:
      'Key details are missing or outdated in this sample record. Use the enquiry builder below to prepare questions.',
  },
  unknown: {
    key: 'unknown',
    label: 'Information not available',
    shortLabel: 'Not available',
    className: 'status-badge--unknown',
    description:
      'No reliable accessibility facility data has been recorded in this sample entry yet.',
  },
};

export const FACILITY_STATES = {
  yes: { label: 'Available in sample', short: 'Available', tone: 'available' },
  limited: { label: 'Limited / Partial', short: 'Limited', tone: 'partial' },
  no: { label: 'Not available', short: 'Not available', tone: 'needed' },
  unknown: { label: 'Not confirmed', short: 'Unconfirmed', tone: 'unknown' },
};

export function getCategoryById(id) {
  const normalized = normalizeCategoryId(id);
  return CATEGORIES.find((c) => c.id === normalized) || CATEGORIES[0];
}
