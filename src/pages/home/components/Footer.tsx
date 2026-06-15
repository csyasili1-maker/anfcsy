import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const products = [
    'Avakaya Pickle', 'Tomato Pickle', 'Gongura Pickle',
    'Lemon Pickle', 'Chicken Pickle', 'Mutton Pickle',
    'Prawn Pickle', 'Fish Pickle', 'Mango Pickle',
  ];

  return (
    <footer id="contact" className="bg-white border-t border-brand-border">
      <div className="container-max py-16 md:py-20">
        <div className="flex flex-wrap lg:flex-nowrap -mx-5">
          {/* Brand */}
          <div className="w-full lg:w-1/4 px-5 mb-10 lg:mb-0">
            <div className="mb-5">
              <span className="text-lg font-bold text-brand-text tracking-tight">Andhra&apos;s</span>
              <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-brand-primary mt-0.5">
                Native Flavours
              </span>
            </div>
            <div className="text-sm text-brand-textSecondary leading-relaxed space-y-3">
              <p>Pragathi Nagar, Hyderabad, Telangana, India</p>
              <p>
                <span className="text-brand-text font-semibold">Hours:</span> Mon - Sat: 10 AM to 6 PM
              </p>
              <a
                href="https://wa.me/916303006765"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-brand-primary transition-colors duration-200"
              >
                WhatsApp: +91 63030 06765
              </a>
              <a
                href="mailto:support@andhrasnativeflavours.com"
                className="block hover:text-brand-primary transition-colors duration-200"
              >
                support@andhrasnativeflavours.com
              </a>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://wa.me/916303006765"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand-surface hover:bg-brand-primary hover:text-white transition-all duration-200 text-brand-text"
              >
                <i className="ri-whatsapp-line text-sm" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand-surface hover:bg-brand-primary hover:text-white transition-all duration-200 text-brand-text"
              >
                <i className="ri-instagram-line text-sm" />
              </a>
            </div>
          </div>

          {/* Policies */}
          <div className="w-1/2 sm:w-1/4 px-5 mb-10 lg:mb-0">
            <h3 className="font-semibold text-sm mb-5 text-brand-text uppercase tracking-wider">
              Policies
            </h3>
            <ul className="text-sm space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Shipping Policy', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a
                    href="https://wa.me/916303006765"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div className="w-1/2 sm:w-1/4 px-5 mb-10 lg:mb-0">
            <h3 className="font-semibold text-sm mb-5 text-brand-text uppercase tracking-wider">
              Shop
            </h3>
            <ul className="text-sm space-y-3">
              <li>
                <button onClick={() => navigate('/order')} className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7 cursor-pointer">
                  All Products
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('deals')} className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7 cursor-pointer">
                  Combo Packs
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('categories')} className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7 cursor-pointer">
                  Gift Boxes
                </button>
              </li>
              {products.slice(0, 4).map((item) => (
                <li key={item}>
                  <a
                    href={`https://wa.me/916303006765?text=Hi, I want to order: ${encodeURIComponent(item)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div className="w-1/2 sm:w-1/4 px-5">
            <h3 className="font-semibold text-sm mb-5 text-brand-text uppercase tracking-wider">
              Useful Links
            </h3>
            <ul className="text-sm space-y-3">
              <li>
                <a
                  href="https://wa.me/916303006765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7"
                >
                  Track Order
                </a>
              </li>
              <li>
                <button onClick={() => scrollTo('story')} className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7 cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/916303006765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7"
                >
                  Stories from Us
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/916303006765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7"
                >
                  Recipes
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/916303006765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 leading-7"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Reviews bar */}
      <div className="border-t border-brand-border">
        <div className="container-max py-7">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-sm">
            <div className="flex items-center gap-1 text-brand-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i} className="ri-star-fill text-sm" />
              ))}
            </div>
            <span className="text-brand-textSecondary">
              Customers rate us <strong className="text-brand-text font-semibold">4.8/5</strong> based on{' '}
              <strong className="text-brand-text font-semibold">1,200+</strong> verified reviews
            </span>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-brand-border">
        <div className="container-max py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-textMuted text-sm text-center md:text-left">
            &copy; 2026 Andhra&apos;s Native Flavours. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-brand-textMuted text-xs">Secure payments via:</span>
            <div className="flex items-center gap-2 text-brand-textMuted">
              <i className="ri-visa-fill text-xl" />
              <i className="ri-mastercard-fill text-xl" />
              <span className="text-xs font-semibold bg-brand-surface px-2 py-1 rounded-lg border border-brand-border">Razorpay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
