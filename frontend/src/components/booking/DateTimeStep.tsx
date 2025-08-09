import { useState, useEffect } from 'react'
import { Calendar, Clock } from 'lucide-react'
import { format, addDays, startOfToday, isSameDay } from 'date-fns'
import { useBookingStore } from '@/store/bookingStore'
import { TimeSlot } from '@/types'

export default function DateTimeStep() {
  const {
    selectedVenue,
    selectedDate,
    selectedTimeSlot,
    availability,
    isLoading,
    setSelectedDate,
    setSelectedTimeSlot,
    loadAvailability
  } = useBookingStore()

  const [availableDates, setAvailableDates] = useState<Date[]>([])

  useEffect(() => {
    // Generate next 14 days as available dates
    const today = startOfToday()
    const dates = []
    for (let i = 0; i < 14; i++) {
      dates.push(addDays(today, i))
    }
    setAvailableDates(dates)
  }, [])

  useEffect(() => {
    if (selectedVenue && selectedDate) {
      loadAvailability(selectedVenue.id, selectedDate)
    }
  }, [selectedVenue, selectedDate, loadAvailability])

  const handleDateSelect = (date: Date) => {
    const dateString = format(date, 'yyyy-MM-dd')
    setSelectedDate(dateString)
    setSelectedTimeSlot(null)
  }

  const handleTimeSlotSelect = (timeSlot: TimeSlot) => {
    if (timeSlot.isAvailable) {
      setSelectedTimeSlot(timeSlot)
    }
  }

  const getTimeSlotStyle = (timeSlot: TimeSlot) => {
    if (!timeSlot.isAvailable) {
      return 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
    }
    if (timeSlot.isBooked) {
      return 'bg-red-50 border-red-200 text-red-700 cursor-not-allowed'
    }
    if (selectedTimeSlot?.id === timeSlot.id) {
      return 'bg-primary-500 border-primary-600 text-white ring-2 ring-primary-200'
    }
    return 'bg-green-50 border-green-200 text-green-800 hover:bg-green-100 cursor-pointer'
  }

  if (!selectedVenue) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Please select a venue first</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Date Selection */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Step 3: Select Date
        </h2>
        
        <div className="grid grid-cols-7 gap-2">
          {availableDates.map((date, index) => {
            const isSelected = selectedDate === format(date, 'yyyy-MM-dd')
            const isToday = isSameDay(date, startOfToday())
            
            return (
              <button
                key={index}
                onClick={() => handleDateSelect(date)}
                className={`p-3 rounded-lg border text-center transition-all ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-xs text-gray-500 mb-1">
                  {format(date, 'EEE')}
                </div>
                <div className={`text-lg font-medium ${
                  isSelected ? 'text-primary-600' : 'text-gray-900'
                }`}>
                  {format(date, 'd')}
                </div>
                <div className="text-xs text-gray-500">
                  {format(date, 'MMM')}
                </div>
                {isToday && (
                  <div className="text-xs text-primary-600 font-medium mt-1">
                    Today
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Time Slot Selection */}
      {selectedDate && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Step 4: Select Time Slot
          </h2>

          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="loading"></div>
            </div>
          ) : availability?.courts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No courts available for this date</p>
            </div>
          ) : (
            <div className="space-y-6">
              {availability?.courts.map((court) => (
                <div key={court.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-gray-900">{court.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      court.type === 'VVIP' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {court.type}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {court.timeSlots.map((timeSlot) => (
                      <button
                        key={timeSlot.id}
                        onClick={() => handleTimeSlotSelect(timeSlot)}
                        disabled={!timeSlot.isAvailable}
                        className={`p-3 rounded-lg border transition-all ${getTimeSlotStyle(timeSlot)}`}
                      >
                        <div className="text-sm font-medium">
                          {format(new Date(`2000-01-01T${timeSlot.startTime}`), 'h:mm a')}
                        </div>
                        <div className="text-xs opacity-75">
                          {format(new Date(`2000-01-01T${timeSlot.endTime}`), 'h:mm a')}
                        </div>
                                                 <div className="flex items-center justify-center mt-1">
                           <span className="text-xs font-medium">RM {timeSlot.price}</span>
                         </div>
                        {timeSlot.isBooked && (
                          <div className="text-xs mt-1">Booked</div>
                        )}
                        {timeSlot.isBlocked && (
                          <div className="text-xs mt-1">Blocked</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Selected Time Slot Summary */}
          {selectedTimeSlot && (
            <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <h3 className="font-medium text-primary-900 mb-2">Selected Time Slot</h3>
              <div className="text-sm text-primary-700">
                <p><strong>Court:</strong> {selectedTimeSlot.courtName}</p>
                <p><strong>Time:</strong> {format(new Date(`2000-01-01T${selectedTimeSlot.startTime}`), 'h:mm a')} - {format(new Date(`2000-01-01T${selectedTimeSlot.endTime}`), 'h:mm a')}</p>
                                 <p><strong>Price:</strong> RM {selectedTimeSlot.price}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
} 