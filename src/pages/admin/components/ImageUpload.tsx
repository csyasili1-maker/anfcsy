import { useState, useRef } from 'react';

interface ImageUploadProps {
  currentUrl: string;
  onImageChange: (dataUrl: string) => void;
  label?: string;
  previewWidth?: number;
  previewHeight?: number;
}

export default function ImageUpload({
  currentUrl,
  onImageChange,
  label = 'Image',
  previewWidth = 64,
  previewHeight = 80,
}: ImageUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [useFile, setUseFile] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onImageChange(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        <label className="text-[10px] text-[#8A8A8A] uppercase font-semibold">{label}</label>
        <button
          type="button"
          onClick={() => setUseFile(!useFile)}
          className={`text-[10px] font-medium underline transition-colors ${useFile ? 'text-[#C25A3C]' : 'text-[#8A8A8A]'}`}
        >
          {useFile ? 'Use URL instead' : 'Upload file'}
        </button>
      </div>
      {useFile ? (
        <div className="space-y-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-xs text-[#4A4A4A] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-[#FDF2ED] file:text-[#C25A3C] hover:file:bg-[#FAE0D6] cursor-pointer"
          />
          {currentUrl && currentUrl.startsWith('data:') && (
            <img
              src={currentUrl}
              alt="preview"
              className="rounded-lg border border-[#EBE5DD] object-cover"
              style={{ width: previewWidth, height: previewHeight }}
              width={previewWidth}
              height={previewHeight}
            />
          )}
        </div>
      ) : (
        <div>
          <input
            value={currentUrl && !currentUrl.startsWith('data:') ? currentUrl : ''}
            onChange={(e) => onImageChange(e.target.value)}
            placeholder="https://..."
            className="w-full px-3 py-2 bg-[#FDFBF7] border border-[#EBE5DD] rounded-lg text-sm focus:outline-none focus:border-[#C25A3C]"
          />
          {currentUrl && !currentUrl.startsWith('data:') && (
            <img
              src={currentUrl}
              alt="preview"
              className="mt-2 rounded-lg border border-[#EBE5DD] object-cover"
              style={{ width: previewWidth, height: previewHeight }}
              width={previewWidth}
              height={previewHeight}
            />
          )}
        </div>
      )}
    </div>
  );
}