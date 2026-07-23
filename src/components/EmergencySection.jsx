import { useState, useEffect } from 'react'
import { Plus, Trash2, Phone, AlertTriangle, MapPin, Clock, Building2 } from 'lucide-react'

function EmergencySection() {
  const [services, setServices] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    hours: '',
    description: '',
    type: 'emergency'
  })

  useEffect(() => {
    const saved = localStorage.getItem('emergencyData')
    if (saved) {
      setServices(JSON.parse(saved))
    } else {
      // Default services
      const defaultServices = [
        {
          id: 1,
          name: 'Аварийная служба ЖКХ',
          phone: '8-800-100-00-00',
          address: 'Городская, 1',
          hours: 'Круглосуточно',
          description: 'Аварийные работы по водоснабжению, отоплению, канализации',
          type: 'emergency'
        },
        {
          id: 2,
          name: 'Газовая служба',
          phone: '104',
          address: 'Центральная, 15',
          hours: 'Круглосуточно',
          description: 'Аварийные ситуации с газовым оборудованием',
          type: 'emergency'
        },
        {
          id: 3,
          name: 'Электрические сети',
          phone: '8-800-200-00-00',
          address: 'Промышленная, 8',
          hours: 'Круглосуточно',
          description: 'Аварии электроснабжения',
          type: 'emergency'
        },
        {
          id: 4,
          name: 'Пожарная охрана',
          phone: '101',
          address: 'Пожарная, 1',
          hours: 'Круглосуточно',
          description: 'Пожарные и спасательные работы',
          type: 'emergency'
        },
        {
          id: 5,
          name: 'Полиция',
          phone: '102',
          address: 'Мирная, 10',
          hours: 'Круглосуточно',
          description: 'Охрана общественного порядка',
          type: 'emergency'
        },
        {
          id: 6,
          name: 'Скорая помощь',
          phone: '103',
          address: 'Больничная, 5',
          hours: 'Круглосуточно',
          description: 'Медицинская помощь',
          type: 'emergency'
        }
      ]
      localStorage.setItem('emergencyData', JSON.stringify(defaultServices))
      setServices(defaultServices)
    }
  }, [])

  const saveData = (data) => {
    localStorage.setItem('emergencyData', JSON.stringify(data))
    setServices(data)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newService = {
      id: Date.now(),
      ...formData
    }
    saveData([...services, newService])
    setFormData({
      name: '',
      phone: '',
      address: '',
      hours: '',
      description: '',
      type: 'emergency'
    })
    setShowForm(false)
  }

  const deleteService = (id) => {
    saveData(services.filter(service => service.id !== id))
  }

  const emergencyServices = services.filter(s => s.type === 'emergency')
  const cityServices = services.filter(s => s.type === 'city')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card p-6 bg-gradient-to-r from-red-500 to-orange-600 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center animate-pulse">
            <AlertTriangle size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Аварийные службы</h2>
            <p className="text-white/80">Контакты экстренных и городских служб</p>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="btn-primary flex items-center gap-2"
      >
        <Plus size={20} />
        Добавить службу
      </button>

      {/* Form */}
      {showForm && (
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Новая служба</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Название</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Адрес</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Режим работы</label>
                <input
                  type="text"
                  value={formData.hours}
                  onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                  placeholder="Круглосуточно"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Тип службы</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="emergency">Аварийная служба</option>
                <option value="city">Городская служба</option>
              </select>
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

      {/* Emergency Services */}
      <div className="card">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
          <h3 className="text-xl font-bold text-red-700 flex items-center gap-2">
            <AlertTriangle size={24} />
            Экстренные службы
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {emergencyServices.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p className="text-lg">Нет экстренных служб</p>
            </div>
          ) : (
            emergencyServices.map((service) => (
              <div key={service.id} className="p-6 hover:bg-red-50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800">{service.name}</h4>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
                        <a
                          href={`tel:${service.phone}`}
                          className="flex items-center gap-1 text-red-600 font-semibold hover:text-red-700"
                        >
                          <Phone size={16} />
                          {service.phone}
                        </a>
                        <span className="flex items-center gap-1 text-gray-500">
                          <Clock size={16} />
                          {service.hours}
                        </span>
                        <span className="flex items-center gap-1 text-gray-500">
                          <MapPin size={16} />
                          {service.address}
                        </span>
                      </div>
                      <p className="mt-2 text-gray-600">{service.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteService(service.id)}
                    className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* City Services */}
      {cityServices.length > 0 && (
        <div className="card">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="text-xl font-bold text-blue-700 flex items-center gap-2">
              <Building2 size={24} />
              Городские службы
            </h3>
          </div>
          <div className="divide-y divide-gray-200">
            {cityServices.map((service) => (
              <div key={service.id} className="p-6 hover:bg-blue-50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Building2 size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800">{service.name}</h4>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
                        <a
                          href={`tel:${service.phone}`}
                          className="flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700"
                        >
                          <Phone size={16} />
                          {service.phone}
                        </a>
                        <span className="flex items-center gap-1 text-gray-500">
                          <Clock size={16} />
                          {service.hours}
                        </span>
                        <span className="flex items-center gap-1 text-gray-500">
                          <MapPin size={16} />
                          {service.address}
                        </span>
                      </div>
                      <p className="mt-2 text-gray-600">{service.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteService(service.id)}
                    className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default EmergencySection
