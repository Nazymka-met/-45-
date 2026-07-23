import { Building2, Calendar } from 'lucide-react'

function Header() {
  const currentDate = new Date().toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })

  return (
    <header className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
              <Building2 size={40} className="animate-float" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Портал Жителей</h1>
              <p className="text-white/80 mt-1">Информационная система дома</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm">
            <Calendar size={20} />
            <span className="font-medium">{currentDate}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
