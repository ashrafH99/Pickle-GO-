import twilio from 'twilio';
import { format } from 'date-fns';

interface BookingDetails {
  customerName: string;
  customerPhone: string;
  courtName: string;
  locationName: string;
  venueName: string;
  date: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  confirmationCode: string;
}

class WhatsAppService {
  private client: twilio.Twilio | null = null;
  private isEnabled: boolean;

  constructor() {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    
    // Check if credentials are properly configured (not placeholder values)
    this.isEnabled = !!(
      accountSid && 
      authToken && 
      accountSid.startsWith('AC') && 
      accountSid !== 'your_twilio_account_sid' &&
      authToken !== 'your_twilio_auth_token'
    );
    
    if (this.isEnabled && accountSid && authToken) {
      try {
        this.client = twilio(accountSid, authToken);
        console.log('✅ WhatsApp service initialized successfully');
      } catch (error) {
        console.log('⚠️ WhatsApp service disabled due to invalid credentials');
        this.isEnabled = false;
      }
    } else {
      console.log('⚠️ WhatsApp service disabled - credentials not configured');
    }
  }

  async sendBookingConfirmation(booking: BookingDetails): Promise<boolean> {
    if (!this.isEnabled || !this.client) {
      console.log('WhatsApp service not configured. Skipping notification.');
      return false;
    }

    try {
      const message = this.generateBookingMessage(booking);
      const whatsappNumber = this.formatPhoneNumber(booking.customerPhone);

      const result = await this.client.messages.create({
        from: `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`,
        to: `whatsapp:${whatsappNumber}`,
        body: message
      });

      console.log(`✅ WhatsApp booking confirmation sent: ${result.sid}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to send WhatsApp notification:', error);
      return false;
    }
  }

  private generateBookingMessage(booking: BookingDetails): string {
    const formattedDate = format(new Date(booking.date), 'dd/MM/yyyy');
    const formattedTime = `${booking.startTime} - ${booking.endTime}`;
    
    return `🏓 *Pickleball GO - Booking Confirmed!*

✅ *Booking Details:*
👤 Customer: ${booking.customerName}
📍 Location: ${booking.locationName}
🏢 Venue: ${booking.venueName}
🎾 Court: ${booking.courtName}
📅 Date: ${formattedDate}
⏰ Time: ${formattedTime}
💰 Amount: RM ${booking.totalAmount.toFixed(2)}

🔍 *Confirmation Code:* ${booking.confirmationCode}

📋 *Important Notes:*
• Please arrive 15 minutes before your booking time
• Bring your own rackets and balls (or rent at venue)
• Wear proper sports attire and non-marking shoes
• Present this confirmation code at the venue

❓ Need help? Contact us at +603-XXXX-XXXX

Thank you for choosing Pickleball GO! 🚀`;
  }

  private formatPhoneNumber(phone: string): string {
    // Remove all non-digit characters
    let cleaned = phone.replace(/\D/g, '');
    
    // If it starts with 60 (Malaysia country code), use as is
    if (cleaned.startsWith('60')) {
      return `+${cleaned}`;
    }
    
    // If it starts with 1 (local Malaysian number), add country code
    if (cleaned.startsWith('1') && cleaned.length === 10) {
      return `+6${cleaned}`;
    }
    
    // If it starts with 0 (local format), replace with country code
    if (cleaned.startsWith('0')) {
      return `+6${cleaned}`;
    }
    
    // Default: assume it's Malaysian and add country code
    return `+60${cleaned}`;
  }

  async sendBookingCancellation(booking: BookingDetails): Promise<boolean> {
    if (!this.isEnabled || !this.client) {
      console.log('WhatsApp service not configured. Skipping notification.');
      return false;
    }

    try {
      const message = `🏓 *Pickleball GO - Booking Cancelled*

❌ Your booking has been cancelled:

🔍 Confirmation Code: ${booking.confirmationCode}
📅 Date: ${format(new Date(booking.date), 'dd/MM/yyyy')}
⏰ Time: ${booking.startTime} - ${booking.endTime}
🎾 Court: ${booking.courtName}
📍 Location: ${booking.locationName}

💰 Refund will be processed within 3-5 business days.

❓ Questions? Contact us at +603-XXXX-XXXX`;

      const whatsappNumber = this.formatPhoneNumber(booking.customerPhone);

      const result = await this.client.messages.create({
        from: `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`,
        to: `whatsapp:${whatsappNumber}`,
        body: message
      });

      console.log(`✅ WhatsApp cancellation notification sent: ${result.sid}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to send WhatsApp cancellation:', error);
      return false;
    }
  }

  async sendBookingReminder(booking: BookingDetails): Promise<boolean> {
    if (!this.isEnabled || !this.client) {
      return false;
    }

    try {
      const message = `🏓 *Pickleball GO - Booking Reminder*

⏰ Your booking is coming up in 1 hour!

🔍 Confirmation Code: ${booking.confirmationCode}
📅 Today: ${format(new Date(booking.date), 'dd/MM/yyyy')}
⏰ Time: ${booking.startTime} - ${booking.endTime}
🎾 Court: ${booking.courtName}
📍 Location: ${booking.locationName}

📋 Remember to:
• Arrive 15 minutes early
• Bring proper sports attire
• Present your confirmation code

See you on the court! 🎾`;

      const whatsappNumber = this.formatPhoneNumber(booking.customerPhone);

      const result = await this.client.messages.create({
        from: `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`,
        to: `whatsapp:${whatsappNumber}`,
        body: message
      });

      console.log(`✅ WhatsApp reminder sent: ${result.sid}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to send WhatsApp reminder:', error);
      return false;
    }
  }
}

export const whatsappService = new WhatsAppService();

