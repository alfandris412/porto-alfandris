'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import BilingualInput from '@/components/admin/BilingualInput';
import { toast } from 'sonner';

export default function NewCertificatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name_id: '', name_en: '', issuer: '', issuer_color: '#C8FF00',
    category: 'webdev', date_issued: '', credential_id: '', verify_url: '',
    desc_id: '', desc_en: '',
  });
  const update = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));
  const cls = 'w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] outline-none focus:ring-2 focus:ring-[#C8FF00]/50';
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('certificates').insert([form] as any);
      if (error) throw error;
      toast.success('Sertifikat ditambahkan!');
      router.push('/admin/certificates'); router.refresh();
    } catch (err: any) { toast.error(err.message); }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Tambah Sertifikat</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <BilingualInput labelId="Nama (ID)" labelEn="Name (EN)"
            valueId={form.name_id} valueEn={form.name_en}
            onChangeId={v => update('name_id', v)} onChangeEn={v => update('name_en', v)} />
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Issuer</label>
              <input value={form.issuer} onChange={e => update('issuer', e.target.value)} required className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Date</label>
              <input value={form.date_issued} onChange={e => update('date_issued', e.target.value)} className={cls} style={sty} placeholder="2024" /></div>
          </div>
          <BilingualInput labelId="Deskripsi (ID)" labelEn="Description (EN)" textarea
            valueId={form.desc_id} valueEn={form.desc_en}
            onChangeId={v => update('desc_id', v)} onChangeEn={v => update('desc_en', v)} />
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-medium text-sm disabled:opacity-50"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          {loading ? 'Menyimpan...' : 'Simpan'}
        </button>
      </form>
    </div>
  );
}
