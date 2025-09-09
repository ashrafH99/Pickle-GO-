# 📱 WhatsApp Notifications Setup Guide

Your Pickleball GO application now includes **WhatsApp notifications** for booking confirmations! Here's how to set it up:

## 🎯 What You Get

When a customer makes a booking, they will automatically receive:

### ✅ **Booking Confirmation WhatsApp Message:**
```
🏓 *Pickleball GO - Booking Confirmed!*

✅ *Booking Details:*
👤 Customer: John Doe
📍 Location: KLCC Sports Complex
🏢 Venue: Premier Indoor Courts
🎾 Court: Court 1
📅 Date: 10/08/2024
⏰ Time: 19:00 - 20:00
💰 Amount: RM 35.00

🔍 *Confirmation Code:* ABC123XYZ

📋 *Important Notes:*
• Please arrive 15 minutes before your booking time
• Bring your own rackets and balls (or rent at venue)
• Wear proper sports attire and non-marking shoes
• Present this confirmation code at the venue

❓ Need help? Contact us at +603-XXXX-XXXX

Thank you for choosing Pickleball GO! 🚀
```

### 📱 **Additional Features:**
- **QR Code**: Generated for each booking
- **Cancellation notifications**: Automatic WhatsApp when booking is cancelled
- **Reminder notifications**: 1-hour before booking (optional)
- **Malaysian phone number formatting**: Supports all local formats

---

## 🔧 Setup Instructions

### Step 1: Create Twilio Account
1. Go to [Twilio Console](https://console.twilio.com/)
2. Sign up for a free account
3. Get your **Account SID** and **Auth Token**

### Step 2: Enable WhatsApp Sandbox (Free Testing)
1. In Twilio Console, go to **Messaging** → **Try it out** → **Send a WhatsApp message**
2. Follow the instructions to join the WhatsApp Sandbox
3. Note down your **WhatsApp Sandbox number** (usually `+14155238886`)

### Step 3: Configure Environment Variables
Update your `backend/.env` file:

```env
# WhatsApp Integration (Twilio)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_FROM=+14155238886
```

### Step 4: Test the Integration
1. Start your backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Make a test booking through your frontend at http://localhost:3000

3. Check the console logs for WhatsApp notification status

---

## 📋 API Endpoints

### Create Booking (with WhatsApp notification)
```http
POST /api/bookings
Content-Type: application/json

{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+60123456789",
  "courtId": "court-id-here",
  "date": "2024-08-10",
  "startTime": "19:00",
  "endTime": "20:00",
  "totalAmount": 35.00
}
```

### Get Booking by Confirmation Code
```http
GET /api/bookings/confirm/ABC123XYZ
```

### Cancel Booking (with WhatsApp notification)
```http
DELETE /api/bookings/{booking-id}
```

---

## 🇲🇾 Malaysian Phone Number Support

The system automatically handles Malaysian phone numbers:

| Input Format | Converted To |
|-------------|-------------|
| `0123456789` | `+60123456789` |
| `60123456789` | `+60123456789` |
| `123456789` | `+60123456789` |
| `+60123456789` | `+60123456789` |

---

## 🔍 Testing Without Twilio

If you don't set up Twilio credentials, the system will:
- ✅ Still create bookings successfully
- ✅ Generate QR codes
- ⚠️ Skip WhatsApp notifications (logs a message)
- ✅ Continue working normally

---

## 🚀 Production Setup

For production use:

1. **Upgrade Twilio Account**: Move from sandbox to production
2. **WhatsApp Business API**: Apply for WhatsApp Business API access
3. **Custom WhatsApp Number**: Get your own business WhatsApp number
4. **Template Messages**: Create approved message templates

---

## 🛠️ Customization

### Modify WhatsApp Message Template
Edit `backend/src/services/whatsappService.ts`:

```typescript
private generateBookingMessage(booking: BookingDetails): string {
  // Customize your message here
  return `Your custom message template`;
}
```

### Add More Notification Types
- Booking reminders (1 hour before)
- Payment confirmations
- Court change notifications
- Weather alerts

---

## 📱 Customer Experience

1. **Book a court** on your website
2. **Instantly receive** WhatsApp confirmation
3. **Show QR code** at venue for quick check-in
4. **Get notifications** for any changes

## 🎉 You're Ready!

Your Pickleball GO platform now has **professional WhatsApp notifications**! Customers will love the instant confirmations and seamless experience.

**Need help?** Check the console logs or contact support.

