import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useBookingStore } from '@/store/bookingStore'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Import step components
import LocationStep from '@/components/booking/LocationStep'
import DateTimeStep from '@/components/booking/DateTimeStep'
import CustomerDetailsStep from '@/components/booking/CustomerDetailsStep'
import PaymentStep from '@/components/booking/PaymentStep'

export default function BookingPage() {
  const { locationId, venueId } = useParams()
  const [searchParams] = useSearchParams()
  const { 
    selectedLocation, 
    selectedVenue, 
    selectedDate, 
    selectedTimeSlot, 
    customerDetails
  } = useBookingStore()

  const [currentStep, setCurrentStep] = useState(1)

  useEffect(() => {
    // Initialize booking based on URL parameters
    const locationParam = locationId || searchParams.get('location')
    const venueParam = venueId || searchParams.get('venue')
    
    console.log('BookingPage initialized with:', { locationParam, venueParam })
  }, [locationId, venueId, searchParams])

  // Determine which steps are completed
  const isStep1Complete = selectedLocation && selectedVenue
  const isStep2Complete = isStep1Complete && selectedDate && selectedTimeSlot
  const isStep3Complete = isStep2Complete && customerDetails.customerName && customerDetails.customerEmail && customerDetails.customerPhone

  const canProceedToStep = (step: number) => {
    switch (step) {
      case 1: return true
      case 2: return isStep1Complete
      case 3: return isStep2Complete
      case 4: return isStep3Complete
      default: return false
    }
  }

  const getStepStatus = (step: number) => {
    if (currentStep === step) return 'current'
    if (canProceedToStep(step + 1)) return 'completed'
    return 'pending'
  }

  const nextStep = () => {
    if (currentStep < 4 && canProceedToStep(currentStep + 1)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToStep = (step: number) => {
    if (canProceedToStep(step)) {
      setCurrentStep(step)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <LocationStep />
      case 2:
        return <DateTimeStep />
      case 3:
        return <CustomerDetailsStep />
      case 4:
        return <PaymentStep />
      default:
        return <LocationStep />
    }
  }

  const steps = [
    { number: 1, title: 'Location', description: 'Select location & venue' },
    { number: 2, title: 'Time', description: 'Pick date & time slot' },
    { number: 3, title: 'Details', description: 'Enter your information' },
    { number: 4, title: 'Payment', description: 'Complete booking' }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Your Court</h1>
        <p className="text-gray-600">
          Complete the steps below to book your pickleball court
        </p>
      </div>

      {/* Step Progress Indicator */}
      <div className="flex items-center justify-center">
        <div className="flex items-center space-x-2 md:space-x-4 overflow-x-auto pb-2">
          {steps.map((step, index) => {
            const status = getStepStatus(step.number)
            
            return (
              <div key={step.number} className="flex items-center">
                <button
                  onClick={() => goToStep(step.number)}
                  disabled={!canProceedToStep(step.number)}
                  className={`flex items-center space-x-2 p-2 rounded-lg transition-all ${
                    status === 'current'
                      ? 'bg-primary-100 text-primary-700'
                      : status === 'completed'
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'text-gray-400 cursor-not-allowed'
                  } ${canProceedToStep(step.number) ? 'cursor-pointer' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    status === 'current'
                      ? 'bg-primary-600 text-white'
                      : status === 'completed'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {status === 'completed' ? '✓' : step.number}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-sm font-medium">{step.title}</div>
                    <div className="text-xs opacity-75">{step.description}</div>
                  </div>
                </button>
                
                {index < steps.length - 1 && (
                  <div className={`w-8 h-px mx-2 ${
                    status === 'completed' ? 'bg-green-300' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="card">
        <div className="card-content">
          {renderStepContent()}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`btn btn-md flex items-center ${
            currentStep === 1
              ? 'btn-ghost cursor-not-allowed opacity-50'
              : 'btn-outline'
          }`}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Previous
        </button>

        {currentStep < 4 && (
          <button
            onClick={nextStep}
            disabled={!canProceedToStep(currentStep + 1)}
            className={`btn btn-md flex items-center ${
              canProceedToStep(currentStep + 1)
                ? 'btn-primary'
                : 'btn-ghost cursor-not-allowed opacity-50'
            }`}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        )}
      </div>
    </div>
  )
} 