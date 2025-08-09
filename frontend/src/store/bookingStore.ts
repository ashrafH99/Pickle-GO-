import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { BookingStoreState, LocationData, Venue, Court, BookingFormData, Booking, AvailabilityResponse } from '@/types'
import { api } from '@/services/api'
import { mockLocations, mockVenues, generateMockAvailability } from '@/services/mockData'

export const useBookingStore = create<BookingStoreState>()(
  devtools(
    (set, get) => ({
      // Initial state
      selectedLocation: null,
      selectedVenue: null,
      selectedCourt: null,
      selectedDate: null,
      selectedTimeSlot: null,
      locations: [],
      venues: [],
      courts: [],
      availability: null,
      customerDetails: {},
      isLoading: false,
      error: null,

      // Setters
      setSelectedLocation: (location) => set({ selectedLocation: location }),
      setSelectedVenue: (venue) => set({ selectedVenue: venue }),
      setSelectedCourt: (court) => set({ selectedCourt: court }),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setSelectedTimeSlot: (timeSlot) => set({ selectedTimeSlot: timeSlot }),
      setCustomerDetails: (details) => 
        set(state => ({ 
          customerDetails: { ...state.customerDetails, ...details } 
        })),
      setError: (error) => set({ error }),
      setLoading: (isLoading) => set({ isLoading }),

      // API actions
      loadLocations: async () => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.get<LocationData[]>('/locations')
          set({ locations: response.data || [], isLoading: false })
        } catch (error) {
          // Fallback to mock data for demo
          console.log('Using mock data for locations')
          set({ 
            locations: mockLocations,
            isLoading: false,
            error: null
          })
        }
      },

      loadVenues: async (locationId: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.get<Venue[]>(`/venues/${locationId}`)
          set({ venues: response.data || [], isLoading: false })
        } catch (error) {
          // Fallback to mock data for demo
          console.log('Using mock data for venues')
          set({ 
            venues: mockVenues[locationId] || [],
            isLoading: false,
            error: null
          })
        }
      },

      loadCourts: async (venueId: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.get<Court[]>(`/courts/${venueId}`)
          set({ courts: response.data || [], isLoading: false })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to load courts',
            isLoading: false 
          })
        }
      },

      loadAvailability: async (venueId: string, date: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.get<AvailabilityResponse>(`/availability?venueId=${venueId}&date=${date}`)
          set({ availability: response.data || null, isLoading: false })
        } catch (error) {
          // Fallback to mock data for demo
          console.log('Using mock data for availability')
          set({ 
            availability: generateMockAvailability(),
            isLoading: false,
            error: null
          })
        }
      },

      createBooking: async (bookingData: BookingFormData): Promise<Booking> => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post<Booking>('/bookings', bookingData)
          set({ isLoading: false })
          return response.data!
        } catch (error) {
          // Fallback to mock booking for demo
          console.log('Creating mock booking for demo')
          const mockBooking: Booking = {
            id: `booking-${Date.now()}`,
            customerName: bookingData.customerName,
            customerEmail: bookingData.customerEmail,
            customerPhone: bookingData.customerPhone,
            date: bookingData.date,
            startTime: bookingData.startTime,
            endTime: bookingData.endTime,
            totalAmount: bookingData.totalAmount,
            status: 'CONFIRMED',
            confirmationCode: `PB${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            courtId: bookingData.courtId,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
          set({ isLoading: false })
          return mockBooking
        }
      },

      // Utility actions
      resetBooking: () => set({
        selectedLocation: null,
        selectedVenue: null,
        selectedCourt: null,
        selectedDate: null,
        selectedTimeSlot: null,
        venues: [],
        courts: [],
        availability: null,
        customerDetails: {},
        error: null
      }),

      initializeApp: async () => {
        const { loadLocations } = get()
        await loadLocations()
      }
    }),
    {
      name: 'booking-store'
    }
  )
) 