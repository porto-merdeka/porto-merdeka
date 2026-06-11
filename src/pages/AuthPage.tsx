import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';

export const AuthPage = () => {
  const [params] = useSearchParams();
  const location = useLocation();
  const { user } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>(params.get('mode') === 'register' ? 'register' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const from = useMemo(() => (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/dashboard', [location.state]);

  useEffect(() => {
    setMode(params.get('mode') === 'register' ? 'register' : 'login');
  }, [params]);

  if (user) return <Navigate to={from} replace />;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    const response =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    if (response.error) {
      setMessage(response.error.message);
    } else if (mode === 'register' && !response.data.session) {
      setMessage('Registrasi berhasil. Cek email jika konfirmasi email diaktifkan di Supabase.');
    } else {
      setMessage('Berhasil masuk. Mengalihkan ke dashboard...');
    }

    setIsSubmitting(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-950 px-6 py-10 text-slate-100">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur">
        <Link to="/" className="text-sm text-cyan-200">← Kembali ke landing page</Link>
        <h1 className="mt-6 text-3xl font-black text-white">{mode === 'login' ? 'Masuk ke Porto Merdeka' : 'Buat akun Porto Merdeka'}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">Bangun financial freedom, satu dividen demi satu dividen.</p>

        {!isSupabaseConfigured ? (
          <div className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100">
            Environment Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di .env.local.
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="space-y-2 text-sm text-slate-300">
            Email
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="input" placeholder="nama@email.com" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            Password
            <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="input" placeholder="Minimal 6 karakter" />
          </label>
          <button disabled={isSubmitting || !isSupabaseConfigured} className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        </form>

        {message ? <p className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">{message}</p> : null}

        <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="mt-5 text-sm font-semibold text-emerald-200">
          {mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
        </button>
      </div>
    </main>
  );
};
