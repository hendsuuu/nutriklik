"use client";

import Link from "next/link";
import {
  MousePointer2,
  ChefHat,
  CalendarDays,
  ShoppingCart,
  Sparkles,
  ArrowRight,
  Heart,
  Zap,
  Flame,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-emerald-100 overflow-x-hidden">
      {/* =================== NAVBAR =================== */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100 text-white transform rotate-2">
              <MousePointer2 size={18} fill="currentColor" />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <h1 className="text-base font-semibold tracking-tighter text-slate-900 leading-none">
                  NutriKlik
                </h1>
                <span className="text-[6px] font-bold bg-emerald-100 text-emerald-600 px-1 py-0.5 rounded uppercase tracking-tighter">
                  AI
                </span>
              </div>
              <p className="text-[7px] font-medium text-slate-400 uppercase tracking-[0.15em]">
                by Jagoresep
              </p>
            </div>
          </div>
          <Link
            href="/app"
            className="bg-emerald-500 text-white px-5 py-2.5 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all active:scale-95 flex items-center gap-2">
            Mulai <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* =================== HERO =================== */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32 relative z-10">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] border border-emerald-100/50 animate-fade-in">
              <Sparkles size={12} fill="currentColor" />
              Powered by AI &mdash; Gemini
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tighter leading-[1.1] animate-fade-in">
              Resep Sehat
              <br />
              <span className="text-emerald-500 italic font-normal">
                Sekali Klik.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-md mx-auto animate-fade-in font-medium">
              Masukkan bahan yang Anda punya, pilih target diet, dan biarkan AI
              meracik menu sehat lengkap dengan informasi nutrisi &amp; daftar
              belanja.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
              <Link
                href="/app"
                className="w-full sm:w-auto bg-slate-950 text-white px-10 py-4 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all active:scale-[0.97] flex items-center justify-center gap-3">
                <ChefHat size={18} /> Mulai Memasak
              </Link>
              <a
                href="#fitur"
                className="w-full sm:w-auto text-slate-400 px-8 py-4 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] hover:text-emerald-600 transition-all flex items-center justify-center gap-2">
                Lihat Fitur
              </a>
            </div>
          </div>
        </div>

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-50 rounded-full blur-[100px] opacity-30 translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      </section>

      {/* =================== STATS BAR =================== */}
      <section className="border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-6xl mx-auto py-10 sm:py-12 px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Menu Dihasilkan", icon: ChefHat },
              { value: "9", label: "Target Diet", icon: Heart },
              { value: "< 3s", label: "Kecepatan AI", icon: Zap },
              { value: "100%", label: "Gratis Digunakan", icon: Sparkles },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <stat.icon size={16} className="text-emerald-500" />
                  <span className="text-2xl sm:text-3xl font-semibold tracking-tighter text-slate-900">
                    {stat.value}
                  </span>
                </div>
                <p className="text-[9px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== FEATURES =================== */}
      <section id="fitur" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-[0.3em]">
              Fitur Utama
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tighter">
              Semua yang Anda butuhkan
              <br />
              <span className="text-emerald-500 italic font-normal">
                dalam satu aplikasi.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="group bg-white p-8 sm:p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:border-emerald-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-emerald-500 transition-all">
                <ChefHat
                  size={24}
                  className="text-emerald-500 group-hover:text-white transition-all"
                />
              </div>
              <h4 className="font-medium text-lg tracking-tight mb-3">
                AI Recipe Generator
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Masukkan bahan atau minta menu tertentu. AI akan meracik 3
                variasi resep sehat lengkap dengan takaran, nutrisi, dan langkah
                masak.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Burger Sehat", "GERD Friendly", "Clean Eating"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-100/50">
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="group bg-white p-8 sm:p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:border-emerald-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-emerald-500 transition-all">
                <CalendarDays
                  size={24}
                  className="text-emerald-500 group-hover:text-white transition-all"
                />
              </div>
              <h4 className="font-medium text-lg tracking-tight mb-3">
                NutriTimeline Planner
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Jadwal makan otomatis 1-7 hari dengan kalori terhitung. Pilih
                frekuensi OMAD hingga 3x+snack sesuai gaya hidup Anda.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["1-7 Hari", "OMAD", "Intermittent"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-100/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="group bg-white p-8 sm:p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:border-emerald-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-emerald-500 transition-all">
                <ShoppingCart
                  size={24}
                  className="text-emerald-500 group-hover:text-white transition-all"
                />
              </div>
              <h4 className="font-medium text-lg tracking-tight mb-3">
                Smart Shopping List
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Daftar belanja otomatis dari resep atau meal plan. Estimasi
                harga, bisa download TXT dan share langsung ke WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Auto List", "Estimasi Harga", "Share WA"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-100/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================== HOW IT WORKS =================== */}
      <section className="py-20 sm:py-28 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-[0.3em]">
              Cara Kerja
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tighter">
              Tiga langkah
              <br />
              <span className="text-emerald-500 italic font-normal">
                menuju menu sehat.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                icon: Target,
                title: "Pilih Preferensi",
                desc: "Tentukan target diet, pantangan, budget, tekstur, dan alat masak yang tersedia.",
              },
              {
                step: "02",
                icon: Flame,
                title: "AI Meracik",
                desc: "Engine AI menganalisis kebutuhan nutrisi dan menyajikan menu optimal dalam hitungan detik.",
              },
              {
                step: "03",
                icon: TrendingUp,
                title: "Masak & Nikmati",
                desc: "Ikuti resep step-by-step, download daftar belanja, dan mulai hidup sehat.",
              },
            ].map((item, i) => (
              <div key={i} className="text-center space-y-5">
                <div className="relative mx-auto w-20 h-20">
                  <div className="w-20 h-20 bg-white rounded-[1.5rem] border border-slate-100 shadow-lg flex items-center justify-center">
                    <item.icon size={28} className="text-emerald-500" />
                  </div>
                  <span className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 text-white rounded-xl flex items-center justify-center text-[10px] font-bold shadow-md border-[3px] border-white">
                    {item.step}
                  </span>
                </div>
                <h4 className="font-medium text-base tracking-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-medium max-w-[240px] mx-auto">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== DIET TARGETS =================== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-[0.3em]">
              Personalisasi
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tighter">
              Sesuaikan dengan
              <br />
              <span className="text-emerald-500 italic font-normal">
                kebutuhan Anda.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
            {[
              "Turun Berat Badan",
              "Membentuk Otot",
              "GERD / Maag",
              "Asam Urat",
              "Clean Eating",
              "Gula Darah",
              "PCOS Friendly",
              "Rendah Natrium",
            ].map((goal, i) => (
              <div
                key={i}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 text-center hover:border-emerald-200 hover:shadow-md transition-all cursor-default">
                <Heart
                  size={16}
                  className="text-emerald-400 mx-auto mb-2"
                  fill="currentColor"
                />
                <p className="text-[10px] sm:text-xs font-medium text-slate-700">
                  {goal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== TESTIMONIAL =================== */}
      <section className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-8">
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Sparkles
                  key={i}
                  size={16}
                  className="text-emerald-400"
                  fill="currentColor"
                />
              ))}
            </div>
            <blockquote className="text-lg sm:text-2xl font-medium leading-relaxed tracking-tight italic text-white/90">
              &ldquo;NutriKlik bikin meal prep jadi gampang banget. Tinggal
              masukin bahan, keluar resep sehat + daftar belanjaannya.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                <Users size={16} className="text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">
                  Pengguna NutriKlik
                </p>
                <p className="text-[9px] font-medium text-white/40 uppercase tracking-widest">
                  by Jagoresep
                </p>
              </div>
            </div>
          </div>
        </div>
        <Sparkles
          className="absolute -right-16 -bottom-16 text-white/5 pointer-events-none"
          size={300}
        />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      </section>

      {/* =================== FINAL CTA =================== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-[2.5rem] p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
            <div className="relative z-10 space-y-8 max-w-lg mx-auto">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-emerald-100">
                Mulai Sekarang
              </span>
              <h3 className="text-2xl sm:text-4xl font-semibold tracking-tighter leading-tight">
                Hidup sehat dimulai dari{" "}
                <span className="italic font-normal">dapur Anda.</span>
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-medium">
                Tanpa registrasi, tanpa biaya. Langsung gunakan AI untuk meracik
                menu sehat sesuai kebutuhan.
              </p>
              <Link
                href="/app"
                className="inline-flex items-center gap-3 bg-white text-emerald-600 px-10 py-4 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] shadow-xl hover:shadow-2xl transition-all active:scale-[0.97]">
                <ChefHat size={18} /> Buka NutriKlik
              </Link>
            </div>
            <ChefHat
              className="absolute -right-12 -bottom-12 text-white/10 rotate-12 pointer-events-none"
              size={260}
            />
            <Sparkles
              className="absolute -left-8 -top-8 text-white/10 pointer-events-none"
              size={160}
            />
          </div>
        </div>
      </section>

      {/* =================== FOOTER =================== */}
      <footer className="border-t border-slate-100 py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center text-white transform rotate-2">
                <MousePointer2 size={14} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-tighter text-slate-900">
                  NutriKlik
                </p>
                <p className="text-[7px] font-medium text-slate-400 uppercase tracking-[0.15em]">
                  by Jagoresep
                </p>
              </div>
            </div>
            <p className="text-[10px] font-medium text-slate-400">
              &copy; {new Date().getFullYear()} NutriKlik. Powered by AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
