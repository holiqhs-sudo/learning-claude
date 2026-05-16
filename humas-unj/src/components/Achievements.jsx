const achievements = [
  {
    year: '2024',
    title: 'Juara 1 Nasional PR Awards',
    org: 'Perhumas Indonesia',
    desc: 'Mahasiswa berhasil meraih juara pertama dalam kompetisi PR bergengsi tingkat nasional.',
    tag: '🏆 Nasional',
    tagColor: 'bg-yellow-100 text-yellow-800',
  },
  {
    year: '2024',
    title: 'Best Short Film — FIKOM Fest',
    org: 'Federasi Komunikasi Indonesia',
    desc: 'Karya film pendek mahasiswa meraih penghargaan terbaik dalam festival komunikasi nasional.',
    tag: '🎬 Film',
    tagColor: 'bg-purple-100 text-purple-800',
  },
  {
    year: '2023',
    title: 'Juara 2 Debat Humas Nasional',
    org: 'ASPIKOM',
    desc: 'Tim debat berhasil menembus final nasional dan meraih posisi runner-up.',
    tag: '🎤 Debat',
    tagColor: 'bg-blue-100 text-blue-800',
  },
  {
    year: '2023',
    title: 'Gold — Digital Content Competition',
    org: 'Kemenkominfo',
    desc: 'Konten digital edukasi yang diproduksi mahasiswa meraih gold award dari Kemenkominfo.',
    tag: '📱 Digital',
    tagColor: 'bg-green-100 text-green-800',
  },
  {
    year: '2023',
    title: 'Best Video Production — UNJ Awards',
    org: 'Universitas Negeri Jakarta',
    desc: 'Unit kegiatan produksi video mahasiswa memenangkan kompetisi internal UNJ.',
    tag: '🎥 Video',
    tagColor: 'bg-orange-100 text-orange-800',
  },
  {
    year: '2022',
    title: 'Finalis 10 Besar — Youth PR Summit',
    org: 'PR Indonesia',
    desc: 'Delegasi mahasiswa masuk finalis 10 besar dalam summit PR pemuda tingkat nasional.',
    tag: '🌟 PR',
    tagColor: 'bg-red-100 text-red-800',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-yellow-700 bg-yellow-50 rounded-full px-4 py-1.5 mb-4">
            Prestasi Mahasiswa
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Jejak Prestasi{' '}
            <span className="gradient-text">Membanggakan</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Mahasiswa Humas &amp; Komdig UNJ terus menorehkan prestasi di berbagai kompetisi nasional.
          </p>
        </div>

        {/* Timeline-style cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className="card-hover bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-3xl" />
              <div className="flex items-start justify-between mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${ach.tagColor}`}>{ach.tag}</span>
                <span className="text-gray-400 text-xs font-semibold bg-gray-100 px-2 py-1 rounded-lg">{ach.year}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">{ach.title}</h3>
              <div className="text-blue-600 text-xs font-semibold mb-3">{ach.org}</div>
              <p className="text-gray-500 text-sm leading-relaxed">{ach.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-yellow-400 rounded-2xl p-8 text-white text-center">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-2xl font-extrabold mb-2">Raih Prestasimu Bersama Kami</h3>
          <p className="text-orange-100 mb-6 max-w-lg mx-auto">
            Bergabunglah dan jadilah bagian dari komunitas mahasiswa berprestasi Humas &amp; Komdig UNJ.
          </p>
          <a href="#admission" className="inline-block bg-white text-orange-600 font-bold px-7 py-3 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
            Daftar Sekarang
          </a>
        </div>
      </div>
    </section>
  )
}
