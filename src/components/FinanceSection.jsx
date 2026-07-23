import { useState, useEffect } from 'react'
import { Plus, Trash2, TrendingUp, TrendingDown, Calendar, DollarSign } from 'lucide-react'

function FinanceSection() {
  const [financeData, setFinanceData] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'collection',
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    const saved = localStorage.getItem('financeData')
    if (saved) {
      setFinanceData(JSON.parse(saved))
    }
  }, [])

  const saveData = (data) => {
    localStorage.setItem('financeData', JSON.stringify(data))
    setFinanceData(data)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newItem = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount)
    }
    saveData([...financeData, newItem])
    setFormData({
      type: 'collection',
      category: '',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    })
    setShowForm(false)
  }

  const deleteItem = (id) => {
    saveData(financeData.filter(item => item.id !== id))
  }

  const totalCollected = financeData
    .filter(f => f.type === 'collection')
    .reduce((sum, f) => sum + f.amount, 0)

  const totalSpent = financeData
    .filter(f => f.type === 'expense')
    .reduce((sum, f) => sum + f.amount, 0)

  const balance = totalCollected - totalSpent

  const categories = {
    collection: ['Техническое обслуживание', 'Капитальный ремонт', 'Благоустройство', 'Прочее'],
    expense: ['Коммунальные услуги', 'Ремонт', 'Уборка', 'Охрана', 'Прочее']
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
              <TrendingUp size={24} className="text-white" />
            </div>
            <span className="text-green-600 font-semibold text-sm">Собрано</span>
          </div>
          <p className="text-3xl font-bold text-green-700">{totalCollected.toLocaleString()} ₽</p>
        </div>

        <div className="card p-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
              <TrendingDown size={24} className="text-white" />
            </div>
            <span className="text-red-600 font-semibold text-sm">Потрачено</span>
          </div>
          <p className="text-3xl font-bold text-red-700">{totalSpent.toLocaleString()} ₽</p>
        </div>

        <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <DollarSign size={24} className="text-white" />
            </div>
            <span className="text-blue-600 font-semibold text-sm">Баланс</span>
          </div>
          <p className={`text-3xl font-bold ${balance >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
            {balance.toLocaleString()} ₽
          </p>
        </div>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="btn-primary flex items-center gap-2"
      >
        <Plus size={20} />
        Добавить запись
      </button>

      {/* Form */}
      {showForm && (
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Новая запись</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Тип</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="collection">Поступление</option>
                  <option value="expense">Расход</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Выберите категорию</option>
                  {categories[formData.type].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Сумма (₽)</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                  min="0"
                  step="0.01"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Описание</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows="3"
                required
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn-primary">
                Сохранить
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

      {/* Transactions List */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-800">История операций</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {financeData.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p className="text-lg">Нет записей</p>
              <p className="text-sm mt-2">Добавьте первую запись о финансах</p>
            </div>
          ) : (
            financeData
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((item) => (
                <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        item.type === 'collection' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {item.type === 'collection' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{item.category}</p>
                        <p className="text-sm text-gray-500">{item.description}</p>
                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                          <Calendar size={14} />
                          {new Date(item.date).toLocaleDateString('ru-RU')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xl font-bold ${
                        item.type === 'collection' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {item.type === 'collection' ? '+' : '-'}{item.amount.toLocaleString()} ₽
                      </span>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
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

export default FinanceSection
