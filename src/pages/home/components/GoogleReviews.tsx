import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: 'Priya Sharma',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20headshot%20of%20a%20young%20Indian%20woman%20with%20warm%20genuine%20smile%20soft%20natural%20lighting%20on%20clean%20white%20background%20modern%20editorial%20style%20polished%20elegant&width=80&height=80&seq=v5ava1&orientation=squarish',
    time: '2 weeks ago',
    rating: 5,
    text: 'Absolutely love the Mango Pickle! The sesame oil base makes it so much lighter than traditional mustard oil pickles. No heaviness at all. My grandmother approves too!',
    product: 'Avakaya Pickle',
  },
  {
    name: 'Rahul Verma',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20headshot%20of%20a%20middle%20aged%20Indian%20man%20with%20friendly%20confident%20expression%20soft%20natural%20lighting%20on%20clean%20white%20background%20modern%20editorial%20style%20polished&width=80&height=80&seq=v5ava2&orientation=squarish',
    time: '1 month ago',
    rating: 5,
    text: 'The Tomato Pickle is simply outstanding. Rich, tangy, and the sesame oil gives it such a smooth finish. Already ordered my third jar. Packaging is leak-proof too!',
    product: 'Tomato Pickle',
  },
  {
    name: 'Ananya Reddy',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20headshot%20of%20a%20young%20South%20Indian%20woman%20with%20bright%20beautiful%20smile%20soft%20natural%20lighting%20on%20clean%20white%20background%20modern%20editorial%20style%20polished%20elegant&width=80&height=80&seq=v5ava3&orientation=squarish',
    time: '3 weeks ago',
    rating: 5,
    text: 'Finally a pickle brand that understands health! Pure sesame oil, no artificial preservatives, and the taste is absolutely authentic. The Gongura Pickle is my favorite.',
    product: 'Gongura Pickle',
  },
  {
    name: 'Vikram Patel',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20headshot%20of%20an%20Indian%20man%20in%20his%2030s%20with%20confident%20warm%20expression%20soft%20natural%20lighting%20on%20clean%20white%20background%20modern%20editorial%20style%20polished&width=80&height=80&seq=v5ava4&orientation=squarish',
    time: '2 months ago',
    rating: 4,
    text: 'Ordered the combo pack for Diwali gifting. Everyone loved it! The gift boxes are beautifully designed and the pickles taste just like home.',
    product: 'Combo Pack',
  },
  {
    name: 'Meera Krishnan',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20headshot%20of%20a%20graceful%20Indian%20woman%20in%20her%2040s%20with%20warm%20smile%20soft%20natural%20lighting%20on%20clean%20white%20background%20modern%20editorial%20style%20polished%20elegant&width=80&height=80&seq=v5ava7&orientation=squarish',
    time: '1 week ago',
    rating: 5,
    text: 'The Lemon Pickle is divine! Perfect balance of tang and spice. Love that they use sesame oil instead of mustard oil — much better for my digestion. Highly recommend!',
    product: 'Lemon Pickle',
  },
  {
    name: 'Arjun Nair',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20headshot%20of%20a%20young%20Indian%20man%20with%20bright%20confident%20expression%20soft%20natural%20lighting%20on%20clean%20white%20background%20modern%20editorial%20style%20polished&width=80&height=80&seq=v5ava8&orientation=squarish',
    time: '3 days ago',
    rating: 5,
    text: 'Best pickles I have ever tasted online. The 21-day maturation really shows in the depth of flavor. Family Combo pack has the perfect variety. Free shipping is a bonus!',
    product: 'Family Combo',
  },
];

export default function GoogleReviews() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.reviews-header-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
      });
      gsap.fromTo('.review-card-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06,
        scrollTrigger: { trigger: '.reviews-grid-v2', start: 'top 88%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white border-t border-brand-border">
      <div className="container-max">
        <div className="reviews-header-v2 text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-white rounded-lg border border-brand-border flex items-center justify-center">
              <span className="text-base font-bold">
                <span className="text-[#4285f4]">G</span>
                <span className="text-[#ea4335]">o</span>
                <span className="text-[#fbbc04]">o</span>
                <span className="text-[#4285f4]">g</span>
                <span className="text-[#34a853]">l</span>
                <span className="text-[#ea4335]">e</span>
              </span>
            </div>
            <span className="text-sm font-semibold text-brand-textMuted">Reviews</span>
          </div>
          <h2 className="text-display-sm md:text-display-md font-bold text-brand-text">
            Loved by Thousands
          </h2>
          <div className="mt-3 flex items-center justify-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i} className="ri-star-fill text-base text-[#fbbc04]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-brand-text">4.8 out of 5</span>
            <span className="text-sm text-brand-textMuted">Based on 1,247 reviews</span>
          </div>
        </div>

        <div className="reviews-grid-v2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="review-card-v2 bg-brand-surface rounded-2xl border border-brand-border p-5 card-hover"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  alt={review.name}
                  title={`${review.name} - Verified Purchase`}
                  className="w-10 h-10 rounded-full object-cover border border-brand-border"
                  loading="lazy"
                  decoding="async"
                  width={40}
                  height={40}
                  src={review.avatar}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-brand-text truncate">{review.name}</h4>
                    <i className="ri-verified-badge-fill text-brand-primary text-sm flex-shrink-0" title="Verified Purchase" />
                  </div>
                  <p className="text-xs text-brand-textMuted">{review.time}</p>
                </div>
              </div>
              <div className="mb-2.5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i
                      key={i}
                      className={`text-xs ${i < review.rating ? 'ri-star-fill text-[#fbbc04]' : 'ri-star-line text-brand-borderDark'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-brand-textSecondary leading-relaxed mb-3">
                "{review.text}"
              </p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white rounded-lg border border-brand-border">
                <i className="ri-shopping-bag-3-line text-xs text-brand-textMuted" />
                <span className="text-xs font-semibold text-brand-text">{review.product}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}