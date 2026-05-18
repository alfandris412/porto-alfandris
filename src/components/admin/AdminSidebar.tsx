'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { label: '📊 Dashboard', href: '/admin' },
  { label: '📁 Projects', href: '/admin/projects' },
  { label: '🛠️ Skills', href: '/admin/skills' },
  { label: '🏆 Certificates', href: '/admin/certificates' },
  { label: '🎓 Education', href: '/admin/education' },
  { label: '⚙️ Settings', href: '/admin/settings' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 flex flex-col"
           style={{ backgroundColor: '#1A1A22', borderRight: '1px solid #2A2A3A' }}>
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: '#2A2A3A' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
               style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>AF</div>
          <div>
            <span className="font-semibold text-sm text-white">AF Admin</span>
            <p className="text-[10px]" style={{ color: '#6B6B80' }}>Portfolio CMS</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}
            className={cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
              isActive(item.href)
                ? 'text-[#C8FF00] bg-[#C8FF00]/10 border-l-2 border-[#C8FF00]'
                : 'text-[#9B9BAE] hover:text-white hover:bg-white/5'
            )}>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 space-y-2 border-t" style={{ borderColor: '#2A2A3A' }}>
        <a href="/" target="_blank" rel="noopener noreferrer"
           className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-[#9B9BAE] hover:text-[#C8FF00] transition-colors">
          🌐 View Portfolio →
        </a>
        <button onClick={handleLogout}
                className="flex items-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm text-[#9B9BAE] hover:text-red-400 transition-colors">
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
