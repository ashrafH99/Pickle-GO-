import { useParams } from 'react-router-dom'
import { CheckCircle, Calendar, Clock, MapPin, CreditCard } from 'lucide-react'
import { useState, useEffect } from 'react'
import { format } from 'date-fns'

interface BookingData {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  date: string
  startTime: string
  endTime: string
  totalAmount: number
  status: string
  confirmationCode: string
  qrCode: string
  court: {
    id: string
    name: string
    type: string
    venue: {
      id: string
      name: string
      location: {
        id: string
        name: string
        address: string
      }
    }
  }
}

export default function ConfirmationPage() {
  const { bookingId } = useParams()
  const [booking, setBooking] = useState<BookingData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/bookings/confirm/${bookingId}`)
        if (response.ok) {
          const data = await response.json()
          setBooking(data.data)
        }
      } catch (error) {
        console.error('Failed to fetch booking:', error)
      } finally {
        setLoading(false)
      }
    }

    if (bookingId) {
      fetchBooking()
    }
  }, [bookingId])

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center py-8">
          <div className="loading mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center py-8">
          <p className="text-gray-600">Booking not found</p>
        </div>
      </div>
    )
  }

  const formatTime = (timeString: string) => {
    const date = new Date(`2000-01-01T${timeString}`)
    return format(date, 'h:mm a')
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return format(date, 'EEEE, MMMM d, yyyy')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-success-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600">
          Your pickleball court has been successfully booked. You'll receive a WhatsApp confirmation shortly.
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Booking Details</h2>
          <p className="card-description">Confirmation ID: {booking.confirmationCode}</p>
        </div>
        <div className="card-content space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">{booking.court.venue.location.name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Date</p>
                  <p className="text-sm text-gray-600">{formatDate(booking.date)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Time</p>
                  <p className="text-sm text-gray-600">
                    {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Total Paid</p>
                  <p className="text-sm text-gray-600">RM {booking.totalAmount.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900 mb-2">QR Code</p>
                {booking.qrCode ? (
                  <img 
                    src={booking.qrCode} 
                    alt="Booking QR Code" 
                    className="w-24 h-24 mx-auto border-2 border-gray-200 rounded-lg"
                  />
                ) : (
                  <div className="w-24 h-24 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-xs text-gray-400">QR Code</span>
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Show this QR code at the venue for check-in
                </p>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-medium text-gray-900 mb-3">What's Next?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• You'll receive a WhatsApp confirmation with all booking details</li>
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