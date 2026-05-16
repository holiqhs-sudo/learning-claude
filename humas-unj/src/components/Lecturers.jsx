const lecturers = [
  {
    name: 'Prof. Dr. Siti Rahma, M.Si',
    role: 'Ketua Program Studi',
    expertise: 'Komunikasi Korporat & PR Strategis',
    initial: 'SR',
    color: 'from-blue-500 to-blue-700',
  },
  {
    name: 'Dr. Ahmad Fauzi, M.Kom',
    role: 'Koordinator Digital',
    expertise: 'Digital Marketing & Social Media Analytics',
    initial: 'AF',
    color: 'from-orange-500 to-red-600',
  },
  {
    name: 'Dra. Nurul Hidayah, M.Si',
    role: 'Dosen Senior',
    expertise: 'Media Relations & Jurnalistik PR',
    initial: 'NH',
    color: 'from-purple-500 to-purple-700',
  },
  {
    name: 'Dr. Budi Santoso, M.I.Kom',
    role: 'Koordinator Riset',
    expertise: 'Komunikasi Krisis & Manajemen Reputasi',
    initial: 'BS',
    color: 'from-green-500 to-teal-600',
  },
  {
    name: 'Rini Kusuma, M.Si',
    role: 'Dosen Praktisi',
    expertise: 'Content Creation & Video Production',
    initial: 'RK',
    color: 'from-pink-500 to-rose-600',
  },
  {
    name: 'Drs. Hendra Wijaya, M.Kom',
    role: 'Dosen Senior',
    expertise: 'Brand Communication & Event Management',
    initial: 'HW',
    color: 'from-yellow-500 to-orange-500',
  },
]

export default function Lecturers() {
  return (
    <section id="lecturers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-green-700 bg-green-50 rounded-full px-4 py-1.5 mb-4">
            Tim Dosen
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Dibimbing oleh{' '}
            <span className="gradient-text">Para Ahli Terbaik</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Dosen kami adalah kombinasi akademisi berpengalaman dan praktisi industri komunikasi terkemuka.
          </p>
        </div>

        {/* Lecturer grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lecturers.map((lec) => (
            <div
              key={lec.name}
              className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className={`h-24 bg-gradient-to-br ${lec.color} relative flex items-center justify-center`}>
                <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{lec.initial}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-1">{lec.name}</h3>
                <div className="text-blue-600 text-xs font-semibold mb-1">{lec.role}</div>
                <div className="text-gray-500 text-xs bg-gray-50 rounded-lg px-3 py-2 mt-3">
                  {lec.expertise}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
