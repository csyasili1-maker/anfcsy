import { useNavigate } from 'react-router-dom';
import { ANF_LOGO_URL } from '@/constants/brand';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate('/order')}
      className="fixed inset-0 z-[100] bg-[#FDFBF7] flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden"
    >
      {/* Logo area */}
      <div className="flex flex-col items-center gap-6">
        {/* ANF Logo mark */}
        <img
          src={ANF_LOGO_URL}
          alt="Andhra's Native Flavours"
          className="w-52 h-auto md:w-64 object-contain"
          width={256}
          height={256}
          loading="eager"
        />

        {/* Brand name */}
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-[#1A1A1A]">
            ANDHRA'S NATIVE FLAVOURS
          </h1>
          <p className="text-sm md:text-base text-[#C25A3C] font-medium mt-1 tracking-wider">
            NATIVE FLAVOURS
          </p>
        </div>

        {/* Tagline */}
        <p className="text-sm md:text-base text-[#4A4A4A] italic tracking-wide">
          flavour in every bite
        </p>

        {/* Tap to enter */}
        <div className="mt-8 px-6 py-3 bg-[#C25A3C] text-white rounded-full text-sm font-medium tracking-wide">
          Tap to Enter
        </div>
      </div>

      {/* Decorative bottom line */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <div className="w-12 h-px bg-[#D5CEC4]" />
        <div className="w-2 h-2 rounded-full bg-[#C4A35A]" />
        <div className="w-12 h-px bg-[#D5CEC4]" />
      </div>
    </div>
  );
}
