'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function EditSkillPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    name: '', type: 'mastered', category: 'frontend', proficiency: 3,
    confidence: 'comfortable', experience: '', color: '#C8FF00',
    use_case_id: '', use_case_en: '', progress: 'just_started',
    why_id: '', why_en: '', resource: '', timeline: '',
  });

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase.from('skills').select('*').eq('id', id).single();
      if (data) {
        setForm({
          name: data.name || '', type: data.type || 'mastered',
          category: data.category || 'frontend', proficiency: data.proficiency || 3,
          confidence: data.confidence || 'comfortable', experience: data.experience || '',
          color: data.color || '#C8FF00',
          use_case_id: data.use_case_id || '', use_case_en: data.use_case_en || '',
          progress: data.progress || 'just_started',
          why_id: data.why_id || '', why_en: data.why_en || '',
          resource: data.resource || '', timeline: data.timeline || '',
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
      const { error } = await supabase.from('skills').update(form as any).eq('id', id);
      if (error) throw error;
      toast.success('Skill diperbarui!');
      router.push('/admin/skills'); router.refresh();
    } catch (err: any) { toast.error(err.message); }
    setLoading(false);
  };

  const cls = 'w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] outline-none focus:ring-2 focus:ring-[#C8FF00]/50';
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };
  const update = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  if (fetching) return <div className="text-[#6B6B80]">Loading...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Edit Skill</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Nama</label>
              <input value={form.name} onChange={e => update('name', e.target.value)} className={cls} style={sty} required /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Warna</label>
              <input type="color" value={form.color} onChange={e => update('color', e.target.value)} className="h-12 w-full rounded-xl cursor-pointer" /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Tipe</label>
              <select value={form.type} onChange={e => update('type', e.target.value)} className={cls} style={sty}>
                <option value="mastered">Mastered</option><option value="learning">Learning</option><option value="tool">Tool</option>
              </select></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Kategori</label>
              <select value={form.category} onChange={e => update('category', e.target.value)} className={cls} style={sty}>
                <option value="frontend">Frontend</option><option value="backend">Backend</option><option value="database">Database</option>
                <option value="devops">DevOps</option><option value="design">Design</option>
              </select></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Proficiency (1-5)</label>
              <input type="number" min={1} max={5} value={form.proficiency} onChange={e => update('proficiency', +e.target.value)} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Use Case</label>
              <input value={form.use_case_id} onChange={e => update('use_case_id', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Use Case</label>
              <input value={form.use_case_en} onChange={e => update('use_case_en', e.target.value)} className={cls} style={sty} /></div>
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
