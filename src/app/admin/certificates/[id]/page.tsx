'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function EditCertificatePage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    name_id: '', name_en: '', issuer: '', issuer_color: '#C8FF00',
    category: 'webdev', date_issued: '', credential_id: '', verify_url: '',
    desc_id: '', desc_en: '',
  });

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase.from('certificates').select('*').eq('id', id).single();
      if (data) {
        setForm({
          name_id: data.name_id || '', name_en: data.name_en || '',
          issuer: data.issuer || '', issuer_color: data.issuer_color || '#C8FF00',
          category: data.category || 'webdev', date_issued: data.date_issued || '',
          credential_id: data.credential_id || '', verify_url: data.verify_url || '',
          desc_id: data.desc_id || '', desc_en: data.desc_en || '',
        });
      }
      setFetching(false);
    }
    load();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('certificates').update(form as any).eq('id', id);
      if (error) throw error;
      toast.success('Sertifikat diperbarui!');
      router.push('/admin/certificates'); router.refresh();
    } catch (err: any) { toast.error(err.message); }
    setLoading(false);
  };

  const cls = 'w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] outline-none focus:ring-2 focus:ring-[#C8FF00]/50';
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  if (fetching) return <div className="text-[#6B6B80]">Loading...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Edit Sertifikat</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Nama</label>
              <input value={form.name_id} onChange={e => update('name_id', e.target.value)} className={cls} style={sty} required /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Name</label>
              <input value={form.name_en} onChange={e => update('name_en', e.target.value)} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Penerbit</label>
              <input value={form.issuer} onChange={e => update('issuer', e.target.value)} className={cls} style={sty} required /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Kategori</label>
              <select value={form.category} onChange={e => update('category', e.target.value)} className={cls} style={sty}>
                <option value="webdev">Web Dev</option><option value="cloud">Cloud</option><option value="ai">AI</option>
                <option value="design">Design</option><option value="academic">Academic</option><option value="other">Other</option>
              </select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Tanggal Terbit</label>
              <input value={form.date_issued} onChange={e => update('date_issued', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Credential ID</label>
              <input value={form.credential_id} onChange={e => update('credential_id', e.target.value)} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Deskripsi</label>
              <textarea value={form.desc_id} onChange={e => update('desc_id', e.target.value)} rows={3} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Description</label>
              <textarea value={form.desc_en} onChange={e => update('desc_en', e.target.value)} rows={3} className={cls} style={sty} /></div>
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-xl font-medium text-sm disabled:opacity-50"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </form>
    </div>
  );
}
