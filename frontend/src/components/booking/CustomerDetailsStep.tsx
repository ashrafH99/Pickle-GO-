import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, Mail, Phone } from 'lucide-react'
import { useBookingStore } from '@/store/bookingStore'

const customerSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().email('Please enter a valid email address'),
  customerPhone: z.string().min(10, 'Please enter a valid phone number'),
})

type CustomerFormData = z.infer<typeof customerSchema>

export default function CustomerDetailsStep() {
  const { customerDetails, setCustomerDetails } = useBookingStore()
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      customerName: customerDetails.customerName || '',
      customerEmail: customerDetails.customerEmail || '',
      customerPhone: customerDetails.customerPhone || '',
    },
    mode: 'onChange'
  })

  const watchedValues = watch()

  const onSubmit = (data: CustomerFormData) => {
    setCustomerDetails(data)
    setIsSubmitted(true)
  }

  // Update store in real-time as user types
  const handleInputChange = (field: keyof CustomerFormData, value: string) => {
    setCustomerDetails({ [field]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <User className="w-5 h-5 mr-2" />
          Step 5: Your Details
        </h2>
        <p className="text-gray-600">
          Please provide your contact information to complete the booking.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Full Name */}
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register('customerName')}
              type="text"
              id="customerName"
              placeholder="Enter your full name"
              onChange={(e) => handleInputChange('customerName', e.target.value)}
              className={`input pl-10 ${
                errors.customerName ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''
              }`}
            />
          </div>
          {errors.customerName && (
            <p className="mt-1 text-sm text-red-600">{errors.customerName.message}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register('customerEmail')}
              type="email"
              id="customerEmail"
              placeholder="Enter your email address"
              onChange={(e) => handleInputChange('customerEmail', e.target.value)}
              className={`input pl-10 ${
                errors.customerEmail ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''
              }`}
            />
          </div>
          {errors.customerEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.customerEmail.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="customerPhone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register('customerPhone')}
              type="tel"
              id="customerPhone"
              placeholder="Enter your phone number"
              onChange={(e) => handleInputChange('customerPhone', e.target.value)}
              className={`input pl-10 ${
                errors.customerPhone ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''
              }`}
            />
          </div>
          {errors.customerPhone && (
            <p className="mt-1 text-sm text-red-600">{errors.customerPhone.message}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            We'll use this to send you booking confirmations and updates.
          </p>
        </div>

        {/* Form Status */}
        {isValid && watchedValues.customerName && watchedValues.customerEmail && watchedValues.customerPhone && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <User className="h-5 w-5 text-green-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">
                  Details look good! You can proceed to payment.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full btn btn-lg ${
              isValid 
                ? 'btn-primary' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isSubmitted ? 'Details Saved ✓' : 'Save Details & Continue'}
          </button>
        </div>
      </form>

      {/* Privacy Notice */}
      <div className="text-xs text-gray-500 space-y-2">
        <p>
          <strong>Privacy Notice:</strong> Your information is securely stored and will only be used for booking confirmations and essential communications.
        </p>
        <p>
          By providing your details, you agree to receive booking confirmations via email and SMS.
        </p>
      </div>
    </div>
  )
} 