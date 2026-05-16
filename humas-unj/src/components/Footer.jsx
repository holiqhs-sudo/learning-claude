export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">HK</span>
              </div>
              <div>
                <div className="font-bold text-sm">Humas &amp; Komdig</div>
                <div className="text-blue-400 text-xs">UNJ</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Program D4 Hubungan Masyarakat dan Komunikasi Digital, Fakultas Ilmu Sosial dan Hukum,
              Universitas Negeri Jakarta.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-gray-300 uppercase tracking-wide">Program</h4>
            <ul className="space-y-2.5">
              {['Tentang Program', 'Kurikulum', 'Profil Lulusan', 'Tim Dosen', 'Fasilitas'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-gray-300 uppercase tracking-wide">Akademik</h4>
            <ul className="space-y-2.5">
              {['Kalender Akademik', 'Jadwal Kuliah', 'Portal Mahasiswa', 'Perpustakaan', 'E-Learning'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-gray-300 uppercase tracking-wide">Kontak</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm flex items-start gap-2">
                <span>📍</span>
                <span>Gedung Daksinapati, Jl. Rawamangun Muka, Jakarta Timur</span>
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span>📞</span>
                <span>(021) 4721426</span>
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span>📧</span>
                <span>humas.komdig@unj.ac.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 Program Studi Humas &amp; Komunikasi Digital — Universitas Negeri Jakarta. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Kebijakan Privasi', 'Syarat &amp; Ketentuan', 'Peta Situs'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-gray-500 text-xs hover:text-gray-300 transition-colors"
                dangerouslySetInnerHTML={{ __html: link }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
