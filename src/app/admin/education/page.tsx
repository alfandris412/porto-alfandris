import Link from 'next/link';

export default async function AdminEducationList() {
  let edu: any[] = [];
  try {
    const { getAllEducationRaw } = await import('@/lib/queries/education');
    edu = await getAllEducationRaw();
  } catch {}

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-8">Education</h1>
      <div className="space-y-4">
        {edu.map(e => (
          <div key={e.id} className="p-6 rounded-xl flex items-center justify-between"
               style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
            <div>
              <h3 className="font-semibold text-white">{e.institution}</h3>
              <p className="text-sm text-[#9B9BAE]">{e.degree_id}</p>
              <p className="text-xs text-[#6B6B80]">{e.period_start} — {e.period_end}</p>
            </div>
            <Link href={`/admin/education/${e.id}`} className="text-[#C8FF00] text-xs hover:underline">Edit</Link>
          </div>
        ))}
        {edu.length === 0 && <div className="text-center py-10 text-[#6B6B80]">Belum ada data</div>}
      </div>
    </div>
  );
}
