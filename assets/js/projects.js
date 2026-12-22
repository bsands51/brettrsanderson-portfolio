/* Project catalog. The original articles remain the source of truth and
   are moved, never copied, into the expanded project area. */
(() => {
  'use strict';
  const root = document.querySelector('#projects .project-library');
  if (!root) return;
  const chapter = root.closest('details');
  const source = root.querySelector('.project-library-source');
  const grid = root.querySelector('#bs-work-grid');
  const company = root.querySelector('#bs-work-company');
  const search = root.querySelector('#bs-work-search');
  const sort = root.querySelector('#bs-work-sort');
  const more = root.querySelector('#bs-work-more');
  const count = root.querySelector('#bs-work-count');
  const resets = [...root.querySelectorAll('.reset')];
  const reset = resets[0];
  const filters = root.querySelector('.filters');
  const filterToggle = root.querySelector('.filter-toggle');
  const filterSummary = root.querySelector('.filter-summary');
  const facets = [...root.querySelectorAll('.facet')];
  if (!source || !grid || !company || !search || !sort || !more || !count || !reset) return;
  const data = [
  {
    "id": "infillion-agent-connector",
    "company": "Infillion",
    "types": [
      "Product launches",
      "GTM strategy"
    ],
    "title": "Agent Connector",
    "original": "Infillion Agent Connector | Agentic media buying",
    "signal": "Agent-native media buying",
    "label": "Model Context Protocol (MCP)",
    "art": "infillion",
    "rank": 0,
    "image": "/assets/images/portfolio/projects/infillion-agent-connector.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "infillion-performance-omnichannel",
    "company": "Infillion",
    "types": [
      "GTM strategy"
    ],
    "title": "Performance Omnichannel",
    "original": "Infillion Performance Omnichannel | Product repositioning and commercialization",
    "signal": "300M",
    "label": "US individuals in XGraph",
    "art": "omni",
    "rank": 1,
    "image": "/assets/images/portfolio/projects/infillion-performance-omnichannel.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "infillion-smart-sequencing",
    "company": "Infillion",
    "types": [
      "GTM strategy"
    ],
    "title": "Smart Sequencing",
    "original": "Infillion Smart Sequencing | Sequential retargeting",
    "signal": "Sequential retargeting",
    "label": "Connected customer journeys",
    "art": "smart",
    "rank": 2,
    "image": "/assets/images/portfolio/projects/infillion-smart-sequencing.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "infillion-segment-optimization",
    "company": "Infillion",
    "types": [
      "GTM strategy"
    ],
    "title": "Segment Optimization",
    "original": "Infillion Segment Optimization | Audience targeting efficiency",
    "signal": "40.1%",
    "label": "Reduction in contextual data costs",
    "art": "segment",
    "rank": 3,
    "image": "/assets/images/portfolio/projects/infillion-segment-optimization.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "arrival-mediamath",
    "company": "Infillion",
    "types": [
      "Product launches",
      "GTM strategy"
    ],
    "title": "Arrival on MediaMath",
    "original": "Infillion Arrival on MediaMath | Foot traffic measurement",
    "signal": "24,630",
    "label": "Incremental store visits",
    "art": "arrival",
    "rank": 4,
    "image": "/assets/images/portfolio/projects/arrival-mediamath.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "infillion-solution-commercialization",
    "company": "Infillion",
    "types": [
      "GTM strategy"
    ],
    "title": "Solution & vertical commercialization",
    "original": "Infillion | Solution and vertical commercialization",
    "signal": "Healthcare · Travel · Video",
    "label": "Vertical solutions",
    "art": "health",
    "rank": 5,
    "image": "/assets/images/portfolio/projects/infillion-solution-commercialization.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "infillion-competitive-differentiation",
    "company": "Infillion",
    "types": [
      "GTM strategy",
      "Research"
    ],
    "title": "Competitive differentiation",
    "original": "Infillion | Competitive differentiation and customer proof",
    "signal": "25%",
    "label": "CTV CPM efficiency advantage",
    "art": "questions",
    "rank": 6,
    "image": "/assets/images/portfolio/projects/infillion-competitive-differentiation.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "miq-hdi",
    "company": "MiQ",
    "types": [
      "Product launches",
      "Partnerships",
      "GTM strategy"
    ],
    "title": "Hospital & Doctor Influence",
    "original": "MiQ Hospital & Doctor Influence | Healthcare advertising measurement",
    "signal": "4,124",
    "label": "Patient claims in case study",
    "art": "miq",
    "rank": 7,
    "image": "/assets/images/portfolio/projects/miq-hdi.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "miq-political-gtm",
    "company": "MiQ",
    "types": [
      "GTM strategy",
      "Research",
      "Campaigns",
      "Awards & recognition"
    ],
    "title": "Political advertising commercialization",
    "original": "MiQ | Political advertising commercialization",
    "signal": "Gold Pollie",
    "label": "Best Ad Technology Innovation",
    "art": "political",
    "rank": 8,
    "image": "/assets/images/portfolio/projects/miq-political-gtm.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "miq-tv-intelligence",
    "company": "MiQ",
    "types": [
      "GTM strategy",
      "Product launches"
    ],
    "title": "Advanced TV intelligence",
    "original": "MiQ | Advanced TV intelligence and cross-channel planning",
    "signal": "6T+",
    "label": "Monthly viewing signals reported",
    "art": "miqtvactual",
    "rank": 9,
    "image": "/assets/images/portfolio/projects/miq-tv-intelligence.webp",
    "artDescription": "MiQ TV Intelligence interface, 2023: linear and OTT reach and top-performing ads",
    "artSource": "https://www.wearemiq.com/us/resources/blog/miq-marketing"
  },
  {
    "id": "applegate",
    "company": "Cadent",
    "types": [
      "Campaigns",
      "Partnerships",
      "Awards & recognition"
    ],
    "title": "Applegate CTV campaign",
    "original": "Cadent and Catalina for Applegate | Award-winning data-driven CTV campaign",
    "signal": "24.9%",
    "label": "Sales lift",
    "art": "applegatecrop",
    "rank": 10,
    "image": "/assets/images/portfolio/projects/applegate.webp",
    "artDescription": "Applegate case study image, recropped to show the featured sandwich",
    "artSource": "https://www.catalina.com/success-stories/a-natural-way-to-reach-shoppers"
  },
  {
    "id": "cadent-aperture",
    "company": "Cadent",
    "types": [
      "Product launches",
      "GTM strategy"
    ],
    "title": "Aperture",
    "original": "Cadent Aperture | Cross-screen TV advertising platform",
    "signal": "90%+",
    "label": "Average audience segment match rate",
    "art": "aperture",
    "rank": 11,
    "image": "/assets/images/portfolio/projects/cadent-aperture.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "cadent-catalina",
    "company": "Cadent",
    "types": [
      "Partnerships",
      "GTM strategy"
    ],
    "title": "Catalina partnership",
    "original": "Cadent and Catalina | Data-driven TV advertising partnership",
    "signal": "900%",
    "label": "Year-over-year partnership growth",
    "art": "catalinacase",
    "rank": 12,
    "image": "/assets/images/portfolio/projects/cadent-catalina.webp",
    "artDescription": "Actual Cadent–Catalina partnership case study illustration",
    "artSource": "https://www.catalina.com/success-stories/getting-precision-audiences-down-cold"
  },
  {
    "id": "cadent-partner-ecosystem",
    "company": "Cadent",
    "types": [
      "Partnerships",
      "GTM strategy"
    ],
    "title": "Strategic partner ecosystem",
    "original": "Cadent | Strategic partner ecosystem commercialization",
    "signal": "13",
    "label": "Documented strategic partnerships",
    "art": "partnerdirectory",
    "rank": 13,
    "image": "/assets/images/portfolio/projects/cadent-partner-ecosystem.webp",
    "artDescription": "Excerpt of the published Cadent Aperture data partner directory",
    "artSource": "https://longform.natewalsh.com/samples/cadentplaybook.pdf#page=12"
  },
  {
    "id": "cadent-4info-integration",
    "company": "Cadent",
    "types": [
      "GTM strategy"
    ],
    "title": "4INFO acquisition integration",
    "original": "Cadent | Post-acquisition GTM integration",
    "signal": "Post-acquisition GTM",
    "label": "Identity and media integration",
    "art": "viewerguide",
    "rank": 14,
    "image": "/assets/images/portfolio/projects/cadent-4info-integration.webp",
    "artDescription": "Official Aperture Viewer Graph product collateral, the later product incorporating 4INFO technology",
    "artSource": "https://longform.natewalsh.com/samples/cadentplaybook.pdf#page=11"
  },
  {
    "id": "cadent-research-analyst-relations",
    "company": "Cadent",
    "types": [
      "Research",
      "GTM strategy"
    ],
    "title": "Analyst relations & research",
    "original": "Cadent | Analyst relations, market research and commercialization",
    "signal": "100M+",
    "label": "Households in Addressable TV Playbook",
    "art": "cadentplaybook",
    "rank": 15,
    "image": "/assets/images/portfolio/projects/cadent-research-analyst-relations.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "altan-insights",
    "company": "Altan Insights",
    "types": [
      "Product launches",
      "GTM strategy",
      "Partnerships",
      "Research"
    ],
    "title": "Alternative asset intelligence platform",
    "original": "Altan Insights | Alternative asset intelligence platform",
    "signal": "$4M",
    "label": "Seed round alongside launch",
    "art": "altan",
    "rank": 16,
    "image": "/assets/images/portfolio/projects/altan-insights.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "eyeview-advertising-verification",
    "company": "Eyeview",
    "types": [
      "GTM strategy"
    ],
    "title": "Advertising verification",
    "original": "Eyeview | Advertising verification and fraud prevention",
    "signal": "Media quality",
    "label": "Verification and fraud prevention",
    "art": "fraud",
    "rank": 17,
    "image": "/assets/images/portfolio/projects/eyeview-advertising-verification.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "bazaarvoice-shopper-advertising",
    "company": "Bazaarvoice",
    "types": [
      "GTM strategy",
      "Campaigns"
    ],
    "title": "Shopper advertising",
    "original": "Bazaarvoice | Shopper advertising commercialization",
    "signal": "3.6×",
    "label": "Higher ROAS in Finish Line A/B test",
    "art": "egoproduct",
    "rank": 18,
    "image": "/assets/images/portfolio/projects/bazaarvoice-shopper-advertising.webp",
    "artDescription": "Product imagery from the Bazaarvoice EGO case study",
    "artSource": "https://cdn.featuredcustomers.com/CustomerCaseStudy.document/bazaarvoice_ego-brand_None.pdf#page=1"
  },
  {
    "id": "bazaarvoice-research-commercialization",
    "company": "Bazaarvoice",
    "types": [
      "Research",
      "GTM strategy"
    ],
    "title": "Research-led commercialization",
    "original": "Bazaarvoice | Research-led commercialization",
    "signal": "2,000+",
    "label": "Brand and retail websites studied",
    "art": "bvschoolinfographic",
    "rank": 19,
    "image": "/assets/images/portfolio/projects/bazaarvoice-research-commercialization.webp",
    "artDescription": "Original 2016 Bazaarvoice back-to-school advertising infographic",
    "artSource": "https://0ca36445185fb449d582-f6ffa6baf5dd4144ff990b4132ba0c4d.ssl.cf1.rackcdn.com/IG_Bazaarvoice_05.24.16.pdf"
  },
  {
    "id": "sizmek-showcase",
    "company": "Sizmek",
    "types": [
      "Product launches",
      "GTM strategy",
      "Awards & recognition"
    ],
    "title": "Showcase / Creative Zone",
    "original": "Sizmek Showcase / Creative Zone | Rich media creative resource",
    "signal": "Creative Showcase",
    "label": "Employee of the Quarter recognition",
    "art": "sizmekshowcaseexample",
    "rank": 20,
    "image": "/assets/images/portfolio/projects/sizmek-showcase.webp",
    "artDescription": "Representative rich media campaign examples from Sizmek’s period best-practices guide; not a screenshot of Showcase",
    "artSource": "https://d3kjp0zrek7zit.cloudfront.net/uploads/attachment/file/11442/uploads_2F6397db24-ca13-4825-aebd-adaf618a5066_2FRich_Media_Best_Practices-Tips_to_Boost_Engagement-Sizmek.pdf"
  },
  {
    "id": "sizmek-ad-builder",
    "company": "Sizmek",
    "types": [
      "Product launches",
      "GTM strategy"
    ],
    "title": "Ad Builder",
    "original": "Sizmek Ad Builder | HTML5 creative modernization",
    "signal": "303%",
    "label": "YoY mobile-format revenue growth (Q3 2015)",
    "art": "adbuilderdemo",
    "rank": 21,
    "image": "/assets/images/portfolio/projects/sizmek-ad-builder.webp",
    "artDescription": "Sizmek Ad Builder interactive video demonstration from 2016 product coverage",
    "artSource": "https://martech.org/sizmek-updates-html5-ad-builder-video-tool-vpaid-interactive-authoring/"
  },
  {
    "id": "sizmek-dynamic-creative",
    "company": "Sizmek",
    "types": [
      "Product launches",
      "GTM strategy",
      "Campaigns"
    ],
    "title": "Dynamic Creative",
    "original": "Sizmek Dynamic Creative | Omnichannel ad personalization",
    "signal": "1,192",
    "label": "beIN SPORTS creative variations",
    "art": "beinsportscreative",
    "rank": 22,
    "image": "/assets/images/portfolio/projects/sizmek-dynamic-creative.webp",
    "artDescription": "Original 2015 beIN SPORTS dynamic creative campaign variations",
    "artSource": "https://cdn.featuredcustomers.com/CustomerCaseStudy.document/sizmek_bein-sports_50417.pdf#page=2"
  },
  {
    "id": "comcast-xfinity",
    "company": "Digitas",
    "types": [
      "Campaigns"
    ],
    "title": "Comcast XFINITY",
    "original": "Comcast XFINITY | Hyperlocal dynamic creative",
    "signal": "Hyperlocal",
    "label": "Dynamic creative at national scale",
    "art": "xfinityhistorical",
    "rank": 23,
    "image": "/assets/images/portfolio/projects/comcast-xfinity.webp",
    "artDescription": "Period-appropriate Xfinity client wordmark, fallback only",
    "artSource": "https://commons.wikimedia.org/wiki/File:Xfinity_logo.svg"
  },
  {
    "id": "small-business-saturday",
    "company": "Digitas",
    "types": [
      "Campaigns",
      "Awards & recognition"
    ],
    "title": "Small Business Saturday",
    "original": "American Express Small Business Saturday | Integrated campaign",
    "signal": "Gold Effie",
    "label": "Sustained marketing success",
    "art": "sbs",
    "rank": 24,
    "image": "/assets/images/portfolio/projects/small-business-saturday.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "oreo-daily-twist",
    "company": "360i",
    "types": [
      "Campaigns",
      "Awards & recognition"
    ],
    "title": "Oreo Daily Twist",
    "original": "Oreo Daily Twist | Social media campaign",
    "signal": "5 Cannes Lions",
    "label": "Including Cyber Grand Prix",
    "art": "oreo",
    "rank": 25,
    "image": "/assets/images/portfolio/projects/oreo-daily-twist.webp",
    "artDescription": "",
    "artSource": ""
  },
  {
    "id": "wsj-professional-edition",
    "company": "360i",
    "types": [
      "Product launches"
    ],
    "title": "The Wall Street Journal Professional Edition",
    "original": "The Wall Street Journal Professional Edition | Digital product launch",
    "signal": "17,000+",
    "label": "Global business and news sources",
    "art": "wsjclose",
    "rank": 26,
    "image": "/assets/images/portfolio/projects/wsj-professional-edition.webp",
    "artDescription": "Historical Wall Street Journal Professional Edition product screenshot",
    "artSource": "https://www.businessinsider.com/wall-street-journal-launches-their-49-per-month-pro-edition-2010-4"
  },
  {
    "id": "jcpenney-pennies-from-heaven",
    "company": "360i",
    "types": [
      "Campaigns"
    ],
    "title": "JCPenney: Pennies from Heaven",
    "original": "JCPenney | Back-to-school and Pennies from Heaven campaign",
    "signal": "1,100+",
    "label": "Stores in campaign",
    "art": "jcp2011",
    "rank": 27,
    "image": "/assets/images/portfolio/projects/jcpenney-pennies-from-heaven.webp",
    "artDescription": "Original 2011 JCPenney email masthead and archival photo of the Pennies from Heaven television spot",
    "artSource": "https://ttabvue.uspto.gov/ttabvue/ttabvue-91207728-OPP-67.pdf#page=174 | https://www.chiefdelphi.com/t/pic-jcpenny-shout-out-to-first-on-a-commercial/114161"
  },
  {
    "id": "coca-cola-360i",
    "company": "360i",
    "types": [
      "Campaigns",
      "Awards & recognition"
    ],
    "title": "Coca-Cola digital & social",
    "original": "Coca-Cola | Digital and social campaigns",
    "signal": "33M",
    "label": "Facebook community members (2011)",
    "art": "coca",
    "rank": 28,
    "image": "/assets/images/portfolio/projects/coca-cola-360i.webp",
    "artDescription": "",
    "artSource": ""
  }
];
  const articles = new Map([...source.querySelectorAll(':scope > article[id]')].map(el => [el.id, el]));
  // Leave the complete original list available if a future edit introduces
  // a mismatch between the metadata and the static project source.
  if (data.length !== articles.size || data.some(x => !articles.has(x.id) || !articles.get(x.id).querySelector('h3'))) return;
  const anchorOwners = new Map();
  data.forEach(x => {
    const article = articles.get(x.id);
    anchorOwners.set(x.id, x.id);
    article.querySelectorAll('[id]').forEach(el => anchorOwners.set(el.id, x.id));
    x.search = [x.original, x.title, x.company, ...x.types, x.label, x.signal, article.textContent].join(' ').toLowerCase();
  });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const svg = content => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + content + '</svg>';
  const expandIcon = svg('<path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7"/>');
  const collapseIcon = svg('<path d="M4 14h6v6M10 14l-7 7M20 10h-6V4M14 10l7-7"/>');
  const trophyIcon = svg('<path d="M6 9H4a2 2 0 0 1-2-2V4h4M18 9h2a2 2 0 0 0 2-2V4h-4M4 22h16M10 14v3.2c0 .8-.68 1.43-1.4 1.75C7.1 19.65 6 20.6 6 22M14 14v3.2c0 .8.68 1.43 1.4 1.75C16.9 19.65 18 20.6 18 22M18 2H6v7a6 6 0 0 0 12 0z"/>');
  const labels = {'Product launches':'Product launch','GTM strategy':'GTM strategy','Partnerships':'Partnership','Campaigns':'Campaign','Research':'Research','Awards & recognition':'Recognition'};
  const batch = 6;
  const typeSlugs = new Map([
    ['Product launches', 'launches'], ['GTM strategy', 'gtm'],
    ['Partnerships', 'partnerships'], ['Campaigns', 'campaigns'],
    ['Research', 'research'], ['Awards & recognition', 'awards']
  ]);
  const companySlug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let limit = batch, type = '', selected = null, activeArticle = null;

  [...new Set(data.map(x => x.company))].forEach(c => {
    const option = document.createElement('option');
    option.value = c;
    option.textContent = c;
    company.append(option);
  });
  const companyValues = [...company.options].map(option => option.value).filter(Boolean);
  function readURL() {
    const params = new URLSearchParams(window.location.search);
    type = [...typeSlugs].find(([, slug]) => slug === params.get('filter'))?.[0] || '';
    company.value = companyValues.find(value => companySlug(value) === params.get('company')) || '';
    search.value = params.get('q') || '';
    const sortValue = params.get('sort');
    sort.value = ['alpha', 'title'].includes(sortValue) ? sortValue : 'career';
  }
  function syncURL(setProjectAnchor = false) {
    const url = new URL(window.location.href);
    const values = {
      filter: typeSlugs.get(type) || '',
      company: companySlug(company.value),
      q: search.value.trim(),
      sort: sort.value === 'career' ? '' : sort.value
    };
    Object.entries(values).forEach(([key, value]) => {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    });
    if (setProjectAnchor) url.hash = 'projects';
    if (url.href !== window.location.href) history.replaceState(history.state, '', url);
  }
  readURL();
  function filtered() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return data.filter(x => (!company.value || x.company === company.value) &&
      (!type || x.types.includes(type)) && terms.every(word => x.search.includes(word)))
      .sort((a,b) => sort.value === 'alpha' ? a.company.localeCompare(b.company) || a.rank - b.rank :
        sort.value === 'title' ? a.title.localeCompare(b.title) || a.rank - b.rank : a.rank - b.rank);
  }
  function card(x) {
    const isAward = x.types.includes('Awards & recognition');
    const mainType = type ? labels[type] : labels[x.types[0]];
    const strongSignal = (/[0-9]/.test(x.signal) && x.signal !== 'Post-acquisition GTM') || /^(Gold Pollie|Gold Effie)$/.test(x.signal);
    const descriptor = x.original.split(' | ').slice(1).join(' | ');
    const outcome = strongSignal ? '<strong>' + esc(x.signal) + '</strong> · ' + esc(x.label) :
      esc(x.id === 'sizmek-showcase' ? x.label : descriptor || x.label);
    return '<button type="button" class="work-card cursor-interaction" id="project-card-' + esc(x.id) + '" data-id="' + esc(x.id) + '" aria-controls="' + esc(x.id) + '" aria-expanded="' + (selected === x.id) + '" aria-label="' + esc('View ' + x.original + (isAward ? ', with recognition' : '')) + '">' +
      '<span class="evidence-visual"><span class="thumb art ' + esc(x.art) + '"><img src="' + esc(x.image) + '" alt="' + esc(x.artDescription) + '" data-art-source="' + esc(x.artSource) + '" loading="lazy" decoding="async"></span></span>' +
     '<span class="work-content"><span class="work-title">' + esc(x.title) + '</span><span class="work-meta"><span class="company">' + esc(x.company) + '</span>' +
(mainType !== 'Recognition' ? '<span class="meta-separator" aria-hidden="true">·</span><span>' + esc(mainType) + '</span>' : '') +
(isAward ? '<span class="meta-separator" aria-hidden="true">·</span><span class="recognition">' + trophyIcon + ' Recognition</span>' : '') +
      '</span><span class="outcome">' + outcome + '</span><span class="arrow" aria-hidden="true">' + (selected === x.id ? collapseIcon : expandIcon) + '</span></span></button>';
  }
  function prepareDetail(x) {
    const article = articles.get(x.id);
    if (article.classList.contains('detail')) return article;
    const heading = article.querySelector('h3');
    const body = document.createElement('div');
    body.className = 'detail-body';
    const header = document.createElement('div');
    header.className = 'detail-header';
    const titleBlock = document.createElement('div');
    const companyLabel = document.createElement('p');
    companyLabel.className = 'detail-company';
    companyLabel.textContent = x.company;
    heading.id = 'project-heading-' + x.id;
    titleBlock.append(companyLabel, heading);
    while (article.firstChild) body.append(article.firstChild);
    const close = document.createElement('button');
    close.className = 'detail-close cursor-interaction';
    close.type = 'button';
    close.setAttribute('aria-label', 'Close project details');
    close.innerHTML = '<span class="x" aria-hidden="true">×</span>';
    header.append(titleBlock, close);
    article.append(header, body);
    article.classList.add('detail');
    article.setAttribute('aria-labelledby', heading.id);
    return article;
  }
  function columnCount() {
    return Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
  }
  let prevCols = 0;
  function render() {
    // Keep all article ids in the document, including when filters hide them.
    if (activeArticle) { source.append(activeArticle); activeArticle = null; }
    const list = filtered();
    const visible = list.slice(0, limit);
    if (!visible.some(x => x.id === selected)) selected = null;
    grid.innerHTML = visible.map(card).join('') || '<div class="empty">No projects match these filters. Try another company, type or search.</div>';
    count.textContent = list.length ? 'Showing ' + visible.length + ' of ' + list.length + ' projects' : 'No matching projects';
    more.hidden = visible.length >= list.length;
    const applied = Number(Boolean(company.value)) + Number(Boolean(type)) + Number(Boolean(search.value.trim())) + Number(sort.value !== 'career');
    resets.forEach(button => { button.hidden = false; button.disabled = !applied; });
    company.dataset.active = String(Boolean(company.value));
    search.dataset.active = String(Boolean(search.value.trim()));
    sort.dataset.active = String(sort.value !== 'career');
    if (filterToggle) filterToggle.dataset.active = String(Boolean(applied));
    if (filterSummary) filterSummary.textContent = applied ? applied + ' active' : 'All work';
    facets.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.type === type)));
    const cols = columnCount();
    prevCols = cols;
    if (selected) {
      const index = visible.findIndex(x => x.id === selected);
      const last = Math.min(visible.length - 1, Math.floor(index / cols) * cols + cols - 1);
      activeArticle = prepareDetail(visible[index]);
      grid.querySelectorAll('.work-card')[last].after(activeArticle);
    }
  }
  function scrollDetail(cardTop) {
    if (!activeArticle) return;

    const detail = activeArticle;
    const card = document.getElementById('project-card-' + selected);

    detail.querySelector('.detail-close').focus({preventScroll:true});

    if (card) {
      const offset = card.getBoundingClientRect().top - cardTop;

      if (Math.abs(offset) > 1) {
        window.scrollBy({
          top: offset,
          behavior: 'instant'
        });
      }
    }

    requestAnimationFrame(() => {
      if (activeArticle !== detail || !chapter.open) return;

      detail.scrollIntoView({
        block: 'start',
        inline: 'nearest',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth'
      });
    });
  }
  function closeDetail() {
    const last = selected;
    selected = null;
    render();
    document.getElementById('project-card-' + last)?.focus({preventScroll:true});
  }
  function resetResult() {
    limit = batch;
    selected = null;
    render();
    syncURL(true);
  }
  company.addEventListener('change', resetResult);
  sort.addEventListener('change', resetResult);
  search.addEventListener('input', resetResult);
  facets.forEach(b => b.addEventListener('click', () => {type = b.dataset.type; resetResult();}));
  resets.forEach(button => button.addEventListener('click', () => {
    company.value = ''; search.value = ''; type = ''; sort.value = 'career';
    resetResult();
    search.focus({preventScroll:true});
  }));
   more.querySelector('button').addEventListener('click', () => {
    const list = filtered();
    const previous = grid.querySelectorAll('.work-card').length;
    const next = list.slice(previous, previous + batch);
    if (!next.length) return;

    const scrollY = window.scrollY;
    const scrollX = window.scrollX;

    grid.insertAdjacentHTML('beforeend', next.map(card).join(''));
    limit = previous + next.length;
    count.textContent = 'Showing ' + limit + ' of ' + list.length + ' projects';

    const firstNew = grid.querySelectorAll('.work-card')[previous];
    firstNew.focus({preventScroll:true});
    more.hidden = limit >= list.length;

    firstNew.getBoundingClientRect();

    if (window.scrollY !== scrollY || window.scrollX !== scrollX) {
      window.scrollTo({
        top: scrollY,
        left: scrollX,
        behavior: 'instant'
      });
    }

    requestAnimationFrame(() => {
      if (!firstNew.isConnected) return;

      firstNew.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth'
      });
    });
  });
  grid.addEventListener('click', e => {
    if (e.target.closest('.detail-close')) {closeDetail(); return;}
    const button = e.target.closest('.work-card');
    if (!button) return;
    if (selected === button.dataset.id) {closeDetail(); return;}
     const cardTop = button.getBoundingClientRect().top;
    selected = button.dataset.id;
    render();
    scrollDetail(cardTop);
  });
  grid.addEventListener('keydown', e => {
    if (e.key === 'Escape' && selected) {e.preventDefault(); closeDetail();}
  });
  function revealAnchor(id) {
    const owner = anchorOwners.get(id);
    if (!owner) return false;
    chapter.open = true;
    // Respect the chosen sort; clear filters only when they exclude the destination.
    let list = filtered(), index = list.findIndex(x => x.id === owner);
    if (index < 0) {
      company.value = ''; search.value = ''; type = '';
      list = filtered();
      index = list.findIndex(x => x.id === owner);
      syncURL();
    }
    limit = Math.max(limit, Math.ceil((index + 1) / batch) * batch);
    selected = owner;
    render();
    return true;
  }
  window.addEventListener('popstate', () => {
    readURL();
    limit = batch;
    selected = null;
    render();
  });
  render();
  source.hidden = true;
  filters.hidden = false;
  if (filterToggle && filterSummary) {
    const setFiltersOpen = open => {
      filterToggle.setAttribute('aria-expanded', String(open));
      filters.dataset.filtersOpen = String(open);
    };
    filterToggle.addEventListener('click', () => {
      setFiltersOpen(filters.dataset.filtersOpen !== 'true');
    });
    setFiltersOpen(false);
    filters.dataset.filtersReady = 'true';
  }
  root.querySelector('.results').hidden = false;
  window.portfolioProjects = {revealAnchor, isProjectAnchor: id => anchorOwners.has(id)};
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => {
    if (!chapter.open) return;
    const cols = columnCount();
    if (cols !== prevCols) {
      prevCols = cols;
      if (selected) {
        const focus = document.activeElement;
        const restore = activeArticle?.contains(focus);
        render();
        if (restore) focus.focus({preventScroll:true});
      }
    }
  }).observe(grid);
})();
