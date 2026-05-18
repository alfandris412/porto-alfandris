'use client';

import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

interface Props {
  bucket?: string;
  path?: string;
  onUpload: (url: string) => void;
  currentUrl?: string;
}

export default function ImageUploader({ bucket = 'portfolio-media', path = 'uploads', onUpload, currentUrl }: Props) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentUrl || '');

  const handleUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const supabase = createClient();
    const filePath = `${path}/${Date.now()}-${file.name}`;

    const { data, error } = await supabase.storage.from(bucket).upload(filePath, file, { upsert: true });
    if (error) {
      toast.error('Upload gagal: ' + error.message);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
    setPreview(urlData.publicUrl);
    onUpload(urlData.publicUrl);
    toast.success('Upload berhasil!');
    setUploading(false);
  }, [bucket, path, onUpload]);

  return (
    <div>
      <div className="border-2 border-dashed rounded-xl p-6 text-center transition-all hover:border-[#C8FF00]/40"
           style={{ borderColor: '#2A2A3A', backgroundColor: '#1A1A22' }}>
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="max-h-40 mx-auto rounded-lg object-cover" />
            <button onClick={() => { setPreview(''); onUpload(''); }}
                    className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
              ×
            </button>
          </div>
        ) : (
          <label className="cursor-pointer block">
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            <div className="text-[#6B6B80] text-sm">
              {uploading ? 'Uploading...' : '📁 Klik atau drag untuk upload gambar'}
            </div>
          </label>
        )}
      </div>
    </div>
  );
}
