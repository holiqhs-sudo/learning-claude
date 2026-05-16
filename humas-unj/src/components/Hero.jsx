export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-gradient min-h-screen relative overflow-hidden flex items-center"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-yellow-400/10 rounded-full blur-2xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-blue-200 text-sm font-medium">Penerimaan Mahasiswa Baru 2025</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Program Studi{' '}
              <span className="gradient-text">Humas &amp;</span>
              <br />
              <span className="gradient-text">Komunikasi Digital</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
              Cetak dirimu menjadi profesional komunikasi yang handal dan adaptif di era digital.
              Bergabunglah dengan program D4 terbaik di Universitas Negeri Jakarta.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#admission" className="btn-accent text-white px-7 py-3.5 rounded-xl font-bold text-base">
                Daftar Sekarang →
              </a>
              <a
                href="#about"
                className="border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-base hover:bg-white/10 transition-colors"
              >
                Pelajari Program
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10">
              {[
                { value: '500+', label: 'Mahasiswa Aktif' },
                { value: '95%', label: 'Tingkat Kelulusan' },
                { value: '200+', label: 'Mitra Industri' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card stack */}
          <div className="hidden lg:flex justify-center items-center relative h-[480px]">
            {/* Back card */}
            <div className="absolute w-72 h-80 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-2xl border border-white/10 backdrop-blur-sm rotate-6 top-10 right-0" />

            {/* Main card */}
            <div className="absolute w-80 h-88 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 backdrop-blur-sm p-6 top-8 right-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
                  <span className="text-white font-bold">HK</span>
                </div>
                <div>
                  <div className="text-white font-bold text-sm">D4 Humas &amp; Komdig</div>
                  <div className="text-gray-400 text-xs">Universitas Negeri Jakarta</div>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Akreditasi', value: 'Unggul', color: 'text-green-400' },
                  { label: 'Jenjang', value: 'D4 / Sarjana Terapan', color: 'text-blue-400' },
                  { label: 'Durasi', value: '4 Tahun (8 Semester)', color: 'text-yellow-400' },
                  { label: 'Fakultas', value: 'Ilmu Sosial dan Hukum', color: 'text-orange-400' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-gray-400 text-sm">{item.label}</span>
                    <span className={`font-semibold text-sm ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-500/20 rounded-xl border border-blue-400/30">
                <div className="text-blue-300 text-xs font-medium">Pendaftaran Dibuka</div>
                <div className="text-white text-sm font-bold mt-0.5">Juni — Agustus 2025</div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-12 left-0 bg-orange-500 text-white rounded-xl px-4 py-3 shadow-xl">
              <div className="text-xs opacity-80">Prestasi Terbaru</div>
              <div className="font-bold text-sm">🏆 Juara Nasional PR Awards 2024</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
        <span className="text-xs">Scroll ke bawah</span>
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
