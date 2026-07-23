import { useState, useEffect } from 'react'
import { Home, Wallet, FileText, AlertTriangle, MessageSquare, Image as ImageIcon, Menu, X } from 'lucide-react'
import Header from './components/Header'
import HomeSection from './components/HomeSection'
import FinanceSection from './components/FinanceSection'
import ReportsSection from './components/ReportsSection'
import EmergencySection from './components/EmergencySection'
import NotesSection from './components/NotesSection'
import GallerySection from './components/GallerySection'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const sections = [
    { id: 'home', name: 'Главная', icon: Home },
    { id: 'finance', name: 'Финансы', icon: Wallet },
    { id: 'reports', name: 'Отчеты', icon: FileText },
    { id: 'emergency', name: 'Аварийные службы', icon: AlertTriangle },
    { id: 'notes', name: 'Заметки', icon: MessageSquare },
    { id: 'gallery', name: 'Галерея', icon: ImageIcon },
  ]

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection />
      case 'finance':
        return <FinanceSection />
      case 'reports':
        return <ReportsSection />
      case 'emergency':
        return <EmergencySection />
      case 'notes':
        return <NotesSection />
      case 'gallery':
        return <GallerySection />
      default:
        return <HomeSection />
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 min-h-screen bg-white/60 backdrop-blur-md p-6 sticky top-0 h-screen overflow-y-auto">
          <nav className="space-y-2">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    activeSection === section.id
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                      : 'hover:bg-white/50 text-gray-700'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{section.name}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-500 to-primary-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-200"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="absolute bottom-20 right-6 bg-white rounded-2xl shadow-2xl p-4 w-64">
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon
                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        setActiveSection(section.id)
                        setIsMobileMenuOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{section.name}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-6xl mx-auto">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
