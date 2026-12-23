/* ==========================================================================
   Live Open Knowledge Search (Public Wikipedia MediaWiki API — No Backend)
   Allows DecisionDesk users to search literally ANY college, company, city,
   product, subscription, or course worldwide and compare it side by side.
   - Uses CORS-enabled public endpoint (`origin=*`), zero API keys required.
   - Never fabricates real-world salary/fee/placement numbers: numeric fields
     are honestly marked "Verify on official site" (users can customize them).
   ========================================================================== */

const WIKI_API = 'https://en.wikipedia.org/w/api.php';

const THEME_BY_CATEGORY = {
  colleges: 'campus-a',
  companies: 'company-a',
  travel: 'travel-b',
  electronics: 'laptop-a',
  subscriptions: 'sub-a',
  courses: 'course-a',
};

const FACET_BY_CATEGORY = {
  colleges: 'Web Lookup',
  companies: 'Web Lookup',
  travel: 'Web Lookup',
  electronics: 'Web Lookup',
  subscriptions: 'Web Lookup',
  courses: 'Web Lookup',
};

const CONTEXT_HINT = {
  colleges: 'university college institute',
  companies: 'company technology corporation',
  travel: 'tourism city destination',
  electronics: '',
  subscriptions: 'service subscription software',
  courses: 'course certification education',
};

/**
 * Normalizes a Wikipedia search title + extract into a valid DecisionDesk item
 * that plugs cleanly into Search, Explore, Compare, Smart Insights, and Saved.
 */
function buildLiveItem({ page, categoryId, locationHint = '' }) {
  const title = page.title || 'Unknown';
  const rawExtract = (page.extract || '').replace(/\s+/g, ' ').trim();
  const shortSummary =
    rawExtract.length > 210 ? `${rawExtract.slice(0, 207).trim()}…` : rawExtract || 'Live encyclopedic record fetched from Wikipedia.';
  const slug = encodeURIComponent(title.toLowerCase().replace(/\s+/g, '-')).slice(0, 40);
  const wikiUrl = page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/\s+/g, '_'))}`;
  const locLabel = locationHint && locationHint !== 'all' ? locationHint : 'Global / Open Search';
  const thumbnailUrl = page.thumbnail?.source || null;

  const baseSpecs = buildAdaptiveSpecs(categoryId, title, shortSummary, locLabel, rawExtract);

  return {
    id: `live-${categoryId}-${page.pageid || slug}`,
    categoryId,
    dataType: 'live',
    name: title,
    subtitle: `${categoryId === 'colleges' ? 'Institution' : categoryId === 'companies' ? 'Organization' : categoryId === 'travel' ? 'Destination' : 'Live Result'} • Open Web Search`,
    facet: FACET_BY_CATEGORY[categoryId] || 'Web Lookup',
    secondaryFacet: 'Wikipedia',
    locations: locationHint && locationHint !== 'all' ? [locationHint, 'Global / Web'] : ['Global / Web'],
    primaryLocation: locLabel,
    tags: [title.toLowerCase(), categoryId, 'live', 'wikipedia'],
    visualTheme: THEME_BY_CATEGORY[categoryId] || 'campus-a',
    thumbnailUrl,
    badge: 'Live Web Result',
    headlineMetric: 'Open Web',
    secondaryMetric: 'Wikipedia',
    sortMetric: 0,
    summary: shortSummary,
    highlights: [
      rawExtract ? `${shortSummary.slice(0, 92)}${shortSummary.length > 92 ? '…' : ''}` : `Public overview for ${title}`,
      'Added from live Wikipedia open search',
      'Verify latest pricing, fees & stats via official source',
    ],
    sourceLabel: 'Wikipedia Article',
    sourceUrl: wikiUrl,
    sourceNote: 'Live summary loaded from Wikipedia (CC BY-SA). Verify official fees, salaries, or live specs on the entity’s own website.',
    specs: baseSpecs,
    // Neutral balanced scores so live items never skew Smart Insights unfairly
    scores: {
      budget: 70,
      quality: 78,
      performance: 75,
      placement: 75,
      salary: 75,
      features: 75,
      convenience: 75,
    },
  };
}

function buildAdaptiveSpecs(categoryId, title, summary, locLabel, fullExtract) {
  const overview = fullExtract ? `${fullExtract.slice(0, 175)}${fullExtract.length > 175 ? '…' : ''}` : summary;
  switch (categoryId) {
    case 'colleges':
      return {
        cityLabel: locLabel === 'Global / Open Search' ? 'See Wikipedia / official site' : locLabel,
        collegeType: 'Verify official classification',
        courses: `Check official programs offered by ${title}`,
        tuitionLabel: 'Verify latest tuition on official admissions site',
        placementLabel: 'Verify latest NIRF / official placement report',
        avgSalaryLabel: 'Not listed on Wikipedia — check official report',
        highestSalaryLabel: 'Not listed on Wikipedia — check official report',
        ranking: 'Verify latest cycle on NIRF / QS / THE rankings',
        infrastructure: overview,
        facilities: `See ${title} official portal for labs, hostels & campus facilities`,
      };
    case 'companies':
      return {
        industry: 'Verify primary sector on official profile',
        locationsLabel: locLabel === 'Global / Open Search' ? 'See Wikipedia / official careers' : locLabel,
        workMode: 'Role & team dependent (check careers page)',
        salaryLabel: 'Not listed on Wikipedia — check official offers',
        fresherOpportunities: 'Check official careers page for campus / entry roles',
        jobRoles: `Explore open positions at ${title}`,
        benefits: 'Verify benefits package with recruiter / careers page',
        workCulture: overview,
        careerGrowth: 'Depends on team, role, and domain',
        training: 'Check onboarding & learning programs on careers site',
        workLifeBalance: 'Varies by team and location',
      };
    case 'travel':
      return {
        regionLabel: locLabel === 'Global / Open Search' ? title : `${title} (${locLabel})`,
        tripDuration: '3–6 days (plan based on distance & itinerary)',
        budgetLabel: 'Verify live flight, food & activity costs',
        accommodationLabel: 'Check live hotel/homestay tariffs for your dates',
        travelExpenses: 'Depends on origin city and travel season',
        weather: 'Check seasonal weather forecast before booking',
        attractions: overview,
        activities: `Explore sightseeing, dining & local experiences in ${title}`,
        experience: 'Open web destination lookup',
      };
    case 'electronics':
      return {
        brand: title.split(' ')[0] || 'See source',
        deviceType: 'Electronic Product (Web Lookup)',
        priceLabel: 'Verify live retail price in India / your region',
        processor: 'Verify exact SKU chipset/processor on brand spec sheet',
        ram: 'Verify variant RAM/memory',
        storage: 'Verify available storage variants',
        display: overview,
        battery: 'Verify rated battery/endurance on official specs',
        performance: 'Depends on exact variant and workload',
        features: `Compare official specification sheet for ${title}`,
      };
    case 'subscriptions':
      return {
        provider: title,
        monthlyLabel: 'Verify live monthly pricing in your region',
        annualLabel: 'Verify annual discount & tax details officially',
        usersLabel: 'Check seat/family sharing limits per tier',
        storageLabel: 'Check cloud storage & usage caps',
        features: overview,
        benefits: 'Verify included perks on official pricing page',
        restrictions: 'Review terms, billing cycle & cancellation policy',
      };
    case 'courses':
    default:
      return {
        institute: title,
        format: 'Check official portal for online / in-person format',
        duration: 'Verify cohort length or self-paced estimate',
        feesLabel: 'Verify latest tuition, audit option & scholarships',
        certification: 'Check credential type & accreditation',
        curriculum: overview,
        careerOpportunities: 'Verify syllabus alignment with target roles',
      };
  }
}

/**
 * Queries public Wikipedia directly from the browser for ANY term.
 * Returns up to `limit` structured DecisionDesk items.
 */
export async function searchLiveWeb({
  query,
  categoryId = 'colleges',
  location = 'all',
  limit = 6,
  signal,
} = {}) {
  const cleanQ = String(query || '').trim();
  if (cleanQ.length < 2) return [];

  const hint = CONTEXT_HINT[categoryId] || '';
  const locSuffix =
    location && location !== 'all' && !cleanQ.toLowerCase().includes(location.toLowerCase())
      ? ` ${location}`
      : '';

  // For colleges/travel with specific names (e.g. "IIT Bombay"), avoid over-diluting
  const shouldAppendHint =
    hint &&
    cleanQ.split(/\s+/).length <= 2 &&
    !/(iit|nit|iim|mit|vit|bits|university|college|institute|school)/i.test(cleanQ);

  const searchTerm = `${cleanQ}${locSuffix}${shouldAppendHint ? ` ${hint.split(' ')[0]}` : ''}`.trim();

  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrsearch: searchTerm,
    gsrlimit: String(limit),
    prop: 'extracts|pageimages|info',
    exintro: '1',
    explaintext: '1',
    exsentences: '3',
    piprop: 'thumbnail',
    pithumbsize: '480',
    inprop: 'url',
  });

  const res = await fetch(`${WIKI_API}?${params.toString()}`, { signal });
  if (!res.ok) {
    throw new Error(`Live search returned HTTP ${res.status}`);
  }
  const data = await res.json();
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

  return pages
    .sort((a, b) => (a.index ?? 99) - (b.index ?? 99))
    .map((page) =>
      buildLiveItem({
        page,
        categoryId: categoryId === 'all' ? 'colleges' : categoryId,
        locationHint: location,
      })
    );
}

/**
 * Builds a user-created custom comparison item so any entity (even offline or
 * private/local colleges, coaching centers, new laptops, or custom plans) can
 * be added side-by-side and saved in LocalStorage.
 */
export function createCustomItem({
  categoryId = 'colleges',
  name,
  location = 'Custom',
  metric = 'Custom entry',
  summary = '',
  notes = '',
  sourceUrl = '',
}) {
  const cleanName = String(name || '').trim();
  if (!cleanName) throw new Error('Please enter a name.');
  const cleanLoc = String(location || '').trim() || 'Custom';
  const cleanMetric = String(metric || '').trim() || 'User-entered';
  const cleanSummary =
    String(summary || '').trim() || `Custom ${categoryId} entry added for side-by-side comparison.`;
  const cleanNotes = String(notes || '').trim();

  const specs = buildAdaptiveSpecs(categoryId, cleanName, cleanSummary, cleanLoc, cleanNotes || cleanSummary);

  // Place user's headline metric in the most relevant field per category
  if (categoryId === 'colleges') specs.tuitionLabel = cleanMetric;
  else if (categoryId === 'companies') specs.salaryLabel = cleanMetric;
  else if (categoryId === 'travel') specs.budgetLabel = cleanMetric;
  else if (categoryId === 'electronics') specs.priceLabel = cleanMetric;
  else if (categoryId === 'subscriptions') specs.monthlyLabel = cleanMetric;
  else if (categoryId === 'courses') specs.feesLabel = cleanMetric;

  return {
    id: `custom-${categoryId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    categoryId,
    dataType: 'custom',
    name: cleanName,
    subtitle: `Custom Entry • ${cleanLoc}`,
    facet: 'Custom Entry',
    secondaryFacet: 'User Added',
    locations: [cleanLoc],
    primaryLocation: cleanLoc,
    tags: [cleanName.toLowerCase(), cleanLoc.toLowerCase(), 'custom'],
    visualTheme: THEME_BY_CATEGORY[categoryId] || 'campus-b',
    badge: 'Custom Entry',
    headlineMetric: cleanMetric,
    secondaryMetric: cleanLoc,
    sortMetric: 0,
    summary: cleanSummary,
    highlights: [
      cleanNotes || 'Added manually to compare alongside catalog items',
      `Location / tag: ${cleanLoc}`,
      `Key metric: ${cleanMetric}`,
    ],
    sourceLabel: sourceUrl ? 'Custom Source Link' : 'User-Entered Record',
    sourceUrl: sourceUrl && /^https?:\/\//i.test(sourceUrl) ? sourceUrl : '',
    sourceNote: 'Custom entry created and stored privately in this browser.',
    specs,
    scores: {
      budget: 75,
      quality: 75,
      performance: 75,
      placement: 75,
      salary: 75,
      features: 75,
      convenience: 75,
    },
  };
}
