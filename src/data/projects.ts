export interface Project {
  slug: string
  year: string
  title: string
  tag: 'Mobile Apps' | 'Web Apps' | 'Websites'
  category: 'Mobile Apps' | 'Web Apps' | 'Websites'
  subtitle: string
  image: string
  alt: string
  href: string
  live: string
  ratio: '1.58' | '1.85'
  seoTitle: string
  metaDescription: string
  h1: string
  overview: string
  challenge: string
  solution: string
  keyFeatures: string[]
  relatedService: {
    title: string
    slug: string
  }
}

export const projects: Project[] = [
  {
    slug: 'daily-flow-tracker',
    year: '2026',
    title: 'Daily Flow Tracker',
    tag: 'Web Apps',
    category: 'Web Apps',
    subtitle: 'Expense tracking with Telegram',
    image: '/images/work/daily-flow-tracker-card.webp',
    alt: 'Daily Flow Tracker expense tracking app with Telegram integration',
    href: '/portfolio/daily-flow-tracker',
    live: 'https://daily-flow-tracker-08.lovable.app',
    ratio: '1.58',
    seoTitle: 'Daily Flow Tracker | Expense Tracking Web App | Zenmind',
    metaDescription:
      'A daily expense tracker where users log spending in the app or through Telegram and see where their money goes on an analysis page.',
    h1: 'Daily Flow Tracker: Expense Tracking That Fits Into Your Day',
    overview:
      'Daily Flow Tracker is a web app that makes tracking daily expenses quick and effortless. Users can enter what they spend in the app or by linking their Telegram account, then review their spending on a dedicated analysis page.',
    challenge:
      'Most people give up on expense tracking because logging every purchase feels like a chore. The app needed to make entering an expense take seconds, in a place users already spend their time.',
    solution:
      'We built a clean web app with two ways to log spending: a simple entry form inside the app, and Telegram integration so users can record expenses straight from a chat. An analysis page then turns the entries into clear insights, so users can see where their money goes.',
    keyFeatures: [
      'Daily expense entry in the app',
      'Telegram linking for quick logging',
      'Analysis page with spending insights',
      'Simple, distraction-free interface',
    ],
    relatedService: {
      title: 'App development',
      slug: 'app-development',
    },
  },
  {
    slug: 'svh-building-materials',
    year: '2026',
    title: 'SVH Building Materials',
    tag: 'Websites',
    category: 'Websites',
    subtitle: 'Construction supply and quotes',
    image: '/images/work/svh-building-materials-card.webp',
    alt: 'SVH Building Materials website for sand, bricks and aggregates',
    href: '/portfolio/svh-building-materials',
    live: 'https://svh.svtenterprises.com',
    ratio: '1.85',
    seoTitle: 'SVH Building Materials Website | Sand, Bricks & Aggregates | Zenmind',
    metaDescription:
      'A professional website for a building materials supplier, presenting sand, bricks and aggregates and making it easy to request a quote.',
    h1: 'SVH Building Materials: A Supplier Website Built for Quote Requests',
    overview:
      'SVH Building Materials supplies river sand, M-sand, bricks, blue metal, gravel and construction aggregates for residential, commercial and infrastructure projects. We built the website that presents the full range and turns visitors into enquiries.',
    challenge:
      'Builders and contractors search for suppliers quickly and want to see what is available and how to order. The business needed a clear online presence that showed its materials and made it easy to ask for a price.',
    solution:
      'We designed a clear, professional website with the full product range laid out simply and a "Request a quote" flow on every key page. Search-friendly titles and descriptions help local builders and contractors find the business online, and the layout works well on phones used on site.',
    keyFeatures: [
      'Product range for sand, bricks, blue metal and aggregates',
      'Request-a-quote flow',
      'Search-ready titles and descriptions',
      'Mobile-friendly layout',
    ],
    relatedService: {
      title: 'Website development',
      slug: 'website-development',
    },
  },
  {
    slug: 'farmer-customer-marketplace-app',
    year: '2025',
    title: 'Farmer–Customer Marketplace App',
    tag: 'Mobile Apps',
    category: 'Mobile Apps',
    subtitle: 'Direct from farmers, no middlemen',
    image: '/images/work/farmer-customer-marketplace-app-card.webp',
    alt: 'Farmer marketplace mobile app connecting farmers directly with nearby customers',
    href: '/portfolio/farmer-customer-marketplace-app',
    live: 'https://project-621ae.web.app',
    ratio: '1.85',
    seoTitle: 'Farmer–Customer Marketplace App | Flutter Development | Zenmind',
    metaDescription:
      'A Flutter app that connects farmers directly with nearby customers, so farmers upload products and customers buy with no middlemen.',
    h1: 'Farmer–Customer Marketplace App: Buying Direct From the Farm',
    overview:
      'A cross-platform app that connects farmers and customers directly. Farmers upload their products, and customers find nearby farmers and what they are selling, then buy straight from the source with no middlemen.',
    challenge:
      'Middlemen take a large share of what customers pay, leaving farmers with less and customers with higher prices and little visibility of where food comes from. Customers also struggle to find fresh produce close to home.',
    solution:
      'We built a Flutter app with two sides. Farmers add their products to the platform, and customers can locate farmers near them and browse their products. Buying happens directly between the two, which supports fairer prices for farmers and fresher, more transparent buying for customers.',
    keyFeatures: [
      'Product uploads for farmers',
      'Nearby farmer discovery for customers',
      'Direct buying with no intermediaries',
      'Cross-platform Flutter build',
    ],
    relatedService: {
      title: 'Mobile app development',
      slug: 'mobile-app-development',
    },
  },
  {
    slug: 'sri-kalyani-jewellery',
    year: '2025',
    title: 'Sri Kalyani Jewellery',
    tag: 'Websites',
    category: 'Websites',
    subtitle: 'Jewellery and gold saving scheme',
    image: '/images/work/sri-kalyani-jewellery-card.webp',
    alt: 'Sri Kalyani Jewellery website with gold saving scheme',
    href: '/portfolio/sri-kalyani-jewellery',
    live: 'https://www.srikalyanijewellery.com',
    ratio: '1.58',
    seoTitle: 'Sri Kalyani Jewellery Website | Gold Saving Scheme | Zenmind',
    metaDescription:
      'An elegant, mobile-friendly website for a jewellery retailer, built around its gold saving scheme.',
    h1: 'Sri Kalyani Jewellery: A Website Built Around the Gold Saving Scheme',
    overview:
      'Sri Kalyani Jewellery is a jewellery retailer that offers a gold saving scheme. We designed its website to present the brand with elegance and make the scheme easy to understand.',
    challenge:
      'A gold saving scheme only works if customers understand it and trust the brand behind it. The website needed to explain the scheme clearly while feeling as refined as the jewellery itself.',
    solution:
      'We created a clean, elegant, mobile-first website that puts the gold saving scheme at the centre. Clear page structure and calm visual design help customers learn about the scheme and the brand.',
    keyFeatures: [
      'Gold saving scheme presented clearly',
      'Elegant, brand-led design',
      'Mobile-first layout',
    ],
    relatedService: {
      title: 'Website development',
      slug: 'website-development',
    },
  },
  {
    slug: 'pranav-global-school',
    year: '2025',
    title: 'Pranav Global School',
    tag: 'Websites',
    category: 'Websites',
    subtitle: 'Preschool and daycare',
    image: '/images/work/pranav-global-school-card.webp',
    alt: 'Pranav Global School website for preschool and daycare',
    href: '/portfolio/pranav-global-school',
    live: 'https://www.pranavglobalschool.com',
    ratio: '1.85',
    seoTitle: 'Pranav Global School Website | Preschool & Daycare | Zenmind',
    metaDescription:
      'A warm, mobile-first website for a preschool and daycare, designed to help parents learn about the school and get in touch.',
    h1: 'Pranav Global School: A Parent-Friendly Preschool Website',
    overview:
      'Pranav Global School is a preschool and daycare. We built its website to give parents a warm, clear introduction to the school and an easy way to reach it.',
    challenge:
      'Parents choosing a preschool want to feel that a place is safe and caring, and most look on their phones. The website had to feel friendly and be easy to use on a small screen.',
    solution:
      'We designed a bright, welcoming, mobile-first website that introduces the school and its preschool and daycare services in simple language, with clear contact details so parents can reach out quickly.',
    keyFeatures: [
      'Warm, friendly design for parents',
      'Mobile-first, app-like experience',
      'Clear contact details',
    ],
    relatedService: {
      title: 'Website development',
      slug: 'website-development',
    },
  },
]
