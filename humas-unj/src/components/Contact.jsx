const contactInfo = [
  {
    icon: '📍',
    label: 'Alamat',
    value: 'Gedung Daksinapati, Jl. Rawamangun Muka, Jakarta Timur 13220',
  },
  {
    icon: '📞',
    label: 'Telepon',
    value: '(021) 4721426',
  },
  {
    icon: '📧',
    label: 'Email',
    value: 'humas.komdig@unj.ac.id',
  },
  {
    icon: '⏰',
    label: 'Jam Operasional',
    value: 'Senin – Jumat, 08.00 – 16.00 WIB',
  },
]

const socials = [
  { name: 'Instagram', handle: '@humaskomdig_unj', icon: '📸', color: 'bg-pink-100 text-pink-700' },
  { name: 'YouTube', handle: 'Humas UNJ Official', icon: '▶️', color: 'bg-red-100 text-red-700' },
  { name: 'TikTok', handle: '@humaskomdig_unj', icon: '🎵', color: 'bg-gray-100 text-gray-700' },
  { name: 'Website UNJ', handle: 'unj.ac.id', icon: '🌐', color: 'bg-blue-100 text-blue-700' },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-blue-700 bg-blue-50 rounded-full px-4 py-1.5 mb-4">
            Hubungi Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Ada Pertanyaan?{' '}
            <span className="gradient-text">Kami Siap Membantu</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Tim kami siap menjawab pertanyaan seputar program studi, pendaftaran, dan informasi akademik.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Topik</label>
                <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Informasi Pendaftaran</option>
                  <option>Informasi Akademik</option>
                  <option>Kerjasama / Sponsorship</option>
                  <option>Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Pesan</label>
                <textarea
                  rows={4}
                  placeholder="Tuliskan pertanyaan atau pesan Anda..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full text-white py-3.5 rounded-xl font-bold text-sm"
              >
                Kirim Pesan →
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-xl flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{info.label}</div>
                  <div className="text-gray-800 font-medium text-sm">{info.value}</div>
                </div>
              </div>
            ))}

            {/* Socials */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4 text-sm">Ikuti Kami di Media Sosial</h4>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <div key={s.name} className={`flex items-center gap-2 px-3 py-2 rounded-xl ${s.color}`}>
                    <span className="text-lg">{s.icon}</span>
                    <div>
                      <div className="text-xs font-bold">{s.name}</div>
                      <div className="text-xs opacity-70">{s.handle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
