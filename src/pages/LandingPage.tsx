import { ArrowRight, BarChart3, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LandingPage = () => (
  <main className="min-h-screen overflow-hidden bg-navy-950 text-slate-100">
    <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.14),transparent_30%)]" />
    <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
      <nav className="flex items-center justify-between">
        <div>
          <p className="text-xl font-black tracking-tight text-white">Porto Merdeka</p>
          <p className="text-xs text-emerald-200">Dividend portfolio tracker</p>
        </div>
        <Link to="/login" className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-slate-100 hover:bg-white/10">
          Masuk
        </Link>
      </nav>

      <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100">
            Pencatatan, edukasi, dan analisis mandiri untuk investor dividen Indonesia.
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-tight tracking-tight text-white md:text-7xl">
            Bangun financial freedom, satu dividen demi satu dividen.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Porto Merdeka membantu Anda mencatat holding, menghitung estimasi dividen bulanan, dan melihat progres menuju target financial freedom dalam dashboard gelap yang rapi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/login?mode=register" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-4 font-bold text-slate-950 shadow-glow">
              Mulai catat portofolio <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="inline-flex items-center justify-center rounded-2xl border border-white/10 px-6 py-4 font-bold text-slate-100 hover:bg-white/10">
              Login
            </Link>
          </div>
          <p className="mt-6 max-w-2xl rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">
            Disclaimer: Porto Merdeka bukan aplikasi sinyal trading dan bukan penasihat investasi. Gunakan untuk pencatatan, edukasi, dan analisis mandiri.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur">
          <div className="rounded-[1.5rem] bg-navy-900 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Estimasi dividen bulanan</p>
                <p className="mt-2 text-4xl font-black text-white">Rp2,75 jt</p>
              </div>
              <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-300"><BarChart3 /></div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[['Progress target', '68%'], ['Nilai portofolio', 'Rp485 jt'], ['Countdown', '14 tahun'], ['Gap target', 'Rp1,25 jt']].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="mt-2 text-xl font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 pb-10 md:grid-cols-3">
        {[
          { icon: <ShieldCheck />, title: 'Private by design', text: 'Data holding terkait user_id dan dilindungi Supabase RLS.' },
          { icon: <BarChart3 />, title: 'Dashboard dividen', text: 'Lihat target, estimasi, komposisi, dan kontribusi dividen.' },
          { icon: <Smartphone />, title: 'PWA-ready', text: 'Siap dibuka di desktop maupun mobile dengan pengalaman installable.' },
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
            <div className="text-cyan-300">{item.icon}</div>
            <h2 className="mt-4 text-lg font-bold text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  </main>
);
