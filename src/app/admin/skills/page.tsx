import Link from 'next/link';

export default async function AdminSkillsList() {
  let skills: any[] = [];
  try {
    const { getAllSkillsRaw } = await import('@/lib/queries/skills');
    skills = await getAllSkillsRaw();
  } catch {}

  const types = ['mastered', 'learning', 'tool'] as const;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Skills</h1>
          <p className="text-sm mt-1" style={{ color: '#6B6B80' }}>{skills.length} skills</p>
        </div>
        <Link href="/admin/skills/new"
          className="px-4 py-2.5 rounded-xl text-sm font-medium"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          + Tambah Skill
        </Link>
      </div>

      {types.map(type => {
        const filtered = skills.filter(s => s.type === type);
        if (filtered.length === 0) return null;
        return (
          <div key={type} className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4 capitalize">{type}</h2>
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #2A2A3A' }}>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#1A1A22' }}>
                    <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Name</th>
                    <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Category</th>
                    <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Proficiency</th>
                    <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s => (
                    <tr key={s.id} className="border-t hover:bg-white/5" style={{ borderColor: '#2A2A3A' }}>
                      <td className="px-4 py-3">
                        <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ backgroundColor: s.color }} />
                        <span className="text-white">{s.name}</span>
                      </td>
                      <td className="px-4 py-3 text-[#9B9BAE]">{s.category}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {[1,2,3,4,5].map(d => (
                            <div key={d} className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: d <= s.proficiency ? s.color : '#2A2A3A' }} />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/admin/skills/${s.id}`} className="text-[#C8FF00] hover:underline text-xs">Edit</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
