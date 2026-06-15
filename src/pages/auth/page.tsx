import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ANF_LOGO_URL } from '@/constants/brand';
import { useAuth } from '@/context/AuthContext';

export default function AuthPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const { login, signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const title = useMemo(() => mode === 'signup' ? 'Create your account' : 'Welcome back', [mode]);

  const switchMode = () => {
    setError('');
    setSearchParams({ mode: mode === 'signup' ? 'login' : 'signup' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    const result = mode === 'signup'
      ? await signup({ name, email, phone, address, city, pincode, password })
      : await login({ email, password });

    setSubmitting(false);
    if (!result.ok) {
      setError(result.message || 'Something went wrong.');
      return;
    }

    navigate('/order');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col">
      <header className="bg-white border-b border-[#EBE5DD]">
        <div className="container-max py-4 flex items-center justify-between">
          <Link to="/home" className="flex items-center gap-3">
            <img src={ANF_LOGO_URL} alt="Andhra's Native Flavours" className="w-12 h-12 object-contain" />
            <div>
              <span className="block text-sm font-bold text-[#1A1A1A]">ANF</span>
              <span className="block text-[10px] text-[#C25A3C] font-semibold uppercase tracking-[0.16em]">
                Native Flavours
              </span>
            </div>
          </Link>
          <Link to="/home" className="text-sm font-semibold text-[#C25A3C] hover:text-[#A3482E]">
            Back Home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md bg-white border border-[#EBE5DD] rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C25A3C]">
              Customer Account
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#1A1A1A]">{title}</h1>
            <p className="mt-2 text-sm text-[#8A8A8A]">
              Save your details now. Full order history and rewards can be connected when the database is live.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4A4A4A]">Full Name</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                    placeholder="Enter your name"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4A4A4A]">Phone</span>
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4A4A4A]">Address</span>
                  <input
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                    placeholder="House no, street, area"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#4A4A4A]">City</span>
                    <input
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                      placeholder="Hyderabad"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#4A4A4A]">Pincode</span>
                    <input
                      value={pincode}
                      onChange={(event) => setPincode(event.target.value)}
                      className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                      placeholder="500072"
                    />
                  </label>
                </div>
              </>
            )}

            <label className="block">
              <span className="text-xs font-semibold text-[#4A4A4A]">Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                placeholder="you@example.com"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#4A4A4A]">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 w-full px-3 py-3 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
                placeholder="Minimum 6 characters"
              />
            </label>

            {error && (
              <p className="text-xs font-medium text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-[#C25A3C] text-white rounded-lg text-sm font-bold hover:bg-[#A3482E] transition-colors"
            >
              {submitting ? 'Please wait...' : mode === 'signup' ? 'Sign Up' : 'Login'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <button
              onClick={switchMode}
              className="text-sm font-semibold text-[#C25A3C] hover:text-[#A3482E]"
            >
              {mode === 'signup' ? 'Already have an account? Login' : 'New customer? Create account'}
            </button>
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-[#8A8A8A]">
            Secure login is powered by Supabase email/password authentication.
          </p>
        </div>
      </main>
    </div>
  );
}
