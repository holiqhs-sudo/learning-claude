const tracks = [
  {
    color: 'from-blue-500 to-blue-700',
    badge: 'bg-blue-100 text-blue-700',
    icon: '📣',
    title: 'Public Relations',
    desc: 'Menguasai strategi komunikasi korporat, media relations, dan manajemen krisis secara profesional.',
    courses: ['Manajemen PR', 'Media Relations', 'Komunikasi Krisis', 'Event Management'],
  },
  {
    color: 'from-orange-500 to-red-600',
    badge: 'bg-orange-100 text-orange-700',
    icon: '📱',
    title: 'Komunikasi Digital',
    desc: 'Menguasai strategi konten, media sosial, dan analitik digital untuk branding modern.',
    courses: ['Social Media Strategy', 'Content Creation', 'Digital Analytics', 'SEO & SEM'],
  },
  {
    color: 'from-purple-500 to-purple-700',
    badge: 'bg-purple-100 text-purple-700',
    icon: '🎬',
    title: 'Produksi Media',
    desc: 'Terampil dalam produksi video, foto, podcast, dan konten multimedia profesional.',
    courses: ['Video Production', 'Photography', 'Podcast & Radio', 'Graphic Design'],
  },
]

const semesters = [
  { sem: 1, subjects: ['Dasar-Dasar PR', 'Komunikasi Massa', 'Bahasa Indonesia Akademik', 'Sosiologi Komunikasi'] },
  { sem: 2, subjects: ['Media Relations', 'Fotografi Dasar', 'Etika Komunikasi', 'Statistik Sosial'] },
  { sem: 3, subjects: ['Digital Marketing', 'Video Production', 'Komunikasi Lintas Budaya', 'Manajemen Event'] },
  { sem: 4, subjects: ['Social Media Management', 'Content Strategy', 'Analitik Data', 'Komunikasi Korporat'] },
  { sem: 5, subjects: ['Brand Management', 'Crisis Communication', 'Podcast & Broadcasting', 'Riset Komunikasi'] },
  { sem: 6, subjects: ['PR Kampanye', 'Influencer Marketing', 'Hukum Pers & Media', 'Manajemen Reputasi'] },
  { sem: 7, subjects: ['Magang Industri', 'Proyek Kapstone', 'Seminar PR & Digital', 'Kewirausahaan Digital'] },
  { sem: 8, subjects: ['Tugas Akhir / Skripsi Terapan'] },
]

export default function Program() {
  return (
    <section id="program" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-orange-600 bg-orange-50 rounded-full px-4 py-1.5 mb-4">
            Kurikulum &amp; Program
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Konsentrasi <span className="gradient-text">Studi Unggulan</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Pilih jalur spesialisasi yang sesuai dengan passion dan karir impianmu di bidang komunikasi.
          </p>
        </div>

        {/* Track cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {tracks.map((track) => (
            <div key={track.title} className="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className={`h-2 bg-gradient-to-r ${track.color}`} />
              <div className="p-6">
                <div className="text-4xl mb-4">{track.icon}</div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${track.badge} mb-3 inline-block`}>
                  Konsentrasi
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{track.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{track.desc}</p>
                <div className="space-y-2">
                  {track.courses.map((c) => (
                    <div key={c} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Semester overview */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Struktur Kurikulum 8 Semester</h3>
              <p className="text-gray-500 text-sm mt-1">Gambaran mata kuliah per semester</p>
            </div>
            <span className="bg-blue-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">144 SKS</span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-y divide-gray-100">
            {semesters.map((sem) => (
              <div key={sem.sem} className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{sem.sem}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-700">Semester {sem.sem}</span>
                </div>
                <div className="space-y-1.5">
                  {sem.subjects.map((s) => (
                    <div key={s} className="text-xs text-gray-500 leading-relaxed">• {s}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
