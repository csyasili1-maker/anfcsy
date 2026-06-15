export default function AnnouncementBar() {
  return (
    <div className="hidden md:block bg-brand-primary text-white text-center py-2.5 px-4 text-xs tracking-wide">
      <a
        href="#story"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer"
      >
        Handcrafted with tradition — taste the real Andhra in every jar.
        <span className="text-brand-goldLight font-medium">Discover our story &rarr;</span>
      </a>
    </div>
  );
}