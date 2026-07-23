import { useState, useEffect } from 'react'
import { Plus, Trash2, Image as ImageIcon, Upload, X, ZoomIn } from 'lucide-react'

function GallerySection() {
  const [images, setImages] = useState([])
  const [showUpload, setShowUpload] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  const backgroundColors = [
    'from-pink-400 via-purple-400 to-indigo-400',
    'from-yellow-400 via-orange-400 to-red-400',
    'from-green-400 via-teal-400 to-blue-400',
    'from-blue-400 via-indigo-400 to-purple-400',
    'from-red-400 via-pink-400 to-rose-400',
    'from-cyan-400 via-blue-400 to-indigo-400',
    'from-amber-400 via-yellow-400 to-lime-400',
    'from-fuchsia-400 via-pink-400 to-rose-400'
  ]

  useEffect(() => {
    const saved = localStorage.getItem('galleryData')
    if (saved) {
      setImages(JSON.parse(saved))
    }
  }, [])

  const saveData = (data) => {
    localStorage.setItem('galleryData', JSON.stringify(data))
    setImages(data)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const newImage = {
          id: Date.now(),
          data: reader.result,
          name: file.name,
          date: new Date().toISOString(),
          background: backgroundColors[Math.floor(Math.random() * backgroundColors.length)]
        }
        saveData([...images, newImage])
        setPreviewUrl(null)
        setShowUpload(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePreview = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewUrl(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const deleteImage = (id) => {
    saveData(images.filter(img => img.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card p-6 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white animate-gradient-x">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <ImageIcon size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Галерея двора</h2>
            <p className="text-white/80">Фотографии нашего дома и двора</p>
          </div>
        </div>
      </div>

      {/* Upload Button */}
      <button
        onClick={() => setShowUpload(!showUpload)}
        className="btn-primary flex items-center gap-2"
      >
        <Plus size={20} />
        Добавить фото
      </button>

      {/* Upload Form */}
      {showUpload && (
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Загрузить фото</h3>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-500 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handlePreview}
                className="hidden"
                id="imageInput"
              />
              <label
                htmlFor="imageInput"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <Upload size={48} className="text-gray-400" />
                <p className="text-gray-600">Нажмите для выбора файла</p>
                <p className="text-sm text-gray-400">PNG, JPG, GIF до 10MB</p>
              </label>
            </div>

            {previewUrl && (
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full max-h-96 object-contain rounded-xl"
                />
                <button
                  onClick={() => setPreviewUrl(null)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (previewUrl) {
                    const input = document.getElementById('imageInput')
                    if (input.files[0]) {
                      handleImageUpload({ target: { files: input.files } })
                    }
                  }
                }}
                disabled={!previewUrl}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Upload size={20} />
                Загрузить
              </button>
              <button
                onClick={() => {
                  setShowUpload(false)
                  setPreviewUrl(null)
                }}
                className="px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Grid */}
      {images.length === 0 ? (
        <div className="card p-12 text-center text-gray-500">
          <ImageIcon size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-lg">Галерея пуста</p>
          <p className="text-sm mt-2">Загрузите первое фото нашего двора</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((image) => (
              <div
                key={image.id}
                className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedImage(image)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${image.background} opacity-30`} />
                <img
                  src={image.data}
                  alt={image.name}
                  className="w-full h-64 object-cover relative z-10"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-medium truncate">{image.name}</p>
                    <p className="text-white/80 text-sm">
                      {new Date(image.date).toLocaleDateString('ru-RU')}
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteImage(image.id)
                  }}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30 hover:bg-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <X size={32} />
            </button>
            <div className={`rounded-2xl overflow-hidden bg-gradient-to-br ${selectedImage.background} p-2`}>
              <img
                src={selectedImage.data}
                alt={selectedImage.name}
                className="max-w-full max-h-[85vh] object-contain rounded-xl"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <p className="font-medium">{selectedImage.name}</p>
              <p className="text-white/70 text-sm">
                {new Date(selectedImage.date).toLocaleDateString('ru-RU', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GallerySection
