/* ==========================================================================
   Category Registry (Expandable & Category-Adaptive Architecture)
   Each category defines its own comparison field groups, filters, sort modes,
   and priority criteria — ensuring the comparison engine adapts dynamically.
   ========================================================================== */

export const CATEGORIES = [
  {
    id: 'companies',
    name: 'Companies',
    shortName: 'Companies',
    description:
      'Search by industry, city, role, or company name. Compare salary ranges, fresher opportunities, benefits, culture, and growth.',
    iconName: 'Building2',
    locationLabel: 'City / Hub',
    facetLabel: 'Industry',
    secondaryFacetLabel: 'Fresher Hiring',
    sortOptions: [
      { id: 'relevance', label: 'Relevance' },
      { id: 'metric-high', label: 'Salary Range (High to Low)' },
      { id: 'metric-low', label: 'Salary Range (Low to High)' },
      { id: 'name-asc', label: 'Name (A–Z)' },
    ],
    priorities: [
      { id: 'salary', label: 'Salary' },
      { id: 'quality', label: 'Work Culture' },
      { id: 'performance', label: 'Career Growth' },
      { id: 'convenience', label: 'Work-Life Balance' },
      { id: 'features', label: 'Benefits & Training' },
    ],
    fields: [
      { key: 'industry', label: 'Industry Sector', group: 'Overview' },
      { key: 'locationsLabel', label: 'Company Locations', group: 'Geography' },
      { key: 'workMode', label: 'Work Model', group: 'Geography' },
      { key: 'salaryLabel', label: 'Illustrative Salary Range', group: 'Compensation (Sample)' },
      { key: 'fresherOpportunities', label: 'Fresher Opportunities', group: 'Hiring & Roles' },
      { key: 'jobRoles', label: 'Common Job Roles', group: 'Hiring & Roles' },
      { key: 'benefits', label: 'Employee Benefits', group: 'Compensation (Sample)' },
      { key: 'workCulture', label: 'Work Culture', group: 'Environment' },
      { key: 'careerGrowth', label: 'Career Growth', group: 'Progression' },
      { key: 'training', label: 'Training Opportunities', group: 'Progression' },
      { key: 'workLifeBalance', label: 'Work-Life Balance', group: 'Environment' },
    ],
  },
  {
    id: 'colleges',
    name: 'Colleges',
    shortName: 'Colleges',
    description:
      'Filter by city, course, specialisation, or college type. Compare fees, placements, packages, facilities, and ranking references.',
    iconName: 'GraduationCap',
    locationLabel: 'City',
    facetLabel: 'College Type',
    secondaryFacetLabel: 'Specialisation',
    sortOptions: [
      { id: 'relevance', label: 'Relevance' },
      { id: 'metric-high', label: 'Avg Package (High to Low)' },
      { id: 'metric-low', label: 'Annual Fees (Low to High)' },
      { id: 'name-asc', label: 'Name (A–Z)' },
    ],
    priorities: [
      { id: 'budget', label: 'Affordability' },
      { id: 'placement', label: 'Placement Rate' },
      { id: 'salary', label: 'Salary Package' },
      { id: 'quality', label: 'Academics & Rank' },
      { id: 'features', label: 'Facilities' },
    ],
    fields: [
      { key: 'cityLabel', label: 'City & State', group: 'Overview' },
      { key: 'collegeType', label: 'College Type', group: 'Overview' },
      { key: 'courses', label: 'Courses & Specialisations', group: 'Academics' },
      { key: 'tuitionLabel', label: 'Illustrative Annual Fees', group: 'Cost (Sample)' },
      { key: 'placementLabel', label: 'Placement Percentage (Sample)', group: 'Outcomes (Sample)' },
      { key: 'avgSalaryLabel', label: 'Average Package (Sample)', group: 'Outcomes (Sample)' },
      { key: 'highestSalaryLabel', label: 'Highest Package (Sample)', group: 'Outcomes (Sample)' },
      { key: 'ranking', label: 'Ranking Reference', group: 'Recognition' },
      { key: 'infrastructure', label: 'Infrastructure', group: 'Campus' },
      { key: 'facilities', label: 'Campus Facilities', group: 'Campus' },
    ],
  },
  {
    id: 'travel',
    name: 'Travel Destinations',
    shortName: 'Travel',
    description:
      'Search domestic and international destinations by region, trip style, budget, weather window, stays, and attractions.',
    iconName: 'Compass',
    locationLabel: 'Region / Country',
    facetLabel: 'Trip Style',
    secondaryFacetLabel: 'Season',
    sortOptions: [
      { id: 'relevance', label: 'Relevance' },
      { id: 'metric-low', label: 'Estimated Budget (Low to High)' },
      { id: 'metric-high', label: 'Estimated Budget (High to Low)' },
      { id: 'name-asc', label: 'Name (A–Z)' },
    ],
    priorities: [
      { id: 'budget', label: 'Budget' },
      { id: 'convenience', label: 'Ease of Travel' },
      { id: 'quality', label: 'Overall Experience' },
      { id: 'features', label: 'Attractions & Activities' },
    ],
    fields: [
      { key: 'regionLabel', label: 'Location & Region', group: 'Overview' },
      { key: 'tripDuration', label: 'Suggested Duration', group: 'Planning' },
      { key: 'budgetLabel', label: 'Estimated Total Budget (Sample)', group: 'Expenses (Sample)' },
      { key: 'accommodationLabel', label: 'Accommodation Range (Sample)', group: 'Expenses (Sample)' },
      { key: 'travelExpenses', label: 'Local & Transit Expenses', group: 'Expenses (Sample)' },
      { key: 'weather', label: 'Weather & Best Season', group: 'Planning' },
      { key: 'attractions', label: 'Major Attractions', group: 'Highlights' },
      { key: 'activities', label: 'Activities', group: 'Highlights' },
      { key: 'experience', label: 'Experience Style', group: 'Highlights' },
    ],
  },
  {
    id: 'electronics',
    name: 'Electronics',
    shortName: 'Electronics',
    description:
      'Compare laptops, smartphones, tablets, and cameras by brand, price, processor, display, battery, and key features.',
    iconName: 'Laptop',
    locationLabel: 'Availability',
    facetLabel: 'Device Type',
    secondaryFacetLabel: 'Brand',
    sortOptions: [
      { id: 'relevance', label: 'Relevance' },
      { id: 'metric-low', label: 'Price (Low to High)' },
      { id: 'metric-high', label: 'Price (High to Low)' },
      { id: 'name-asc', label: 'Name (A–Z)' },
    ],
    priorities: [
      { id: 'budget', label: 'Price / Value' },
      { id: 'performance', label: 'Performance' },
      { id: 'quality', label: 'Display & Build' },
      { id: 'convenience', label: 'Battery & Portability' },
      { id: 'features', label: 'Features' },
    ],
    fields: [
      { key: 'brand', label: 'Brand', group: 'Overview' },
      { key: 'deviceType', label: 'Product Category', group: 'Overview' },
      { key: 'priceLabel', label: 'Illustrative Price (Sample)', group: 'Cost (Sample)' },
      { key: 'processor', label: 'Processor / Chipset', group: 'Specifications' },
      { key: 'ram', label: 'RAM / Memory', group: 'Specifications' },
      { key: 'storage', label: 'Storage', group: 'Specifications' },
      { key: 'display', label: 'Display', group: 'Display & Battery' },
      { key: 'battery', label: 'Battery / Endurance', group: 'Display & Battery' },
      { key: 'performance', label: 'Performance Profile', group: 'Capabilities' },
      { key: 'features', label: 'Notable Features', group: 'Capabilities' },
    ],
  },
  {
    id: 'subscriptions',
    name: 'Subscription Plans',
    shortName: 'Subscriptions',
    description:
      'Evaluate monthly and annual pricing, user seat limits, storage caps, included features, benefits, and plan restrictions.',
    iconName: 'Layers',
    locationLabel: 'Availability',
    facetLabel: 'Category',
    secondaryFacetLabel: 'Tier Type',
    sortOptions: [
      { id: 'relevance', label: 'Relevance' },
      { id: 'metric-low', label: 'Annual Cost (Low to High)' },
      { id: 'metric-high', label: 'Annual Cost (High to Low)' },
      { id: 'name-asc', label: 'Name (A–Z)' },
    ],
    priorities: [
      { id: 'budget', label: 'Pricing' },
      { id: 'features', label: 'Feature Set' },
      { id: 'convenience', label: 'Ease of Adoption' },
      { id: 'quality', label: 'Ecosystem Quality' },
    ],
    fields: [
      { key: 'provider', label: 'Service Provider', group: 'Overview' },
      { key: 'monthlyLabel', label: 'Monthly Price (Sample)', group: 'Pricing (Sample)' },
      { key: 'annualLabel', label: 'Annual Price (Sample)', group: 'Pricing (Sample)' },
      { key: 'usersLabel', label: 'Number of Users / Seats', group: 'Limits' },
      { key: 'storageLabel', label: 'Storage & Usage Caps', group: 'Limits' },
      { key: 'features', label: 'Core Features', group: 'Capabilities' },
      { key: 'benefits', label: 'Key Benefits', group: 'Capabilities' },
      { key: 'restrictions', label: 'Plan Restrictions', group: 'Caveats' },
    ],
  },
  {
    id: 'courses',
    name: 'Education & Courses',
    shortName: 'Courses',
    description:
      'Search certifications, bootcamps, and training programmes by domain, institute, format, fees, duration, and career path.',
    iconName: 'BookOpen',
    locationLabel: 'Mode / Location',
    facetLabel: 'Domain',
    secondaryFacetLabel: 'Format',
    sortOptions: [
      { id: 'relevance', label: 'Relevance' },
      { id: 'metric-low', label: 'Fees (Low to High)' },
      { id: 'metric-high', label: 'Fees (High to Low)' },
      { id: 'name-asc', label: 'Name (A–Z)' },
    ],
    priorities: [
      { id: 'budget', label: 'Fee Affordability' },
      { id: 'quality', label: 'Curriculum Depth' },
      { id: 'placement', label: 'Career Alignment' },
      { id: 'convenience', label: 'Flexibility' },
      { id: 'features', label: 'Certification Value' },
    ],
    fields: [
      { key: 'institute', label: 'Institute / Platform', group: 'Overview' },
      { key: 'format', label: 'Delivery Format', group: 'Overview' },
      { key: 'duration', label: 'Duration & Commitment', group: 'Schedule' },
      { key: 'feesLabel', label: 'Illustrative Fees (Sample)', group: 'Cost (Sample)' },
      { key: 'certification', label: 'Certification Details', group: 'Credentials' },
      { key: 'curriculum', label: 'Curriculum Highlights', group: 'Learning' },
      { key: 'careerOpportunities', label: 'Career Opportunities', group: 'Outcomes' },
    ],
  },
];

export const TRENDING_SEARCHES = [
  {
    label: 'Colleges in Chennai (32)',
    params: { category: 'colleges', location: 'Chennai' },
  },
  {
    label: 'Chennai Tourist Spots (10)',
    params: { category: 'travel', location: 'Chennai' },
  },
  {
    label: 'Kerala Travel (10)',
    params: { category: 'travel', location: 'Kerala' },
  },
  {
    label: 'Japan Destinations (10)',
    params: { category: 'travel', location: 'Japan' },
  },
  {
    label: 'South Korea Travel (8)',
    params: { category: 'travel', location: 'South Korea' },
  },
  {
    label: 'IT & Technology in Chennai',
    params: { category: 'companies', facet: 'IT & Technology', location: 'Chennai' },
  },
  {
    label: 'Laptops Comparison',
    params: { category: 'electronics', facet: 'Laptops' },
  },
  {
    label: 'Free Courses & NPTEL',
    params: { category: 'courses', q: 'free' },
  },
];

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[0];
}
