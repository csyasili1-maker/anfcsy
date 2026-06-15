import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.story-image-v2', { opacity: 0, x: -20 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.fromTo('.story-text-v2', { opacity: 0, x: 20 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="story" className="section-padding bg-white border-t border-brand-border">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
          <div className="story-image-v2 lg:w-1/2 w-full">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  alt="Andhra's Native Flavours - traditional pickle preparation"
                  title="Andhra's Native Flavours - Our Story of Tradition"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                  src="https://readdy.ai/api/search-image?query=close%20up%20of%20experienced%20Indian%20hands%20carefully%20arranging%20fresh%20spices%20and%20herbs%20in%20a%20traditional%20stone%20mortar%20on%20white%20marble%20surface%20natural%20daylight%20clean%20editorial%20photography%20warm%20authentic%20feeling%20artistic%20composition%20cultural%20heritage&width=400&height=500&seq=v6story1&orientation=portrait"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 bg-white rounded-xl border border-brand-border p-5">
                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-primary">15+</p>
                  <p className="text-xs text-brand-textMuted mt-1">Years of Pickle<br />Making Tradition</p>
                </div>
              </div>
            </div>
          </div>

          <div className="story-text-v2 lg:w-1/2 w-full">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-4">
              Our Story
            </span>
            <h2 className="text-display-sm md:text-display-md font-bold text-brand-text leading-tight">
              Building a Business,
              <span className="text-brand-primary"> Consciously</span>
            </h2>
            <div className="mt-6 space-y-4 text-brand-textSecondary leading-relaxed">
              <p>
                What started as a family kitchen tradition in Pragathi Nagar, Hyderabad, has grown into a mission — bringing the bold, authentic flavours of Andhra Pradesh to homes across India.
              </p>
              <p>
                At Andhra&apos;s Native Flavours, we prepare our pickles the way our grandmothers did — in small batches, by hand. Sun-dried spices, farm-fresh produce, pure cold-pressed oils. No machines. No shortcuts. No artificial anything.
              </p>
              <p>
                Non-vegetarian pickles are crafted fresh only when you order — because we believe great food should never sit on a shelf waiting.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <p className="text-2xl font-bold text-brand-text">50,000+</p>
                <p className="text-xs text-brand-textMuted mt-0.5">Jars Sold</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-text">4.9/5</p>
                <p className="text-xs text-brand-textMuted mt-0.5">Average Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-text">21 Days</p>
                <p className="text-xs text-brand-textMuted mt-0.5">Maturation Time</p>
              </div>
            </div>
            <a
              href="https://wa.me/916303006765"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-primaryDark transition-all duration-300"
            >
              Read Our Full Story
              <i className="ri-arrow-right-line" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}