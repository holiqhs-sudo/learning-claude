const steps = [
  { step: '01', title: 'Pendaftaran Online', desc: 'Daftar melalui portal SNBP/SNBT atau jalur mandiri UNJ di website resmi.', icon: '💻' },
  { step: '02', title: 'Seleksi Berkas', desc: 'Unggah dokumen yang dipersyaratkan: rapor, ijazah, dan sertifikat prestasi.', icon: '📄' },
  { step: '03', title: 'Tes Kemampuan', desc: 'Ikuti tes potensi akademik dan tes kemampuan komunikasi dasar.', icon: '✍️' },
  { step: '04', title: 'Pengumuman', desc: 'Pantau hasil seleksi melalui portal resmi dan email terdaftar.', icon: '📢' },
  { step: '05', title: 'Daftar Ulang', desc: 'Lakukan daftar ulang dan pembayaran UKT sesuai jadwal yang ditentukan.', icon: '✅' },
]

const requirements = [
  'Lulusan SMA/SMK/MA semua jurusan',
  'Usia maksimal 21 tahun saat mendaftar',
  'Nilai rata-rata rapor minimal 7.0',
  'Sehat jasmani dan rohani',
  'Tidak sedang menjalani hukuman',
  'Membayar biaya pendaftaran',
]

export default function Admission() {
  return (
    <section id="admission" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-blue-700 bg-blue-50 rounded-full px-4 py-1.5 mb-4">
            Penerimaan Mahasiswa Baru
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Cara <span className="gradient-text">Bergabung</span> Bersama Kami
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Ikuti langkah-langkah berikut untuk menjadi bagian dari keluarga besar Humas &amp; Komdig UNJ.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mb-20">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-orange-300 to-blue-200" />
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="relative text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center mx-auto mb-4 text-2xl shadow-lg relative z-10">
                  {s.icon}
                </div>
                <div className="text-xs font-bold text-blue-600 mb-1">LANGKAH {s.step}</div>
                <h4 className="font-bold text-gray-900 text-sm mb-2">{s.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Requirements */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Persyaratan Umum</h3>
            <div className="space-y-3">
              {requirements.map((req) => (
                <div key={req} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{req}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
            <div className="text-4xl mb-4">🎓</div>
            <h3 className="text-2xl font-extrabold mb-3">Pendaftaran Dibuka</h3>
            <div className="bg-white/20 rounded-xl p-4 mb-6">
              <div className="text-blue-200 text-sm mb-1">Periode Pendaftaran</div>
              <div className="font-bold text-xl">Juni — Agustus 2025</div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Jalur SNBT</span>
                <span className="font-semibold">15 Juni — 10 Juli 2025</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Jalur Mandiri</span>
                <span className="font-semibold">15 Juli — 10 Agustus 2025</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Pengumuman</span>
                <span className="font-semibold">20 Agustus 2025</span>
              </div>
            </div>
            <a
              href="https://unj.ac.id"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Daftar di Portal UNJ →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
