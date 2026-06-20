# PingBack

Never lose a customer to a missed call again. PingBack automatically sends a WhatsApp message to callers when you miss their call.

## Features

- **Instant Response**: Automatically texts back missed calls within 5 seconds via WhatsApp
- **No App Required**: Uses carrier call forwarding - works on any phone (iOS & Android)
- **Simple Setup**: One-time carrier code dial, takes 2 minutes
- **Dashboard**: Track missed calls, message delivery status, and analytics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL (Neon recommended for free tier)
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **Auth**: NextAuth.js
- **Telephony**: Exotel / Twilio (for detecting forwarded calls)
- **Messaging**: WhatsApp Business API (via Gupshup or official Cloud API)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (get a free one at [Neon](https://neon.tech))
- Exotel or Twilio account
- WhatsApp Business API access (via Gupshup, Interakt, or official Cloud API)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/pingback.git
   cd pingback
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Fill in your credentials in `.env`:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - Exotel/Twilio credentials
   - WhatsApp API credentials

4. Set up the database:
   ```bash
   npx prisma migrate dev
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## How It Works

```
Customer calls business → Phone rings → No answer
                                              ↓
                              Call forwards to Exotel number
                                              ↓
                              Webhook triggers your server
                                              ↓
                              WhatsApp message sent to customer
                                              ↓
                              "Sorry we missed your call! We'll call back soon."
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```
DATABASE_URL=your-neon-db-url
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://your-domain.com
EXOTEL_SID=...
EXOTEL_API_KEY=...
EXOTEL_API_TOKEN=...
WHATSAPP_API_KEY=...
WHATSAPP_SOURCE_NUMBER=...
NEXT_PUBLIC_FORWARDING_NUMBER=your-exotel-number
```

## Webhook Configuration

### Exotel

Set your webhook URL in Exotel dashboard:
```
https://your-domain.com/api/webhook/exotel
```

### Twilio

Set your webhook URL in Twilio console:
```
https://your-domain.com/api/webhook/twilio
```

## License

MIT
