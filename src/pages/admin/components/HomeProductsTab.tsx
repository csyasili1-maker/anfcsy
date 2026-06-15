import { useState, useCallback } from 'react';
import ImageUpload from './ImageUpload';

interface HomeProductFormData {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  badge: string;
  weight: string;
  rating: number;
  reviews: number;
  spiceLevel: number;
  prepTime: string;
  ingredients: string;
}

type HomeProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  badge?: string;
  weight: string;
  rating: number;
  reviews: number;
  spiceLevel: number;
  prepTime: string;
  ingredients: string[];
};

const emptyForm = (nextId: number): HomeProductFormData => ({
  id: nextId,
  name: '',
  category: '',
  price: 0,
  description: '',
  image: '',
  badge: '',
  weight: '',
  rating: 4.5,
  reviews: 0,
  spiceLevel: 3,
  prepTime: '',
  ingredients: '',
});

interface Props {
  products: HomeProduct[];
  onSave: (products: HomeProduct[]) => void;
  onAdd: (product: HomeProduct) => void;
  onDelete: (id: number) => void;
  showSaved: () => void;
  editingId: number | null;
  setEditingId: (id: number | null) => void;
}

export default function HomeProductsTab({
  products,
  onSave,
  onAdd,
  onDelete,
  showSaved,
  editingId,
  setEditingId,
}: Props) {
  const [formData, setFormData] = useState<HomeProductFormData | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

  const nextId = Math.max(...products.map((p) => p.id), 0) + 1;

  const startEdit = useCallback((product: HomeProduct) => {
    setFormData({
      id: product.id, name: product.name, category: product.category, price: product.price,
      description: product.description, image: product.image, badge: product.badge || '',
      weight: product.weight, rating: product.rating, reviews: product.reviews,
      spiceLevel: product.spiceLevel, prepTime: product.prepTime,
      ingredients: product.ingredients.join(', '),
    });
    setIsAdding(false);
    setEditingId(product.id);
  }, [setEditingId]);

  const startAdd = useCallback(() => {
    setFormData(emptyForm(nextId));
    setIsAdding(true);
    setEditingId(-1);
  }, [nextId, setEditingId]);

  const productFromForm = (fd: HomeProductFormData): HomeProduct => ({
    id: fd.id, name: fd.name, category: fd.category, price: fd.price,
    description: fd.description, image: fd.image, badge: fd.badge || undefined,
    weight: fd.weight, rating: fd.rating, reviews: fd.reviews,
    spiceLevel: fd.spiceLevel, prepTime: fd.prepTime,
    ingredients: fd.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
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
    setEditingId(null); setFormData(null); setIsAdding(false);
  }, [setEditingId]);

  const handleDelete = useCallback((id: number) => {
    onDelete(id); setShowDeleteConfirm(null); showSaved();
  }, [onDelete, showSaved]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1A1A1A]">Home Page Products</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#8A8A8A]">{products.length} products</span>
          <button onClick={startAdd} className="px-3 py-1.5 bg-[#C25A3C] text-white rounded-lg text-xs font-semibold hover:bg-[#A3482E] transition-colors whitespace-nowrap">
            <i className="ri-add-line mr-1" />Add New
          </button>
        </div>
      </div>

      {isAdding && formData && (
        <div className="bg-white rounded-2xl border-2 border-[#C25A3C] overflow-hidden">
          <div className="px-4 py-3 bg-[#FDF2ED] border-b border-[#C25A3C]/20">
            <h3 className="text-sm font-semibold text-[#C25A3C]">New Home Product</h3>
          </div>
          <div className="p-4">{renderHomeForm(formData, setFormData, saveEdit, cancelEdit)}</div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#EBE5DD] overflow-hidden">
        <div className="divide-y divide-[#EBE5DD]">
          {products.map((product) => (
            <div key={product.id} className="p-4">
              {editingId === product.id && formData && !isAdding ? (
                renderHomeForm(formData, setFormData, saveEdit, cancelEdit)
              ) : (
                <div className="flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-[#EBE5DD]" width={48} height={48} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-[#1A1A1A] truncate">{product.name}</h4>
                      {product.badge && <span className="px-2 py-0.5 bg-[#FDF2ED] text-[#C25A3C] text-[9px] font-semibold rounded-full">{product.badge}</span>}
                    </div>
                    <p className="text-[11px] text-[#8A8A8A] mt-0.5 line-clamp-1">{product.description}</p>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-[#8A8A8A]">
                      <span>₹{product.price}</span><span>{product.weight}</span><span>Rating: {product.rating}</span>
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
    </div>
  );
}

function renderHomeForm(
  fd: HomeProductFormData,
  setFormData: (fd: HomeProductFormData) => void,
  saveEdit: () => void,
  cancelEdit: () => void,
) {
  const u = (patch: Partial<HomeProductFormData>) => setFormData({ ...fd, ...patch });
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Name *</label><input value={fd.name} onChange={(e) => u({ name: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Category *</label><input value={fd.category} onChange={(e) => u({ category: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Price</label><input type="number" value={fd.price} onChange={(e) => u({ price: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Weight</label><input value={fd.weight} onChange={(e) => u({ weight: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Description</label><textarea value={fd.description} onChange={(e) => u({ description: e.target.value })} rows={2} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      <ImageUpload currentUrl={fd.image} onImageChange={(url) => u({ image: url })} label="Image" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Badge</label><input value={fd.badge} onChange={(e) => u({ badge: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Rating</label><input type="number" step="0.1" min="0" max="5" value={fd.rating} onChange={(e) => u({ rating: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Reviews</label><input type="number" value={fd.reviews} onChange={(e) => u({ reviews: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Spice</label><input type="number" min="1" max="5" value={fd.spiceLevel} onChange={(e) => u({ spiceLevel: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Prep Time</label><input value={fd.prepTime} onChange={(e) => u({ prepTime: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Ingredients (comma separated)</label><input value={fd.ingredients} onChange={(e) => u({ ingredients: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      <div className="flex gap-2 pt-2">
        <button onClick={saveEdit} className="px-4 py-2 bg-[#C25A3C] text-white rounded-lg text-sm font-semibold hover:bg-[#A3482E] transition-colors">Save</button>
        <button onClick={cancelEdit} className="px-4 py-2 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-sm font-medium border border-[#EBE5DD] hover:bg-[#EBE5DD] transition-colors">Cancel</button>
      </div>
    </div>
  );
}