import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { whatsappService } from '../services/whatsappService';
import QRCode from 'qrcode';

const router = Router();

interface CreateBookingRequest {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  courtId: string;
  date: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
}

// Create a new booking
router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      courtId,
      date,
      startTime,
      endTime,
      totalAmount
    }: CreateBookingRequest = req.body;

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !courtId || !date || !startTime || !endTime || !totalAmount) {
      return res.status(400).json({
        success: false,
        error: { message: 'Missing required fields' }
      });
    }

    // Get court details for the booking
    const court = await prisma.court.findUnique({
      where: { id: courtId },
      include: {
        venue: {
          include: {
            location: true
          }
        }
      }
    });

    if (!court) {
      return res.status(404).json({
        success: false,
        error: { message: 'Court not found' }
      });
    }

    // Check for conflicting bookings
    const conflictingBooking = await prisma.booking.findFirst({
      where: {
        courtId,
        date: new Date(date),
        OR: [
          {
            AND: [
              { startTime: { lte: new Date(`${date}T${startTime}`) } },
              { endTime: { gt: new Date(`${date}T${startTime}`) } }
            ]
          },
          {
            AND: [
              { startTime: { lt: new Date(`${date}T${endTime}`) } },
              { endTime: { gte: new Date(`${date}T${endTime}`) } }
            ]
          }
        ],
        status: { in: ['PENDING', 'CONFIRMED'] }
      }
    });

    if (conflictingBooking) {
      return res.status(409).json({
        success: false,
        error: { message: 'Time slot is already booked' }
      });
    }

    // Create the booking
    const booking = await prisma.booking.create({
      data: {
        customerName,
        customerEmail,
        customerPhone,
        courtId,
        date: new Date(date),
        startTime: new Date(`${date}T${startTime}`),
        endTime: new Date(`${date}T${endTime}`),
        totalAmount,
        status: 'CONFIRMED'
      }
    });

    // Generate QR code for the booking
    const qrCodeData = JSON.stringify({
      bookingId: booking.id,
      confirmationCode: booking.confirmationCode,
      courtId,
      date,
      startTime,
      endTime
    });

    const qrCodeUrl = await QRCode.toDataURL(qrCodeData);

    // Update booking with QR code
    const updatedBooking = await prisma.booking.update({
      where: { id: booking.id },
      data: { qrCode: qrCodeUrl }
    });

    // Send WhatsApp notification
    const whatsappData = {
      customerName,
      customerPhone,
      courtName: court.name,
      locationName: court.venue.location.name,
      venueName: court.venue.name,
      date,
      startTime,
      endTime,
      totalAmount,
      confirmationCode: booking.confirmationCode
    };

    // Send WhatsApp notification (non-blocking)
    whatsappService.sendBookingConfirmation(whatsappData).catch(error => {
      console.error('WhatsApp notification failed:', error);
    });

    return res.status(201).json({
      success: true,
      data: {
        ...updatedBooking,
        court: {
          id: court.id,
          name: court.name,
          type: court.type,
          venue: {
            id: court.venue.id,
            name: court.venue.name,
            location: {
              id: court.venue.location.id,
              name: court.venue.location.name,
              address: court.venue.location.address
            }
          }
        }
      }
    });

  } catch (error) {
    console.error('Booking creation error:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

// Get booking by confirmation code
router.get('/confirm/:code', async (req: Request, res: Response) => {
  try {
    const { code } = req.params;

    const booking = await prisma.booking.findUnique({
      where: { confirmationCode: code } as any,
      include: {
        court: {
          include: {
            venue: {
              include: {
                location: true
              }
            }
          }
        }
      }
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: { message: 'Booking not found' }
      });
    }

    return res.json({
      success: true,
      data: booking
    });

  } catch (error) {
    console.error('Booking retrieval error:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

// Cancel booking
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({
      where: { id } as any,
      include: {
        court: {
          include: {
            venue: {
              include: {
                location: true
              }
            }
          }
        }
      }
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: { message: 'Booking not found' }
      });
    }

    // Update booking status to cancelled
    const cancelledBooking = await prisma.booking.update({
      where: { id } as any,
      data: { status: 'CANCELLED' }
    });

    // Send WhatsApp cancellation notification
    const whatsappData = {
      customerName: booking.customerName,
      customerPhone: booking.customerPhone,
      courtName: booking.court.name,
      locationName: booking.court.venue.location.name,
      venueName: booking.court.venue.name,
      date: booking.date?.toISOString().split('T')[0] || '',
      startTime: booking.startTime.toTimeString().substring(0, 5),
      endTime: booking.endTime.toTimeString().substring(0, 5),
      totalAmount: booking.totalAmount,
      confirmationCode: booking.confirmationCode
    };

    whatsappService.sendBookingCancellation(whatsappData).catch(error => {
      console.error('WhatsApp cancellation notification failed:', error);
    });

    return res.json({
      success: true,
      data: cancelledBooking
    });

  } catch (error) {
    console.error('Booking cancellation error:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

export default router; 