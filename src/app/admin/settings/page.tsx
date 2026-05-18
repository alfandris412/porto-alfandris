'use client';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    availability: 'open',
    contact_email: 'alfandris.04@gmail.com',
    cv_url: '#',
    hero_bio_id: '',
    hero_bio_en: '',
    github: '', linkedin: '', instagram: '', whatsapp: '',
  });

  useEffect(() => {
    async function load() {
      try {
        const supabase = createClient();
        const { data } = await supabase.from('site_settings').select('*');
        if (!data) return;
        const map: Record<string, any> = {};
        (data as any[]).forEach((s: any) => { map[s.key] = s.value; });
        setSettings({
          availability: (map.availability as string) || 'open',
          contact_email: (map.contact_email as string) || '',
          cv_url: (map.cv_url as string) || '#',
          hero_bio_id: (map.hero_bio as any)?.id || '',
          hero_bio_en: (map.hero_bio as any)?.en || '',
          github: (map.social_links as any)?.github || '',
          linkedin: (map.social_links as any)?.linkedin || '',
          instagram: (map.social_links as any)?.instagram || '',
          whatsapp: (map.social_links as any)?.whatsapp || '',
        });
      } catch {}
    }
    load();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const updates = [
        { key: 'availability', value: JSON.stringify(settings.availability) },
        { key: 'contact_email', value: JSON.stringify(settings.contact_email) },
        { key: 'cv_url', value: JSON.stringify(settings.cv_url) },
        { key: 'hero_bio', value: JSON.stringify({ id: settings.hero_bio_id, en: settings.hero_bio_en }) },
        { key: 'social_links', value: JSON.stringify({ github: settings.github, linkedin: settings.linkedin, instagram: settings.instagram, whatsapp: settings.whatsapp }) },
      ];
      for (const u of updates) {
        const { error } = await supabase.from('site_settings').upsert({ key: u.key, value: JSON.parse(u.value) } as any);
        if (error) throw error;
      }
      toast.success('Settings tersimpan!');
    } catch (err: any) { toast.error(err.message); }
    setLoading(false);
  };

  const cls = 'w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] outline-none focus:ring-2 focus:ring-[#C8FF00]/50';
  const sty = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };
  const update = (k: string, v: string) => setSettings(p => ({ ...p, [k]: v }));

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Settings</h1>
      <div className="space-y-6">
        {/* Profile */}
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <h2 className="text-lg font-semibold text-white">Profile</h2>
          <div>
            <label className="block text-xs mb-1.5 text-[#9B9BAE]">Availability</label>
            <select value={settings.availability} onChange={e => update('availability', e.target.value)} className={cls} style={sty}>
              <option value="open">Open to Projects</option>
              <option value="busy">Busy</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1.5 text-[#9B9BAE]">Email</label>
            <input value={settings.contact_email} onChange={e => update('contact_email', e.target.value)} className={cls} style={sty} />
          </div>
          <div>
            <label className="block text-xs mb-1.5 text-[#9B9BAE]">CV URL</label>
            <input value={settings.cv_url} onChange={e => update('cv_url', e.target.value)} className={cls} style={sty} />
          </div>
          <div>
            <label className="block text-xs mb-1.5 text-[#9B9BAE]">🇮🇩 Hero Bio (ID)</label>
            <textarea value={settings.hero_bio_id} onChange={e => update('hero_bio_id', e.target.value)} rows={3} className={cls} style={sty} />
          </div>
          <div>
            <label className="block text-xs mb-1.5 text-[#9B9BAE]">🇬🇧 Hero Bio (EN)</label>
            <textarea value={settings.hero_bio_en} onChange={e => update('hero_bio_en', e.target.value)} rows={3} className={cls} style={sty} />
          </div>
        </div>

        {/* Social */}
        <div className="p-6 rounded-xl space-y-4" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
          <h2 className="text-lg font-semibold text-white">Social Links</h2>
          {['github','linkedin','instagram','whatsapp'].map(s => (
            <div key={s}>
              <label className="block text-xs mb-1.5 text-[#9B9BAE] capitalize">{s}</label>
              <input value={(settings as any)[s]} onChange={e => update(s, e.target.value)} className={cls} style={sty} />
            </div>
          ))}
        </div>

        <button onClick={handleSave} disabled={loading}
          className="w-full py-3 rounded-xl font-medium text-sm disabled:opacity-50"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          {loading ? 'Menyimpan...' : 'Simpan Settings'}
        </button>
      </div>
    </div>
  );
}
