import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ANF_LOGO_URL } from '@/constants/brand';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (id: string, isNav?: boolean) => {
    setMobileOpen(false);
    if (isNav) {
      navigate('/order');
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { label: 'Deals', id: 'deals' },
    { label: 'Categories', id: 'categories' },
    { label: 'Shop', id: 'order', isNav: true },
    { label: 'Our Story', id: 'story' },
    { label: 'Reviews', id: 'reviews' },
  ];

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`hidden lg:block sticky top-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md ${
          scrolled ? 'border-b border-brand-border' : ''
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="flex items-center h-16">
            {/* Logo - Left */}
            <a href="/" className="flex-shrink-0 mr-12 group">
              <img
                src={ANF_LOGO_URL}
                alt="Andhra's Native Flavours"
                className="w-12 h-12 object-contain"
                width={48}
                height={48}
              />
            </a>

            {/* Nav links - Center */}
            <nav className="flex items-center gap-1">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id, (link as any).isNav)}
                  className="px-4 py-2 text-sm font-medium text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 rounded-lg hover:bg-brand-primaryLight/50 cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Right actions */}
            <div className="ml-auto flex items-center gap-1">
              <button className="p-2.5 text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 rounded-lg hover:bg-brand-surface cursor-pointer" aria-label="Search">
                <i className="ri-search-line text-lg" />
              </button>
              {user ? (
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 rounded-lg hover:bg-brand-surface"
                  aria-label="Logout"
                >
                  <i className="ri-user-smile-line text-lg" />
                  <span className="hidden xl:inline">{user.name.split(' ')[0]}</span>
                </button>
              ) : (
                <button
                  onClick={() => navigate('/auth?mode=login')}
                  className="p-2.5 text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 rounded-lg hover:bg-brand-surface"
                  aria-label="Login"
                >
                  <i className="ri-user-line text-lg" />
                </button>
              )}
              <a
                href="https://wa.me/916303006765"
                target="_blank"
                rel="noopener noreferrer"
                className="relative p-2.5 text-brand-textSecondary hover:text-brand-primary transition-colors duration-200 rounded-lg hover:bg-brand-surface"
                aria-label="Cart"
              >
                <i className="ri-shopping-bag-line text-lg" />
              </a>
              <button
                onClick={() => navigate('/order')}
                className="ml-2 px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-lg hover:bg-brand-primaryDark transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header
        className={`lg:hidden sticky top-0 z-50 bg-white border-b border-brand-border transition-all duration-300`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1 cursor-pointer"
            aria-label="Open menu"
          >
            <i className="ri-menu-line text-2xl text-brand-text" />
          </button>
          {/* Mobile logo */}
          <a href="/" className="flex items-center justify-center">
            <img
              src={ANF_LOGO_URL}
              alt="Andhra's Native Flavours"
              className="w-10 h-10 object-contain"
              width={40}
              height={40}
            />
          </a>
          <button
            onClick={() => user ? logout() : navigate('/auth?mode=login')}
            className="relative p-1"
            aria-label={user ? 'Logout' : 'Login'}
          >
            <i className={`${user ? 'ri-user-smile-line' : 'ri-user-line'} text-2xl text-brand-text`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-[80] transition-all duration-500 ${
          mobileOpen ? 'bg-black/30 pointer-events-auto' : 'bg-transparent pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <div
        className={`fixed top-0 left-0 z-[90] h-full w-full max-w-[400px] bg-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] overflow-y-auto ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 p-2 cursor-pointer z-10"
            aria-label="Close menu"
          >
            <i className="ri-close-line text-2xl text-brand-text" />
          </button>
          <div className="pt-16 px-6 flex-grow">
            <div className="mb-10">
              <img
                src={ANF_LOGO_URL}
                alt="Andhra's Native Flavours"
                className="w-14 h-14 object-contain"
                width={56}
                height={56}
              />
            </div>
            <nav className="flex flex-col">
              {[...links, { label: 'Contact', id: 'contact' }].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id, (item as any).isNav)}
                  className="block py-4 text-base font-medium border-b border-brand-border text-brand-text hover:text-brand-primary transition-colors duration-200 text-left cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-10">
              {user ? (
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full py-3.5 border-2 border-brand-text text-brand-text text-center rounded-lg font-semibold mb-3"
                >
                  Logout {user.name.split(' ')[0]}
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <button
                    onClick={() => { setMobileOpen(false); navigate('/auth?mode=login'); }}
                    className="py-3.5 border-2 border-brand-text text-brand-text text-center rounded-lg font-semibold"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { setMobileOpen(false); navigate('/auth?mode=signup'); }}
                    className="py-3.5 bg-brand-primary text-white text-center rounded-lg font-semibold"
                  >
                    Sign Up
                  </button>
                </div>
              )}
              <button
                onClick={() => { setMobileOpen(false); navigate('/order'); }}
                className="block w-full py-3.5 bg-brand-primary text-white text-center rounded-lg font-semibold mb-3 cursor-pointer"
              >
                Order Now
              </button>
              <a
                href="https://wa.me/916303006765"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3.5 border-2 border-brand-text text-brand-text text-center rounded-lg font-semibold"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
