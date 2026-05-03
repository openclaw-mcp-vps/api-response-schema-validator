export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Validate API Responses<br />
          <span className="text-[#58a6ff]">Match Your Docs</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Continuously monitor API endpoints against OpenAPI specs. Get instant alerts when schema drift or breaking changes are detected — before your users do.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $11/mo
        </a>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#8b949e]">
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
            <span className="block text-white font-semibold mb-1">OpenAPI / Swagger</span>
            Paste your spec, we handle the rest
          </li>
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
            <span className="block text-white font-semibold mb-1">Drift Detection</span>
            Catch breaking changes automatically
          </li>
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
            <span className="block text-white font-semibold mb-1">Instant Alerts</span>
            Email &amp; webhook notifications
          </li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$11</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited API endpoints</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> OpenAPI 3.x &amp; Swagger 2.0 support</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Checks every 5 minutes</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Email &amp; webhook alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Schema diff reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> 30-day history</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">What is schema drift?</h3>
            <p className="text-[#8b949e] text-sm">Schema drift happens when a live API response no longer matches its documented spec — missing fields, changed types, or new required properties. We detect this automatically on every check.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Which spec formats are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support OpenAPI 3.x (JSON &amp; YAML) and Swagger 2.0. Simply paste your spec URL or upload the file and we'll parse and monitor it continuously.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How are alerts delivered?</h3>
            <p className="text-[#8b949e] text-sm">Alerts are sent via email and configurable webhooks (Slack, PagerDuty, or any HTTP endpoint) the moment a breaking change or schema mismatch is detected.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs">
        &copy; {new Date().getFullYear()} API Response Schema Validator. All rights reserved.
      </footer>
    </main>
  )
}
