import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Clock, Shield, Star } from 'lucide-react'
import { useBookingStore } from '@/store/bookingStore'

export default function HomePage() {
  const { locations, isLoading, loadLocations } = useBookingStore()

  useEffect(() => {
    if (locations.length === 0) {
      loadLocations()
    }
  }, [locations.length, loadLocations])

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Book Pickleball Courts
          <span className="block text-primary-600">Instantly</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Find and reserve pickleball courts in under 2 minutes. 
          Real-time availability, instant confirmation, secure payment.
        </p>
        <Link 
          to="/book" 
          className="inline-flex items-center px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-colors"
        >
          Start Booking
        </Link>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
            <Clock className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Book in Under 2 Minutes</h3>
          <p className="text-gray-600">
            Our streamlined booking process gets you on the court fast. 
            No complicated forms or lengthy registration.
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
            <Shield className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Secure Payment</h3>
          <p className="text-gray-600">
            100% upfront payment ensures your booking is confirmed. 
            Secure payment processing with instant confirmation.
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
            <Star className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Premium Courts</h3>
          <p className="text-gray-600">
            Choose from Normal and VVIP courts with different pricing tiers. 
            All courts maintained to the highest standards.
          </p>
        </div>
      </section>

      {/* Locations Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Locations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find pickleball courts near you. We're constantly adding new locations 
            to serve you better.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center">
            <div className="loading"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location) => (
              <Link
                key={location.id}
                to={`/book?location=${location.id}`}
                className="card hover:shadow-md transition-shadow"
              >
                <div className="card-content">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{location.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {location.address}, {location.city}, {location.state} {location.zipCode}
                      </p>
                      {location.description && (
                        <p className="text-sm text-gray-500">{location.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && locations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No locations available at the moment.</p>
            <p className="text-sm text-gray-400 mt-2">Please check back later.</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 rounded-2xl p-8 md:p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Play?</h2>
        <p className="text-xl mb-8 text-primary-100">
          Join thousands of players who book their courts with Pickleball GO
        </p>
        <Link 
          to="/book" 
          className="inline-flex items-center px-8 py-4 bg-white text-primary-600 text-lg font-semibold rounded-lg hover:bg-gray-50 transition-colors"
        >
          Book Your Court Now
        </Link>
      </section>
    </div>
  )
} 