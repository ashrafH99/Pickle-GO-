import { LocationData, Venue, TimeSlot, AvailabilityResponse } from '@/types'

export const mockLocations: LocationData[] = [
  {
    id: 'loc-1',
    name: 'KLCC Sports Complex',
    address: 'Jalan Ampang',
    city: 'Kuala Lumpur',
    state: 'Wilayah Persekutuan',
    zipCode: '50088',
    phone: '+603-2161-8888',
    email: 'info@klccsports.com.my',
    description: 'Premium indoor courts in the heart of KL with KLCC Twin Towers view',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'loc-2',
    name: 'Damansara Heights Recreation Club',
    address: 'Jalan Semantan',
    city: 'Damansara Heights',
    state: 'Kuala Lumpur',
    zipCode: '50490',
    phone: '+603-2094-3456',
    email: 'info@dhrc.com.my',
    description: 'Exclusive club with modern facilities and lush greenery surroundings',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'loc-3',
    name: 'Cyberjaya Sports Hub',
    address: 'Persiaran Cyberpoint Selatan',
    city: 'Cyberjaya',
    state: 'Selangor',
    zipCode: '63000',
    phone: '+603-8318-7890',
    email: 'info@cyberjayahub.com.my',
    description: 'Modern sports facility in Malaysia\'s tech hub with smart court technology',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'loc-4',
    name: 'Petaling Jaya Community Center',
    address: 'Jalan Gasing',
    city: 'Petaling Jaya',
    state: 'Selangor',
    zipCode: '46000',
    phone: '+603-7956-1234',
    email: 'info@pjcc.com.my',
    description: 'Community-focused facility with affordable rates and family-friendly environment',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
]

export const mockVenues: { [locationId: string]: Venue[] } = {
  'loc-1': [
    {
      id: 'venue-1',
      name: 'Premier Indoor Courts',
      description: 'Air-conditioned courts with premium flooring and LED lighting',
      address: 'Jalan Ampang, Level 3',
      phone: '+603-2161-8888',
      email: 'premier@klccsports.com.my',
      isActive: true,
      locationId: 'loc-1',
      courts: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: 'venue-2',
      name: 'Tournament Hall',
      description: 'Professional-grade courts suitable for competitions and training',
      address: 'Jalan Ampang, Level 4',
      phone: '+603-2161-8889',
      email: 'tournament@klccsports.com.my',
      isActive: true,
      locationId: 'loc-1',
      courts: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ],
  'loc-2': [
    {
      id: 'venue-3',
      name: 'Club Courts',
      description: 'Exclusive member courts with panoramic city views',
      address: 'Jalan Semantan, Main Building',
      phone: '+603-2094-3456',
      email: 'club@dhrc.com.my',
      isActive: true,
      locationId: 'loc-2',
      courts: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: 'venue-4',
      name: 'Garden Courts',
      description: 'Semi-outdoor courts surrounded by tropical landscaping',
      address: 'Jalan Semantan, Garden Wing',
      phone: '+603-2094-3457',
      email: 'garden@dhrc.com.my',
      isActive: true,
      locationId: 'loc-2',
      courts: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ],
  'loc-3': [
    {
      id: 'venue-5',
      name: 'Smart Courts',
      description: 'Technology-enhanced courts with digital scoring and analytics',
      address: 'Persiaran Cyberpoint Selatan, Tech Wing',
      phone: '+603-8318-7890',
      email: 'smart@cyberjayahub.com.my',
      isActive: true,
      locationId: 'loc-3',
      courts: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ],
  'loc-4': [
    {
      id: 'venue-6',
      name: 'Community Courts',
      description: 'Affordable courts perfect for recreational play and beginner lessons',
      address: 'Jalan Gasing, Sports Complex',
      phone: '+603-7956-1234',
      email: 'community@pjcc.com.my',
      isActive: true,
      locationId: 'loc-4',
      courts: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ]
}

const generateTimeSlots = (courtId: string, courtName: string, courtType: 'NORMAL' | 'VVIP'): TimeSlot[] => {
  const slots: TimeSlot[] = []
  
  // Malaysian pricing in RM - more affordable for local market
  const basePrice = courtType === 'VVIP' ? 120 : 35 // RM35 for normal, RM120 for VVIP
  
  // Generate slots from 7 AM to 11 PM (longer hours for Malaysian market)
  for (let hour = 7; hour < 23; hour++) {
    const startTime = `${hour.toString().padStart(2, '0')}:00:00`
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00:00`
    
    // Simulate some random bookings and availability
    const random = Math.random()
    const isBooked = random < 0.25 // 25% chance of being booked
    const isBlocked = random > 0.97 // 3% chance of being blocked
    const isAvailable = !isBooked && !isBlocked
    
    // Peak hours pricing (7-9 PM for Malaysian lifestyle)
    const isPeakHour = hour >= 19 && hour < 22
    // Weekend/evening multiplier is smaller for Malaysian market
    const price = isPeakHour ? Math.round(basePrice * 1.3) : basePrice
    
    slots.push({
      id: `slot-${courtId}-${hour}`,
      startTime,
      endTime,
      isAvailable,
      isBooked,
      isBlocked,
      price,
      courtId,
      courtName,
      courtType
    })
  }
  
  return slots
}

export const generateMockAvailability = (): AvailabilityResponse => {
  const courts = [
    {
      id: 'court-1',
      name: 'Court 1',
      type: 'NORMAL' as const,
      timeSlots: generateTimeSlots('court-1', 'Court 1', 'NORMAL')
    },
    {
      id: 'court-2',
      name: 'Court 2',
      type: 'NORMAL' as const,
      timeSlots: generateTimeSlots('court-2', 'Court 2', 'NORMAL')
    },
    {
      id: 'court-3',
      name: 'VIP Court',
      type: 'VVIP' as const,
      timeSlots: generateTimeSlots('court-3', 'VIP Court', 'VVIP')
    }
  ]

  return {
    date: new Date().toISOString().split('T')[0],
    courts
  }
} 