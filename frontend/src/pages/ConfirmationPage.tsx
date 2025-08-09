import { useParams } from 'react-router-dom'
import { CheckCircle, Calendar, Clock, MapPin, CreditCard } from 'lucide-react'

export default function ConfirmationPage() {
  const { bookingId } = useParams()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-success-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600">
          Your pickleball court has been successfully booked. You'll receive a confirmation email shortly.
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Booking Details</h2>
          <p className="card-description">Confirmation ID: {bookingId}</p>
        </div>
        <div className="card-content space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">Sample Location</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Date</p>
                  <p className="text-sm text-gray-600">Today</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Time</p>
                  <p className="text-sm text-gray-600">2:00 PM - 3:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Total Paid</p>
                  <p className="text-sm text-gray-600">$45.00</p>
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900 mb-2">QR Code</p>
                <div className="w-24 h-24 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-gray-400">QR Code</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Show this QR code at the venue for check-in
                </p>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-medium text-gray-900 mb-3">What's Next?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• You'll receive a confirmation email with all booking details</li>
              <li>• Arrive 10 minutes before your scheduled time</li>
              <li>• Show the QR code above or your confirmation email for check-in</li>
              <li>• Bring your own paddle and balls, or rent them at the venue</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
} 