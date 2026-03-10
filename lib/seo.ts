export const stateSpecificKeywords: Record<string, string> = {
  general: 'healthcare support, caregiving services, home care, medical support, patient care, statewide services',
  alabama: 'healthcare support Alabama, caregiving services Alabama, home care Alabama',
  alaska: 'healthcare support Alaska, caregiving services Alaska, home care Alaska',
  arizona: 'healthcare support Arizona, caregiving services Arizona, home care Arizona',
  arkansas: 'healthcare support Arkansas, caregiving services Arkansas, home care Arkansas',
  california: 'healthcare support California, caregiving services California, home care California',
  colorado: 'healthcare support Colorado, caregiving services Colorado, home care Colorado',
  connecticut: 'healthcare support Connecticut, caregiving services Connecticut, home care Connecticut',
  delaware: 'healthcare support Delaware, caregiving services Delaware, home care Delaware',
  florida: 'healthcare support Florida, caregiving services Florida, home care Florida',
  georgia: 'healthcare support Georgia, caregiving services Georgia, home care Georgia',
  hawaii: 'healthcare support Hawaii, caregiving services Hawaii, home care Hawaii',
  idaho: 'healthcare support Idaho, caregiving services Idaho, home care Idaho',
  illinois: 'healthcare support Illinois, caregiving services Illinois, home care Illinois',
  indiana: 'healthcare support Indiana, caregiving services Indiana, home care Indiana',
  iowa: 'healthcare support Iowa, caregiving services Iowa, home care Iowa',
  kansas: 'healthcare support Kansas, caregiving services Kansas, home care Kansas',
  kentucky: 'healthcare support Kentucky, caregiving services Kentucky, home care Kentucky',
  louisiana: 'healthcare support Louisiana, caregiving services Louisiana, home care Louisiana',
  maine: 'healthcare support Maine, caregiving services Maine, home care Maine',
  maryland: 'healthcare support Maryland, caregiving services Maryland, home care Maryland',
  massachusetts: 'healthcare support Massachusetts, caregiving services Massachusetts, home care Massachusetts',
  michigan: 'healthcare support Michigan, caregiving services Michigan, home care Michigan',
  minnesota: 'healthcare support Minnesota, caregiving services Minnesota, home care Minnesota',
  mississippi: 'healthcare support Mississippi, caregiving services Mississippi, home care Mississippi',
  missouri: 'healthcare support Missouri, caregiving services Missouri, home care Missouri',
  montana: 'healthcare support Montana, caregiving services Montana, home care Montana',
  nebraska: 'healthcare support Nebraska, caregiving services Nebraska, home care Nebraska',
  nevada: 'healthcare support Nevada, caregiving services Nevada, home care Nevada',
  'new-hampshire': 'healthcare support New Hampshire, caregiving services New Hampshire, home care New Hampshire',
  'new-jersey': 'healthcare support New Jersey, caregiving services New Jersey, home care New Jersey',
  'new-mexico': 'healthcare support New Mexico, caregiving services New Mexico, home care New Mexico',
  'new-york': 'healthcare support New York, caregiving services New York, home care New York',
  'north-carolina': 'healthcare support North Carolina, caregiving services North Carolina, home care North Carolina',
  'north-dakota': 'healthcare support North Dakota, caregiving services North Dakota, home care North Dakota',
  ohio: 'healthcare support Ohio, caregiving services Ohio, home care Ohio',
  oklahoma: 'healthcare support Oklahoma, caregiving services Oklahoma, home care Oklahoma',
  oregon: 'healthcare support Oregon, caregiving services Oregon, home care Oregon',
  pennsylvania: 'healthcare support Pennsylvania, caregiving services Pennsylvania, home care Pennsylvania',
  'rhode-island': 'healthcare support Rhode Island, caregiving services Rhode Island, home care Rhode Island',
  'south-carolina': 'healthcare support South Carolina, caregiving services South Carolina, home care South Carolina',
  'south-dakota': 'healthcare support South Dakota, caregiving services South Dakota, home care South Dakota',
  tennessee: 'healthcare support Tennessee, caregiving services Tennessee, home care Tennessee',
  texas: 'healthcare support Texas, caregiving services Texas, home care Texas',
  utah: 'healthcare support Utah, caregiving services Utah, home care Utah',
  vermont: 'healthcare support Vermont, caregiving services Vermont, home care Vermont',
  virginia: 'healthcare support Virginia, caregiving services Virginia, home care Virginia',
  washington: 'healthcare support Washington, caregiving services Washington, home care Washington',
  'west-virginia': 'healthcare support West Virginia, caregiving services West Virginia, home care West Virginia',
  wisconsin: 'healthcare support Wisconsin, caregiving services Wisconsin, home care Wisconsin',
  wyoming: 'healthcare support Wyoming, caregiving services Wyoming, home care Wyoming',
}

export const serviceKeywords: Record<string, string> = {
  'personal-care': 'personal care, activities of daily living, ADL assistance, elderly care, disability support',
  'medical-support': 'medical support, nursing care, post-operative care, wound care, medication management',
  'cognitive-support': 'cognitive care, dementia care, Alzheimer\'s care, memory care, behavioral support',
  'companion-care': 'companion care, social engagement, emotional support, transportation, errands',
  'night-care': '24/7 care, overnight care, night support, emergency care, fall prevention',
  'recovery-support': 'recovery care, rehabilitation support, post-surgery recovery, discharge coordination',
}

export const getPageKeywords = (pageType: string, state?: string): string => {
  let baseKeywords = 'Prime Supports, healthcare support, caregiving'
  
  if (serviceKeywords[pageType]) {
    baseKeywords += ', ' + serviceKeywords[pageType]
  }
  
  if (state && stateSpecificKeywords[state.toLowerCase()]) {
    baseKeywords += ', ' + stateSpecificKeywords[state.toLowerCase()]
  }
  
  return baseKeywords
}

export const getCanonicalUrl = (path: string): string => {
  return `https://primesupportsusa.com${path}`
}

export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'name': item.name,
      'item': item.url,
    })),
  }
}
