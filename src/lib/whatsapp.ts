interface SendMessageParams {
  to: string;
  message: string;
}

interface WhatsAppResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export async function sendWhatsAppMessage({
  to,
  message,
}: SendMessageParams): Promise<WhatsAppResponse> {
  const apiKey = process.env.WHATSAPP_API_KEY;
  const sourceNumber = process.env.WHATSAPP_SOURCE_NUMBER;

  if (!apiKey || !sourceNumber) {
    console.error("WhatsApp API credentials not configured");
    return { success: false, error: "WhatsApp API not configured" };
  }

  // Normalize phone number (remove spaces, add country code if missing)
  const normalizedTo = normalizePhoneNumber(to);

  try {
    // Using Gupshup WhatsApp API
    // For official WhatsApp Cloud API, the format would be different
    const response = await fetch(
      process.env.WHATSAPP_API_URL || "https://api.gupshup.io/wa/api/v1/msg",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          apikey: apiKey,
        },
        body: new URLSearchParams({
          channel: "whatsapp",
          source: sourceNumber,
          destination: normalizedTo,
          message: JSON.stringify({
            type: "text",
            text: message,
          }),
          "src.name": "PingBack", // Your WhatsApp Business name
        }),
      }
    );

    const data = await response.json();

    if (response.ok && data.messageId) {
      return { success: true, messageId: data.messageId };
    }

    return {
      success: false,
      error: data.message || "Failed to send message",
    };
  } catch (error) {
    console.error("WhatsApp API error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// Alternative: Official WhatsApp Cloud API
export async function sendWhatsAppMessageCloudAPI({
  to,
  message,
}: SendMessageParams): Promise<WhatsAppResponse> {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

  if (!phoneNumberId || !accessToken) {
    return { success: false, error: "WhatsApp Cloud API not configured" };
  }

  const normalizedTo = normalizePhoneNumber(to);

  try {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: normalizedTo,
          type: "text",
          text: { body: message },
        }),
      }
    );

    const data = await response.json();

    if (response.ok && data.messages?.[0]?.id) {
      return { success: true, messageId: data.messages[0].id };
    }

    return {
      success: false,
      error: data.error?.message || "Failed to send message",
    };
  } catch (error) {
    console.error("WhatsApp Cloud API error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

function normalizePhoneNumber(phone: string): string {
  // Remove all non-digit characters
  let normalized = phone.replace(/\D/g, "");

  // If it starts with 0, assume India and replace with 91
  if (normalized.startsWith("0")) {
    normalized = "91" + normalized.substring(1);
  }

  // If it's 10 digits (Indian number without country code), add 91
  if (normalized.length === 10) {
    normalized = "91" + normalized;
  }

  return normalized;
}

export function formatMessageTemplate(
  template: string,
  variables: Record<string, string>
): string {
  let message = template;
  for (const [key, value] of Object.entries(variables)) {
    message = message.replace(new RegExp(`{{${key}}}`, "g"), value);
  }
  return message;
}
