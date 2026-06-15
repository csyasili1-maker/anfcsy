export default function TopBar() {
  return (
    <div className="hidden lg:block bg-brand-surface border-b border-brand-border py-2.5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 flex items-center justify-between text-xs text-brand-textMuted">
        <span className="text-brand-textLight">Free shipping on orders above ₹500</span>
        <div className="flex items-center gap-6">
          <a
            href="https://wa.me/916303006765"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-primary transition-colors duration-200"
          >
            Track Order
          </a>
          <a
            href="https://wa.me/916303006765"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-primary transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}