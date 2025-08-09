import { useEffect, useState } from 'react'
import { MapPin, Building, ChevronRight } from 'lucide-react'
import { useBookingStore } from '@/store/bookingStore'
import { LocationData, Venue } from '@/types'

export default function LocationStep() {
  const {
    locations,
    venues,
    selectedLocation,
    selectedVenue,
    isLoading,
    loadLocations,
    loadVenues,
    setSelectedLocation,
    setSelectedVenue
  } = useBookingStore()

  const [showVenues, setShowVenues] = useState(false)

  useEffect(() => {
    if (locations.length === 0) {
      loadLocations()
    }
  }, [locations.length, loadLocations])

  const handleLocationSelect = async (location: LocationData) => {
    setSelectedLocation(location)
    setSelectedVenue(null)
    setShowVenues(true)
    await loadVenues(location.id)
  }

  const handleVenueSelect = (venue: Venue) => {
    setSelectedVenue(venue)
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="loading"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Location Selection */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Step 1: Select Location
        </h2>
        
        {locations.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No locations available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => handleLocationSelect(location)}
                className={`text-left p-4 rounded-lg border transition-all ${
                  selectedLocation?.id === location.id
                    ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <MapPin className={`w-5 h-5 mt-1 flex-shrink-0 ${
                    selectedLocation?.id === location.id ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{location.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {location.address}, {location.city}, {location.state} {location.zipCode}
                    </p>
                    {location.description && (
                      <p className="text-sm text-gray-500">{location.description}</p>
                    )}
                    {selectedLocation?.id === location.id && (
                      <div className="flex items-center mt-2 text-primary-600">
                        <span className="text-sm font-medium">Selected</span>
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Venue Selection */}
      {showVenues && selectedLocation && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Step 2: Select Venue
          </h2>
          
          {venues.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No venues available at this location</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {venues.map((venue) => (
                <button
                  key={venue.id}
                  onClick={() => handleVenueSelect(venue)}
                  className={`text-left p-4 rounded-lg border transition-all ${
                    selectedVenue?.id === venue.id
                      ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <Building className={`w-5 h-5 mt-1 flex-shrink-0 ${
                      selectedVenue?.id === venue.id ? 'text-primary-600' : 'text-gray-400'
                    }`} />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{venue.name}</h3>
                      {venue.description && (
                        <p className="text-sm text-gray-600 mb-2">{venue.description}</p>
                      )}
                      {venue.address && (
                        <p className="text-sm text-gray-500">{venue.address}</p>
                      )}
                      {selectedVenue?.id === venue.id && (
                        <div className="flex items-center mt-2 text-primary-600">
                          <span className="text-sm font-medium">Selected</span>
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
} 