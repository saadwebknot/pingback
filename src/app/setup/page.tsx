"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CARRIERS,
  CarrierCode,
  generateForwardingCode,
  generateTelLink,
} from "@/lib/carriers";

export default function SetupPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [carrier, setCarrier] = useState<CarrierCode | "">("");
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState(1);

  // Demo forwarding number - in production, this would be assigned per business
  const FORWARDING_NUMBER = process.env.NEXT_PUBLIC_FORWARDING_NUMBER || "1234567890";

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  const noAnswerCode = carrier
    ? generateForwardingCode(carrier, FORWARDING_NUMBER, "noAnswer")
    : "";
  const busyCode = carrier
    ? generateForwardingCode(carrier, FORWARDING_NUMBER, "busy")
    : "";
  const cancelCode = carrier
    ? generateForwardingCode(carrier, "noAnswer", "cancel")
    : "";

  const handleCopy = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-white">
            Ping<span className="text-emerald-400">Back</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mt-6">
            Set Up Call Forwarding
          </h1>
          <p className="text-slate-400 mt-2">
            One-time setup, takes less than 2 minutes
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((s, i) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= s ? "bg-emerald-500" : "bg-slate-600"
                } text-white font-medium`}
              >
                {step > s ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  s
                )}
              </div>
              {i < 2 && (
                <div
                  className={`w-12 md:w-20 h-1 ${
                    step > s ? "bg-emerald-500" : "bg-slate-600"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-slate-800 rounded-xl p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">
                  Select Your Carrier
                </h2>
                <p className="text-slate-400 text-sm">
                  We need this to generate the correct forwarding code for your
                  phone.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {Object.values(CARRIERS).map((c) => (
                  <button
                    key={c.code}
                    onClick={() => setCarrier(c.code)}
                    className={`p-4 rounded-lg border-2 transition text-left ${
                      carrier === c.code
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-slate-600 hover:border-slate-500"
                    }`}
                  >
                    <span className="text-white font-medium">{c.name}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!carrier}
                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 rounded-lg transition font-medium"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && carrier && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">
                  Enable Call Forwarding
                </h2>
                <p className="text-slate-400 text-sm">
                  {CARRIERS[carrier].instructions}
                </p>
              </div>

              {/* Forward on No Answer */}
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-300 text-sm font-medium">
                    Forward when you don&apos;t answer:
                  </span>
                </div>
                <div className="flex gap-2">
                  <code className="flex-1 bg-slate-900 px-4 py-3 rounded-lg text-emerald-400 font-mono text-lg">
                    {noAnswerCode}
                  </code>
                  <button
                    onClick={() => handleCopy(noAnswerCode)}
                    className="px-4 py-3 bg-slate-600 hover:bg-slate-500 rounded-lg transition"
                    title="Copy code"
                  >
                    {copied ? (
                      <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    )}
                  </button>
                </div>
                <a
                  href={generateTelLink(noAnswerCode)}
                  className="mt-3 flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg transition font-medium"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Tap to Dial & Enable
                </a>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  This will open your phone dialer. Just press the call button.
                </p>
              </div>

              {/* Forward on Busy */}
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-300 text-sm font-medium">
                    Forward when you&apos;re on another call:
                  </span>
                </div>
                <div className="flex gap-2">
                  <code className="flex-1 bg-slate-900 px-4 py-3 rounded-lg text-emerald-400 font-mono text-lg">
                    {busyCode}
                  </code>
                  <button
                    onClick={() => handleCopy(busyCode)}
                    className="px-4 py-3 bg-slate-600 hover:bg-slate-500 rounded-lg transition"
                    title="Copy code"
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
                <a
                  href={generateTelLink(busyCode)}
                  className="mt-3 flex items-center justify-center gap-2 w-full bg-slate-600 hover:bg-slate-500 text-white py-3 rounded-lg transition font-medium"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Tap to Dial & Enable
                </a>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-slate-600 hover:bg-slate-500 text-white py-3 rounded-lg transition"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg transition font-medium"
                >
                  I&apos;ve Enabled Both
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white mb-2">
                  You&apos;re All Set!
                </h2>
                <p className="text-slate-400">
                  Call forwarding is now enabled. When you miss a call, we&apos;ll
                  automatically send them a WhatsApp message.
                </p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 text-left">
                <h3 className="text-white font-medium mb-2">
                  Let&apos;s test it:
                </h3>
                <ol className="text-slate-300 text-sm space-y-2 list-decimal list-inside">
                  <li>Call your business number from another phone</li>
                  <li>Don&apos;t answer the call</li>
                  <li>
                    The caller should receive a WhatsApp message within 5
                    seconds
                  </li>
                </ol>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 text-left">
                <p className="text-amber-400 text-sm">
                  <strong>Note:</strong> To disable forwarding later, dial{" "}
                  <code className="bg-slate-900 px-2 py-1 rounded">
                    {cancelCode}
                  </code>
                </p>
              </div>

              <Link
                href="/dashboard"
                className="inline-block w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg transition font-medium"
              >
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            Need help?{" "}
            <a href="#" className="text-emerald-400 hover:underline">
              Watch the setup video
            </a>{" "}
            or{" "}
            <a href="#" className="text-emerald-400 hover:underline">
              contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
