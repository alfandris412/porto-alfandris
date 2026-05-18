export default async function AdminDashboard() {
  let stats = { projects: 0, skills: 0, certificates: 0, education: 0 };

  try {
    const { createServerClient } = await import('@/lib/supabase/server');
    const supabase = createServerClient();
    
    const [p, s, c, e] = await Promise.all([
      supabase.from('projects').select('id', { count: 'exact', head: true }),
      supabase.from('skills').select('id', { count: 'exact', head: true }),
      supabase.from('certificates').select('id', { count: 'exact', head: true }),
      supabase.from('education').select('id', { count: 'exact', head: true }),
    ]);
    stats = {
      projects: p.count ?? 0,
      skills: s.count ?? 0,
      certificates: c.count ?? 0,
      education: e.count ?? 0,
    };
  } catch {}

  const cards = [
    { label: 'Projects', value: stats.projects, icon: '📁', href: '/admin/projects' },
    { label: 'Skills', value: stats.skills, icon: '🛠️', href: '/admin/skills' },
    { label: 'Certificates', value: stats.certificates, icon: '🏆', href: '/admin/certificates' },
    { label: 'Education', value: stats.education, icon: '🎓', href: '/admin/education' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: '#6B6B80' }}>Selamat datang di panel admin portfolio</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((card) => (
          <a key={card.label} href={card.href}
             className="p-6 rounded-xl transition-all duration-300 hover:border-[#C8FF00]/30 group"
             style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{card.icon}</span>
              <span className="text-3xl font-bold text-white group-hover:text-[#C8FF00] transition-colors">
                {card.value}
              </span>
            </div>
            <p className="text-sm font-medium" style={{ color: '#9B9BAE' }}>{card.label}</p>
          </a>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: '+ New Project', href: '/admin/projects/new' },
            { label: '+ New Skill', href: '/admin/skills/new' },
            { label: '+ New Certificate', href: '/admin/certificates/new' },
            { label: '⚙️ Settings', href: '/admin/settings' },
          ].map((action) => (
            <a key={action.label} href={action.href}
               className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
                          hover:bg-[#C8FF00] hover:text-[#0A0A0F]"
               style={{ backgroundColor: '#1F1F2A', color: '#C8FF00', border: '1px solid #C8FF00/20' }}>
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
