const profiles = [
  {
    icon: '📢',
    title: 'Public Relations Officer',
    desc: 'Mengelola komunikasi dan citra organisasi/perusahaan secara profesional.',
    color: 'border-blue-500',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
  },
  {
    icon: '🧠',
    title: 'Digital Communication Strategist',
    desc: 'Merancang strategi komunikasi digital terintegrasi untuk berbagai platform.',
    color: 'border-orange-500',
    bg: 'bg-orange-50',
    text: 'text-orange-700',
  },
  {
    icon: '📰',
    title: 'Media Relations Manager',
    desc: 'Membangun dan menjaga hubungan dengan media massa dan jurnalis.',
    color: 'border-purple-500',
    bg: 'bg-purple-50',
    text: 'text-purple-700',
  },
  {
    icon: '🎥',
    title: 'Content Creator / Producer',
    desc: 'Memproduksi konten multimedia berkualitas untuk berbagai platform digital.',
    color: 'border-green-500',
    bg: 'bg-green-50',
    text: 'text-green-700',
  },
  {
    icon: '📊',
    title: 'Brand Communication Manager',
    desc: 'Mengelola identitas dan komunikasi merek secara konsisten dan strategis.',
    color: 'border-red-500',
    bg: 'bg-red-50',
    text: 'text-red-700',
  },
  {
    icon: '🚀',
    title: 'Entrepreneur / Wirausahawan',
    desc: 'Mendirikan dan mengelola bisnis di bidang komunikasi, PR, dan media digital.',
    color: 'border-yellow-500',
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
  },
]

const partners = [
  'Kementerian Komunikasi', 'TVRI', 'Kompas Gramedia', 'Detik.com',
  'RCTI / MNC Group', 'Tokopedia', 'Gojek', 'Pertamina',
  'Bank BRI', 'XL Axiata', 'Kemenparekraf', 'BUMN Group',
]

export default function GraduateProfile() {
  return (
    <section id="graduates" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-purple-600 bg-purple-50 rounded-full px-4 py-1.5 mb-4">
            Profil Lulusan
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Menjadi Profesional{' '}
            <span className="gradient-text">Komunikasi Masa Depan</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Lulusan program kami siap berkarir di berbagai posisi strategis di industri komunikasi nasional dan global.
          </p>
        </div>

        {/* Profile cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {profiles.map((p) => (
            <div
              key={p.title}
              className={`card-hover bg-white rounded-2xl p-6 border-2 ${p.color} shadow-sm`}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${p.bg} text-2xl mb-4`}>
                {p.icon}
              </div>
              <h3 className={`font-bold text-gray-900 mb-2 ${p.text}`}>{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Partner companies */}
        <div className="bg-gray-50 rounded-2xl p-10">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-gray-900">Mitra Industri &amp; Tempat Kerja Lulusan</h3>
            <p className="text-gray-500 text-sm mt-2">Lulusan kami bekerja di instansi dan perusahaan terkemuka</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {partners.map((partner) => (
              <span
                key={partner}
                className="bg-white border border-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded-xl shadow-sm"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
