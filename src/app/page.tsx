import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold text-white">
            Ping<span className="text-emerald-400">Back</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-slate-300 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Never Lose a Customer to a{" "}
            <span className="text-emerald-400">Missed Call</span> Again
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Automatically text back every missed call on WhatsApp within
            seconds. Your customers stay engaged, and you never miss an
            opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8 py-4 rounded-lg transition font-medium"
            >
              Start Free Trial
            </Link>
            <a
              href="#how-it-works"
              className="border border-slate-500 text-white text-lg px-8 py-4 rounded-lg hover:bg-slate-700 transition"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-400">5 sec</div>
            <div className="text-slate-400 mt-2">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-400">85%</div>
            <div className="text-slate-400 mt-2">Customer Retention</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-400">2 min</div>
            <div className="text-slate-400 mt-2">Setup Time</div>
          </div>
        </div>
      </main>

      {/* How It Works */}
      <section id="how-it-works" className="bg-slate-800/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-slate-700/50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-400">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Sign Up & Set Forwarding
              </h3>
              <p className="text-slate-400">
                Create your account and enable call forwarding with a single tap
                — no app needed, works on any phone.
              </p>
            </div>
            <div className="bg-slate-700/50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-400">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                We Detect Missed Calls
              </h3>
              <p className="text-slate-400">
                When you miss a call, it forwards to our system. We instantly
                know who called and that you didn&apos;t pick up.
              </p>
            </div>
            <div className="bg-slate-700/50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-400">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Auto WhatsApp Message
              </h3>
              <p className="text-slate-400">
                Within 5 seconds, the caller gets a WhatsApp message: &quot;Sorry we
                missed your call! We&apos;ll get back to you shortly.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">
              Every Missed Call is a Lost Customer
            </h2>
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 mb-8">
              <p className="text-lg text-slate-300">
                You miss <span className="text-red-400 font-bold">10-15 calls</span> a week.
                Each missed call is worth{" "}
                <span className="text-red-400 font-bold">₹500-5,000</span> in potential revenue.
                That&apos;s{" "}
                <span className="text-red-400 font-bold">₹20,000-75,000/month</span> walking
                away to your competitors.
              </p>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
              <p className="text-lg text-slate-300">
                With PingBack, those callers get an instant response. They know
                you care, they wait for your callback, and they{" "}
                <span className="text-emerald-400 font-bold">
                  don&apos;t call your competitor
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-slate-800/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Simple Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-700/50 rounded-xl p-6 border border-slate-600">
              <h3 className="text-xl font-semibold text-white mb-2">Starter</h3>
              <div className="text-3xl font-bold text-white mb-4">
                ₹999<span className="text-lg text-slate-400">/mo</span>
              </div>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <CheckIcon /> Up to 100 responses/mo
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> WhatsApp messaging
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Basic dashboard
                </li>
              </ul>
              <Link
                href="/register"
                className="block text-center bg-slate-600 hover:bg-slate-500 text-white py-3 rounded-lg transition"
              >
                Get Started
              </Link>
            </div>
            <div className="bg-emerald-500/10 rounded-xl p-6 border-2 border-emerald-500 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-sm px-3 py-1 rounded-full">
                Popular
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Growth</h3>
              <div className="text-3xl font-bold text-white mb-4">
                ₹1,999<span className="text-lg text-slate-400">/mo</span>
              </div>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <CheckIcon /> Up to 500 responses/mo
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> WhatsApp messaging
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Analytics dashboard
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Custom message template
                </li>
              </ul>
              <Link
                href="/register"
                className="block text-center bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg transition"
              >
                Get Started
              </Link>
            </div>
            <div className="bg-slate-700/50 rounded-xl p-6 border border-slate-600">
              <h3 className="text-xl font-semibold text-white mb-2">
                Unlimited
              </h3>
              <div className="text-3xl font-bold text-white mb-4">
                ₹3,999<span className="text-lg text-slate-400">/mo</span>
              </div>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <CheckIcon /> Unlimited responses
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> WhatsApp messaging
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Full analytics
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Priority support
                </li>
              </ul>
              <Link
                href="/register"
                className="block text-center bg-slate-600 hover:bg-slate-500 text-white py-3 rounded-lg transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Stop Losing Customers?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Set up in 2 minutes. Start your free trial today.
          </p>
          <Link
            href="/register"
            className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8 py-4 rounded-lg transition font-medium"
          >
            Start Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8">
        <div className="container mx-auto px-4 text-center text-slate-400">
          <p>&copy; 2024 PingBack. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-emerald-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
