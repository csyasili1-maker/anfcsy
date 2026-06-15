import { useState, useCallback } from 'react';
import ImageUpload from './ImageUpload';

interface DealFormData {
  id: number;
  name: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  weight: string;
  image: string;
  rating: number;
  reviews: number;
  badge: string;
  soldCount: number;
  totalStock: number;
}

type Deal = {
  id: number;
  name: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  weight: string;
  image: string;
  rating: number;
  reviews: number;
  badge: string;
  soldCount: number;
  totalStock: number;
};

const emptyForm = (nextId: number): DealFormData => ({
  id: nextId, name: '', originalPrice: 0, dealPrice: 0, discount: 0,
  weight: '', image: '', rating: 4.5, reviews: 0, badge: '', soldCount: 0, totalStock: 100,
});

interface Props {
  deals: Deal[];
  onSave: (deals: Deal[]) => void;
  onAdd: (deal: Deal) => void;
  onDelete: (id: number) => void;
  showSaved: () => void;
  editingId: number | null;
  setEditingId: (id: number | null) => void;
}

export default function DealsTab({
  deals, onSave, onAdd, onDelete, showSaved, editingId, setEditingId,
}: Props) {
  const [formData, setFormData] = useState<DealFormData | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

  const nextId = Math.max(...deals.map((d) => d.id), 0) + 1;

  const startEdit = useCallback((deal: Deal) => {
    setFormData({
      id: deal.id, name: deal.name, originalPrice: deal.originalPrice,
      dealPrice: deal.dealPrice, discount: deal.discount, weight: deal.weight,
      image: deal.image, rating: deal.rating, reviews: deal.reviews,
      badge: deal.badge, soldCount: deal.soldCount, totalStock: deal.totalStock,
    });
    setIsAdding(false);
    setEditingId(deal.id);
  }, [setEditingId]);

  const startAdd = useCallback(() => {
    setFormData(emptyForm(nextId));
    setIsAdding(true);
    setEditingId(-1);
  }, [nextId, setEditingId]);

  const dealFromForm = (fd: DealFormData): Deal => ({
    id: fd.id, name: fd.name, originalPrice: fd.originalPrice,
    dealPrice: fd.dealPrice, discount: fd.discount, weight: fd.weight,
    image: fd.image, rating: fd.rating, reviews: fd.reviews,
    badge: fd.badge, soldCount: fd.soldCount, totalStock: fd.totalStock,
  });

  const saveEdit = useCallback(() => {
    if (!formData) return;
    if (isAdding) {
      onAdd(dealFromForm(formData));
    } else {
      onSave(deals.map((d) => d.id === formData.id ? dealFromForm(formData) : d));
    }
    setEditingId(null); setFormData(null); setIsAdding(false); showSaved();
  }, [formData, isAdding, deals, onSave, onAdd, showSaved, setEditingId]);

  const cancelEdit = useCallback(() => {
    setEditingId(null); setFormData(null); setIsAdding(false);
  }, [setEditingId]);

  const handleDelete = useCallback((id: number) => {
    onDelete(id); setShowDeleteConfirm(null); showSaved();
  }, [onDelete, showSaved]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1A1A1A]">Deals</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#8A8A8A]">{deals.length} deals</span>
          <button onClick={startAdd} className="px-3 py-1.5 bg-[#C25A3C] text-white rounded-lg text-xs font-semibold hover:bg-[#A3482E] transition-colors whitespace-nowrap">
            <i className="ri-add-line mr-1" />Add Deal
          </button>
        </div>
      </div>

      {isAdding && formData && (
        <div className="bg-white rounded-2xl border-2 border-[#C25A3C] overflow-hidden">
          <div className="px-4 py-3 bg-[#FDF2ED] border-b border-[#C25A3C]/20">
            <h3 className="text-sm font-semibold text-[#C25A3C]">New Deal</h3>
          </div>
          <div className="p-4">{renderDealForm(formData, setFormData, saveEdit, cancelEdit)}</div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#EBE5DD] overflow-hidden">
        <div className="divide-y divide-[#EBE5DD]">
          {deals.map((deal) => (
            <div key={deal.id} className="p-4">
              {editingId === deal.id && formData && !isAdding ? (
                renderDealForm(formData, setFormData, saveEdit, cancelEdit)
              ) : (
                <div className="flex items-center gap-3">
                  <img src={deal.image} alt={deal.name} className="w-12 h-12 rounded-lg object-cover border border-[#EBE5DD]" width={48} height={48} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-[#1A1A1A] truncate">{deal.name}</h4>
                      <span className="px-2 py-0.5 bg-[#FDF2ED] text-[#C25A3C] text-[9px] font-semibold rounded-full">{deal.badge}</span>
                    </div>
                    <p className="text-[11px] text-[#8A8A8A] mt-0.5">₹{deal.dealPrice} <span className="line-through">₹{deal.originalPrice}</span> ({deal.discount}% off)</p>
                    <p className="text-[10px] text-[#8A8A8A] mt-0.5">{deal.weight} | Sold: {deal.soldCount}/{deal.totalStock}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => startEdit(deal)} className="px-3 py-1.5 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-xs font-medium border border-[#EBE5DD] hover:border-[#C25A3C] transition-colors whitespace-nowrap">
                      <i className="ri-pencil-line" />
                    </button>
                    {showDeleteConfirm === deal.id ? (
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleDelete(deal.id)} className="px-2 py-1.5 bg-red-500 text-white rounded-lg text-[10px] font-semibold whitespace-nowrap">Delete?</button>
                        <button onClick={() => setShowDeleteConfirm(null)} className="px-2 py-1.5 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-[10px] border border-[#EBE5DD] whitespace-nowrap">No</button>
                      </div>
                    ) : (
                      <button onClick={() => setShowDeleteConfirm(deal.id)} className="px-2.5 py-1.5 text-[#8A8A8A] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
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

function renderDealForm(
  fd: DealFormData,
  setFormData: (fd: DealFormData) => void,
  saveEdit: () => void,
  cancelEdit: () => void,
) {
  const u = (patch: Partial<DealFormData>) => setFormData({ ...fd, ...patch });
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Name *</label><input value={fd.name} onChange={(e) => u({ name: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Weight</label><input value={fd.weight} onChange={(e) => u({ weight: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Original Price</label><input type="number" value={fd.originalPrice} onChange={(e) => u({ originalPrice: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Deal Price</label><input type="number" value={fd.dealPrice} onChange={(e) => u({ dealPrice: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Discount %</label><input type="number" value={fd.discount} onChange={(e) => u({ discount: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <ImageUpload currentUrl={fd.image} onImageChange={(url) => u({ image: url })} label="Image" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Badge</label><input value={fd.badge} onChange={(e) => u({ badge: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Rating</label><input type="number" step="0.1" value={fd.rating} onChange={(e) => u({ rating: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Sold</label><input type="number" value={fd.soldCount} onChange={(e) => u({ soldCount: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Stock</label><input type="number" value={fd.totalStock} onChange={(e) => u({ totalStock: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Reviews</label><input type="number" value={fd.reviews} onChange={(e) => u({ reviews: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      <div className="flex gap-2 pt-2">
        <button onClick={saveEdit} className="px-4 py-2 bg-[#C25A3C] text-white rounded-lg text-sm font-semibold hover:bg-[#A3482E] transition-colors">Save</button>
        <button onClick={cancelEdit} className="px-4 py-2 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-sm font-medium border border-[#EBE5DD] hover:bg-[#EBE5DD] transition-colors">Cancel</button>
      </div>
    </div>
  );
}