import { useState, useCallback } from 'react';
import ImageUpload from './ImageUpload';

interface ProductFormData {
  id: number;
  name: string;
  category: string;
  description: string;
  image1: string;
  image2: string;
  prices: string;
  premiumPrices: string;
  badge: string;
  rating: number;
  reviews: number;
  spiceLevel: number;
  ingredients: string;
  isCombo: boolean;
  comboContents: string;
}

type OrderingProduct = {
  id: number;
  name: string;
  category: string;
  description: string;
  images: [string, string];
  prices: Record<string, number>;
  premiumPrices?: Record<string, number>;
  badge?: string;
  rating: number;
  reviews: number;
  spiceLevel: number;
  ingredients: string[];
  isCombo?: boolean;
  comboContents?: string;
};

function parsePrices(str: string): Record<string, number> {
  const result: Record<string, number> = {};
  str.split(',').forEach((pair) => {
    const [key, val] = pair.split(':');
    if (key && val) {
      result[key.trim()] = Number(val.trim()) || 0;
    }
  });
  return result;
}

function pricesToString(prices: Record<string, number>): string {
  return Object.entries(prices).map(([k, v]) => `${k}:${v}`).join(', ');
}

const emptyForm = (nextId: number): ProductFormData => ({
  id: nextId,
  name: '',
  category: '',
  description: '',
  image1: '',
  image2: '',
  prices: '',
  premiumPrices: '',
  badge: '',
  rating: 4.5,
  reviews: 0,
  spiceLevel: 3,
  ingredients: '',
  isCombo: false,
  comboContents: '',
});

interface Props {
  products: OrderingProduct[];
  onSave: (products: OrderingProduct[]) => void;
  onAdd: (product: OrderingProduct) => void;
  onDelete: (id: number) => void;
  showSaved: () => void;
  editingId: number | null;
  setEditingId: (id: number | null) => void;
}

export default function ProductsTab({
  products,
  onSave,
  onAdd,
  onDelete,
  showSaved,
  editingId,
  setEditingId,
}: Props) {
  const [formData, setFormData] = useState<ProductFormData | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

  const nextId = Math.max(...products.map((p) => p.id), 0) + 1;

  const startEdit = useCallback((product: OrderingProduct) => {
    setFormData({
      id: product.id,
      name: product.name,
      category: product.category,
      description: product.description,
      image1: product.images[0] || '',
      image2: product.images[1] || '',
      prices: pricesToString(product.prices),
      premiumPrices: product.premiumPrices ? pricesToString(product.premiumPrices) : '',
      badge: product.badge || '',
      rating: product.rating,
      reviews: product.reviews,
      spiceLevel: product.spiceLevel,
      ingredients: product.ingredients.join(', '),
      isCombo: product.isCombo || false,
      comboContents: product.comboContents || '',
    });
    setIsAdding(false);
    setEditingId(product.id);
  }, [setEditingId]);

  const startAdd = useCallback(() => {
    setFormData(emptyForm(nextId));
    setIsAdding(true);
    setEditingId(-1);
  }, [nextId, setEditingId]);

  const productFromForm = (fd: ProductFormData): OrderingProduct => ({
    id: fd.id,
    name: fd.name,
    category: fd.category,
    description: fd.description,
    images: [fd.image1, fd.image2] as [string, string],
    prices: parsePrices(fd.prices),
    premiumPrices: fd.premiumPrices ? parsePrices(fd.premiumPrices) : undefined,
    badge: fd.badge || undefined,
    rating: fd.rating,
    reviews: fd.reviews,
    spiceLevel: fd.spiceLevel,
    ingredients: fd.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
    isCombo: fd.isCombo,
    comboContents: fd.comboContents || undefined,
  });

  const saveEdit = useCallback(() => {
    if (!formData) return;
    if (isAdding) {
      onAdd(productFromForm(formData));
    } else {
      const updated = products.map((p) => p.id === formData.id ? productFromForm(formData) : p);
      onSave(updated);
    }
    setEditingId(null);
    setFormData(null);
    setIsAdding(false);
    showSaved();
  }, [formData, isAdding, products, onSave, onAdd, showSaved, setEditingId]);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setFormData(null);
    setIsAdding(false);
  }, [setEditingId]);

  const handleDelete = useCallback((id: number) => {
    onDelete(id);
    setShowDeleteConfirm(null);
    showSaved();
  }, [onDelete, showSaved]);

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1A1A1A]">Order Page Products</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#8A8A8A]">{products.length} products</span>
          <button
            onClick={startAdd}
            className="px-3 py-1.5 bg-[#C25A3C] text-white rounded-lg text-xs font-semibold hover:bg-[#A3482E] transition-colors whitespace-nowrap"
          >
            <i className="ri-add-line mr-1" />Add New
          </button>
        </div>
      </div>

      {/* Add New Form */}
      {isAdding && formData && (
        <div className="bg-white rounded-2xl border-2 border-[#C25A3C] overflow-hidden">
          <div className="px-4 py-3 bg-[#FDF2ED] border-b border-[#C25A3C]/20">
            <h3 className="text-sm font-semibold text-[#C25A3C]">New Product</h3>
          </div>
          <div className="p-4">{renderForm(formData, setFormData, saveEdit, cancelEdit)}</div>
        </div>
      )}

      {categories.map((cat) => (
        <div key={cat} className="bg-white rounded-2xl border border-[#EBE5DD] overflow-hidden">
          <div className="px-4 py-3 bg-[#FDFBF7] border-b border-[#EBE5DD]">
            <h3 className="text-sm font-semibold text-[#4A4A4A]">{cat}</h3>
          </div>
          <div className="divide-y divide-[#EBE5DD]">
            {products.filter((p) => p.category === cat).map((product) => (
              <div key={product.id} className="p-4">
                {editingId === product.id && formData && !isAdding ? (
                  <div>{renderForm(formData, setFormData, saveEdit, cancelEdit)}</div>
                ) : (
                  <div className="flex items-center gap-3">
                    <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-[#EBE5DD]" width={48} height={48} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-[#1A1A1A] truncate">{product.name}</h4>
                        {product.badge && <span className="px-2 py-0.5 bg-[#FDF2ED] text-[#C25A3C] text-[9px] font-semibold rounded-full">{product.badge}</span>}
                        {product.isCombo && <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[9px] font-semibold rounded-full">Combo</span>}
                      </div>
                      <p className="text-[11px] text-[#8A8A8A] mt-0.5 line-clamp-1">{product.description}</p>
                      <div className="flex items-center gap-3 mt-1 text-[10px] text-[#8A8A8A]">
                        <span>₹{Object.values(product.prices)[0]}+</span>
                        <span>Rating: {product.rating}</span>
                        <span>{product.reviews} reviews</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => startEdit(product)} className="px-3 py-1.5 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-xs font-medium border border-[#EBE5DD] hover:border-[#C25A3C] transition-colors whitespace-nowrap">
                        <i className="ri-pencil-line" />
                      </button>
                      {showDeleteConfirm === product.id ? (
                        <div className="flex items-center gap-1">
                          <button onClick={() => handleDelete(product.id)} className="px-2 py-1.5 bg-red-500 text-white rounded-lg text-[10px] font-semibold whitespace-nowrap">Delete?</button>
                          <button onClick={() => setShowDeleteConfirm(null)} className="px-2 py-1.5 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-[10px] border border-[#EBE5DD] whitespace-nowrap">No</button>
                        </div>
                      ) : (
                        <button onClick={() => setShowDeleteConfirm(product.id)} className="px-2.5 py-1.5 text-[#8A8A8A] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <i className="ri-delete-bin-line text-sm" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderForm(
  formData: ProductFormData,
  setFormData: (fd: ProductFormData) => void,
  saveEdit: () => void,
  cancelEdit: () => void,
) {
  const update = (patch: Partial<ProductFormData>) => setFormData({ ...formData, ...patch });

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Name *</label>
          <input value={formData.name} onChange={(e) => update({ name: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" />
        </div>
        <div>
          <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Category *</label>
          <input value={formData.category} onChange={(e) => update({ category: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" />
        </div>
      </div>
      <div>
        <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Description</label>
        <textarea value={formData.description} onChange={(e) => update({ description: e.target.value })} rows={2} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <ImageUpload currentUrl={formData.image1} onImageChange={(url) => update({ image1: url })} label="Image 1" />
        <ImageUpload currentUrl={formData.image2} onImageChange={(url) => update({ image2: url })} label="Image 2" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Prices (size:price, ...)</label>
          <input value={formData.prices} onChange={(e) => update({ prices: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" placeholder="150g:109, 250g:179, ..." />
        </div>
        <div>
          <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Premium Prices (optional)</label>
          <input value={formData.premiumPrices} onChange={(e) => update({ premiumPrices: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" placeholder="150g:119, 250g:199, ..." />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Badge</label><input value={formData.badge} onChange={(e) => update({ badge: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Rating</label><input type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={(e) => update({ rating: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Reviews</label><input type="number" value={formData.reviews} onChange={(e) => update({ reviews: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Spice (1-5)</label><input type="number" min="1" max="5" value={formData.spiceLevel} onChange={(e) => update({ spiceLevel: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div>
        <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Ingredients (comma separated)</label>
        <input value={formData.ingredients} onChange={(e) => update({ ingredients: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <input type="checkbox" id="isCombo" checked={formData.isCombo} onChange={(e) => update({ isCombo: e.target.checked })} className="w-4 h-4 accent-[#C25A3C]" />
          <label htmlFor="isCombo" className="text-sm text-[#4A4A4A]">Is Combo Pack</label>
        </div>
        <div>
          <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Combo Contents</label>
          <input value={formData.comboContents} onChange={(e) => update({ comboContents: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" disabled={!formData.isCombo} placeholder="e.g. Avakaya 250g + Tomato 250g" />
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <button onClick={saveEdit} className="px-4 py-2 bg-[#C25A3C] text-white rounded-lg text-sm font-semibold hover:bg-[#A3482E] transition-colors">Save</button>
        <button onClick={cancelEdit} className="px-4 py-2 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-sm font-medium border border-[#EBE5DD] hover:bg-[#EBE5DD] transition-colors">Cancel</button>
      </div>
    </div>
  );
}