import { Wallet, FileText, AlertTriangle, MessageSquare, ImageIcon, Users, TrendingUp } from 'lucide-react'
import { useState, useEffect } from 'react'

function HomeSection() {
  const [stats, setStats] = useState({
    totalCollected: 0,
    totalSpent: 0,
    notesCount: 0,
    reportsCount: 0
  })

  useEffect(() => {
    const loadData = () => {
      const finance = JSON.parse(localStorage.getItem('financeData') || '[]')
      const notes = JSON.parse(localStorage.getItem('notesData') || '[]')
      const reports = JSON.parse(localStorage.getItem('reportsData') || '[]')

      const totalCollected = finance
        .filter(f => f.type === 'collection')
        .reduce((sum, f) => sum + parseFloat(f.amount || 0), 0)

      const totalSpent = finance
        .filter(f => f.type === 'expense')
        .reduce((sum, f) => sum + parseFloat(f.amount || 0), 0)

      setStats({
        totalCollected,
        totalSpent,
        notesCount: notes.length,
        reportsCount: reports.length
      })
    }

    loadData()
    window.addEventListener('storage', loadData)
    return () => window.removeEventListener('storage', loadData)
  }, [])

  const quickActions = [
    {
      title: 'Финансы',
      description: 'Собранные средства и расходы',
      icon: Wallet,
      color: 'from-green-400 to-green-600',
      value: `${stats.totalCollected.toLocaleString()} ₽`,
      subtext: `Расходовано: ${stats.totalSpent.toLocaleString()} ₽`
    },
    {
      title: 'Отчеты',
      description: 'Годовые отчеты председателя',
      icon: FileText,
      color: 'from-blue-400 to-blue-600',
      value: stats.reportsCount.toString(),
      subtext: 'отчетов загружено'
    },
    {
      title: 'Аварийные службы',
      description: 'Контакты и информация',
      icon: AlertTriangle,
      color: 'from-red-400 to-red-600',
      value: '24/7',
      subtext: 'круглосуточно'
    },
    {
      title: 'Заметки',
      description: 'Предложения жителей',
      icon: MessageSquare,
      color: 'from-purple-400 to-purple-600',
      value: stats.notesCount.toString(),
      subtext: 'заметок'
    },
    {
      title: 'Галерея',
      description: 'Фото двора',
      icon: ImageIcon,
      color: 'from-pink-400 to-pink-600',
      value: '📸',
      subtext: 'фотогалерея'
    },
    {
      title: 'Совет дома',
      description: 'Информация от совета',
      icon: Users,
      color: 'from-orange-400 to-orange-600',
      value: '🏛️',
      subtext: 'активный совет'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="card p-8 bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Добро пожаловать!</h2>
            <p className="text-white/90 text-lg">
              Централизованная информационная система для жителей нашего дома
            </p>
          </div>
          <div className="hidden md:block">
            <TrendingUp size={80} className="opacity-20" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <div
              key={index}
              className="card p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{action.title}</h3>
              <p className="text-gray-600 mb-3">{action.description}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  {action.value}
                </span>
                <span className="text-sm text-gray-500">{action.subtext}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Information Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-primary-500 to-primary-600 rounded-full"></span>
            О портале
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Этот портал создан для прозрачной и удобной работы с информацией о нашем доме.
            Здесь вы можете найти данные о собранных средствах, расходах, отчетах председателя,
            контактах аварийных служб и многое другое. Все данные хранятся локально на вашем устройстве.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-accent-400 to-accent-500 rounded-full"></span>
            Как пользоваться
          </h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Используйте меню навигации для перехода между разделами
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Добавляйте заметки и предложения в разделе "Заметки"
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Следите за финансовой отчетностью в разделе "Финансы"
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Загружайте фото двора в галерею
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default HomeSection
