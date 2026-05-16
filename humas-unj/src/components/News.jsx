const news = [
  {
    category: 'Prestasi',
    catColor: 'bg-yellow-100 text-yellow-800',
    date: '12 Mei 2025',
    title: 'Mahasiswa Humas UNJ Juara 1 Kompetisi PR Nasional 2025',
    excerpt:
      'Tim mahasiswa program Humas dan Komunikasi Digital UNJ berhasil meraih juara pertama dalam ajang kompetisi Public Relations bergengsi tingkat nasional yang diselenggarakan oleh Perhumas Indonesia.',
  },
  {
    category: 'Kegiatan',
    catColor: 'bg-blue-100 text-blue-800',
    date: '5 Mei 2025',
    title: 'Workshop Produksi Konten Digital Bersama Praktisi Industri',
    excerpt:
      'Program studi mengadakan workshop intensif produksi konten digital bersama para praktisi dari perusahaan media digital terkemuka untuk membekali mahasiswa dengan keterampilan industri terkini.',
  },
  {
    category: 'Akademik',
    catColor: 'bg-green-100 text-green-800',
    date: '28 April 2025',
    title: 'Kuliah Tamu: Tren Komunikasi Krisis di Era Media Sosial',
    excerpt:
      'Pakar komunikasi krisis internasional berbagi wawasan tentang pengelolaan isu dan krisis di tengah derasnya arus informasi media sosial dalam sesi kuliah tamu eksklusif.',
  },
  {
    category: 'Mahasiswa',
    catColor: 'bg-purple-100 text-purple-800',
    date: '20 April 2025',
    title: 'Magang Bersertifikat: 50 Mahasiswa Ditempatkan di Perusahaan Top',
    excerpt:
      'Sebanyak 50 mahasiswa semester 7 berhasil mendapatkan tempat magang di perusahaan-perusahaan komunikasi dan PR terkemuka melalui program Magang Bersertifikat Kemendikbud.',
  },
  {
    category: 'Kolaborasi',
    catColor: 'bg-orange-100 text-orange-800',
    date: '15 April 2025',
    title: 'MoU Dengan 10 Perusahaan Komunikasi Nasional Ditandatangani',
    excerpt:
      'Program studi resmi menandatangani nota kesepahaman dengan 10 perusahaan komunikasi dan PR nasional untuk memperluas jaringan magang dan rekrutmen lulusan.',
  },
  {
    category: 'Event',
    catColor: 'bg-red-100 text-red-800',
    date: '8 April 2025',
    title: 'PKKMB 2025: Sambut 150 Mahasiswa Baru dengan Antusias',
    excerpt:
      'Program orientasi mahasiswa baru 2025 berhasil dilaksanakan dengan meriah, menyambut 150 mahasiswa baru yang siap memulai perjalanan akademis di Prodi Humas dan Komunikasi Digital.',
  },
]

export default function News() {
  const [featured, ...rest] = news

  return (
    <section id="news" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block text-sm font-semibold text-red-700 bg-red-50 rounded-full px-4 py-1.5 mb-4">
              Berita &amp; Kegiatan
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Kabar Terkini dari{' '}
              <span className="gradient-text">Prodi Kami</span>
            </h2>
          </div>
          <a
            href="#"
            className="text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors shrink-0"
          >
            Lihat Semua Berita →
          </a>
        </div>

        {/* Featured + grid */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured article */}
          <div className="lg:col-span-3 card-hover bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center relative">
              <div className="text-6xl">🏆</div>
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${featured.catColor}`}>
                  {featured.category}
                </span>
              </div>
            </div>
            <div className="p-7">
              <div className="text-gray-400 text-xs mb-3">{featured.date}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug">{featured.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
              <a href="#" className="text-blue-600 text-sm font-semibold hover:text-blue-700">
                Baca Selengkapnya →
              </a>
            </div>
          </div>

          {/* Side articles */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {rest.slice(0, 4).map((article) => (
              <div
                key={article.title}
                className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-xl">
                  {article.category === 'Kegiatan' ? '📋' :
                   article.category === 'Akademik' ? '📚' :
                   article.category === 'Mahasiswa' ? '🎓' :
                   article.category === 'Kolaborasi' ? '🤝' : '🎉'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${article.catColor}`}>
                      {article.category}
                    </span>
                    <span className="text-gray-400 text-xs">{article.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2">{article.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
