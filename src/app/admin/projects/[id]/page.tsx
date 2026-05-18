'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function EditProjectPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    name: '', slug: '', category: 'fullstack', status: 'completed', featured: false,
    subtitle_id: '', subtitle_en: '', short_desc_id: '', short_desc_en: '',
    challenge_id: '', challenge_en: '', solution_id: '', solution_en: '',
    outcome_id: '', outcome_en: '', link_official: '', link_demo: '', link_github: '',
    role: 'Full Stack Developer', timeline: '', team_size: 'Solo', client: 'Personal Project',
  });

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase.from('projects').select('*').eq('id', id).single();
      if (data) {
        setForm({
          name: data.name || '', slug: data.slug || '',
          category: data.category || 'fullstack', status: data.status || 'completed',
          featured: data.featured || false,
          subtitle_id: data.subtitle_id || '', subtitle_en: data.subtitle_en || '',
          short_desc_id: data.short_desc_id || '', short_desc_en: data.short_desc_en || '',
          challenge_id: data.challenge_id || '', challenge_en: data.challenge_en || '',
          solution_id: data.solution_id || '', solution_en: data.solution_en || '',
          outcome_id: data.outcome_id || '', outcome_en: data.outcome_en || '',
          link_official: data.link_official || '', link_demo: data.link_demo || '',
          link_github: data.link_github || '',
          role: data.role || '', timeline: data.timeline || '',
          team_size: data.team_size || 'Solo', client: data.client || '',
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
      const { error } = await supabase.from('projects').update(form as any).eq('id', id);
      if (error) throw error;
      toast.success('Proyek berhasil diperbarui!');
      router.push('/admin/projects'); router.refresh();
    } catch (err: any) { toast.error(err.message); }
    setLoading(false);
  };

  const cls = 'w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] outline-none focus:ring-2 focus:ring-[#C8FF00]/50';
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };
  const update = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  if (fetching) return <div className="text-[#6B6B80]">Loading...</div>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-white mb-8">Edit Proyek</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs mb-1.5 text-[#9B9BAE]">Nama Proyek</label>
              <input value={form.name} onChange={e => update('name', e.target.value)} className={cls} style={sty} required />
            </div>
            <div>
              <label className="block text-xs mb-1.5 text-[#9B9BAE]">Slug</label>
              <input value={form.slug} onChange={e => update('slug', e.target.value)} className={cls} style={sty} required />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs mb-1.5 text-[#9B9BAE]">Kategori</label>
              <select value={form.category} onChange={e => update('category', e.target.value)} className={cls} style={sty}>
                <option value="fullstack">Full Stack</option><option value="frontend">Frontend</option>
                <option value="backend">Backend</option><option value="mobile">Mobile</option><option value="ai">AI</option>
              </select>
            </div>
            <div>
              <label className="block text-xs mb-1.5 text-[#9B9BAE]">Status</label>
              <select value={form.status} onChange={e => update('status', e.target.value)} className={cls} style={sty}>
                <option value="completed">Completed</option><option value="in_progress">In Progress</option><option value="maintained">Maintained</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm text-[#9B9BAE]">
                <input type="checkbox" checked={form.featured} onChange={e => update('featured', e.target.checked)} /> Featured
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Subtitle</label>
              <input value={form.subtitle_id} onChange={e => update('subtitle_id', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Subtitle</label>
              <input value={form.subtitle_en} onChange={e => update('subtitle_en', e.target.value)} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Deskripsi Singkat</label>
              <textarea value={form.short_desc_id} onChange={e => update('short_desc_id', e.target.value)} rows={3} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Short Description</label>
              <textarea value={form.short_desc_en} onChange={e => update('short_desc_en', e.target.value)} rows={3} className={cls} style={sty} /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Role</label>
              <input value={form.role} onChange={e => update('role', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Timeline</label>
              <input value={form.timeline} onChange={e => update('timeline', e.target.value)} className={cls} style={sty} /></div>
            <div><label className="block text-xs mb-1.5 text-[#9B9BAE]">Team Size</label>
              <input value={form.team_size} onChange={e => update('team_size', e.target.value)} className={cls} style={sty} /></div>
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
