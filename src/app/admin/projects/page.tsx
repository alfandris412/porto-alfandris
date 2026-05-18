import Link from 'next/link';

export default async function AdminProjectsList() {
  let projects: any[] = [];
  try {
    const { getAllProjectsRaw } = await import('@/lib/queries/projects');
    projects = await getAllProjectsRaw();
  } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-sm mt-1" style={{ color: '#6B6B80' }}>{projects.length} proyek</p>
        </div>
        <Link href="/admin/projects/new"
          className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
          + Tambah Proyek
        </Link>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #2A2A3A' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#1A1A22' }}>
              <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">#</th>
              <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Name</th>
              <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Category</th>
              <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Status</th>
              <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Featured</th>
              <th className="text-left px-4 py-3 text-[#6B6B80] font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => (
              <tr key={p.id} className="border-t hover:bg-white/5 transition-colors"
                  style={{ borderColor: '#2A2A3A' }}>
                <td className="px-4 py-3 text-[#6B6B80]">{i + 1}</td>
                <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                <td className="px-4 py-3"><span className="tag text-[10px]">{p.category}</span></td>
                <td className="px-4 py-3 text-[#9B9BAE]">{p.status}</td>
                <td className="px-4 py-3">{p.featured ? '⭐' : '—'}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/projects/${p.id}`}
                    className="text-[#C8FF00] hover:underline text-xs mr-3">Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {projects.length === 0 && (
          <div className="text-center py-10 text-[#6B6B80]">Belum ada proyek</div>
        )}
      </div>
    </div>
  );
}
