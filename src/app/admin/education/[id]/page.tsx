'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function EditEducationPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    institution: '', degree_id: '', degree_en: '', level: '',
    period_start: '', period_end: '', status: 'graduated', location: '', gpa: '',
  });

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase.from('education').select('*').eq('id', id).single();
      if (data) {
        setForm({
          institution: data.institution || '', degree_id: data.degree_id || '',
          degree_en: data.degree_en || '', level: data.level || '',
          period_start: data.period_start || '', period_end: data.period_end || '',
          status: data.status || 'graduated', location: data.location || '', gpa: data.gpa || '',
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
      const { error } = await supabase.from('education').update(form as any).eq('id', id);
      if (error) throw error;
      toast.success('Pendidikan diperbarui!');
      router.push('/admin/education'); router.refresh();
    } catch (err: any) { toast.error(err.message); }
    setLoading(false);
  };

  const cls = 'w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] outline-none focus:ring-2 focus:ring-[#C8FF00]/50';
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  if (fetching) return <div className="text-[#6B6B80]">Loading...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Edit Pendidikan</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Institusi</label>
            <input value={form.institution} onChange={e => update('institution', e.target.value)} className={cls} style={sty} required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Jurusan</label>
              <input value={form.degree_id} onChange={e => update('degree_id', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Degree</label>
              <input value={form.degree_en} onChange={e => update('degree_en', e.target.value)} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Level</label>
              <input value={form.level} onChange={e => update('level', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Mulai</label>
              <input value={form.period_start} onChange={e => update('period_start', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Selesai</label>
              <input value={form.period_end} onChange={e => update('period_end', e.target.value)} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Status</label>
              <select value={form.status} onChange={e => update('status', e.target.value)} className={cls} style={sty}>
                <option value="graduated">Lulus</option><option value="ongoing">Sedang Berjalan</option>
              </select></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Lokasi</label>
              <input value={form.location} onChange={e => update('location', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">IPK/Nilai</label>
              <input value={form.gpa} onChange={e => update('gpa', e.target.value)} className={cls} style={sty} /></div>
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
