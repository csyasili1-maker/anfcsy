import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { orderingProducts as defaultOrderingProducts } from '@/mocks/orderingProducts';
import { products as defaultHomeProducts } from '@/mocks/products';
import { deals as defaultDeals } from '@/mocks/deals';
import { testimonials as defaultTestimonials } from '@/mocks/testimonials';
import { ANF_LOGO_URL, LEGACY_LOGO_URLS } from '@/constants/brand';
import { supabase } from '@/lib/supabase';

interface AdminData {
  orderingProducts: typeof defaultOrderingProducts;
  homeProducts: typeof defaultHomeProducts;
  deals: typeof defaultDeals;
  testimonials: typeof defaultTestimonials;
  logoUrl: string;
}

const STORAGE_KEY = 'anf_admin_data_v3';
const LEGACY_STORAGE_KEYS = ['anf_admin_data', 'anf_admin_data_v2'];
const SUPABASE_CONTENT_ID = 'anf_admin_data';

const DEFAULT_LOGO = ANF_LOGO_URL;

function hasGeneratedPacketImages(products?: typeof defaultOrderingProducts) {
  return Boolean(products?.some((product) =>
    product.images?.some((image) => image.includes('/product-packets/') || image.includes('-old-'))
  ));
}

const defaultData: AdminData = {
  orderingProducts: defaultOrderingProducts,
  homeProducts: defaultHomeProducts,
  deals: defaultDeals,
  testimonials: defaultTestimonials,
  logoUrl: DEFAULT_LOGO,
};

function loadFromStorage(): AdminData {
  try {
    LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<AdminData>;
      return {
        orderingProducts: hasGeneratedPacketImages(parsed.orderingProducts)
          ? defaultData.orderingProducts
          : parsed.orderingProducts ?? defaultData.orderingProducts,
        homeProducts: parsed.homeProducts ?? defaultData.homeProducts,
        deals: parsed.deals ?? defaultData.deals,
        testimonials: parsed.testimonials ?? defaultData.testimonials,
        logoUrl: parsed.logoUrl && !LEGACY_LOGO_URLS.includes(parsed.logoUrl)
          ? parsed.logoUrl
          : defaultData.logoUrl,
      };
    }
  } catch {
    // ignore parse errors
  }
  return defaultData;
}

function saveToStorage(data: AdminData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

function sanitizeData(data: Partial<AdminData>): AdminData {
  return {
    orderingProducts: hasGeneratedPacketImages(data.orderingProducts)
      ? defaultData.orderingProducts
      : data.orderingProducts ?? defaultData.orderingProducts,
    homeProducts: data.homeProducts ?? defaultData.homeProducts,
    deals: data.deals ?? defaultData.deals,
    testimonials: data.testimonials ?? defaultData.testimonials,
    logoUrl: data.logoUrl && !LEGACY_LOGO_URLS.includes(data.logoUrl)
      ? data.logoUrl
      : defaultData.logoUrl,
  };
}

async function loadFromSupabase(): Promise<AdminData | null> {
  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', SUPABASE_CONTENT_ID)
    .maybeSingle();

  if (error) {
    console.warn('Supabase admin content load failed:', error.message);
    return null;
  }

  if (!data?.content) {
    return null;
  }

  return sanitizeData(data.content as Partial<AdminData>);
}

async function saveToSupabase(data: AdminData): Promise<boolean> {
  const { error } = await supabase
    .from('site_content')
    .upsert({
      id: SUPABASE_CONTENT_ID,
      content: data,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    console.warn('Supabase admin content save failed:', error.message);
    return false;
  }

  return true;
}

interface AdminDataContextType {
  data: AdminData;
  updateOrderingProducts: (products: AdminData['orderingProducts']) => void;
  updateHomeProducts: (products: AdminData['homeProducts']) => void;
  updateDeals: (deals: AdminData['deals']) => void;
  updateTestimonials: (testimonials: AdminData['testimonials']) => void;
  updateLogoUrl: (url: string) => void;
  addOrderingProduct: (product: AdminData['orderingProducts'][0]) => void;
  addHomeProduct: (product: AdminData['homeProducts'][0]) => void;
  addDeal: (deal: AdminData['deals'][0]) => void;
  addTestimonial: (testimonial: AdminData['testimonials'][0]) => void;
  deleteOrderingProduct: (id: number) => void;
  deleteHomeProduct: (id: number) => void;
  deleteDeal: (id: number) => void;
  deleteTestimonial: (id: number) => void;
  resetToDefault: () => void;
}

const AdminDataContext = createContext<AdminDataContextType | null>(null);

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AdminData>(loadFromStorage);
  const [hasLoadedRemoteData, setHasLoadedRemoteData] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadSharedContent() {
      const remoteData = await loadFromSupabase();
      if (cancelled) return;

      if (remoteData) {
        setData(remoteData);
        saveToStorage(remoteData);
      } else {
        const localData = loadFromStorage();
        setData(localData);
        await saveToSupabase(localData);
      }

      if (!cancelled) {
        setHasLoadedRemoteData(true);
      }
    }

    loadSharedContent();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    saveToStorage(data);

    if (!hasLoadedRemoteData) {
      return;
    }

    saveToSupabase(data);
  }, [data, hasLoadedRemoteData]);

  const updateOrderingProducts = useCallback((products: AdminData['orderingProducts']) => {
    setData((prev) => ({ ...prev, orderingProducts: products }));
  }, []);

  const updateHomeProducts = useCallback((products: AdminData['homeProducts']) => {
    setData((prev) => ({ ...prev, homeProducts: products }));
  }, []);

  const updateDeals = useCallback((deals: AdminData['deals']) => {
    setData((prev) => ({ ...prev, deals }));
  }, []);

  const updateTestimonials = useCallback((testimonials: AdminData['testimonials']) => {
    setData((prev) => ({ ...prev, testimonials }));
  }, []);

  const updateLogoUrl = useCallback((url: string) => {
    setData((prev) => ({ ...prev, logoUrl: url }));
  }, []);

  const addOrderingProduct = useCallback((product: AdminData['orderingProducts'][0]) => {
    setData((prev) => ({ ...prev, orderingProducts: [...prev.orderingProducts, product] }));
  }, []);

  const addHomeProduct = useCallback((product: AdminData['homeProducts'][0]) => {
    setData((prev) => ({ ...prev, homeProducts: [...prev.homeProducts, product] }));
  }, []);

  const addDeal = useCallback((deal: AdminData['deals'][0]) => {
    setData((prev) => ({ ...prev, deals: [...prev.deals, deal] }));
  }, []);

  const addTestimonial = useCallback((testimonial: AdminData['testimonials'][0]) => {
    setData((prev) => ({ ...prev, testimonials: [...prev.testimonials, testimonial] }));
  }, []);

  const deleteOrderingProduct = useCallback((id: number) => {
    setData((prev) => ({ ...prev, orderingProducts: prev.orderingProducts.filter((p) => p.id !== id) }));
  }, []);

  const deleteHomeProduct = useCallback((id: number) => {
    setData((prev) => ({ ...prev, homeProducts: prev.homeProducts.filter((p) => p.id !== id) }));
  }, []);

  const deleteDeal = useCallback((id: number) => {
    setData((prev) => ({ ...prev, deals: prev.deals.filter((d) => d.id !== id) }));
  }, []);

  const deleteTestimonial = useCallback((id: number) => {
    setData((prev) => ({ ...prev, testimonials: prev.testimonials.filter((t) => t.id !== id) }));
  }, []);

  const resetToDefault = useCallback(() => {
    setData(defaultData);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AdminDataContext.Provider
      value={{
        data,
        updateOrderingProducts,
        updateHomeProducts,
        updateDeals,
        updateTestimonials,
        updateLogoUrl,
        addOrderingProduct,
        addHomeProduct,
        addDeal,
        addTestimonial,
        deleteOrderingProduct,
        deleteHomeProduct,
        deleteDeal,
        deleteTestimonial,
        resetToDefault,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) {
    throw new Error('useAdminData must be used within AdminDataProvider');
  }
  return ctx;
}
