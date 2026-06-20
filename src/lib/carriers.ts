export type CarrierCode = "JIO" | "AIRTEL" | "VI" | "BSNL" | "OTHER";

export interface CarrierConfig {
  name: string;
  code: CarrierCode;
  forwardOnNoAnswer: string; // USSD code pattern
  forwardOnBusy: string;
  cancelForwarding: string;
  instructions: string;
}

export const CARRIERS: Record<CarrierCode, CarrierConfig> = {
  JIO: {
    name: "Jio",
    code: "JIO",
    forwardOnNoAnswer: "*401*{{number}}#",
    forwardOnBusy: "*402*{{number}}#",
    cancelForwarding: "*403#",
    instructions: "Dial the code below to enable missed call forwarding",
  },
  AIRTEL: {
    name: "Airtel",
    code: "AIRTEL",
    forwardOnNoAnswer: "*61*{{number}}#",
    forwardOnBusy: "*67*{{number}}#",
    cancelForwarding: "##002#",
    instructions: "Dial the code below to enable missed call forwarding",
  },
  VI: {
    name: "Vi (Vodafone Idea)",
    code: "VI",
    forwardOnNoAnswer: "*61*{{number}}#",
    forwardOnBusy: "*67*{{number}}#",
    cancelForwarding: "##002#",
    instructions: "Dial the code below to enable missed call forwarding",
  },
  BSNL: {
    name: "BSNL",
    code: "BSNL",
    forwardOnNoAnswer: "*61*{{number}}#",
    forwardOnBusy: "*67*{{number}}#",
    cancelForwarding: "##002#",
    instructions: "Dial the code below to enable missed call forwarding",
  },
  OTHER: {
    name: "Other",
    code: "OTHER",
    forwardOnNoAnswer: "*61*{{number}}#",
    forwardOnBusy: "*67*{{number}}#",
    cancelForwarding: "##002#",
    instructions:
      "These are standard codes that work with most carriers. If they don't work, check with your carrier for call forwarding codes.",
  },
};

export function generateForwardingCode(
  carrier: CarrierCode,
  forwardingNumber: string,
  type: "noAnswer" | "busy" | "cancel" = "noAnswer"
): string {
  const config = CARRIERS[carrier];
  const pattern =
    type === "noAnswer"
      ? config.forwardOnNoAnswer
      : type === "busy"
      ? config.forwardOnBusy
      : config.cancelForwarding;

  return pattern.replace("{{number}}", forwardingNumber);
}

export function generateTelLink(code: string): string {
  // URL encode the # symbol for tel: links
  return `tel:${code.replace(/#/g, "%23")}`;
}
