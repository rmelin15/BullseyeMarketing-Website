// Navigation Links
export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  {
    name: 'Portfolio',
    href: '/portfolio',
    dropdown: [
      { name: 'All Projects', href: '/portfolio' },
      { name: 'Parking & Transit', href: '/portfolio/parking' },
      { name: 'Corporate Environments', href: '/portfolio/corporate' },
      { name: 'Sports Stadiums & Arenas', href: '/portfolio/stadiums' },
      { name: 'Retail & Malls', href: '/portfolio/retail' },
      { name: 'Municipal & Public Spaces', href: '/portfolio/municipal' },
      { name: 'Trade Shows & Events', href: '/portfolio/events' },
      { name: 'Healthcare & Hospitals', href: '/portfolio/healthcare' },
      { name: 'Educational Institutions', href: '/portfolio/education' },
      { name: 'Hospitality & Hotels', href: '/portfolio/hospitality' },
    ],
  },
  { name: 'Partners', href: '/partners' },
  { name: 'About', href: '/about' },
  { name: 'Team', href: '/team' },
  { name: 'Contact', href: '/contact' },
]

// Partner Logos
export const partners = [
  { name: 'Rogers', logo: '/logos/rogers.svg', color: '#E10A0A' },
  { name: 'Toronto Blue Jays', logo: '/logos/bluejays.svg', color: '#134A8E' },
  { name: 'Tim Hortons', logo: '/logos/timhortons.svg', color: '#C8102E' },
  { name: 'Yorkville Village', logo: '/logos/yorkville.svg', color: '#1A1A1A' },
  { name: 'General Motors', logo: '/logos/gm.svg', color: '#0170CE' },
  { name: 'Amazon', logo: '/logos/amazon.svg', color: '#FF9900' },
  { name: 'American Eagle', logo: '/logos/americaneagle.svg', color: '#003366' },
  { name: 'Scotiabank', logo: '/logos/scotiabank.svg', color: '#EC111A' },
  { name: 'RBC', logo: '/logos/rbc.svg', color: '#0051A5' },
  { name: 'CIBC', logo: '/logos/cibc.svg', color: '#BB0B25' },
  { name: 'Bell Canada', logo: '/logos/bell.svg', color: '#0056A3' },
  { name: 'Loblaws', logo: '/logos/loblaws.svg', color: '#E31837' },
]

// Stats
export const stats = [
  { value: '30+', label: 'Years of Excellence', suffix: '' },
  { value: '10,000', label: 'Projects Completed', suffix: '+' },
  { value: '500', label: 'Enterprise Clients', suffix: '+' },
  { value: '100', label: 'Client Satisfaction', suffix: '%' },
]

// Portfolio Categories
export const portfolioCategories = [
  {
    id: 'parking',
    title: 'Parking & Transit',
    subtitle: 'More Than Just Signs',
    description: 'Complete garage revamps with wayfinding graphics, pillar wraps, directional signage, and safety zoning.',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80',
    href: '/portfolio/parking',
    color: 'from-blue-600 to-blue-900',
  },
  {
    id: 'corporate',
    title: 'Corporate Environments',
    subtitle: 'Office Culture, Visualized',
    description: 'Transform workspaces with wall murals, privacy frosting, dimensional logos, and branded environments.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
    href: '/portfolio/corporate',
    color: 'from-slate-600 to-slate-900',
  },
  {
    id: 'stadiums',
    title: 'Sports Stadiums & Arenas',
    subtitle: 'The Big Stage',
    description: 'Large-format banners, seat graphics, field-level wraps, concourse signage, and locker room murals.',
    image: 'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=800&q=80',
    href: '/portfolio/stadiums',
    color: 'from-red-600 to-red-900',
  },
  {
    id: 'retail',
    title: 'Retail & Malls',
    subtitle: 'Stopping Traffic',
    description: 'Window graphics, storefront wraps, floor decals, promotional displays, and seasonal campaign rollouts.',
    image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=800&q=80',
    href: '/portfolio/retail',
    color: 'from-purple-600 to-purple-900',
  },
  {
    id: 'municipal',
    title: 'Municipal & Public',
    subtitle: 'Built to Last',
    description: 'UV-resistant outdoor signage, fleet vehicle wraps, park wayfinding systems, and heritage plaques.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
    href: '/portfolio/municipal',
    color: 'from-green-600 to-green-900',
  },
  {
    id: 'events',
    title: 'Trade Shows & Events',
    subtitle: 'Own the Room',
    description: 'Custom exhibit booths, tension fabric displays, step-and-repeat backdrops, and portable banner systems.',
    image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80',
    href: '/portfolio/events',
    color: 'from-orange-600 to-orange-900',
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Hospitals',
    subtitle: 'Healing Environments',
    description: 'Calming wall murals, clear wayfinding systems, privacy window films, and donor recognition displays.',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80',
    href: '/portfolio/healthcare',
    color: 'from-teal-600 to-teal-900',
  },
  {
    id: 'education',
    title: 'Educational Institutions',
    subtitle: 'Inspiring Minds',
    description: 'School spirit murals, gymnasium graphics, campus wayfinding, and inspirational wall displays.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
    href: '/portfolio/education',
    color: 'from-indigo-600 to-indigo-900',
  },
  {
    id: 'hospitality',
    title: 'Hospitality & Hotels',
    subtitle: 'Luxurious Impressions',
    description: 'Lobby feature walls, room signage, elevator wraps, and resort-wide branded environments.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    href: '/portfolio/hospitality',
    color: 'from-amber-600 to-amber-900',
  },
]

// Services
export const services = [
  {
    id: 'design',
    title: 'Design & Consultation',
    description: 'Strategic visual planning from concept to execution.',
    icon: 'Palette',
  },
  {
    id: 'print',
    title: 'Large Format Printing',
    description: 'State-of-the-art printing technology for any scale.',
    icon: 'Printer',
  },
  {
    id: 'install',
    title: 'Professional Installation',
    description: 'Expert teams for flawless execution every time.',
    icon: 'Wrench',
  },
  {
    id: 'management',
    title: 'Project Management',
    description: 'End-to-end coordination for complex rollouts.',
    icon: 'ClipboardList',
  },
  {
    id: 'digital',
    title: 'Digital Signage',
    description: 'Dynamic displays and content management systems.',
    icon: 'Monitor',
  },
  {
    id: 'fabrication',
    title: 'Custom Fabrication',
    description: '3D lettering, fixtures, and dimensional displays.',
    icon: 'Box',
  },
]

// Team Members
export const teamMembers = [
  {
    id: 1,
    name: 'Michael Richardson',
    role: 'Chief Executive Officer',
    bio: '30 years at the helm, transforming Bullseye from a print shop to an industry empire. Former VP at 3M Graphics Division.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    linkedin: '#',
    email: 'michael@bullseyemarketing.com',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'VP of Operations',
    bio: '15 years orchestrating complex installations across North America. MBA from Rotman School of Management.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    linkedin: '#',
    email: 'sarah@bullseyemarketing.com',
  },
  {
    id: 3,
    name: 'David Martinez',
    role: 'Head of Installation',
    bio: 'Former construction manager who leads our 50+ installation crews. Zero tolerance for anything less than perfect.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    linkedin: '#',
    email: 'david@bullseyemarketing.com',
  },
  {
    id: 4,
    name: 'Jennifer Walsh',
    role: 'Creative Director',
    bio: 'Award-winning designer with 20 years creating visual identities for Fortune 500 companies.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    linkedin: '#',
    email: 'jennifer@bullseyemarketing.com',
  },
  {
    id: 5,
    name: 'Robert Kim',
    role: 'Director of Sales',
    bio: '12 years building relationships with enterprise clients. $500M+ in closed deals.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    linkedin: '#',
    email: 'robert@bullseyemarketing.com',
  },
  {
    id: 6,
    name: 'Amanda Foster',
    role: 'Director of Client Success',
    bio: 'Ensuring every client exceeds their goals. Former account director at major advertising agencies.',
    image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&q=80',
    linkedin: '#',
    email: 'amanda@bullseyemarketing.com',
  },
]

// Case Studies
export const caseStudies = [
  {
    id: 1,
    title: 'Major Sports Arena Complete Rebrand',
    client: 'Professional Sports Franchise',
    category: 'Sports Stadiums',
    image: 'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=800&q=80',
    challenge: 'Complete visual identity overhaul of 50,000+ seat stadium during a tight off-season window.',
    solution: 'Deployed multiple installation crews working around the clock with precision-engineered large-format graphics, including wall murals, seat graphics, and concourse wayfinding.',
    result: '100% completion on time with zero defects. The project showcased our ability to execute at massive scale.',
    stats: [
      { label: 'Graphics Installed', value: '15,000+' },
      { label: 'Sq Ft Covered', value: '250,000' },
      { label: 'Completion Rate', value: '100%' },
    ],
  },
  {
    id: 2,
    title: 'Premium Shopping Centre Transformation',
    client: 'Luxury Retail Destination',
    category: 'Retail & Malls',
    image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=800&q=80',
    challenge: 'Elevate the visual identity of a prestigious shopping destination with custom graphics and signage.',
    solution: 'Custom fabricated dimensional signage, decorative window graphics, floor decals, and a comprehensive wayfinding system throughout the property.',
    result: 'Significant increase in visitor engagement and dwell time. The project won industry recognition for retail design excellence.',
    stats: [
      { label: 'Storefronts Updated', value: '85' },
      { label: 'Custom Elements', value: '200+' },
      { label: 'Client Satisfaction', value: '100%' },
    ],
  },
  {
    id: 3,
    title: 'Municipal Fleet Graphics Program',
    client: 'Major Canadian City',
    category: 'Municipal',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
    challenge: 'Unify visual identity across thousands of municipal vehicles while minimizing operational downtime.',
    solution: 'Mobile installation units, overnight wrapping schedules, and premium durable vinyl materials with extended warranties.',
    result: 'Entire fleet branded within timeline with zero operational disruption to city services.',
    stats: [
      { label: 'Vehicles Wrapped', value: '5,000+' },
      { label: 'Material Warranty', value: '7 Years' },
      { label: 'Downtime', value: 'Zero' },
    ],
  },
]

// Contact Info
export const contactInfo = {
  address: 'Toronto, Ontario, Canada',
  phone: '+1 (416) 555-0123',
  email: 'hello@bullseyemarketing.com',
  hours: 'Monday - Friday: 8:00 AM - 6:00 PM EST',
  departments: [
    { name: 'Sales Inquiries', phone: '+1 (416) 555-0124', email: 'sales@bullseyemarketing.com' },
    { name: 'Installation Support', phone: '+1 (416) 555-0125', email: 'install@bullseyemarketing.com' },
    { name: 'Client Success', phone: '+1 (416) 555-0126', email: 'success@bullseyemarketing.com' },
  ],
}

// Social Links
export const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/company/bullseyemarketing', icon: 'Linkedin' },
  { name: 'Instagram', href: 'https://instagram.com/bullseyemarketing', icon: 'Instagram' },
  { name: 'Twitter', href: 'https://twitter.com/bullseyemkt', icon: 'Twitter' },
  { name: 'Facebook', href: 'https://facebook.com/bullseyemarketing', icon: 'Facebook' },
]

// FAQ Items
export const faqItems = [
  {
    question: 'What is your typical project timeline?',
    answer: 'Project timelines vary based on scope and complexity. Simple installations can be completed in 1-2 weeks, while large-scale stadium or multi-location rollouts typically range from 4-12 weeks. We provide detailed timelines during the consultation phase.',
  },
  {
    question: 'Do you handle both design and installation?',
    answer: 'Yes, we are a full-service graphics and print management company. Our team handles everything from initial concept and design through production, installation, and ongoing maintenance.',
  },
  {
    question: 'What geographic areas do you serve?',
    answer: 'While headquartered in Toronto, we serve clients across North America with dedicated installation teams in major metropolitan areas. We have completed projects in all 50 US states and every Canadian province.',
  },
  {
    question: 'What materials do you use for outdoor installations?',
    answer: 'We use premium-grade materials with 5-7 year outdoor warranties including 3M, Avery Dennison, and Oracal vinyl. All outdoor materials are UV-resistant, weatherproof, and engineered for your specific environment.',
  },
  {
    question: 'Can you work within tight deadlines?',
    answer: 'Absolutely. We maintain 24/7 production capabilities and can deploy rapid-response installation teams. Our stadium clients regularly require complete installations during 2-3 week off-season windows.',
  },
  {
    question: 'Do you offer ongoing maintenance services?',
    answer: 'Yes, we offer comprehensive maintenance packages including regular inspections, cleaning, repairs, and seasonal updates. Many enterprise clients retain us for ongoing graphics management.',
  },
]

// Timeline items for About page
export const timelineItems = [
  {
    year: 'Year 1',
    title: 'The Beginning',
    description: 'Founded as a small print shop in downtown Toronto with a handful of employees and a vision for excellence.',
  },
  {
    year: 'Year 5',
    title: 'First Major Contract',
    description: 'Secured our first enterprise client, marking our entry into large-scale commercial graphics.',
  },
  {
    year: 'Year 10',
    title: 'Stadium Expansion',
    description: 'Entered the sports venue market, delivering graphics for major professional sports facilities.',
  },
  {
    year: 'Year 15',
    title: 'National Growth',
    description: 'Expanded operations coast-to-coast, establishing presence in major Canadian cities.',
  },
  {
    year: 'Year 20',
    title: 'Technology Investment',
    description: 'Major investment in state-of-the-art printing and fabrication equipment.',
  },
  {
    year: 'Year 25',
    title: 'Digital Integration',
    description: 'Launched digital signage division and content management platform.',
  },
  {
    year: 'Today',
    title: 'Industry Leader',
    description: 'Recognized as North America\'s premier graphics and print management firm with 30+ years of excellence.',
  },
]

// Values
export const companyValues = [
  {
    title: 'Precision',
    description: 'Every measurement matters. Every detail is deliberate. We execute with surgical accuracy.',
    icon: 'Target',
  },
  {
    title: 'Reliability',
    description: 'Deadlines are sacred. When we commit, we deliver. No excuses, no exceptions.',
    icon: 'Shield',
  },
  {
    title: 'Innovation',
    description: 'We push boundaries. New materials, new techniques, new possibilities.',
    icon: 'Lightbulb',
  },
  {
    title: 'Scale',
    description: 'From one location to one thousand. We have the capacity to transform industries.',
    icon: 'TrendingUp',
  },
]

