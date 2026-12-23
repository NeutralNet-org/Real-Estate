import 'dotenv/config';
import { PrismaClient, PropertyStatus, PropertyType, UserRole, MediaType, ListingStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL must be set to seed the database.');
  }

  console.log('Seeding Real Estate multi-tenant database...');

  const tenantSeeds = [
    {
      companyName: 'Apex Realty Kenya',
      subdomain: 'demo',
      domain: 'apexrealty.co.ke',
      themeConfig: {
        primaryHsl: '221.2 83.2% 53.3%',
        secondaryHsl: '210 40% 96.1%',
        fontFamily: 'Inter',
        region: 'East Africa (Kenya)',
        currency: 'USD',
      },
      branch: {
        name: 'Nairobi Westlands HQ',
        address: 'Delta Corner, Westlands, Nairobi, Kenya',
        phone: '+254 700 123 456',
      },
      adminEmail: 'admin@apexrealty.com',
      properties: [
        {
          title: 'Kilimani Skyline Residence',
          description: 'Sunlit 4-bedroom penthouse overlooking Nairobi Arboretum with solar backup and fiber.',
          propertyType: PropertyType.APARTMENT,
          status: PropertyStatus.AVAILABLE,
          price: 420000,
          bedrooms: 4,
          bathrooms: 4.5,
          sizeSqft: 3200,
          address: '14 Dennis Pritt Rd, Kilimani, Nairobi',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        },
        {
          title: 'Westlands Grade-A Commercial Hub',
          description: 'Flexible corporate office suite with smart access control, rooftop lounge, and EV bays.',
          propertyType: PropertyType.OFFICE,
          status: PropertyStatus.AVAILABLE,
          price: 4800,
          bedrooms: 0,
          bathrooms: 3,
          sizeSqft: 2800,
          address: '88 Waiyaki Way, Westlands, Nairobi',
          imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
        },
        {
          title: 'Karen Botanical Courtyard Villa',
          description: 'Half-acre gated estate with mature acacia gardens, guest cottage, and rainwater harvesting.',
          propertyType: PropertyType.VILLA,
          status: PropertyStatus.UNDER_OFFER,
          price: 890000,
          bedrooms: 5,
          bathrooms: 5.5,
          sizeSqft: 5100,
          address: '29 Karen Plains Rd, Nairobi',
          imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
        },
      ],
    },
    {
      companyName: 'Luxe Estates Group',
      subdomain: 'luxe',
      domain: 'luxeestates.com',
      themeConfig: {
        primaryHsl: '47.9 58.8% 53.1%',
        secondaryHsl: '20 5.9% 9%',
        fontFamily: 'Georgia',
        region: 'Francophone Africa & Global',
        currency: 'USD',
      },
      branch: {
        name: 'Abidjan Plateau & Riviera Office',
        address: 'Boulevard Lagunaire, Cocody, Abidjan',
        phone: '+225 27 20 00 11 22',
      },
      adminEmail: 'admin@luxeestates.com',
      properties: [
        {
          title: 'Lagoonfront Penthouse Riviera',
          description: 'Panoramic Ébrié Lagoon residence featuring private elevator access and concierge service.',
          propertyType: PropertyType.VILLA,
          status: PropertyStatus.AVAILABLE,
          price: 1250000,
          bedrooms: 4,
          bathrooms: 4.5,
          sizeSqft: 4400,
          address: 'Riviera Golf, Cocody, Abidjan',
          imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80',
        },
      ],
    },
    {
      companyName: 'Verde Green Living',
      subdomain: 'verde',
      domain: 'verdehomes.com',
      themeConfig: {
        primaryHsl: '142.1 76.2% 36.3%',
        secondaryHsl: '120 20% 98%',
        fontFamily: 'Outfit',
        region: 'MENA & Sustainable Estates',
        currency: 'USD',
      },
      branch: {
        name: 'Cape Town & Dubai Sustainability Desk',
        address: '72 Loop Street, Cape Town 8001, South Africa',
        phone: '+27 21 555 0199',
      },
      adminEmail: 'admin@verdehomes.com',
      properties: [
        {
          title: 'Net-Zero Atlantic Seaboard Home',
          description: 'Solar-plus-storage architectural home designed for coastal resilience and zero carbon footprint.',
          propertyType: PropertyType.RESIDENTIAL,
          status: PropertyStatus.AVAILABLE,
          price: 760000,
          bedrooms: 3,
          bathrooms: 3,
          sizeSqft: 2650,
          address: '18 Victoria Rd, Camps Bay, Cape Town',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
        },
      ],
    },
  ];

  const passwordHash = await bcrypt.hash('Password123!', 10);

  for (const t of tenantSeeds) {
    const tenant = await prisma.tenant.upsert({
      where: { subdomain: t.subdomain },
      update: {
        companyName: t.companyName,
        domain: t.domain,
        themeConfig: t.themeConfig,
      },
      create: {
        companyName: t.companyName,
        subdomain: t.subdomain,
        domain: t.domain,
        themeConfig: t.themeConfig,
      },
    });

    const existingBranch = await prisma.agencyBranch.findFirst({ where: { tenantId: tenant.id } });
    const branch =
      existingBranch ||
      (await prisma.agencyBranch.create({
        data: {
          tenantId: tenant.id,
          name: t.branch.name,
          address: t.branch.address,
          phone: t.branch.phone,
        },
      }));

    await prisma.user.upsert({
      where: { email: t.adminEmail },
      update: { passwordHash, role: UserRole.AGENCY_ADMIN, tenantId: tenant.id },
      create: {
        tenantId: tenant.id,
        email: t.adminEmail,
        passwordHash,
        role: UserRole.AGENCY_ADMIN,
      },
    });

    const existingProps = await prisma.property.count({ where: { tenantId: tenant.id } });
    if (existingProps === 0) {
      for (const p of t.properties) {
        const createdProp = await prisma.property.create({
          data: {
            tenantId: tenant.id,
            branchId: branch.id,
            title: p.title,
            description: p.description,
            propertyType: p.propertyType,
            status: p.status,
            price: p.price,
            bedrooms: p.bedrooms,
            bathrooms: p.bathrooms,
            sizeSqft: p.sizeSqft,
            address: p.address,
          },
        });
        await prisma.propertyMedia.create({
          data: {
            propertyId: createdProp.id,
            mediaType: MediaType.IMAGE,
            url: p.imageUrl,
            sortOrder: 0,
          },
        });
        await prisma.propertyListing.create({
          data: {
            propertyId: createdProp.id,
            listingType: p.propertyType === PropertyType.OFFICE ? 'Rent' : 'Sale',
            price: p.price,
            rentPeriod: p.propertyType === PropertyType.OFFICE ? 'Monthly' : null,
            status: ListingStatus.ACTIVE,
            isFeatured: true,
          },
        });
      }
    }

    const existingKb = await prisma.knowledgeBase.count({ where: { tenantId: tenant.id } });
    if (existingKb === 0) {
      await prisma.knowledgeBase.createMany({
        data: [
          {
            tenantId: tenant.id,
            title: 'How are distributor and buyer enquiries routed across regions?',
            content: 'Every enquiry submitted through a regional storefront is validated, deduplicated, and logged to the multi-tenant register with an audit trail.',
            category: 'FAQ',
            embedding: [0.1, 0.2, 0.3],
          },
          {
            tenantId: tenant.id,
            title: 'What languages and accessibility standards does the portal support?',
            content: 'The storefront supports English, French, Portuguese, and right-to-left Arabic (dir="rtl"), engineered to WCAG 2.2 AA standards.',
            category: 'FAQ',
            embedding: [0.2, 0.1, 0.4],
          },
        ],
      });
    }

    const existingEnquiries = await prisma.enquiry.count({ where: { tenantId: tenant.id } });
    if (existingEnquiries === 0 && t.subdomain === 'demo') {
      await prisma.enquiry.createMany({
        data: [
          {
            tenantId: tenant.id,
            name: 'Amina Ochieng',
            email: 'amina.ochieng@example.ke',
            phone: '+254 712 555 010',
            message: 'Interested in scheduling a viewing for Kilimani Skyline Residence next week.',
            status: 'PENDING',
          },
          {
            tenantId: tenant.id,
            name: 'Jean-Luc Kouassi',
            email: 'jl.kouassi@example.ci',
            phone: '+225 07 00 11 22',
            message: 'Requesting commercial lease terms for Westlands Grade-A Commercial Hub.',
            status: 'IN_PROGRESS',
          },
        ],
      });
    }
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
