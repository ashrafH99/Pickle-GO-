import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create locations
  const locations = await Promise.all([
    prisma.location.upsert({
      where: { id: 'loc-klcc' },
      update: {},
      create: {
        id: 'loc-klcc',
        name: 'KLCC Sports Complex',
        address: 'Kuala Lumpur City Centre',
        city: 'Kuala Lumpur',
        state: 'Kuala Lumpur',
        zipCode: '50088',
        phone: '+603-2181-8888',
        email: 'info@klcc.com',
        description: 'Premium sports facility in the heart of KLCC'
      }
    }),
    prisma.location.upsert({
      where: { id: 'loc-damansara' },
      update: {},
      create: {
        id: 'loc-damansara',
        name: 'Damansara Heights Sports Club',
        address: 'Jalan Batai, Damansara Heights',
        city: 'Kuala Lumpur',
        state: 'Kuala Lumpur',
        zipCode: '50490',
        phone: '+603-2094-1234',
        email: 'info@damansara-sports.com',
        description: 'Exclusive sports club in Damansara Heights'
      }
    }),
    prisma.location.upsert({
      where: { id: 'loc-cyberjaya' },
      update: {},
      create: {
        id: 'loc-cyberjaya',
        name: 'Cyberjaya Sports Center',
        address: 'Persiaran Multimedia, Cyberjaya',
        city: 'Cyberjaya',
        state: 'Selangor',
        zipCode: '63000',
        phone: '+603-8318-8888',
        email: 'info@cyberjaya-sports.com',
        description: 'Modern sports facility in Cyberjaya'
      }
    }),
    prisma.location.upsert({
      where: { id: 'loc-pj' },
      update: {},
      create: {
        id: 'loc-pj',
        name: 'Petaling Jaya Recreation Center',
        address: 'Jalan SS2, Petaling Jaya',
        city: 'Petaling Jaya',
        state: 'Selangor',
        zipCode: '47300',
        phone: '+603-7954-5678',
        email: 'info@pj-recreation.com',
        description: 'Community sports center in PJ'
      }
    })
  ]);

  console.log('✅ Created locations:', locations.length);

  // Create venues
  const venues = await Promise.all([
    // KLCC venues
    prisma.venue.upsert({
      where: { id: 'venue-klcc-premier' },
      update: {},
      create: {
        id: 'venue-klcc-premier',
        name: 'Premier Indoor Courts',
        description: 'Air-conditioned indoor courts with premium facilities',
        address: 'Level 3, KLCC Sports Complex',
        phone: '+603-2181-8888',
        email: 'premier@klcc.com',
        locationId: 'loc-klcc'
      }
    }),
    prisma.venue.upsert({
      where: { id: 'venue-klcc-outdoor' },
      update: {},
      create: {
        id: 'venue-klcc-outdoor',
        name: 'Outdoor Courts',
        description: 'Open-air courts with natural lighting',
        address: 'Ground Level, KLCC Sports Complex',
        phone: '+603-2181-8889',
        email: 'outdoor@klcc.com',
        locationId: 'loc-klcc'
      }
    }),

    // Damansara venues
    prisma.venue.upsert({
      where: { id: 'venue-damansara-main' },
      update: {},
      create: {
        id: 'venue-damansara-main',
        name: 'Main Sports Hall',
        description: 'Spacious indoor facility with multiple courts',
        address: 'Main Building, Damansara Heights Sports Club',
        phone: '+603-2094-1234',
        email: 'main@damansara-sports.com',
        locationId: 'loc-damansara'
      }
    }),

    // Cyberjaya venues
    prisma.venue.upsert({
      where: { id: 'venue-cyberjaya-tech' },
      update: {},
      create: {
        id: 'venue-cyberjaya-tech',
        name: 'Tech Hub Courts',
        description: 'Modern courts with smart booking system',
        address: 'Building A, Cyberjaya Sports Center',
        phone: '+603-8318-8888',
        email: 'tech@cyberjaya-sports.com',
        locationId: 'loc-cyberjaya'
      }
    }),

    // PJ venues
    prisma.venue.upsert({
      where: { id: 'venue-pj-community' },
      update: {},
      create: {
        id: 'venue-pj-community',
        name: 'Community Courts',
        description: 'Affordable courts for community use',
        address: 'Main Hall, PJ Recreation Center',
        phone: '+603-7954-5678',
        email: 'community@pj-recreation.com',
        locationId: 'loc-pj'
      }
    })
  ]);

  console.log('✅ Created venues:', venues.length);

  // Create courts
  const courts = await Promise.all([
    // Premier Indoor Courts (KLCC)
    prisma.court.upsert({
      where: { id: 'court-klcc-premier-1' },
      update: {},
      create: {
        id: 'court-klcc-premier-1',
        name: 'Court 1',
        type: 'NORMAL',
        description: 'Standard indoor court with air conditioning',
        venueId: 'venue-klcc-premier'
      }
    }),
    prisma.court.upsert({
      where: { id: 'court-klcc-premier-2' },
      update: {},
      create: {
        id: 'court-klcc-premier-2',
        name: 'Court 2',
        type: 'NORMAL',
        description: 'Standard indoor court with air conditioning',
        venueId: 'venue-klcc-premier'
      }
    }),
    prisma.court.upsert({
      where: { id: 'court-klcc-premier-vvip' },
      update: {},
      create: {
        id: 'court-klcc-premier-vvip',
        name: 'VVIP Court',
        type: 'VVIP',
        description: 'Premium court with VIP amenities',
        venueId: 'venue-klcc-premier'
      }
    }),

    // Outdoor Courts (KLCC)
    prisma.court.upsert({
      where: { id: 'court-klcc-outdoor-1' },
      update: {},
      create: {
        id: 'court-klcc-outdoor-1',
        name: 'Outdoor Court 1',
        type: 'NORMAL',
        description: 'Open-air court with natural lighting',
        venueId: 'venue-klcc-outdoor'
      }
    }),

    // Damansara courts
    prisma.court.upsert({
      where: { id: 'court-damansara-1' },
      update: {},
      create: {
        id: 'court-damansara-1',
        name: 'Court A',
        type: 'NORMAL',
        description: 'Spacious indoor court',
        venueId: 'venue-damansara-main'
      }
    }),
    prisma.court.upsert({
      where: { id: 'court-damansara-2' },
      update: {},
      create: {
        id: 'court-damansara-2',
        name: 'Court B',
        type: 'NORMAL',
        description: 'Spacious indoor court',
        venueId: 'venue-damansara-main'
      }
    }),

    // Cyberjaya courts
    prisma.court.upsert({
      where: { id: 'court-cyberjaya-1' },
      update: {},
      create: {
        id: 'court-cyberjaya-1',
        name: 'Tech Court 1',
        type: 'NORMAL',
        description: 'Modern court with smart features',
        venueId: 'venue-cyberjaya-tech'
      }
    }),

    // PJ courts
    prisma.court.upsert({
      where: { id: 'court-pj-1' },
      update: {},
      create: {
        id: 'court-pj-1',
        name: 'Community Court 1',
        type: 'NORMAL',
        description: 'Community court for local residents',
        venueId: 'venue-pj-community'
      }
    }),
    prisma.court.upsert({
      where: { id: 'court-pj-2' },
      update: {},
      create: {
        id: 'court-pj-2',
        name: 'Community Court 2',
        type: 'NORMAL',
        description: 'Community court for local residents',
        venueId: 'venue-pj-community'
      }
    })
  ]);

  console.log('✅ Created courts:', courts.length);

  // Create pricing rules
  const pricingRules = await Promise.all([
    // Normal court base pricing
    ...courts.filter(c => c.type === 'NORMAL').map(court => 
      prisma.pricingRule.upsert({
        where: { id: `pricing-${court.id}-base` },
        update: {},
        create: {
          id: `pricing-${court.id}-base`,
          name: 'Base Rate',
          type: 'BASE',
          price: 35.00,
          priority: 1,
          courtId: court.id
        }
      })
    ),

    // Normal court peak pricing (7-9 PM)
    ...courts.filter(c => c.type === 'NORMAL').map(court => 
      prisma.pricingRule.upsert({
        where: { id: `pricing-${court.id}-peak` },
        update: {},
        create: {
          id: `pricing-${court.id}-peak`,
          name: 'Peak Hours (7-9 PM)',
          type: 'PEAK',
          price: 46.00,
          startTime: '19:00',
          endTime: '21:00',
          priority: 2,
          courtId: court.id
        }
      })
    ),

    // VVIP court base pricing
    ...courts.filter(c => c.type === 'VVIP').map(court => 
      prisma.pricingRule.upsert({
        where: { id: `pricing-${court.id}-base` },
        update: {},
        create: {
          id: `pricing-${court.id}-base`,
          name: 'VVIP Base Rate',
          type: 'BASE',
          price: 120.00,
          priority: 1,
          courtId: court.id
        }
      })
    ),

    // VVIP court peak pricing
    ...courts.filter(c => c.type === 'VVIP').map(court => 
      prisma.pricingRule.upsert({
        where: { id: `pricing-${court.id}-peak` },
        update: {},
        create: {
          id: `pricing-${court.id}-peak`,
          name: 'VVIP Peak Hours (7-9 PM)',
          type: 'PEAK',
          price: 156.00,
          startTime: '19:00',
          endTime: '21:00',
          priority: 2,
          courtId: court.id
        }
      })
    )
  ]);

  console.log('✅ Created pricing rules:', pricingRules.length);

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
