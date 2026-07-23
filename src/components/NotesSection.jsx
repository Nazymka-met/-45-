import { useState, useEffect } from 'react'
import { Plus, Trash2, MessageSquare, User, Calendar, ThumbsUp, Send } from 'lucide-react'

function NotesSection() {
  const [notes, setNotes] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    author: '',
    content: '',
    category: 'suggestion'
  })

  useEffect(() => {
    const saved = localStorage.getItem('notesData')
    if (saved) {
      setNotes(JSON.parse(saved))
    }
  }, [])

  const saveData = (data) => {
    localStorage.setItem('notesData', JSON.stringify(data))
    setNotes(data)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newNote = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString(),
      likes: 0
    }
    saveData([...notes, newNote])
    setFormData({
      author: '',
      content: '',
      category: 'suggestion'
    })
    setShowForm(false)
  }

  const deleteNote = (id) => {
    saveData(notes.filter(note => note.id !== id))
  }

  const likeNote = (id) => {
    const updatedNotes = notes.map(note =>
      note.id === id ? { ...note, likes: note.likes + 1 } : note
    )
    saveData(updatedNotes)
  }

  const categories = {
    suggestion: { label: 'Предложение', color: 'from-green-400 to-green-600', bg: 'bg-green-50' },
    complaint: { label: 'Жалоба', color: 'from-red-400 to-red-600', bg: 'bg-red-50' },
    question: { label: 'Вопрос', color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50' },
    info: { label: 'Информация', color: 'from-purple-400 to-purple-600', bg: 'bg-purple-50' }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card p-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <MessageSquare size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Заметки и предложения</h2>
            <p className="text-white/80">Высказывайтесь, делитесь идеями и задавайте вопросы</p>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="btn-primary flex items-center gap-2"
      >
        <Plus size={20} />
        Добавить заметку
      </button>

      {/* Form */}
      {showForm && (
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Новая заметка</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ваше имя</label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
                placeholder="Как к вам обращаться?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="suggestion">Предложение</option>
                <option value="complaint">Жалоба</option>
                <option value="question">Вопрос</option>
                <option value="info">Информация</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Текст заметки</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows="5"
                required
                placeholder="Напишите ваши мысли, предложения или вопросы..."
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Send size={20} />
                Опубликовать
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

      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="card p-12 text-center text-gray-500">
            <MessageSquare size={48} className="mx-auto mb-4 text-gray-300" />
            <p className="text-lg">Нет заметок</p>
            <p className="text-sm mt-2">Будьте первым - добавьте заметку или предложение</p>
          </div>
        ) : (
          notes
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((note) => {
              const category = categories[note.category] || categories.suggestion
              return (
                <div
                  key={note.id}
                  className={`card p-6 ${category.bg} border-l-4 border-l-${note.category === 'suggestion' ? 'green' : note.category === 'complaint' ? 'red' : note.category === 'question' ? 'blue' : 'purple'}-500`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`px-3 py-1 rounded-full text-white text-sm font-medium bg-gradient-to-r ${category.color}`}>
                          {category.label}
                        </span>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <User size={16} />
                          {note.author}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar size={16} />
                          {new Date(note.date).toLocaleDateString('ru-RU', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                      <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{note.content}</p>
                      
                      <div className="flex items-center gap-4 mt-4">
                        <button
                          onClick={() => likeNote(note.id)}
                          className="flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors"
                        >
                          <ThumbsUp size={20} />
                          <span>{note.likes}</span>
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors flex-shrink-0"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              )
            })
        )}
      </div>
    </div>
  )
}

export default NotesSection
