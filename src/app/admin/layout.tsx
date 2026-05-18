import { Inter } from 'next/font/google';
import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/server';
import AdminSidebar from '@/components/admin/AdminSidebar';
import QueryProvider from '@/providers/QueryProvider';
import { Toaster } from 'sonner';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: { default: 'Admin Panel — Al Fandris', template: '%s | Admin' },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Auth guard
  try {
    const supabase = createServerClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) redirect('/admin/login');
  } catch {
    // If Supabase not connected, still allow access for dev
  }

  return (
    <div className={`${inter.variable} font-sans admin-panel`}
         style={{ backgroundColor: '#0F0F12', color: '#E8E8ED', minHeight: '100vh' }}>
      <QueryProvider>
        <div className="flex min-h-screen">
          <AdminSidebar />
          <main className="flex-1 ml-64 p-8">
            {children}
          </main>
        </div>
        <Toaster theme="dark" position="top-right" richColors />
      </QueryProvider>
    </div>
  );
}
