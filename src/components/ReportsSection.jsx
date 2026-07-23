import { useState, useEffect } from 'react'
import { Plus, Trash2, FileText, Download, Calendar, User } from 'lucide-react'

function ReportsSection() {
  const [reports, setReports] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    year: new Date().getFullYear(),
    content: '',
    author: '',
    date: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    const saved = localStorage.getItem('reportsData')
    if (saved) {
      setReports(JSON.parse(saved))
    }
  }, [])

  const saveData = (data) => {
    localStorage.setItem('reportsData', JSON.stringify(data))
    setReports(data)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newReport = {
      id: Date.now(),
      ...formData
    }
    saveData([...reports, newReport])
    setFormData({
      title: '',
      year: new Date().getFullYear(),
      content: '',
      author: '',
      date: new Date().toISOString().split('T')[0]
    })
    setShowForm(false)
  }

  const deleteReport = (id) => {
    saveData(reports.filter(report => report.id !== id))
  }

  const downloadReport = (report) => {
    const content = `
Годовой отчет
=============
Заголовок: ${report.title}
Год: ${report.year}
Автор: ${report.author}
Дата: ${new Date(report.date).toLocaleDateString('ru-RU')}

Содержание:
${report.content}
    `.trim()

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `отчет_${report.year}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card p-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <FileText size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Отчеты председателя</h2>
            <p className="text-white/80">Годовые отчеты и информация от совета дома</p>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="btn-primary flex items-center gap-2"
      >
        <Plus size={20} />
        Добавить отчет
      </button>

      {/* Form */}
      {showForm && (
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Новый отчет</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Заголовок</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Год</label>
                <input
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                  min="2000"
                  max="2100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Автор</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                  placeholder="ФИО"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Дата</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Содержание отчета</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows="8"
                required
                placeholder="Введите текст отчета..."
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn-primary">
                Сохранить отчет
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all"
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reports List */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-800">Список отчетов</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {reports.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <FileText size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg">Нет отчетов</p>
              <p className="text-sm mt-2">Добавьте первый годовой отчет</p>
            </div>
          ) : (
            reports
              .sort((a, b) => b.year - a.year || new Date(b.date) - new Date(a.date))
              .map((report) => (
                <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText size={28} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-800">{report.title}</h4>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar size={16} />
                            {report.year} год
                          </span>
                          <span className="flex items-center gap-1">
                            <User size={16} />
                            {report.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={16} />
                            {new Date(report.date).toLocaleDateString('ru-RU')}
                          </span>
                        </div>
                        <p className="mt-3 text-gray-600 line-clamp-3">{report.content}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => downloadReport(report)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Скачать"
                      >
                        <Download size={20} />
                      </button>
                      <button
                        onClick={() => deleteReport(report.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Удалить"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ReportsSection
