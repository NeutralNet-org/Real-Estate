import { PropertyType, PropertyStatus, ClientType } from '@hybo/shared';

export interface TenantConfig {
  id: string;
  slug: string;
  companyName: string;
  tagline: string;
  logoUrl?: string;
  themeConfig: {
    primaryHsl: string;      // "H S% L%" format
    secondaryHsl: string;
    fontFamily: string;
  };
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  bio: string;
  email: string;
  phone: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  propertyType: PropertyType;
  status: PropertyStatus;
  address: string;
  city: string;
  bedrooms?: number;
  bathrooms?: number;
  sizeSqft?: number;
  imageUrl: string;
  agentId: string;
  amenities: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  coverImage: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  quote: string;
  rating: number;
}

// ==========================================
// Mock Data Storage
// ==========================================

export const mockTenants: Record<string, TenantConfig> = {
  demo: {
    id: 't-demo-01',
    slug: 'demo',
    companyName: 'Apex Realty Solutions',
    tagline: 'Empowering your real estate decisions with precision.',
    themeConfig: {
      primaryHsl: '221.2 83.2% 53.3%', // Classic Blue
      secondaryHsl: '210 40% 96.1%',
      fontFamily: 'Inter',
    },
    contactEmail: 'hello@apexrealty.com',
    contactPhone: '+1 (555) 019-2834',
    address: '100 Pine St, Suite 2400, San Francisco, CA 94111',
  },
  luxe: {
    id: 't-luxe-02',
    slug: 'luxe',
    companyName: 'Luxe Estates Group',
    tagline: 'Curating the world\'s finest luxury properties.',
    themeConfig: {
      primaryHsl: '47.9 58.8% 53.1%', // Elegant Gold
      secondaryHsl: '20 5.9% 9%',
      fontFamily: 'Georgia',
    },
    contactEmail: 'vip@luxeestates.com',
    contactPhone: '+1 (555) 777-8888',
    address: '450 Rodeo Dr, Suite 100, Beverly Hills, CA 90210',
  },
  verde: {
    id: 't-verde-03',
    slug: 'verde',
    companyName: 'Verde Green Living',
    tagline: 'Eco-conscious homes for a sustainable tomorrow.',
    themeConfig: {
      primaryHsl: '142.1 76.2% 36.3%', // Emerald Green
      secondaryHsl: '120 20% 98%',
      fontFamily: 'Outfit',
    },
    contactEmail: 'living@verdehomes.com',
    contactPhone: '+1 (555) 432-1098',
    address: '89 Spruce Ave, Boulder, CO 80302',
  },
};

export const mockAgents: Record<string, Agent[]> = {
  demo: [
    {
      id: 'a-01',
      name: 'Sarah Connor',
      role: 'Principal Broker',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&fit=crop',
      bio: 'Over 15 years of residential market experience in California. Dedicated to finding your dream home.',
      email: 'sarah.c@apexrealty.com',
      phone: '+1 (555) 019-1111',
    },
    {
      id: 'a-02',
      name: 'Marcus Wright',
      role: 'Commercial Specialist',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&h=400&fit=crop',
      bio: 'Expert negotiator specializing in industrial leases and retail investments across major metros.',
      email: 'marcus.w@apexrealty.com',
      phone: '+1 (555) 019-2222',
    },
  ],
  luxe: [
    {
      id: 'a-03',
      name: 'Alexander Sterling',
      role: 'Luxury Portfolio Director',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&fit=crop',
      bio: 'Trusted advisor to VIP and high-net-worth clients worldwide, closing over $500M in residential volume.',
      email: 'alex@luxeestates.com',
      phone: '+1 (555) 777-1111',
    },
  ],
  verde: [
    {
      id: 'a-04',
      name: 'Elena Rostova',
      role: 'LEED Certified Green Agent',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=400&fit=crop',
      bio: 'Specialist in passive solar design, sustainable materials, and carbon-neutral properties.',
      email: 'elena@verdehomes.com',
      phone: '+1 (555) 432-2222',
    },
  ],
};

export const mockProperties: Record<string, Property[]> = {
  demo: [
    {
      id: 'p-01',
      title: 'Modern Sunset Heights Villa',
      description: 'Stunning contemporary villa overlooking the city skyline. Features high ceilings, a custom infinity pool, state of the art automated kitchen, and premium glass finishes throughout.',
      price: 1250000,
      propertyType: PropertyType.VILLA,
      status: PropertyStatus.AVAILABLE,
      address: '2840 Skyline Drive',
      city: 'Los Angeles',
      bedrooms: 4,
      bathrooms: 4.5,
      sizeSqft: 4200,
      imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&h=500&fit=crop',
      agentId: 'a-01',
      amenities: ['Pool', 'Smart Home', 'Garage', 'Wine Cellar', 'View'],
    },
    {
      id: 'p-02',
      title: 'Downtown Core Loft Office',
      description: 'Premium brick and beam warehouse office space in the technology hub. Open floor plan layout with high ceilings and huge windows facing south.',
      price: 3400,
      propertyType: PropertyType.OFFICE,
      status: PropertyStatus.AVAILABLE,
      address: '88 Tech Boulevard, Suite 300',
      city: 'San Francisco',
      sizeSqft: 1800,
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&h=500&fit=crop',
      agentId: 'a-02',
      amenities: ['Elevator', 'Meeting Rooms', 'Fiber Internet', 'Kitchenette'],
    },
    {
      id: 'p-03',
      title: 'Charming Maple Suburb House',
      description: 'Beautiful traditional family home in a top-rated school district. Features a large fenced backyard, mature maple trees, and a newly renovated kitchen.',
      price: 650000,
      propertyType: PropertyType.RESIDENTIAL,
      status: PropertyStatus.UNDER_OFFER,
      address: '142 Maplewood Way',
      city: 'Seattle',
      bedrooms: 3,
      bathrooms: 2,
      sizeSqft: 2100,
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&h=500&fit=crop',
      agentId: 'a-01',
      amenities: ['Backyard', 'Fireplace', 'Hardwood Floors', 'Schools Nearby'],
    },
  ],
  luxe: [
    {
      id: 'p-04',
      title: 'The Obsidian Bel Air Estate',
      description: 'A structural masterpiece perched privately above Bel Air. Built entirely with imported marble, dark glass, water features, and boasting automated security doors, car gallery, and custom spa.',
      price: 18900000,
      propertyType: PropertyType.VILLA,
      status: PropertyStatus.AVAILABLE,
      address: '1200 Bel Air Road',
      city: 'Los Angeles',
      bedrooms: 7,
      bathrooms: 11,
      sizeSqft: 16500,
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&h=500&fit=crop',
      agentId: 'a-03',
      amenities: ['Infinity Pool', 'Home Theatre', 'Car Gallery', 'Helipad', 'Private Spa', 'Gated Community'],
    },
  ],
  verde: [
    {
      id: 'p-05',
      title: 'Solaris Active-Eco Townhouse',
      description: 'Carbon-neutral smart townhouse with triple-pane windows, double insulated clay walls, living green wall, fully active solar panel roof, and integrated graywater filtration.',
      price: 890000,
      propertyType: PropertyType.APARTMENT,
      status: PropertyStatus.AVAILABLE,
      address: '32 Pinecone Crescent',
      city: 'Boulder',
      bedrooms: 3,
      bathrooms: 2.5,
      sizeSqft: 1950,
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&h=500&fit=crop',
      agentId: 'a-04',
      amenities: ['Solar Roof', 'Rainwater Harvesting', 'Green Wall', 'EV Charger', 'Compost System'],
    },
  ],
};

export const mockFAQs: Record<string, FAQ[]> = {
  demo: [
    {
      id: 'f-01',
      question: 'What documentation is required to put an offer on a property?',
      answer: 'Typically, you will need a valid government-issued ID, a pre-approval letter from your mortgage lender (or proof of funds if making an all-cash offer), and a signed contract template, which our agents will assist in preparing.',
      category: 'Buying',
    },
    {
      id: 'f-02',
      question: 'How do I request maintenance for my rented apartment?',
      answer: 'Tenants can log into their Client Portal, navigate to the Maintenance section, upload a description/photos of the issue, and submit a ticket. Our admin team will dispatch a qualified contractor within 24 hours.',
      category: 'Renting',
    },
    {
      id: 'f-03',
      question: 'What are your standard agency commission rates?',
      answer: 'Our standard commission is 5% of the final sale price, typically split equally (2.5% each) between the buyer\'s agent and seller\'s agent. We offer customizable tiers for new developments and commercial properties.',
      category: 'General',
    },
  ],
  luxe: [
    {
      id: 'f-04',
      question: 'Do you arrange private helicopter transfers for international viewings?',
      answer: 'Yes. Luxe Estates arranges luxury private concierge transport, including helicopter transfers or private drivers, for vetted buyers touring estates valued above $10M.',
      category: 'VIP Services',
    },
  ],
  verde: [
    {
      id: 'f-05',
      question: 'What tax credits are available for buying solar-active homes?',
      answer: 'Under current federal regulations, solar active installations can qualify for the Federal Investment Tax Credit (ITC), which offsets up to 30% of the energy system cost. State and municipal rebates vary by location.',
      category: 'Sustainability',
    },
  ],
};

export const mockBlogs: Record<string, BlogPost[]> = {
  demo: [
    {
      id: 'b-01',
      title: '5 Crucial Things to Inspect Before Buying Your First Home',
      slug: 'inspections-before-buying',
      summary: 'Avoid costly surprises after closing. Here is our expert checklist for structural, electrical, and plumbing checks.',
      content: 'Buying a home is one of the largest financial investments you will ever make. While cosmetic features like layout and wall paint are easy to evaluate, the systems that keep the home functioning require a closer look. 1. The Foundation: Check for cracks wider than 1/4 inch. 2. Roof Age: A roof nearing 20 years may require replacement soon. 3. Electrical Panel: Make sure it complies with modern safety codes. 4. Plumbing: Run water simultaneously in multiple showers to check pressure. 5. Water Damage: Inspect basement borders for dampness or stains.',
      date: 'June 15, 2026',
      readTime: '4 min read',
      coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600&h=400&fit=crop',
    },
    {
      id: 'b-02',
      title: 'Navigating Commercial Real Estate Leases: Triple Net (NNN) vs Gross',
      slug: 'commercial-leases-guide',
      summary: 'Learn the differences between lease models and select the best setup for your growing business.',
      content: 'In commercial real estate, lease types determine who bears the property operating costs. In a Gross Lease, the tenant pays a flat rate, and the landlord covers taxes, insurance, and maintenance. In a Triple Net (NNN) Lease, the tenant is responsible for base rent plus their proportional share of all operating costs. NNN leases are common in retail and industrial buildings because they allow lower base rents, but they carry expense volatility for tenants.',
      date: 'May 28, 2026',
      readTime: '6 min read',
      coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&h=400&fit=crop',
    },
  ],
  luxe: [],
  verde: [],
};

export const mockTestimonials: Record<string, Testimonial[]> = {
  demo: [
    {
      id: 't-01',
      clientName: 'Emily & David Vance',
      clientRole: 'Homebuyers',
      quote: 'Sarah Connor made our buying experience absolute bliss. She negotiated $40k off the list price and organized the inspectors seamlessly.',
      rating: 5,
    },
    {
      id: 't-02',
      clientName: 'Robert K. Chen',
      clientRole: 'Tech Ventures CEO',
      quote: 'Marcus found us the perfect loft office within a week. The lease negotiation was handled professionally and quickly.',
      rating: 5,
    },
  ],
  luxe: [
    {
      id: 't-03',
      clientName: 'Lord Richard Sinclair',
      clientRole: 'Estate Investor',
      quote: 'Luxe Estates exhibits an unparalleled level of discretion and mastery of high-end asset placement. The concierge tour was exceptional.',
      rating: 5,
    },
  ],
  verde: [
    {
      id: 't-04',
      clientName: 'GreenTech Eco-Trust',
      clientRole: 'Development Partners',
      quote: 'Partnering with Elena allowed us to target eco-conscious buyers directly. Every Solaris home was pre-sold before construction finished.',
      rating: 5,
    },
  ],
};
