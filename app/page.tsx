export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Payment Resilience
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stripe banned you?{' '}
          <span className="text-[#58a6ff]">Keep selling.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stripe Nuke Backup monitors your payment processor 24/7 and instantly switches to Paddle, LemonSqueezy, or PayPal the moment your account is suspended — zero manual work, minimal downtime.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Instant Failover — $99/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Setup in under 10 minutes.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Webhook Monitoring', desc: 'Detects suspension events from Stripe in real time via webhook listeners.' },
            { title: 'Auto Routing Switch', desc: 'Instantly redirects checkout traffic to your backup processor via DNS/API.' },
            { title: 'Multi-Processor Support', desc: 'Works with Paddle, LemonSqueezy, and PayPal as failover targets.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$99<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay online</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              '24/7 Stripe health monitoring',
              'Instant failover to backup processor',
              'Paddle, LemonSqueezy & PayPal support',
              'Webhook + health check alerts',
              'Email & Slack notifications',
              'Dashboard with failover history',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {[
            {
              q: 'How fast does the failover happen?',
              a: 'Failover is triggered within seconds of detecting a Stripe suspension event via webhook. Most customers experience less than 2 minutes of checkout downtime.',
            },
            {
              q: 'Do I need to set up multiple payment processors in advance?',
              a: 'Yes — you connect at least one backup processor (Paddle, LemonSqueezy, or PayPal) during onboarding. We handle the switching automatically when needed.',
            },
            {
              q: 'Will this work with my existing checkout flow?',
              a: 'Yes. We integrate via a lightweight routing layer that sits in front of your checkout. No major code changes required — setup takes under 10 minutes.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Stripe Nuke Backup. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}
