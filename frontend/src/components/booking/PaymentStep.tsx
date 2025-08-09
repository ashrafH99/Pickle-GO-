import { useState } from 'react'
import { CreditCard, Shield, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useBookingStore } from '@/store/bookingStore'
import { format } from 'date-fns'

export default function PaymentStep() {
  const navigate = useNavigate()
  const {
    selectedLocation,
    selectedVenue,
    selectedDate,
    selectedTimeSlot,
    customerDetails,
    createBooking
  } = useBookingStore()

  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'mock'>('mock')

  const handlePayment = async () => {
    if (!selectedLocation || !selectedVenue || !selectedTimeSlot || !selectedDate) {
      return
    }

    setIsProcessing(true)
    
    try {
      // Create booking data
      const bookingData = {
        customerName: customerDetails.customerName || '',
        customerEmail: customerDetails.customerEmail || '',
        customerPhone: customerDetails.customerPhone || '',
        courtId: selectedTimeSlot.courtId,
        date: selectedDate,
        startTime: selectedTimeSlot.startTime,
        endTime: selectedTimeSlot.endTime,
        totalAmount: selectedTimeSlot.price,
      }

      // For demo purposes, simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create the booking
      const booking = await createBooking(bookingData)
      
      // Navigate to confirmation page
      navigate(`/confirmation/${booking.id}`)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (!selectedTimeSlot || !selectedDate || !selectedLocation || !selectedVenue) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Please complete all previous steps first</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <CreditCard className="w-5 h-5 mr-2" />
          Step 6: Payment
        </h2>
        <p className="text-gray-600">
          Secure your booking with instant payment confirmation.
        </p>
      </div>

      {/* Booking Summary */}
      <div className="bg-gray-50 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Booking Summary</h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Location:</span>
            <span className="font-medium">{selectedLocation.name}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Venue:</span>
            <span className="font-medium">{selectedVenue.name}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Court:</span>
            <span className="font-medium">{selectedTimeSlot.courtName}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Date:</span>
            <span className="font-medium">
              {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Time:</span>
            <span className="font-medium">
              {format(new Date(`2000-01-01T${selectedTimeSlot.startTime}`), 'h:mm a')} - 
              {format(new Date(`2000-01-01T${selectedTimeSlot.endTime}`), 'h:mm a')}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Customer:</span>
            <span className="font-medium">{customerDetails.customerName}</span>
          </div>
          
                     <div className="border-t border-gray-200 pt-3">
             <div className="flex justify-between text-lg font-semibold">
               <span>Total Amount:</span>
               <span className="text-primary-600">RM {selectedTimeSlot.price}</span>
             </div>
           </div>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h3>
        
        <div className="space-y-3">
          {/* Mock Payment for Demo */}
          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="paymentMethod"
              value="mock"
              checked={paymentMethod === 'mock'}
              onChange={(e) => setPaymentMethod(e.target.value as 'mock')}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
            />
            <div className="ml-3 flex-1">
              <div className="flex items-center">
                <CreditCard className="h-5 w-5 text-gray-400 mr-2" />
                <span className="font-medium text-gray-900">Demo Payment</span>
                <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">DEMO</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Simulate payment for demo purposes (no actual charge)
              </p>
            </div>
          </label>

          {/* Real Stripe Payment (disabled for demo) */}
          <label className="flex items-center p-4 border rounded-lg opacity-50 cursor-not-allowed">
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              disabled
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
            />
            <div className="ml-3 flex-1">
              <div className="flex items-center">
                <CreditCard className="h-5 w-5 text-gray-400 mr-2" />
                <span className="font-medium text-gray-900">Credit/Debit Card</span>
                <span className="ml-2 px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">COMING SOON</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Secure payment with Stripe (Integration pending)
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* Security Notice */}
      <div className="flex items-start space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg">
        <Shield className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium text-green-800">Secure Payment</p>
          <p className="text-green-700 mt-1">
            Your payment information is encrypted and processed securely. 
            You will receive a confirmation email immediately after payment.
          </p>
        </div>
      </div>

      {/* Payment Button */}
      <div className="pt-4">
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`w-full btn btn-lg ${
            isProcessing
              ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
              : 'btn-primary'
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center">
              <div className="loading mr-2"></div>
              Processing Payment...
            </div>
                     ) : (
             <div className="flex items-center justify-center">
               <Shield className="w-5 h-5 mr-2" />
               Pay RM {selectedTimeSlot.price} & Book Court
             </div>
           )}
        </button>
        
        <div className="flex items-center justify-center mt-3 text-sm text-gray-500">
          <Clock className="w-4 h-4 mr-1" />
          <span>Your time slot is held for 10 minutes</span>
        </div>
      </div>
    </div>
  )
} 