import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendWhatsAppMessage, formatMessageTemplate } from "@/lib/whatsapp";
import { CallStatus } from "@prisma/client";

// Exotel sends webhooks for call status updates
// Documentation: https://developer.exotel.com/api/

interface ExotelWebhookPayload {
  CallSid: string;
  CallFrom: string; // Caller's number
  CallTo: string; // Your Exotel number (forwarding number)
  CallType: string;
  CallStatus: string; // "completed", "no-answer", "busy", "failed"
  Direction: string;
  StartTime: string;
  EndTime: string;
  Duration: string;
  RecordingUrl?: string;
  // Custom parameters you can set when configuring the ExoApp
  CustomField?: string;
}

export async function POST(request: NextRequest) {
  try {
    // Exotel sends data as form-urlencoded
    const formData = await request.formData();
    const payload: Partial<ExotelWebhookPayload> = {};

    formData.forEach((value, key) => {
      payload[key as keyof ExotelWebhookPayload] = value as string;
    });

    console.log("Exotel webhook received:", payload);

    const { CallFrom, CallTo, CallStatus: exotelStatus } = payload;

    if (!CallFrom || !CallTo) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Map Exotel status to our CallStatus enum
    const callStatus = mapExotelStatus(exotelStatus || "");

    // Only process missed/unanswered calls
    if (!["MISSED", "NO_ANSWER", "BUSY"].includes(callStatus)) {
      console.log("Call was answered, no action needed");
      return NextResponse.json({ message: "Call answered, no action" });
    }

    // Find the business by their forwarding number
    const business = await prisma.business.findFirst({
      where: {
        forwardingNumber: CallTo,
        isActive: true,
      },
    });

    if (!business) {
      console.log("No business found for forwarding number:", CallTo);
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    // Create call log entry
    const callLog = await prisma.callLog.create({
      data: {
        businessId: business.id,
        callerNumber: CallFrom,
        callStatus: callStatus as CallStatus,
        callTime: new Date(),
      },
    });

    // Format and send WhatsApp message
    const message = formatMessageTemplate(business.messageTemplate, {
      businessName: business.name,
    });

    const whatsappResult = await sendWhatsAppMessage({
      to: CallFrom,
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
      `Processed missed call from ${CallFrom} for ${business.name}. Message sent: ${whatsappResult.success}`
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

function mapExotelStatus(status: string): string {
  const statusMap: Record<string, string> = {
    "no-answer": "NO_ANSWER",
    busy: "BUSY",
    failed: "MISSED",
    canceled: "MISSED",
    completed: "ANSWERED",
  };
  return statusMap[status.toLowerCase()] || "MISSED";
}

// Exotel might send GET requests for verification
export async function GET() {
  return NextResponse.json({ status: "Webhook endpoint active" });
}
