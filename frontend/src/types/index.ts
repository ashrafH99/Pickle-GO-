export interface LocationData {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  phone?: string
  email?: string
  description?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Venue {
  id: string
  name: string
  description?: string
  address?: string
  phone?: string
  email?: string
  isActive: boolean
  locationId: string
  location?: LocationData
  courts: Court[]
  createdAt: string
  updatedAt: string
}

export type CourtType = 'NORMAL' | 'VVIP'

export interface Court {
  id: string
  name: string
  type: CourtType
  description?: string
  isActive: boolean
  venueId: string
  venue?: Venue
  createdAt: string
  updatedAt: string
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW'

export interface Booking {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  date: string
  startTime: string
  endTime: string
  totalAmount: number
  status: BookingStatus
  paymentIntentId?: string
  confirmationCode: string
  qrCode?: string
  notes?: string
  courtId: string
  court?: Court
  payment?: Payment
  createdAt: string
  updatedAt: string
}

export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED' | 'REFUNDED'

export interface Payment {
  id: string
  amount: number
  currency: string
  status: PaymentStatus
  paymentIntentId: string
  paymentMethodId?: string
  receiptUrl?: string
  bookingId: string
  booking?: Booking
  createdAt: string
  updatedAt: string
}

export interface TimeSlot {
  id: string
  startTime: string
  endTime: string
  isAvailable: boolean
  isBooked: boolean
  isBlocked: boolean
  price: number
  courtId: string
  courtName: string
  courtType: CourtType
}

export interface AvailabilityResponse {
  date: string
  courts: Array<{
    id: string
    name: string
    type: CourtType
    timeSlots: TimeSlot[]
  }>
}

export interface BookingFormData {
  customerName: string
  customerEmail: string
  customerPhone: string
  courtId: string
  date: string
  startTime: string
  endTime: string
  totalAmount: number
}

export interface PricingRule {
  id: string
  name: string
  type: 'BASE' | 'PEAK' | 'WEEKEND' | 'HOLIDAY'
  price: number
  dayOfWeek?: number
  startTime?: string
  endTime?: string
  startDate?: string
  endDate?: string
  isActive: boolean
  priority: number
  courtId: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    message: string
    code?: string
    details?: any
  }
}

export interface DashboardData {
  totalRevenue: number
  todayRevenue: number
  totalBookings: number
  todayBookings: number
  occupancyRate: number
  activeBookings: Booking[]
  recentBookings: Booking[]
}

// Form validation schemas
export interface LocationSearchParams {
  location?: string
  venue?: string
  date?: string
}

export interface BookingStoreState {
  // Selections
  selectedLocation: LocationData | null
  selectedVenue: Venue | null
  selectedCourt: Court | null
  selectedDate: string | null
  selectedTimeSlot: TimeSlot | null
  
  // Data
  locations: LocationData[]
  venues: Venue[]
  courts: Court[]
  availability: AvailabilityResponse | null
  
  // Form data
  customerDetails: Partial<BookingFormData>
  
  // UI state
  isLoading: boolean
  error: string | null
  
  // Actions
  setSelectedLocation: (location: LocationData | null) => void
  setSelectedVenue: (venue: Venue | null) => void
  setSelectedCourt: (court: Court | null) => void
  setSelectedDate: (date: string | null) => void
  setSelectedTimeSlot: (timeSlot: TimeSlot | null) => void
  setCustomerDetails: (details: Partial<BookingFormData>) => void
  setError: (error: string | null) => void
  setLoading: (loading: boolean) => void
  
  // API actions
  loadLocations: () => Promise<void>
  loadVenues: (locationId: string) => Promise<void>
  loadCourts: (venueId: string) => Promise<void>
  loadAvailability: (venueId: string, date: string) => Promise<void>
  createBooking: (bookingData: BookingFormData) => Promise<Booking>
  
  // Utility actions
  resetBooking: () => void
  initializeApp: () => Promise<void>
} 