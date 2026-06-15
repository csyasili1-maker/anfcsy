import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '@/context/AdminDataContext';
import ProductsTab from './components/ProductsTab';
import HomeProductsTab from './components/HomeProductsTab';
import DealsTab from './components/DealsTab';
import TestimonialsTab from './components/TestimonialsTab';

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'anf2026';

type Tab = 'products' | 'home' | 'deals' | 'testimonials' | 'settings';

export default function AdminPage() {
  const navigate = useNavigate();
  const {
    data,
    updateOrderingProducts, updateHomeProducts, updateDeals, updateTestimonials, updateLogoUrl,
    addOrderingProduct, addHomeProduct, addDeal, addTestimonial,
    deleteOrderingProduct, deleteHomeProduct, deleteDeal, deleteTestimonial,
    resetToDefault,
  } = useAdminData();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [saveStatus, setSaveStatus] = useState('');
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [editingHomeProductId, setEditingHomeProductId] = useState<number | null>(null);
  const [editingDealId, setEditingDealId] = useState<number | null>(null);
  const [editingTestimonialId, setEditingTestimonialId] = useState<number | null>(null);
  const [editingLogo, setEditingLogo] = useState(data.logoUrl);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    const session = sessionStorage.getItem('anf_admin_session');
    if (session === 'active') setIsLoggedIn(true);
  }, []);

  const handleLogin = useCallback(() => {
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError('');
      sessionStorage.setItem('anf_admin_session', 'active');
    } else {
      setLoginError('Invalid username or password');
    }
  }, [username, password]);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('anf_admin_session');
    setUsername('');
    setPassword('');
  }, []);

  const showSaved = useCallback(() => {
    setSaveStatus('Saved successfully!');
    setTimeout(() => setSaveStatus(''), 2000);
  }, []);

  // ==================== LOGIN SCREEN ====================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <img src={data.logoUrl} alt="ANF" className="w-16 h-16 mx-auto object-contain" width={64} height={64} />
            <h1 className="mt-4 text-xl font-bold text-[#1A1A1A]">ANF Admin Panel</h1>
            <p className="text-xs text-[#8A8A8A] mt-1">Manage your products, images, and content</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#EBE5DD] p-6 md:p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#4A4A4A] mb-1.5">Username</label>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLogin()} className="w-full px-3 py-2.5 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C25A3C] transition-colors" placeholder="Enter username" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A4A4A] mb-1.5">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLogin()} className="w-full px-3 py-2.5 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C25A3C] transition-colors" placeholder="Enter password" />
              </div>
              {loginError && <p className="text-xs text-red-500">{loginError}</p>}
              <button onClick={handleLogin} className="w-full py-2.5 bg-[#C25A3C] text-white rounded-lg text-sm font-semibold hover:bg-[#A3482E] transition-colors">Sign In</button>
            </div>
            <div className="mt-6 pt-4 border-t border-[#EBE5DD]">
              <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wide font-semibold mb-2">Demo Credentials</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#4A4A4A]">Username: <span className="font-semibold text-[#1A1A1A]">admin</span></span>
                <button onClick={() => { setUsername('admin'); setPassword('anf2026'); }} className="text-[10px] text-[#C25A3C] font-medium hover:underline">Auto-fill</button>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-[#4A4A4A]">Password: <span className="font-semibold text-[#1A1A1A]">anf2026</span></span>
              </div>
            </div>
          </div>
          <p className="text-center text-[10px] text-[#8A8A8A] mt-6">
            <button onClick={() => navigate('/home')} className="text-[#C25A3C] hover:underline">Back to Website</button>
          </p>
        </div>
      </div>
    );
  }

  // ==================== DASHBOARD ====================
  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <header className="sticky top-0 z-50 bg-white border-b border-[#EBE5DD]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={data.logoUrl} alt="ANF" className="w-8 h-8 object-contain" width={32} height={32} />
            <span className="text-sm font-bold text-[#1A1A1A]">ANF Admin</span>
          </div>
          <div className="flex items-center gap-3">
            {saveStatus && (
              <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
                <i className="ri-check-line mr-1" />{saveStatus}
              </span>
            )}
            <button onClick={() => navigate('/home')} className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4A4A] hover:text-[#C25A3C] transition-colors">
              <i className="ri-home-4-line" /><span className="hidden sm:inline">View Site</span>
            </button>
            <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4A4A] hover:text-red-500 transition-colors">
              <i className="ri-logout-box-r-line" /><span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 pb-0">
          <div className="flex gap-1 overflow-x-auto">
            {([{ key: 'products', label: 'Order Products', icon: 'ri-shopping-bag-3-line' }, { key: 'home', label: 'Home Products', icon: 'ri-home-4-line' }, { key: 'deals', label: 'Deals', icon: 'ri-percent-line' }, { key: 'testimonials', label: 'Testimonials', icon: 'ri-chat-3-line' }, { key: 'settings', label: 'Settings', icon: 'ri-settings-3-line' }] as { key: Tab; label: string; icon: string }[]).map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.key ? 'border-[#C25A3C] text-[#C25A3C]' : 'border-transparent text-[#8A8A8A] hover:text-[#4A4A4A]'}`}>
                <i className={`${tab.icon} mr-1.5`} />{tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {activeTab === 'products' && (
          <ProductsTab products={data.orderingProducts} onSave={updateOrderingProducts} onAdd={addOrderingProduct} onDelete={deleteOrderingProduct} showSaved={showSaved} editingId={editingProductId} setEditingId={setEditingProductId} />
        )}
        {activeTab === 'home' && (
          <HomeProductsTab products={data.homeProducts} onSave={updateHomeProducts} onAdd={addHomeProduct} onDelete={deleteHomeProduct} showSaved={showSaved} editingId={editingHomeProductId} setEditingId={setEditingHomeProductId} />
        )}
        {activeTab === 'deals' && (
          <DealsTab deals={data.deals} onSave={updateDeals} onAdd={addDeal} onDelete={deleteDeal} showSaved={showSaved} editingId={editingDealId} setEditingId={setEditingDealId} />
        )}
        {activeTab === 'testimonials' && (
          <TestimonialsTab testimonials={data.testimonials} onSave={updateTestimonials} onAdd={addTestimonial} onDelete={deleteTestimonial} showSaved={showSaved} editingId={editingTestimonialId} setEditingId={setEditingTestimonialId} />
        )}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-[#1A1A1A]">Settings</h2>
            <div className="bg-white rounded-2xl border border-[#EBE5DD] p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Logo</h3>
                <div className="flex items-start gap-4">
                  <img src={editingLogo} alt="Logo" className="w-16 h-16 object-contain rounded-lg border border-[#EBE5DD]" width={64} height={64} />
                  <div className="flex-1 space-y-2">
                    <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Logo Image URL</label>
                    <input value={editingLogo} onChange={(e) => setEditingLogo(e.target.value)} className="w-full px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" />
                    <button onClick={() => { updateLogoUrl(editingLogo); showSaved(); }} className="px-4 py-2 bg-[#C25A3C] text-white rounded-lg text-sm font-semibold hover:bg-[#A3482E] transition-colors">Update Logo</button>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#EBE5DD]">
                <h3 className="text-sm font-semibold text-red-600 mb-2">Reset All Data</h3>
                <p className="text-xs text-[#8A8A8A] mb-3">This will reset all your edits and restore the original default data. This action cannot be undone.</p>
                {showResetConfirm ? (
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#4A4A4A]">Are you sure?</span>
                    <button onClick={() => { resetToDefault(); setShowResetConfirm(false); setEditingLogo(data.logoUrl); }} className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors">Yes, Reset</button>
                    <button onClick={() => setShowResetConfirm(false)} className="px-4 py-2 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-sm font-medium border border-[#EBE5DD] hover:bg-[#EBE5DD] transition-colors">Cancel</button>
                  </div>
                ) : (
                  <button onClick={() => setShowResetConfirm(true)} className="px-4 py-2 bg-[#FDFBF7] text-red-500 rounded-lg text-sm font-medium border border-red-200 hover:bg-red-50 transition-colors">
                    <i className="ri-restart-line mr-1" />Reset to Default
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}