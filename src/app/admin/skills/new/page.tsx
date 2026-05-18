'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function NewSkillPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', type: 'mastered', category: 'frontend', order_index: 0,
    experience: '', proficiency: 3, confidence: 'comfortable',
    use_case_id: '', use_case_en: '', color: '#C8FF00',
    progress: 'just_started', why_id: '', why_en: '', resource: '', timeline: '',
  });

  const update = (key: string, value: any) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('skills').insert([form] as any);
      if (error) throw error;
      toast.success('Skill berhasil ditambahkan!');
      router.push('/admin/skills');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || 'Gagal menyimpan');
    }
    setLoading(false);
  };

  const cls = `w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80]
               outline-none focus:ring-2 focus:ring-[#C8FF00]/50 transition-all`;
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Tambah Skill Baru</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Nama Skill</label>
              <input value={form.name} onChange={e => update('name', e.target.value)} required className={cls} style={sty} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Color</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={form.color} onChange={e => update('color', e.target.value)} className="w-10 h-10 rounded" />
                <input value={form.color} onChange={e => update('color', e.target.value)} className={cls} style={sty} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Type</label>
              <select value={form.type} onChange={e => update('type', e.target.value)} className={cls} style={sty}>
                <option value="mastered">Mastered</option>
                <option value="learning">Learning</option>
                <option value="tool">Tool</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Category</label>
              <select value={form.category} onChange={e => update('category', e.target.value)} className={cls} style={sty}>
                {['frontend','backend','database','devops','design','mobile','ai'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Proficiency (1-5)</label>
              <input type="number" min={1} max={5} value={form.proficiency}
                onChange={e => update('proficiency', parseInt(e.target.value))} className={cls} style={sty} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">Experience</label>
            <input value={form.experience} onChange={e => update('experience', e.target.value)}
              className={cls} style={sty} placeholder="2 tahun" />
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-xl font-medium text-sm disabled:opacity-50"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          {loading ? 'Menyimpan...' : 'Simpan Skill'}
        </button>
      </form>
    </div>
  );
}
