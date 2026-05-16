const highlights = [
  {
    icon: '🎯',
    title: 'Kurikulum Industri',
    desc: 'Dirancang bersama praktisi dan asosiasi profesi untuk memenuhi kebutuhan dunia kerja nyata.',
  },
  {
    icon: '🌐',
    title: 'Berbasis Digital',
    desc: 'Menguasai media sosial, konten digital, data analitik, dan komunikasi lintas platform.',
  },
  {
    icon: '🤝',
    title: 'Jaringan Luas',
    desc: 'Terhubung dengan Perhumas, ASPIKOM, dan 200+ perusahaan mitra magang dan karir.',
  },
  {
    icon: '📜',
    title: 'Sertifikasi Profesi',
    desc: 'Lulusan mendapat sertifikasi BNSP yang diakui industri komunikasi nasional.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-blue-600 bg-blue-50 rounded-full px-4 py-1.5 mb-4">
            Tentang Program
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Mengapa Memilih{' '}
            <span className="gradient-text">Humas &amp; Komdig UNJ?</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Program D4 Hubungan Masyarakat dan Komunikasi Digital UNJ hadir untuk mencetak
            profesional komunikasi yang siap menghadapi tantangan era digital.
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: text */}
          <div>
            <div className="section-divider w-16 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Program Sarjana Terapan Komunikasi Pertama &amp; Terbaik di Jakarta
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Dibuka sejak 2019 di bawah naungan Fakultas Ilmu Sosial dan Hukum UNJ, program ini
              menggabungkan teori komunikasi dengan praktik industri nyata. Mahasiswa disiapkan
              menjadi <strong>Public Relations Officer</strong>, <strong>Digital Communication Specialist</strong>,
              dan <strong>Media Relations Manager</strong> yang kompeten.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Dengan dosen berpengalaman dari industri dan akademisi, serta fasilitas studio
              broadcasting modern, mahasiswa mendapatkan pengalaman belajar yang komprehensif.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Terakreditasi Unggul', 'BNSP Certified', 'Berbasis Riset', 'Link &amp; Match Industri'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-100"
                    dangerouslySetInnerHTML={{ __html: tag }}
                  />
                )
              )}
            </div>
          </div>

          {/* Right: highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="card-hover bg-gray-50 rounded-2xl p-5 border border-gray-100"
              >
                <div className="text-3xl mb-3">{h.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm">{h.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Accreditation bar */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: 'Unggul', label: 'Status Akreditasi', sub: 'BAN-PT' },
              { value: '2019', label: 'Tahun Berdiri', sub: 'Established' },
              { value: 'D4', label: 'Jenjang Pendidikan', sub: 'Sarjana Terapan' },
              { value: 'FISH', label: 'Fakultas', sub: 'Ilmu Sosial &amp; Hukum' },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-2xl font-extrabold text-white mb-1">{item.value}</div>
                <div className="text-blue-200 text-sm font-medium">{item.label}</div>
                <div
                  className="text-blue-300 text-xs mt-0.5"
                  dangerouslySetInnerHTML={{ __html: item.sub }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
