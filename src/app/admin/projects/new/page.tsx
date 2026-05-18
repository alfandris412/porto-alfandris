'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import BilingualInput from '@/components/admin/BilingualInput';
import { toast } from 'sonner';

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', slug: '', category: 'fullstack', status: 'completed', featured: false, order_index: 0,
    subtitle_id: '', subtitle_en: '', short_desc_id: '', short_desc_en: '',
    challenge_id: '', challenge_en: '', solution_id: '', solution_en: '', outcome_id: '', outcome_en: '',
    link_official: '', link_demo: '', link_github: '',
    role: 'Full Stack Developer', timeline: '', team_size: 'Solo', client: 'Personal Project',
  });

  const updateField = (key: string, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === 'name') {
      setForm((prev) => ({ ...prev, slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('projects').insert([form] as any);
      if (error) throw error;
      toast.success('Proyek berhasil ditambahkan!');
      router.push('/admin/projects');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || 'Gagal menyimpan');
    }
    setLoading(false);
  };

  const inputCls = `w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80]
                    outline-none focus:ring-2 focus:ring-[#C8FF00]/50 transition-all`;
  const inputStyle = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-white mb-8">Tambah Proyek Baru</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <h2 className="text-lg font-semibold text-white">Info Dasar</h2>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Nama Proyek</label>
            <input value={form.name} onChange={(e) => updateField('name', e.target.value)}
              required className={inputCls} style={inputStyle} placeholder="BukuKuBuku+" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Slug</label>
            <input value={form.slug} onChange={(e) => updateField('slug', e.target.value)}
              required className={inputCls} style={inputStyle} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Category</label>
              <select value={form.category} onChange={(e) => updateField('category', e.target.value)}
                className={inputCls} style={inputStyle}>
                {['fullstack','frontend','backend','mobile','ai'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Status</label>
              <select value={form.status} onChange={(e) => updateField('status', e.target.value)}
                className={inputCls} style={inputStyle}>
                {['completed','in_progress','maintained'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-[#9B9BAE]">
            <input type="checkbox" checked={form.featured}
              onChange={(e) => updateField('featured', e.target.checked)} />
            Featured Project
          </label>
        </div>

        {/* Bilingual Content */}
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <h2 className="text-lg font-semibold text-white">Konten Bilingual</h2>
          <BilingualInput labelId="Subtitle (ID)" labelEn="Subtitle (EN)"
            valueId={form.subtitle_id} valueEn={form.subtitle_en}
            onChangeId={(v) => updateField('subtitle_id', v)} onChangeEn={(v) => updateField('subtitle_en', v)} />
          <BilingualInput labelId="Deskripsi Singkat (ID)" labelEn="Short Description (EN)" textarea
            valueId={form.short_desc_id} valueEn={form.short_desc_en}
            onChangeId={(v) => updateField('short_desc_id', v)} onChangeEn={(v) => updateField('short_desc_en', v)} />
          <BilingualInput labelId="Tantangan (ID)" labelEn="Challenge (EN)" textarea
            valueId={form.challenge_id} valueEn={form.challenge_en}
            onChangeId={(v) => updateField('challenge_id', v)} onChangeEn={(v) => updateField('challenge_en', v)} />
          <BilingualInput labelId="Solusi (ID)" labelEn="Solution (EN)" textarea
            valueId={form.solution_id} valueEn={form.solution_en}
            onChangeId={(v) => updateField('solution_id', v)} onChangeEn={(v) => updateField('solution_en', v)} />
          <BilingualInput labelId="Hasil (ID)" labelEn="Outcome (EN)" textarea
            valueId={form.outcome_id} valueEn={form.outcome_en}
            onChangeId={(v) => updateField('outcome_id', v)} onChangeEn={(v) => updateField('outcome_en', v)} />
        </div>

        {/* Links & Meta */}
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <h2 className="text-lg font-semibold text-white">Links & Meta</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Demo URL</label>
              <input value={form.link_demo} onChange={(e) => updateField('link_demo', e.target.value)}
                className={inputCls} style={inputStyle} placeholder="https://" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">GitHub URL</label>
              <input value={form.link_github} onChange={(e) => updateField('link_github', e.target.value)}
                className={inputCls} style={inputStyle} placeholder="https://github.com/..." />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Role</label>
              <input value={form.role} onChange={(e) => updateField('role', e.target.value)}
                className={inputCls} style={inputStyle} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Timeline</label>
              <input value={form.timeline} onChange={(e) => updateField('timeline', e.target.value)}
                className={inputCls} style={inputStyle} placeholder="2024" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Team Size</label>
              <input value={form.team_size} onChange={(e) => updateField('team_size', e.target.value)}
                className={inputCls} style={inputStyle} />
            </div>
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-xl font-medium text-sm transition-all disabled:opacity-50"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          {loading ? 'Menyimpan...' : 'Simpan Proyek'}
        </button>
      </form>
    </div>
  );
}
