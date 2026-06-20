import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendWhatsAppMessage, formatMessageTemplate } from "@/lib/whatsapp";
import { CallStatus } from "@prisma/client";

// Twilio webhook for call status updates
// Documentation: https://www.twilio.com/docs/voice/twiml

interface TwilioWebhookPayload {
  CallSid: string;
  From: string; // Caller's number
  To: string; // Your Twilio number
  CallStatus: string; // "queued", "ringing", "in-progress", "completed", "busy", "failed", "no-answer", "canceled"
  Direction: string;
  ForwardedFrom?: string;
  CallerCity?: string;
  CallerState?: string;
  CallerCountry?: string;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const payload: Partial<TwilioWebhookPayload> = {};

    formData.forEach((value, key) => {
      payload[key as keyof TwilioWebhookPayload] = value as string;
    });

    console.log("Twilio webhook received:", payload);

    const { From, To, CallStatus: twilioStatus } = payload;

    if (!From || !To) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Map Twilio status to our CallStatus enum
    const callStatus = mapTwilioStatus(twilioStatus || "");

    // Only process missed/unanswered calls
    if (!["MISSED", "NO_ANSWER", "BUSY"].includes(callStatus)) {
      console.log("Call was answered or in progress, no action needed");
      return NextResponse.json({ message: "No action needed" });
    }

    // Find the business by their forwarding number
    const business = await prisma.business.findFirst({
      where: {
        forwardingNumber: To,
        isActive: true,
      },
    });

    if (!business) {
      console.log("No business found for forwarding number:", To);
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    // Create call log entry
    const callLog = await prisma.callLog.create({
      data: {
        businessId: business.id,
        callerNumber: From,
        callStatus: callStatus as CallStatus,
        callTime: new Date(),
      },
    });

    // Format and send WhatsApp message
    const message = formatMessageTemplate(business.messageTemplate, {
      businessName: business.name,
    });

    const whatsappResult = await sendWhatsAppMessage({
      to: From,
      message,
    });

    // Update call log with message status
    await prisma.callLog.update({
      where: { id: callLog.id },
      data: {
        messageSent: whatsappResult.success,
        messageSentAt: whatsappResult.success ? new Date() : null,
        messageStatus: whatsappResult.success ? "sent" : "failed",
        whatsappMessageId: whatsappResult.messageId,
      },
    });

    console.log(
      `Processed missed call from ${From} for ${business.name}. Message sent: ${whatsappResult.success}`
    );

    return NextResponse.json({
      success: true,
      messageSent: whatsappResult.success,
      callLogId: callLog.id,
    });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function mapTwilioStatus(status: string): string {
  const statusMap: Record<string, string> = {
    "no-answer": "NO_ANSWER",
    busy: "BUSY",
    failed: "MISSED",
    canceled: "MISSED",
    completed: "ANSWERED",
    "in-progress": "IN_PROGRESS",
  };
  return statusMap[status.toLowerCase()] || "MISSED";
}

export async function GET() {
  return NextResponse.json({ status: "Twilio webhook endpoint active" });
}
