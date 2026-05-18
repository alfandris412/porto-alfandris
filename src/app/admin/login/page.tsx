'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success('Login berhasil!');
    router.push('/admin');
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
         style={{ backgroundColor: '#0F0F12' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center font-bold"
               style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>AF</div>
          <h1 className="text-xl font-bold text-white">Admin Login</h1>
          <p className="text-sm mt-1" style={{ color: '#6B6B80' }}>
            Masuk untuk mengelola portfolio
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: '#9B9BAE' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              required placeholder="alfandris.04@gmail.com"
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80] 
                         outline-none focus:ring-2 focus:ring-[#C8FF00]/50 transition-all"
              style={{ backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' }} />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: '#9B9BAE' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              required placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80]
                         outline-none focus:ring-2 focus:ring-[#C8FF00]/50 transition-all"
              style={{ backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' }} />
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 
                       disabled:opacity-50 hover:shadow-[0_0_20px_rgba(200,255,0,0.3)]"
            style={{ backgroundColor: '#C8FF00', color: '#0A0A0F' }}>
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
      </div>
    </div>
  );
}
