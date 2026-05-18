import Link from 'next/link';

export default async function AdminCertificatesList() {
  let certs: any[] = [];
  try {
    const { getAllCertificatesRaw } = await import('@/lib/queries/certificates');
    certs = await getAllCertificatesRaw();
  } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Certificates</h1>
        <Link href="/admin/certificates/new"
          className="px-4 py-2.5 rounded-xl text-sm font-medium"
          style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>+ Tambah</Link>
      </div>
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #2A2A3A' }}>
        <table className="w-full text-sm">
          <thead><tr style={{ backgroundColor: '#1A1A22' }}>
            <th className="text-left px-4 py-3 text-[#6B6B80]">Name</th>
            <th className="text-left px-4 py-3 text-[#6B6B80]">Issuer</th>
            <th className="text-left px-4 py-3 text-[#6B6B80]">Actions</th>
          </tr></thead>
          <tbody>{certs.map(c => (
            <tr key={c.id} className="border-t hover:bg-white/5" style={{ borderColor: '#2A2A3A' }}>
              <td className="px-4 py-3 text-white">{c.name_id}</td>
              <td className="px-4 py-3" style={{ color: c.issuer_color }}>{c.issuer}</td>
              <td className="px-4 py-3">
                <Link href={`/admin/certificates/${c.id}`} className="text-[#C8FF00] text-xs">Edit</Link>
              </td>
            </tr>
          ))}</tbody>
        </table>
        {certs.length === 0 && <div className="text-center py-10 text-[#6B6B80]">Belum ada</div>}
      </div>
    </div>
  );
}
