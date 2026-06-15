import { useState } from 'react';

export default function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
    })
      .then(() => {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 3000);
      })
      .catch(() => {
        setStatus('idle');
      });
  };

  return (
    <section className="section-padding bg-brand-surface border-t border-brand-border">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-2/5 w-full">
            <div className="relative rounded-2xl overflow-hidden aspect-square max-w-[400px] mx-auto lg:mx-0">
              <img
                alt="Andhra's Native Flavours premium pickle collection"
                title="Andhra's Native Flavours - Stay Connected"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
                src="https://readdy.ai/api/search-image?query=beautiful%20flat%20lay%20of%20fresh%20Indian%20spices%20red%20chilies%20mustard%20seeds%20turmeric%20fenugreek%20on%20white%20marble%20surface%20bright%20natural%20daylight%20clean%20editorial%20food%20photography%20artistic%20arrangement%20warm%20tones&width=400&height=400&seq=v6news1&orientation=squarish"
              />
            </div>
          </div>
          <div className="lg:w-3/5 w-full">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-3">
              Stay Connected
            </span>
            <h2 className="text-display-sm md:text-display-md font-bold text-brand-text leading-tight">
              Weekly Newsletter from
              <span className="text-brand-primary"> Andhra&apos;s</span>
            </h2>
            <p className="mt-4 text-brand-textSecondary leading-relaxed max-w-lg">
              Get exclusive recipes, early access to new flavours, seasonal offers, and stories straight from our kitchen. No spam, just pickle love.
            </p>
            <form
              data-readdy-form="true"
              action="https://readdy.ai/api/form/d8en4f0jl3r96eih9dm0"
              method="POST"
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl"
            >
              <input
                placeholder="Your name"
                name="name"
                className="flex-1 h-12 px-4 rounded-lg border border-brand-border bg-white text-sm text-brand-text placeholder:text-brand-textMuted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-200"
                required
              />
              <input
                placeholder="Your email address"
                name="email"
                type="email"
                className="flex-[2] h-12 px-4 rounded-lg border border-brand-border bg-white text-sm text-brand-text placeholder:text-brand-textMuted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-200"
                required
              />
              <button
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                className="h-12 px-6 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-primaryDark transition-all duration-300 whitespace-nowrap flex-shrink-0 disabled:opacity-70 cursor-pointer"
              >
                {status === 'submitting' ? 'Subscribing...' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
            {status === 'success' && (
              <p className="mt-4 text-sm text-brand-primary font-semibold">You&apos;re in! Welcome to the family.</p>
            )}
            <p className="mt-4 text-xs text-brand-textMuted">
              By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}