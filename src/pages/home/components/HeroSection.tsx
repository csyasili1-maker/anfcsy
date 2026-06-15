import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section) return;

    // Ensure video plays
    if (video) {
      video.play().catch(() => {
        // Autoplay blocked, will try on user interaction
      });
    }

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-badge-v3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 });
      gsap.fromTo('.hero-heading-v3', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.5 });
      gsap.fromTo('.hero-sub-v3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.65 });
      gsap.fromTo('.hero-cta-v3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.8 });
      gsap.fromTo('.hero-jar-left-v3', { opacity: 0, x: -50, scale: 0.85 }, { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo('.hero-jar-right-v3', { opacity: 0, x: 50, scale: 0.85 }, { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.7 });
      gsap.fromTo('.hero-trust-v3', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 1.0 });

      // Parallax on scroll
      gsap.to('.hero-jar-left-v3', {
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.8 },
        y: -90, x: -40, rotation: -4, ease: 'none',
      });
      gsap.to('.hero-jar-right-v3', {
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.8 },
        y: -110, x: 40, rotation: 5, ease: 'none',
      });
      // Subtle zoom out on video
      gsap.to('.hero-video-bg', {
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
        scale: 1.08, ease: 'none',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleInteraction = () => {
    if (videoRef.current && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden min-h-[90vh] md:min-h-screen" onClick={handleInteraction}>
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="hero-video-bg absolute inset-0 w-full h-full object-cover scale-105"
          src="https://pub-69a50ed2c0794da3af0e4b062f566830.r2.dev/site_images/000.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster=""
          disablePictureInPicture
          disableRemotePlayback
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65" />
        {/* Warm tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/15 via-transparent to-brand-gold/10" />
      </div>

      {/* Floating Jar Left */}
      <div className="hero-jar-left-v3 absolute left-[2%] md:left-[3%] top-[55%] md:top-[30%] lg:top-[22%] z-10 block gpu-layer">
        <div className="relative">
          <div className="absolute inset-0 bg-black/10 rounded-3xl blur-xl" />
          <img
            alt="Andhra's Native Flavours Pickle Jar"
            title="Andhra's Native Flavours - Traditional Pickle"
            loading="eager"
            decoding="async"
            className="relative w-auto h-auto max-w-[90px] sm:max-w-[130px] md:max-w-[170px] lg:max-w-[280px] object-contain drop-shadow-2xl"
            width={280}
            height={358}
            fetchPriority="high"
            src="https://storage.readdy-site.link/project_files/0eb84e56-17b9-418c-a7c1-ec9d467712d0/9c63e036-f41b-4c9f-9020-b04138e1a38f_1.png"
          />
        </div>
      </div>

      {/* Floating Jar Right */}
      <div className="hero-jar-right-v3 absolute right-[2%] md:right-[3%] top-[52%] md:top-[34%] lg:top-[28%] z-10 block gpu-layer">
        <div className="relative">
          <div className="absolute inset-0 bg-black/10 rounded-3xl blur-xl" />
          <img
            alt="Andhra's Native Flavours Pickle Jar"
            title="Andhra's Native Flavours - Traditional Pickle"
            loading="eager"
            decoding="async"
            className="relative w-auto h-auto max-w-[90px] sm:max-w-[130px] md:max-w-[170px] lg:max-w-[280px] object-contain drop-shadow-2xl"
            width={280}
            height={358}
            fetchPriority="high"
            src="https://storage.readdy-site.link/project_files/0eb84e56-17b9-418c-a7c1-ec9d467712d0/c22db165-a046-49e2-ae55-79951646fb24_2.png"
          />
        </div>
      </div>

      {/* Center Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-5 pt-[16vh] md:pt-[20vh]">
        <div className="hero-badge-v3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-semibold text-white tracking-wider">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse" />
            Handcrafted in Small Batches
          </span>
        </div>

        <h1 className="hero-heading-v3 mt-6 md:mt-8 font-bold text-white leading-[1.06] tracking-[-0.03em] text-display-md md:text-display-xl lg:text-[clamp(3.5rem,7vw,5.5rem)] max-w-4xl drop-shadow-lg">
          Andhra&rsquo;s Finest,
          <br />
          <span className="text-brand-gold">Straight from</span> the Heart
        </h1>

        <p className="hero-sub-v3 mt-5 md:mt-6 text-white/80 text-base md:text-lg max-w-xl leading-relaxed font-medium drop-shadow-md">
          Sun-ripened mangoes. Cold-pressed sesame oil. Generations of tradition in every jar.
          <br className="hidden sm:block" />
          No preservatives. No shortcuts. Just pure, unforgettable flavour.
        </p>

        <div className="hero-cta-v3 mt-8 md:mt-10 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => navigate('/order')}
            data-testid="hero-shop-cta"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-brand-gold text-black font-bold rounded-lg hover:bg-brand-goldDark transition-all duration-300 whitespace-nowrap shadow-lg shadow-brand-gold/25 group"
          >
            Explore Our Pickles
            <i className="ri-arrow-right-line group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/25 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-play-circle-line text-lg" />
            Our Story
          </button>
        </div>

        {/* Trust badges */}
        <div className="hero-trust-v3 mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-2 md:gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full">
            <div className="w-6 h-6 bg-brand-gold/30 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-truck-line text-brand-gold text-xs" />
            </div>
            <span className="text-xs font-medium text-white/85 whitespace-nowrap">Free Shipping</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full">
            <div className="w-6 h-6 bg-brand-gold/30 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-shield-check-line text-brand-gold text-xs" />
            </div>
            <span className="text-xs font-medium text-white/85 whitespace-nowrap">Leak-Proof Jars</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full">
            <div className="w-6 h-6 bg-brand-gold/30 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-oil-line text-brand-gold text-xs" />
            </div>
            <span className="text-xs font-medium text-white/85 whitespace-nowrap">Pure Sesame Oil</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full">
            <div className="w-6 h-6 bg-brand-gold/30 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-leaf-line text-brand-gold text-xs" />
            </div>
            <span className="text-xs font-medium text-white/85 whitespace-nowrap">100% Natural</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-14 md:mt-18 flex flex-col items-center gap-1 text-white/50">
          <span className="text-[10px] tracking-[0.25em] uppercase font-medium">Scroll to Discover</span>
          <div className="w-4 h-6 border border-white/30 rounded-full flex justify-center pt-1">
            <div className="w-0.5 h-1.5 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
