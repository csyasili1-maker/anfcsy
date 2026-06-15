import { useState, useCallback } from 'react';
import ImageUpload from './ImageUpload';

interface TestimonialFormData {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
  product: string;
}

type Testimonial = {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
  product: string;
};

const emptyForm = (nextId: number): TestimonialFormData => ({
  id: nextId, name: '', location: '', rating: 5, text: '', avatar: '', product: '',
});

interface Props {
  testimonials: Testimonial[];
  onSave: (testimonials: Testimonial[]) => void;
  onAdd: (testimonial: Testimonial) => void;
  onDelete: (id: number) => void;
  showSaved: () => void;
  editingId: number | null;
  setEditingId: (id: number | null) => void;
}

export default function TestimonialsTab({
  testimonials, onSave, onAdd, onDelete, showSaved, editingId, setEditingId,
}: Props) {
  const [formData, setFormData] = useState<TestimonialFormData | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

  const nextId = Math.max(...testimonials.map((t) => t.id), 0) + 1;

  const startEdit = useCallback((t: Testimonial) => {
    setFormData({
      id: t.id, name: t.name, location: t.location, rating: t.rating,
      text: t.text, avatar: t.avatar, product: t.product,
    });
    setIsAdding(false);
    setEditingId(t.id);
  }, [setEditingId]);

  const startAdd = useCallback(() => {
    setFormData(emptyForm(nextId));
    setIsAdding(true);
    setEditingId(-1);
  }, [nextId, setEditingId]);

  const itemFromForm = (fd: TestimonialFormData): Testimonial => ({
    id: fd.id, name: fd.name, location: fd.location, rating: fd.rating,
    text: fd.text, avatar: fd.avatar, product: fd.product,
  });

  const saveEdit = useCallback(() => {
    if (!formData) return;
    if (isAdding) {
      onAdd(itemFromForm(formData));
    } else {
      onSave(testimonials.map((t) => t.id === formData.id ? itemFromForm(formData) : t));
    }
    setEditingId(null); setFormData(null); setIsAdding(false); showSaved();
  }, [formData, isAdding, testimonials, onSave, onAdd, showSaved, setEditingId]);

  const cancelEdit = useCallback(() => {
    setEditingId(null); setFormData(null); setIsAdding(false);
  }, [setEditingId]);

  const handleDelete = useCallback((id: number) => {
    onDelete(id); setShowDeleteConfirm(null); showSaved();
  }, [onDelete, showSaved]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1A1A1A]">Testimonials</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#8A8A8A]">{testimonials.length} testimonials</span>
          <button onClick={startAdd} className="px-3 py-1.5 bg-[#C25A3C] text-white rounded-lg text-xs font-semibold hover:bg-[#A3482E] transition-colors whitespace-nowrap">
            <i className="ri-add-line mr-1" />Add New
          </button>
        </div>
      </div>

      {isAdding && formData && (
        <div className="bg-white rounded-2xl border-2 border-[#C25A3C] overflow-hidden">
          <div className="px-4 py-3 bg-[#FDF2ED] border-b border-[#C25A3C]/20">
            <h3 className="text-sm font-semibold text-[#C25A3C]">New Testimonial</h3>
          </div>
          <div className="p-4">{renderTestimonialForm(formData, setFormData, saveEdit, cancelEdit)}</div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#EBE5DD] overflow-hidden">
        <div className="divide-y divide-[#EBE5DD]">
          {testimonials.map((t) => (
            <div key={t.id} className="p-4">
              {editingId === t.id && formData && !isAdding ? (
                renderTestimonialForm(formData, setFormData, saveEdit, cancelEdit)
              ) : (
                <div className="flex items-start gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[#EBE5DD] shrink-0" width={40} height={40} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-[#1A1A1A]">{t.name}</h4>
                      <span className="text-[10px] text-[#8A8A8A]">({t.location})</span>
                      <span className="text-[10px] text-[#C4A35A] font-semibold">{t.rating}★</span>
                    </div>
                    <p className="text-[11px] text-[#4A4A4A] mt-1 line-clamp-2">{t.text}</p>
                    <p className="text-[10px] text-[#8A8A8A] mt-1">Product: {t.product}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => startEdit(t)} className="px-3 py-1.5 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-xs font-medium border border-[#EBE5DD] hover:border-[#C25A3C] transition-colors whitespace-nowrap">
                      <i className="ri-pencil-line" />
                    </button>
                    {showDeleteConfirm === t.id ? (
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleDelete(t.id)} className="px-2 py-1.5 bg-red-500 text-white rounded-lg text-[10px] font-semibold whitespace-nowrap">Delete?</button>
                        <button onClick={() => setShowDeleteConfirm(null)} className="px-2 py-1.5 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-[10px] border border-[#EBE5DD] whitespace-nowrap">No</button>
                      </div>
                    ) : (
                      <button onClick={() => setShowDeleteConfirm(t.id)} className="px-2.5 py-1.5 text-[#8A8A8A] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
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

function renderTestimonialForm(
  fd: TestimonialFormData,
  setFormData: (fd: TestimonialFormData) => void,
  saveEdit: () => void,
  cancelEdit: () => void,
) {
  const u = (patch: Partial<TestimonialFormData>) => setFormData({ ...fd, ...patch });
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Name *</label><input value={fd.name} onChange={(e) => u({ name: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Location</label><input value={fd.location} onChange={(e) => u({ location: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Product</label><input value={fd.product} onChange={(e) => u({ product: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
        <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Rating (1-5)</label><input type="number" min="1" max="5" value={fd.rating} onChange={(e) => u({ rating: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      </div>
      <div><label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">Review Text</label><textarea value={fd.text} onChange={(e) => u({ text: e.target.value })} rows={3} className="w-full mt-1 px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]" /></div>
      <ImageUpload currentUrl={fd.avatar} onImageChange={(url) => u({ avatar: url })} label="Avatar" previewWidth={40} previewHeight={40} />
      <div className="flex gap-2 pt-2">
        <button onClick={saveEdit} className="px-4 py-2 bg-[#C25A3C] text-white rounded-lg text-sm font-semibold hover:bg-[#A3482E] transition-colors">Save</button>
        <button onClick={cancelEdit} className="px-4 py-2 bg-[#FDFBF7] text-[#4A4A4A] rounded-lg text-sm font-medium border border-[#EBE5DD] hover:bg-[#EBE5DD] transition-colors">Cancel</button>
      </div>
    </div>
  );
}