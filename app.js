const { useState, useEffect } = React;

// Icons as simple SVG components
const Icons = {
  Home: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Wallet: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>,
  FileText: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>,
  AlertTriangle: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>,
  MessageSquare: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  ImageIcon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>,
  Menu: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
  X: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  Building2: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M10 12h4"/><path d="M10 7h4"/><path d="M10 17h4"/><path d="M10 2v2"/><path d="M14 2v2"/><path d="M6 22h12"/></svg>,
  Calendar: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
  TrendingUp: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
  Trash2: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>,
  TrendingDown: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>,
  DollarSign: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>,
  User: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Phone: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  MapPin: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  Clock: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  ThumbsUp: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2"/><path d="M9 5.88V14"/></svg>,
  Send: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>,
  Upload: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>,
  ZoomIn: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="m11 8 0 6"/><path d="m8 11 6 0"/></svg>,
  Edit: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>,
  Save: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  FileSpreadsheet: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h2"/><path d="M8 17h2"/><path d="M14 13h2"/><path d="M14 17h2"/></svg>
};

// Header Component
function Header() {
  const currentDate = new Date().toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  return React.createElement('header', { className: 'bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 text-white shadow-2xl' },
    React.createElement('div', { className: 'max-w-7xl mx-auto px-6 py-8' },
      React.createElement('div', { className: 'flex items-center justify-between' },
        React.createElement('div', { className: 'flex items-center gap-4' },
          React.createElement('div', { className: 'bg-white/20 p-4 rounded-2xl backdrop-blur-sm' },
            React.createElement(Icons.Building2, { size: 40, className: 'animate-float' })
          ),
          React.createElement('div', null,
            React.createElement('h1', { className: 'text-3xl lg:text-4xl font-bold' }, 'Портал Жителей'),
            React.createElement('p', { className: 'text-white/80 mt-1' }, 'Информационная система дома')
          )
        ),
        React.createElement('div', { className: 'hidden md:flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm' },
          React.createElement(Icons.Calendar, { size: 20 }),
          React.createElement('span', { className: 'font-medium' }, currentDate)
        )
      )
    )
  );
}

// Home Section
function HomeSection({ stats, homeContent, setHomeContent }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    welcomeTitle: '',
    welcomeText: '',
    aboutTitle: '',
    aboutText: '',
    instructionsTitle: '',
    instructions: []
  });

  useEffect(() => {
    if (homeContent) {
      setEditForm(homeContent);
    }
  }, [homeContent]);

  const handleSave = () => {
    setHomeContent(editForm);
    localStorage.setItem('homeContent', JSON.stringify(editForm));
    setIsEditing(false);
  };

  const defaultContent = {
    welcomeTitle: 'Добро пожаловать!',
    welcomeText: 'Централизованная информационная система для жителей нашего дома',
    aboutTitle: 'О портале',
    aboutText: 'Этот портал создан для прозрачной и удобной работы с информацией о нашем доме. Здесь вы можете найти данные о собранных средствах, расходах, отчетах председателя, контактах аварийных служб и многое другое. Все данные хранятся локально на вашем устройстве.',
    instructionsTitle: 'Как пользоваться',
    instructions: [
      'Используйте меню навигации для перехода между разделами',
      'Добавляйте заметки и предложения в разделе "Заметки"',
      'Следите за финансовой отчетностью в разделе "Финансы"',
      'Загружайте фото двора в галерею'
    ]
  };

  const content = homeContent || defaultContent;

  const quickActions = [
    {
      title: 'Финансы',
      description: 'Собранные средства и расходы',
      Icon: Icons.Wallet,
      color: 'from-green-400 to-green-600',
      value: `${stats.totalCollected.toLocaleString()} ₽`,
      subtext: `Расходовано: ${stats.totalSpent.toLocaleString()} ₽`
    },
    {
      title: 'Отчеты',
      description: 'Годовые отчеты председателя',
      Icon: Icons.FileText,
      color: 'from-blue-400 to-blue-600',
      value: stats.reportsCount.toString(),
      subtext: 'отчетов загружено'
    },
    {
      title: 'Аварийные службы',
      description: 'Контакты и информация',
      Icon: Icons.AlertTriangle,
      color: 'from-red-400 to-red-600',
      value: '24/7',
      subtext: 'круглосуточно'
    },
    {
      title: 'Заметки',
      description: 'Предложения жителей',
      Icon: Icons.MessageSquare,
      color: 'from-purple-400 to-purple-600',
      value: stats.notesCount.toString(),
      subtext: 'заметок'
    },
    {
      title: 'Галерея',
      description: 'Фото двора',
      Icon: Icons.ImageIcon,
      color: 'from-pink-400 to-pink-600',
      value: '📸',
      subtext: 'фотогалерея'
    },
    {
      title: 'Совет дома',
      description: 'Информация от совета',
      Icon: Icons.Users,
      color: 'from-orange-400 to-orange-600',
      value: '🏛️',
      subtext: 'активный совет'
    },
  ];

  return React.createElement('div', { className: 'space-y-8' },
    // Edit button
    React.createElement('div', { className: 'flex justify-end' },
      React.createElement('button', {
        onClick: () => {
          setEditForm(content);
          setIsEditing(true);
        },
        className: 'px-4 py-2 rounded-xl font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all flex items-center gap-2'
      },
        React.createElement(Icons.Edit, { size: 16 }),
        'Редактировать главную'
      )
    ),
    
    // Welcome Banner
    React.createElement('div', { className: 'card p-8 bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 text-white' },
      React.createElement('div', { className: 'flex items-center justify-between' },
        React.createElement('div', null,
          React.createElement('h2', { className: 'text-3xl font-bold mb-2' }, content.welcomeTitle),
          React.createElement('p', { className: 'text-white/90 text-lg' }, content.welcomeText)
        ),
        React.createElement('div', { className: 'hidden md:block' },
          React.createElement(Icons.TrendingUp, { size: 80, className: 'opacity-20' })
        )
      )
    ),
    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
      quickActions.map((action, index) => {
        const Icon = action.Icon;
        return React.createElement('div', {
          key: index,
          className: 'card p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer'
        },
          React.createElement('div', { className: `w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg` },
            React.createElement(Icon, { size: 28, className: 'text-white' })
          ),
          React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-1' }, action.title),
          React.createElement('p', { className: 'text-gray-600 mb-3' }, action.description),
          React.createElement('div', { className: 'flex items-baseline gap-2' },
            React.createElement('span', { className: 'text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent' },
              action.value
            ),
            React.createElement('span', { className: 'text-sm text-gray-500' }, action.subtext)
          )
        );
      })
    ),
    React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-6' },
      React.createElement('div', { className: 'card p-6' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-4 flex items-center gap-2' },
          React.createElement('span', { className: 'w-2 h-8 bg-gradient-to-b from-primary-500 to-primary-600 rounded-full' }),
          content.aboutTitle
        ),
        React.createElement('p', { className: 'text-gray-600 leading-relaxed' }, content.aboutText)
      ),
      React.createElement('div', { className: 'card p-6' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-4 flex items-center gap-2' },
          React.createElement('span', { className: 'w-2 h-8 bg-gradient-to-b from-accent-400 to-accent-500 rounded-full' }),
          content.instructionsTitle
        ),
        React.createElement('ul', { className: 'space-y-3 text-gray-600' },
          content.instructions.map((instruction, index) =>
            React.createElement('li', { key: index, className: 'flex items-start gap-2' },
              React.createElement('span', { className: 'text-primary-500 mt-1' }, '•'),
              instruction
            )
          )
        )
      )
    ),
    
    // Edit Modal
    isEditing && React.createElement('div', { className: 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4' },
      React.createElement('div', { className: 'bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto' },
        React.createElement('div', { className: 'p-6 border-b border-gray-200' },
          React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, 'Редактировать главную страницу')
        ),
        React.createElement('div', { className: 'p-6 space-y-4' },
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Заголовок приветствия'),
            React.createElement('input', {
              type: 'text',
              value: editForm.welcomeTitle,
              onChange: (e) => setEditForm({ ...editForm, welcomeTitle: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Текст приветствия'),
            React.createElement('textarea', {
              value: editForm.welcomeText,
              onChange: (e) => setEditForm({ ...editForm, welcomeText: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              rows: '2'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Заголовок "О портале"'),
            React.createElement('input', {
              type: 'text',
              value: editForm.aboutTitle,
              onChange: (e) => setEditForm({ ...editForm, aboutTitle: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Текст "О портале"'),
            React.createElement('textarea', {
              value: editForm.aboutText,
              onChange: (e) => setEditForm({ ...editForm, aboutText: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              rows: '4'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Заголовок инструкций'),
            React.createElement('input', {
              type: 'text',
              value: editForm.instructionsTitle,
              onChange: (e) => setEditForm({ ...editForm, instructionsTitle: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Инструкции (каждая на новой строке)'),
            React.createElement('textarea', {
              value: editForm.instructions.join('\n'),
              onChange: (e) => setEditForm({ ...editForm, instructions: e.target.value.split('\n').filter(i => i.trim()) }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              rows: '4'
            })
          )
        ),
        React.createElement('div', { className: 'p-6 border-t border-gray-200 flex gap-3 justify-end' },
          React.createElement('button', {
            onClick: () => setIsEditing(false),
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена'),
          React.createElement('button', {
            onClick: handleSave,
            className: 'btn-primary flex items-center gap-2'
          },
            React.createElement(Icons.Save, { size: 20 }),
            'Сохранить'
          )
        )
      )
    )
  );
}

// Finance Section
function FinanceSection({ financeData, setFinanceData }) {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewMode, setViewMode] = useState('collections'); // 'collections', 'expenses', 'summary'
  const [formData, setFormData] = useState({
    type: 'collection',
    apartment: '',
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = {
    collection: ['Техническое обслуживание', 'Капитальный ремонт', 'Благоустройство', 'Прочее'],
    expense: ['Электроэнергия', 'Водоснабжение', 'Отопление', 'Налоги', 'Ремонт', 'Уборка', 'Охрана', 'Прочее']
  };

  const totalCollected = financeData
    .filter(f => f.type === 'collection')
    .reduce((sum, f) => sum + parseFloat(f.amount || 0), 0);

  const totalSpent = financeData
    .filter(f => f.type === 'expense')
    .reduce((sum, f) => sum + parseFloat(f.amount || 0), 0);

  const balance = totalCollected - totalSpent;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      const newData = financeData.map(item =>
        item.id === editingItem.id
          ? { ...item, ...formData, amount: parseFloat(formData.amount) }
          : item
      );
      setFinanceData(newData);
      localStorage.setItem('financeData', JSON.stringify(newData));
      setEditingItem(null);
    } else {
      const newItem = {
        id: Date.now(),
        ...formData,
        amount: parseFloat(formData.amount)
      };
      const newData = [...financeData, newItem];
      setFinanceData(newData);
      localStorage.setItem('financeData', JSON.stringify(newData));
    }
    setFormData({
      type: 'collection',
      apartment: '',
      category: '',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowForm(false);
  };

  const deleteItem = (id) => {
    const newData = financeData.filter(item => item.id !== id);
    setFinanceData(newData);
    localStorage.setItem('financeData', JSON.stringify(newData));
  };

  const editItem = (item) => {
    setEditingItem(item);
    setFormData({
      type: item.type,
      apartment: item.apartment || '',
      category: item.category,
      amount: item.amount.toString(),
      description: item.description,
      date: item.date
    });
    setShowForm(true);
  };

  const exportData = () => {
    const dataStr = JSON.stringify(financeData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finance_data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          setFinanceData(data);
          localStorage.setItem('financeData', JSON.stringify(data));
          alert('Данные успешно импортированы');
        } catch (error) {
          alert('Ошибка при импорте данных');
        }
      };
      reader.readAsText(file);
    }
  };

  // Get unique apartments
  const apartments = [...new Set(financeData.filter(f => f.apartment).map(f => f.apartment))].sort();
  
  // Get unique months
  const months = [...new Set(financeData.map(f => f.date.substring(0, 7)))].sort().reverse();
  
  // Build collections table data
  const getCollectionTableData = () => {
    const tableData = {};
    financeData
      .filter(f => f.type === 'collection' && f.apartment)
      .forEach(item => {
        const month = item.date.substring(0, 7);
        if (!tableData[month]) tableData[month] = {};
        if (!tableData[month][item.apartment]) tableData[month][item.apartment] = 0;
        tableData[month][item.apartment] += parseFloat(item.amount);
      });
    return tableData;
  };

  // Build expense summary by category
  const getExpenseSummary = () => {
    const summary = {};
    financeData
      .filter(f => f.type === 'expense')
      .forEach(item => {
        if (!summary[item.category]) summary[item.category] = 0;
        summary[item.category] += parseFloat(item.amount);
      });
    return summary;
  };

  return React.createElement('div', { className: 'space-y-6' },
    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6' },
      React.createElement('div', { className: 'card p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200' },
        React.createElement('div', { className: 'flex items-center justify-between mb-4' },
          React.createElement('div', { className: 'w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center' },
            React.createElement(Icons.TrendingUp, { size: 24, className: 'text-white' })
          ),
          React.createElement('span', { className: 'text-green-600 font-semibold text-sm' }, 'Собрано')
        ),
        React.createElement('p', { className: 'text-3xl font-bold text-green-700' }, `${totalCollected.toLocaleString()} ₽`)
      ),
      React.createElement('div', { className: 'card p-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200' },
        React.createElement('div', { className: 'flex items-center justify-between mb-4' },
          React.createElement('div', { className: 'w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center' },
            React.createElement(Icons.TrendingDown, { size: 24, className: 'text-white' })
          ),
          React.createElement('span', { className: 'text-red-600 font-semibold text-sm' }, 'Потрачено')
        ),
        React.createElement('p', { className: 'text-3xl font-bold text-red-700' }, `${totalSpent.toLocaleString()} ₽`)
      ),
      React.createElement('div', { className: 'card p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200' },
        React.createElement('div', { className: 'flex items-center justify-between mb-4' },
          React.createElement('div', { className: 'w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center' },
            React.createElement(Icons.DollarSign, { size: 24, className: 'text-white' })
          ),
          React.createElement('span', { className: 'text-blue-600 font-semibold text-sm' }, 'Баланс')
        ),
        React.createElement('p', { className: `text-3xl font-bold ${balance >= 0 ? 'text-blue-700' : 'text-red-700'}` },
          `${balance.toLocaleString()} ₽`
        )
      )
    ),
    
    // View mode tabs and import/export
    React.createElement('div', { className: 'flex flex-wrap items-center justify-between gap-4' },
      React.createElement('div', { className: 'flex gap-2' },
        React.createElement('button', {
          onClick: () => setViewMode('collections'),
          className: `px-4 py-2 rounded-xl font-medium transition-all ${
            viewMode === 'collections' 
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`
        }, 'Сборы по квартирам'),
        React.createElement('button', {
          onClick: () => setViewMode('expenses'),
          className: `px-4 py-2 rounded-xl font-medium transition-all ${
            viewMode === 'expenses' 
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`
        }, 'Расходы по категориям'),
        React.createElement('button', {
          onClick: () => setViewMode('summary'),
          className: `px-4 py-2 rounded-xl font-medium transition-all ${
            viewMode === 'summary' 
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`
        }, 'Все записи')
      ),
      React.createElement('div', { className: 'flex gap-2' },
        React.createElement('button', {
          onClick: exportData,
          className: 'px-4 py-2 rounded-xl font-medium bg-green-500 text-white hover:bg-green-600 transition-all flex items-center gap-2'
        }, React.createElement(Icons.Download, { size: 16 }), 'Экспорт'),
        React.createElement('label', { className: 'px-4 py-2 rounded-xl font-medium bg-blue-500 text-white hover:bg-blue-600 transition-all flex items-center gap-2 cursor-pointer' },
          React.createElement(Icons.Upload, { size: 16 }),
          'Импорт',
          React.createElement('input', { type: 'file', onChange: importData, accept: '.json', className: 'hidden' })
        )
      )
    ),

    // Collections table (by apartments and months)
    viewMode === 'collections' && React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'p-6 border-b border-gray-200' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800 flex items-center gap-2' },
          React.createElement(Icons.FileSpreadsheet, { size: 24 }),
          'Собранные средства по квартирам и месяцам'
        )
      ),
      apartments.length === 0
        ? React.createElement('div', { className: 'p-12 text-center text-gray-500' },
            React.createElement('p', { className: 'text-lg' }, 'Нет данных о квартирах'),
            React.createElement('p', { className: 'text-sm mt-2' }, 'Добавьте записи с указанием номера квартиры')
          )
        : React.createElement('div', { className: 'overflow-x-auto' },
            React.createElement('table', { className: 'w-full' },
              React.createElement('thead', { className: 'bg-gray-50' },
                React.createElement('tr', null,
                  React.createElement('th', { className: 'px-4 py-3 text-left text-sm font-semibold text-gray-700' }, 'Квартира'),
                  ...months.map(month =>
                    React.createElement('th', { 
                      key: month, 
                      className: 'px-4 py-3 text-right text-sm font-semibold text-gray-700' 
                    }, new Date(month + '-01').toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }))
                  ),
                  React.createElement('th', { className: 'px-4 py-3 text-right text-sm font-semibold text-gray-700' }, 'Итого')
                )
              ),
              React.createElement('tbody', { className: 'divide-y divide-gray-200' },
                apartments.map(apt => {
                  const collectionData = getCollectionTableData();
                  const rowTotal = months.reduce((sum, month) => sum + (collectionData[month]?.[apt] || 0), 0);
                  return React.createElement('tr', { key: apt, className: 'hover:bg-gray-50' },
                    React.createElement('td', { className: 'px-4 py-3 font-medium text-gray-800' }, `Кв. ${apt}`),
                    ...months.map(month =>
                      React.createElement('td', { 
                        key: month, 
                        className: 'px-4 py-3 text-right text-gray-600' 
                      }, (collectionData[month]?.[apt] || 0).toLocaleString() + ' ₽')
                    ),
                    React.createElement('td', { className: 'px-4 py-3 text-right font-bold text-green-600' }, rowTotal.toLocaleString() + ' ₽')
                  );
                })
              )
            )
          )
    ),

    // Expenses table (by categories)
    viewMode === 'expenses' && React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'p-6 border-b border-gray-200' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800 flex items-center gap-2' },
          React.createElement(Icons.FileSpreadsheet, { size: 24 }),
          'Расходы по категориям'
        )
      ),
      React.createElement('div', { className: 'overflow-x-auto' },
        React.createElement('table', { className: 'w-full' },
          React.createElement('thead', { className: 'bg-gray-50' },
            React.createElement('tr', null,
              React.createElement('th', { className: 'px-4 py-3 text-left text-sm font-semibold text-gray-700' }, 'Категория'),
              React.createElement('th', { className: 'px-4 py-3 text-right text-sm font-semibold text-gray-700' }, 'Сумма'),
              React.createElement('th', { className: 'px-4 py-3 text-right text-sm font-semibold text-gray-700' }, '% от общих расходов')
            )
          ),
          React.createElement('tbody', { className: 'divide-y divide-gray-200' },
            Object.entries(getExpenseSummary()).map(([category, amount]) =>
              React.createElement('tr', { key: category, className: 'hover:bg-gray-50' },
                React.createElement('td', { className: 'px-4 py-3 font-medium text-gray-800' }, category),
                React.createElement('td', { className: 'px-4 py-3 text-right text-red-600 font-semibold' }, amount.toLocaleString() + ' ₽'),
                React.createElement('td', { className: 'px-4 py-3 text-right text-gray-600' }, 
                  ((amount / totalSpent) * 100).toFixed(1) + '%'
                )
              )
            )
          )
        )
      )
    ),

    // All records list
    viewMode === 'summary' && React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'p-6 border-b border-gray-200' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, 'Все записи')
      ),
      React.createElement('div', { className: 'divide-y divide-gray-200' },
        financeData.length === 0
          ? React.createElement('div', { className: 'p-12 text-center text-gray-500' },
              React.createElement('p', { className: 'text-lg' }, 'Нет записей'),
              React.createElement('p', { className: 'text-sm mt-2' }, 'Добавьте первую запись о финансах')
            )
          : financeData
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((item) =>
                React.createElement('div', { key: item.id, className: 'p-6 hover:bg-gray-50 transition-colors' },
                  React.createElement('div', { className: 'flex items-center justify-between' },
                    React.createElement('div', { className: 'flex items-center gap-4' },
                      React.createElement('div', {
                        className: `w-12 h-12 rounded-xl flex items-center justify-center ${
                          item.type === 'collection' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        }`
                      },
                        item.type === 'collection' ? React.createElement(Icons.TrendingUp, { size: 24 }) : React.createElement(Icons.TrendingDown, { size: 24 })
                      ),
                      React.createElement('div', null,
                        React.createElement('p', { className: 'font-semibold text-gray-800' }, item.category),
                        item.apartment && React.createElement('p', { className: 'text-sm text-gray-500' }, `Кв. ${item.apartment}`),
                        React.createElement('p', { className: 'text-sm text-gray-500' }, item.description),
                        React.createElement('div', { className: 'flex items-center gap-2 mt-1 text-sm text-gray-400' },
                          React.createElement(Icons.Calendar, { size: 14 }),
                          new Date(item.date).toLocaleDateString('ru-RU')
                        )
                      )
                    ),
                    React.createElement('div', { className: 'flex items-center gap-4' },
                      React.createElement('span', {
                        className: `text-xl font-bold ${item.type === 'collection' ? 'text-green-600' : 'text-red-600'}`
                      }, `${item.type === 'collection' ? '+' : '-'}${parseFloat(item.amount).toLocaleString()} ₽`),
                      React.createElement('button', {
                        onClick: () => editItem(item),
                        className: 'p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors',
                        title: 'Редактировать'
                      }, React.createElement(Icons.Edit, { size: 20 })),
                      React.createElement('button', {
                        onClick: () => deleteItem(item.id),
                        className: 'p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors',
                        title: 'Удалить'
                      }, React.createElement(Icons.Trash2, { size: 20 }))
                    )
                  )
                )
              )
      )
    ),

    // Add/Edit button
    React.createElement('button', {
      onClick: () => {
        setEditingItem(null);
        setFormData({
          type: 'collection',
          apartment: '',
          category: '',
          amount: '',
          description: '',
          date: new Date().toISOString().split('T')[0]
        });
        setShowForm(!showForm);
      },
      className: 'btn-primary flex items-center gap-2'
    },
      React.createElement(Icons.Plus, { size: 20 }),
      editingItem ? 'Редактировать запись' : 'Добавить запись'
    ),
    
    // Form
    showForm && React.createElement('div', { className: 'card p-6' },
      React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-6' }, 
        editingItem ? 'Редактировать запись' : 'Новая запись'
      ),
      React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-4' },
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Тип'),
            React.createElement('select', {
              value: formData.type,
              onChange: (e) => setFormData({ ...formData, type: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent'
            },
              React.createElement('option', { value: 'collection' }, 'Поступление'),
              React.createElement('option', { value: 'expense' }, 'Расход')
            )
          ),
          formData.type === 'collection' && React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Номер квартиры'),
            React.createElement('input', {
              type: 'text',
              value: formData.apartment,
              onChange: (e) => setFormData({ ...formData, apartment: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              placeholder: 'Например: 1, 2, 3...'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Категория'),
            React.createElement('select', {
              value: formData.category,
              onChange: (e) => setFormData({ ...formData, category: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true
            },
              React.createElement('option', { value: '' }, 'Выберите категорию'),
              categories[formData.type].map(cat => React.createElement('option', { key: cat, value: cat }, cat))
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Сумма (₽)'),
            React.createElement('input', {
              type: 'number',
              value: formData.amount,
              onChange: (e) => setFormData({ ...formData, amount: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true,
              min: '0',
              step: '0.01'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Дата'),
            React.createElement('input', {
              type: 'date',
              value: formData.date,
              onChange: (e) => setFormData({ ...formData, date: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true
            })
          )
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Описание'),
          React.createElement('textarea', {
            value: formData.description,
            onChange: (e) => setFormData({ ...formData, description: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            rows: '3',
            required: true
          })
        ),
        React.createElement('div', { className: 'flex gap-3' },
          React.createElement('button', { type: 'submit', className: 'btn-primary flex items-center gap-2' },
            React.createElement(Icons.Save, { size: 20 }),
            'Сохранить'
          ),
          React.createElement('button', {
            type: 'button',
            onClick: () => {
              setShowForm(false);
              setEditingItem(null);
            },
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена')
        )
      )
    )
  );
}

// Reports Section
function ReportsSection({ reports, setReports }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    year: new Date().getFullYear(),
    content: '',
    author: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReport = { id: Date.now(), ...formData };
    const newData = [...reports, newReport];
    setReports(newData);
    localStorage.setItem('reportsData', JSON.stringify(newData));
    setFormData({
      title: '',
      year: new Date().getFullYear(),
      content: '',
      author: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowForm(false);
  };

  const deleteReport = (id) => {
    const newData = reports.filter(report => report.id !== id);
    setReports(newData);
    localStorage.setItem('reportsData', JSON.stringify(newData));
  };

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
    `.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `отчет_${report.year}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return React.createElement('div', { className: 'space-y-6' },
    React.createElement('div', { className: 'card p-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white' },
      React.createElement('div', { className: 'flex items-center gap-4' },
        React.createElement('div', { className: 'w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center' },
          React.createElement(Icons.FileText, { size: 32 })
        ),
        React.createElement('div', null,
          React.createElement('h2', { className: 'text-2xl font-bold' }, 'Отчеты председателя'),
          React.createElement('p', { className: 'text-white/80' }, 'Годовые отчеты и информация от совета дома')
        )
      )
    ),
    React.createElement('button', {
      onClick: () => setShowForm(!showForm),
      className: 'btn-primary flex items-center gap-2'
    },
      React.createElement(Icons.Plus, { size: 20 }),
      'Добавить отчет'
    ),
    showForm && React.createElement('div', { className: 'card p-6' },
      React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-6' }, 'Новый отчет'),
      React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-4' },
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Заголовок'),
            React.createElement('input', {
              type: 'text',
              value: formData.title,
              onChange: (e) => setFormData({ ...formData, title: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Год'),
            React.createElement('input', {
              type: 'number',
              value: formData.year,
              onChange: (e) => setFormData({ ...formData, year: parseInt(e.target.value) }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true,
              min: '2000',
              max: '2100'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Автор'),
            React.createElement('input', {
              type: 'text',
              value: formData.author,
              onChange: (e) => setFormData({ ...formData, author: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true,
              placeholder: 'ФИО'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Дата'),
            React.createElement('input', {
              type: 'date',
              value: formData.date,
              onChange: (e) => setFormData({ ...formData, date: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              required: true
            })
          )
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Содержание отчета'),
          React.createElement('textarea', {
            value: formData.content,
            onChange: (e) => setFormData({ ...formData, content: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            rows: '8',
            required: true,
            placeholder: 'Возмите текст отчета...'
          })
        ),
        React.createElement('div', { className: 'flex gap-3' },
          React.createElement('button', { type: 'submit', className: 'btn-primary' }, 'Сохранить отчет'),
          React.createElement('button', {
            type: 'button',
            onClick: () => setShowForm(false),
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена')
        )
      )
    ),
    React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'p-6 border-b border-gray-200' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, 'Список отчетов')
      ),
      React.createElement('div', { className: 'divide-y divide-gray-200' },
        reports.length === 0
          ? React.createElement('div', { className: 'p-12 text-center text-gray-500' },
              React.createElement(Icons.FileText, { size: 48, className: 'mx-auto mb-4 text-gray-300' }),
              React.createElement('p', { className: 'text-lg' }, 'Нет отчетов'),
              React.createElement('p', { className: 'text-sm mt-2' }, 'Добавьте первый годовой отчет')
            )
          : reports
              .sort((a, b) => b.year - a.year || new Date(b.date) - new Date(a.date))
              .map((report) =>
                React.createElement('div', { key: report.id, className: 'p-6 hover:bg-gray-50 transition-colors' },
                  React.createElement('div', { className: 'flex items-start justify-between gap-4' },
                    React.createElement('div', { className: 'flex items-start gap-4 flex-1' },
                      React.createElement('div', { className: 'w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0' },
                        React.createElement(Icons.FileText, { size: 28, className: 'text-white' })
                      ),
                      React.createElement('div', { className: 'flex-1' },
                        React.createElement('h4', { className: 'text-lg font-bold text-gray-800' }, report.title),
                        React.createElement('div', { className: 'flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500' },
                          React.createElement('span', { className: 'flex items-center gap-1' },
                            React.createElement(Icons.Calendar, { size: 16 }),
                            `${report.year} год`
                          ),
                          React.createElement('span', { className: 'flex items-center gap-1' },
                            React.createElement(Icons.User, { size: 16 }),
                            report.author
                          ),
                          React.createElement('span', { className: 'flex items-center gap-1' },
                            React.createElement(Icons.Calendar, { size: 16 }),
                            new Date(report.date).toLocaleDateString('ru-RU')
                          )
                        ),
                        React.createElement('p', { className: 'mt-3 text-gray-600 line-clamp-3' }, report.content)
                      )
                    ),
                    React.createElement('div', { className: 'flex gap-2' },
                      React.createElement('button', {
                        onClick: () => downloadReport(report),
                        className: 'p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors',
                        title: 'Скачать'
                      }, React.createElement(Icons.Download, { size: 20 })),
                      React.createElement('button', {
                        onClick: () => deleteReport(report.id),
                        className: 'p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors',
                        title: 'Удалить'
                      }, React.createElement(Icons.Trash2, { size: 20 }))
                    )
                  )
                )
              )
      )
    )
  );
}

// Emergency Section
function EmergencySection({ services, setServices }) {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    hours: '',
    description: '',
    type: 'emergency'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      const newData = services.map(service =>
        service.id === editingItem.id
          ? { ...service, ...formData }
          : service
      );
      setServices(newData);
      localStorage.setItem('emergencyData', JSON.stringify(newData));
      setEditingItem(null);
    } else {
      const newService = { id: Date.now(), ...formData };
      const newData = [...services, newService];
      setServices(newData);
      localStorage.setItem('emergencyData', JSON.stringify(newData));
    }
    setFormData({
      name: '',
      phone: '',
      address: '',
      hours: '',
      description: '',
      type: 'emergency'
    });
    setShowForm(false);
  };

  const deleteService = (id) => {
    const newData = services.filter(service => service.id !== id);
    setServices(newData);
    localStorage.setItem('emergencyData', JSON.stringify(newData));
  };

  const editService = (service) => {
    setEditingItem(service);
    setFormData({
      name: service.name,
      phone: service.phone,
      address: service.address,
      hours: service.hours,
      description: service.description,
      type: service.type
    });
    setShowForm(true);
  };

  const emergencyServices = services.filter(s => s.type === 'emergency');
  const cityServices = services.filter(s => s.type === 'city');

  return React.createElement('div', { className: 'space-y-6' },
    React.createElement('div', { className: 'card p-6 bg-gradient-to-r from-red-500 to-orange-600 text-white' },
      React.createElement('div', { className: 'flex items-center justify-between' },
        React.createElement('div', { className: 'flex items-center gap-4' },
          React.createElement('div', { className: 'w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center animate-pulse' },
            React.createElement(Icons.AlertTriangle, { size: 32 })
          ),
          React.createElement('div', null,
            React.createElement('h2', { className: 'text-2xl font-bold' }, 'Аварийные службы'),
            React.createElement('p', { className: 'text-white/80' }, 'Контакты экстренных и городских служб')
          )
        ),
        React.createElement('button', {
          onClick: () => {
            setEditingItem(null);
            setFormData({
              name: '',
              phone: '',
              address: '',
              hours: '',
              description: '',
              type: 'emergency'
            });
            setShowForm(true);
          },
          className: 'bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2'
        },
          React.createElement(Icons.Plus, { size: 20 }),
          'Добавить службу'
        )
      )
    ),
    
    // Instructions card
    React.createElement('div', { className: 'card p-6 bg-red-50 border-l-4 border-red-500' },
      React.createElement('div', { className: 'flex items-start gap-3' },
        React.createElement('div', { className: 'w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0' },
          React.createElement(Icons.Phone, { size: 20, className: 'text-white' })
        ),
        React.createElement('div', null,
          React.createElement('h4', { className: 'font-bold text-gray-800 mb-2' }, 'Как пользоваться этим разделом:'),
          React.createElement('ul', { className: 'space-y-1 text-sm text-gray-600' },
            React.createElement('li', null, '• Нажмите "Добавить службу" для добавления новой аварийной или городской службы'),
            React.createElement('li', null, '• Заполните название, телефон, адрес и режим работы'),
            React.createElement('li', null, '• Нажмите на иконку карандаша для редактирования службы'),
            React.createElement('li', null, '• Нажмите на иконку корзины для удаления службы')
          )
        )
      )
    ),
    
    showForm && React.createElement('div', { className: 'card p-6 border-2 border-red-300' },
      React.createElement('div', { className: 'flex items-center justify-between mb-6' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, 
          editingItem ? 'Редактировать службу' : 'Добавить новую службу'
        ),
        React.createElement('button', {
          onClick: () => {
            setShowForm(false);
            setEditingItem(null);
          },
          className: 'text-gray-500 hover:text-gray-700'
        }, React.createElement(Icons.X, { size: 24 }))
      ),
      React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-4' },
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Название *'),
            React.createElement('input', {
              type: 'text',
              value: formData.name,
              onChange: (e) => setFormData({ ...formData, name: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent',
              required: true,
              placeholder: 'Например: Аварийная служба ЖКХ'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Телефон *'),
            React.createElement('input', {
              type: 'tel',
              value: formData.phone,
              onChange: (e) => setFormData({ ...formData, phone: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent',
              required: true,
              placeholder: 'Например: 8-800-100-00-00'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Адрес'),
            React.createElement('input', {
              type: 'text',
              value: formData.address,
              onChange: (e) => setFormData({ ...formData, address: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent',
              required: true,
              placeholder: 'Например: ул. Ленина, 1'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Режим работы'),
            React.createElement('input', {
              type: 'text',
              value: formData.hours,
              onChange: (e) => setFormData({ ...formData, hours: e.target.value }),
              className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent',
              required: true,
              placeholder: 'Например: Круглосуточно'
            })
          )
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Тип службы *'),
          React.createElement('select', {
            value: formData.type,
            onChange: (e) => setFormData({ ...formData, type: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent'
          },
            React.createElement('option', { value: 'emergency' }, 'Аварийная служба'),
            React.createElement('option', { value: 'city' }, 'Городская служба')
          )
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Описание *'),
          React.createElement('textarea', {
            value: formData.description,
            onChange: (e) => setFormData({ ...formData, description: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent',
            rows: '3',
            required: true,
            placeholder: 'Например: Аварийные работы по водоснабжению'
          })
        ),
        React.createElement('div', { className: 'flex gap-3' },
          React.createElement('button', { type: 'submit', className: 'btn-primary flex items-center gap-2' },
            React.createElement(Icons.Save, { size: 20 }),
            editingItem ? 'Сохранить изменения' : 'Добавить службу'
          ),
          React.createElement('button', {
            type: 'button',
            onClick: () => {
              setShowForm(false);
              setEditingItem(null);
            },
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена')
        )
      )
    ),
    React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50' },
        React.createElement('h3', { className: 'text-xl font-bold text-red-700 flex items-center gap-2' },
          React.createElement(Icons.AlertTriangle, { size: 24 }),
          'Экстренные службы'
        )
      ),
      React.createElement('div', { className: 'divide-y divide-gray-200' },
        emergencyServices.length === 0
          ? React.createElement('div', { className: 'p-12 text-center text-gray-500' },
              React.createElement('p', { className: 'text-lg' }, 'Нет экстренных служб')
            )
          : emergencyServices.map((service) =>
              React.createElement('div', { key: service.id, className: 'p-6 hover:bg-red-50 transition-colors' },
                React.createElement('div', { className: 'flex items-start justify-between gap-4' },
                  React.createElement('div', { className: 'flex items-start gap-4 flex-1' },
                    React.createElement('div', { className: 'w-14 h-14 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0' },
                      React.createElement(Icons.Phone, { size: 28, className: 'text-white' })
                    ),
                    React.createElement('div', { className: 'flex-1' },
                      React.createElement('h4', { className: 'text-lg font-bold text-gray-800' }, service.name),
                      React.createElement('div', { className: 'flex flex-wrap items-center gap-4 mt-2 text-sm' },
                        React.createElement('a', {
                          href: `tel:${service.phone}`,
                          className: 'flex items-center gap-1 text-red-600 font-semibold hover:text-red-700'
                        },
                          React.createElement(Icons.Phone, { size: 16 }),
                          service.phone
                        ),
                        React.createElement('span', { className: 'flex items-center gap-1 text-gray-500' },
                          React.createElement(Icons.Clock, { size: 16 }),
                          service.hours
                        ),
                        React.createElement('span', { className: 'flex items-center gap-1 text-gray-500' },
                          React.createElement(Icons.MapPin, { size: 16 }),
                          service.address
                        )
                      ),
                      React.createElement('p', { className: 'mt-2 text-gray-600' }, service.description)
                    )
                  ),
                  React.createElement('div', { className: 'flex gap-2' },
                    React.createElement('button', {
                      onClick: () => editService(service),
                      className: 'p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition-colors',
                      title: 'Редактировать'
                    }, React.createElement(Icons.Edit, { size: 20 })),
                    React.createElement('button', {
                      onClick: () => deleteService(service.id),
                      className: 'p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors',
                      title: 'Удалить'
                    }, React.createElement(Icons.Trash2, { size: 20 }))
                  )
                )
              )
            )
      )
    ),
    cityServices.length > 0 && React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50' },
        React.createElement('h3', { className: 'text-xl font-bold text-blue-700 flex items-center gap-2' },
          React.createElement(Icons.Building2, { size: 24 }),
          'Городские службы'
        )
      ),
      React.createElement('div', { className: 'divide-y divide-gray-200' },
        cityServices.map((service) =>
          React.createElement('div', { key: service.id, className: 'p-6 hover:bg-blue-50 transition-colors' },
            React.createElement('div', { className: 'flex items-start justify-between gap-4' },
              React.createElement('div', { className: 'flex items-start gap-4 flex-1' },
                React.createElement('div', { className: 'w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0' },
                  React.createElement(Icons.Building2, { size: 28, className: 'text-white' })
                ),
                React.createElement('div', { className: 'flex-1' },
                  React.createElement('h4', { className: 'text-lg font-bold text-gray-800' }, service.name),
                  React.createElement('div', { className: 'flex flex-wrap items-center gap-4 mt-2 text-sm' },
                    React.createElement('a', {
                      href: `tel:${service.phone}`,
                      className: 'flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700'
                    },
                      React.createElement(Icons.Phone, { size: 16 }),
                      service.phone
                    ),
                    React.createElement('span', { className: 'flex items-center gap-1 text-gray-500' },
                      React.createElement(Icons.Clock, { size: 16 }),
                      service.hours
                    ),
                    React.createElement('span', { className: 'flex items-center gap-1 text-gray-500' },
                      React.createElement(Icons.MapPin, { size: 16 }),
                      service.address
                    )
                  ),
                  React.createElement('p', { className: 'mt-2 text-gray-600' }, service.description)
                )
              ),
              React.createElement('button', {
                onClick: () => deleteService(service.id),
                className: 'p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors'
              }, React.createElement(Icons.Trash2, { size: 20 }))
            )
          )
        )
      )
    )
  );
}

// Notes Section
function NotesSection({ notes, setNotes }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    author: '',
    content: '',
    category: 'suggestion'
  });

  const categories = {
    suggestion: { label: 'Предложение', color: 'from-green-400 to-green-600', bg: 'bg-green-50' },
    complaint: { label: 'Жалоба', color: 'from-red-400 to-red-600', bg: 'bg-red-50' },
    question: { label: 'Вопрос', color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50' },
    info: { label: 'Информация', color: 'from-purple-400 to-purple-600', bg: 'bg-purple-50' }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newNote = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString(),
      likes: 0
    };
    const newData = [...notes, newNote];
    setNotes(newData);
    localStorage.setItem('notesData', JSON.stringify(newData));
    setFormData({
      author: '',
      content: '',
      category: 'suggestion'
    });
    setShowForm(false);
  };

  const deleteNote = (id) => {
    const newData = notes.filter(note => note.id !== id);
    setNotes(newData);
    localStorage.setItem('notesData', JSON.stringify(newData));
  };

  const likeNote = (id) => {
    const updatedNotes = notes.map(note =>
      note.id === id ? { ...note, likes: note.likes + 1 } : note
    );
    setNotes(updatedNotes);
    localStorage.setItem('notesData', JSON.stringify(updatedNotes));
  };

  return React.createElement('div', { className: 'space-y-6' },
    React.createElement('div', { className: 'card p-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white' },
      React.createElement('div', { className: 'flex items-center gap-4' },
        React.createElement('div', { className: 'w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center' },
          React.createElement(Icons.MessageSquare, { size: 32 })
        ),
        React.createElement('div', null,
          React.createElement('h2', { className: 'text-2xl font-bold' }, 'Заметки и предложения'),
          React.createElement('p', { className: 'text-white/80' }, 'Высказывайтесь, делитесь идеями и задавайте вопросы')
        )
      )
    ),
    React.createElement('button', {
      onClick: () => setShowForm(!showForm),
      className: 'btn-primary flex items-center gap-2'
    },
      React.createElement(Icons.Plus, { size: 20 }),
      'Добавить заметку'
    ),
    showForm && React.createElement('div', { className: 'card p-6' },
      React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-6' }, 'Новая заметка'),
      React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-4' },
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Ваше имя'),
          React.createElement('input', {
            type: 'text',
            value: formData.author,
            onChange: (e) => setFormData({ ...formData, author: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            required: true,
            placeholder: 'Как к вам обращаться?'
          })
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Категория'),
          React.createElement('select', {
            value: formData.category,
            onChange: (e) => setFormData({ ...formData, category: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          },
            React.createElement('option', { value: 'suggestion' }, 'Предложение'),
            React.createElement('option', { value: 'complaint' }, 'Жалоба'),
            React.createElement('option', { value: 'question' }, 'Вопрос'),
            React.createElement('option', { value: 'info' }, 'Информация')
          )
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Текст заметки'),
          React.createElement('textarea', {
            value: formData.content,
            onChange: (e) => setFormData({ ...formData, content: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            rows: '5',
            required: true,
            placeholder: 'Напишите ваши мысли, предложения или вопросы...'
          })
        ),
        React.createElement('div', { className: 'flex gap-3' },
          React.createElement('button', { type: 'submit', className: 'btn-primary flex items-center gap-2' },
            React.createElement(Icons.Send, { size: 20 }),
            'Опубликовать'
          ),
          React.createElement('button', {
            type: 'button',
            onClick: () => setShowForm(false),
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена')
        )
      )
    ),
    React.createElement('div', { className: 'space-y-4' },
      notes.length === 0
        ? React.createElement('div', { className: 'card p-12 text-center text-gray-500' },
            React.createElement(Icons.MessageSquare, { size: 48, className: 'mx-auto mb-4 text-gray-300' }),
            React.createElement('p', { className: 'text-lg' }, 'Нет заметок'),
            React.createElement('p', { className: 'text-sm mt-2' }, 'Будьте первым - добавьте заметку или предложение')
          )
        : notes
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((note) => {
              const category = categories[note.category] || categories.suggestion;
              return React.createElement('div', {
                key: note.id,
                className: `card p-6 ${category.bg} border-l-4`
              },
                React.createElement('div', { className: 'flex items-start justify-between gap-4' },
                  React.createElement('div', { className: 'flex-1' },
                    React.createElement('div', { className: 'flex items-center gap-3 mb-3' },
                      React.createElement('span', {
                        className: `px-3 py-1 rounded-full text-white text-sm font-medium bg-gradient-to-r ${category.color}`
                      }, category.label),
                      React.createElement('div', { className: 'flex items-center gap-2 text-sm text-gray-500' },
                        React.createElement(Icons.User, { size: 16 }),
                        note.author
                      ),
                      React.createElement('div', { className: 'flex items-center gap-2 text-sm text-gray-500' },
                        React.createElement(Icons.Calendar, { size: 16 }),
                        new Date(note.date).toLocaleDateString('ru-RU', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })
                      )
                    ),
                    React.createElement('p', { className: 'text-gray-800 leading-relaxed whitespace-pre-wrap' }, note.content),
                    React.createElement('div', { className: 'flex items-center gap-4 mt-4' },
                      React.createElement('button', {
                        onClick: () => likeNote(note.id),
                        className: 'flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors'
                      },
                        React.createElement(Icons.ThumbsUp, { size: 20 }),
                        React.createElement('span', null, note.likes)
                      )
                    )
                  ),
                  React.createElement('button', {
                    onClick: () => deleteNote(note.id),
                    className: 'p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors flex-shrink-0'
                  }, React.createElement(Icons.Trash2, { size: 20 }))
                )
              );
            })
    )
  );
}

// Council Section
function CouncilSection({ councilData, setCouncilData }) {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      const newData = councilData.map(item =>
        item.id === editingItem.id
          ? { ...item, ...formData }
          : item
      );
      setCouncilData(newData);
      localStorage.setItem('councilData', JSON.stringify(newData));
      setEditingItem(null);
    } else {
      const newItem = {
        id: Date.now(),
        ...formData
      };
      const newData = [...councilData, newItem];
      setCouncilData(newData);
      localStorage.setItem('councilData', JSON.stringify(newData));
    }
    setFormData({
      title: '',
      content: '',
      author: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowForm(false);
  };

  const deleteItem = (id) => {
    const newData = councilData.filter(item => item.id !== id);
    setCouncilData(newData);
    localStorage.setItem('councilData', JSON.stringify(newData));
  };

  const editItem = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      content: item.content,
      author: item.author,
      date: item.date
    });
    setShowForm(true);
  };

  return React.createElement('div', { className: 'space-y-6' },
    React.createElement('div', { className: 'card p-6 bg-gradient-to-r from-orange-500 to-amber-600 text-white' },
      React.createElement('div', { className: 'flex items-center justify-between' },
        React.createElement('div', { className: 'flex items-center gap-4' },
          React.createElement('div', { className: 'w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center' },
            React.createElement(Icons.Users, { size: 32 })
          ),
          React.createElement('div', null,
            React.createElement('h2', { className: 'text-2xl font-bold' }, 'Совет дома'),
            React.createElement('p', { className: 'text-white/80' }, 'Информация от совета дома и председателя')
          )
        ),
        React.createElement('button', {
          onClick: () => {
            setEditingItem(null);
            setFormData({
              title: '',
              content: '',
              author: '',
              date: new Date().toISOString().split('T')[0]
            });
            setShowForm(true);
          },
          className: 'bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2'
        },
          React.createElement(Icons.Plus, { size: 20 }),
          'Добавить информацию'
        )
      )
    ),
    
    // Instructions card
    React.createElement('div', { className: 'card p-6 bg-blue-50 border-l-4 border-blue-500' },
      React.createElement('div', { className: 'flex items-start gap-3' },
        React.createElement('div', { className: 'w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0' },
          React.createElement(Icons.MessageSquare, { size: 20, className: 'text-white' })
        ),
        React.createElement('div', null,
          React.createElement('h4', { className: 'font-bold text-gray-800 mb-2' }, 'Как пользоваться этим разделом:'),
          React.createElement('ul', { className: 'space-y-1 text-sm text-gray-600' },
            React.createElement('li', null, '• Нажмите "Добавить информацию" для публикации сообщения от совета'),
            React.createElement('li', null, '• Укажите автора (председатель, член совета и т.д.)'),
            React.createElement('li', null, '• Нажмите на иконку карандаша для редактирования сообщения'),
            React.createElement('li', null, '• Нажмите на иконку корзины для удаления сообщения')
          )
        )
      )
    ),
    
    showForm && React.createElement('div', { className: 'card p-6 border-2 border-orange-300' },
      React.createElement('div', { className: 'flex items-center justify-between mb-6' },
        React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, 
          editingItem ? 'Редактировать информацию' : 'Добавить информацию от совета'
        ),
        React.createElement('button', {
          onClick: () => {
            setShowForm(false);
            setEditingItem(null);
          },
          className: 'text-gray-500 hover:text-gray-700'
        }, React.createElement(Icons.X, { size: 24 }))
      ),
      React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-4' },
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Заголовок *'),
          React.createElement('input', {
            type: 'text',
            value: formData.title,
            onChange: (e) => setFormData({ ...formData, title: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent',
            required: true,
            placeholder: 'Например: Общее собрание жильцов'
          })
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Автор *'),
          React.createElement('input', {
            type: 'text',
            value: formData.author,
            onChange: (e) => setFormData({ ...formData, author: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent',
            required: true,
            placeholder: 'Например: Председатель Иванов И.И.'
          })
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Дата *'),
          React.createElement('input', {
            type: 'date',
            value: formData.date,
            onChange: (e) => setFormData({ ...formData, date: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent',
            required: true
          })
        ),
        React.createElement('div', null,
          React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Содержание *'),
          React.createElement('textarea', {
            value: formData.content,
            onChange: (e) => setFormData({ ...formData, content: e.target.value }),
            className: 'w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent',
            rows: '6',
            required: true,
            placeholder: 'Введите текст сообщения...'
          })
        ),
        React.createElement('div', { className: 'flex gap-3' },
          React.createElement('button', { type: 'submit', className: 'btn-primary flex items-center gap-2' },
            React.createElement(Icons.Save, { size: 20 }),
            editingItem ? 'Сохранить изменения' : 'Опубликовать'
          ),
          React.createElement('button', {
            type: 'button',
            onClick: () => {
              setShowForm(false);
              setEditingItem(null);
            },
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена')
        )
      )
    ),
    React.createElement('div', { className: 'space-y-4' },
      councilData.length === 0
        ? React.createElement('div', { className: 'card p-12 text-center text-gray-500' },
            React.createElement(Icons.Users, { size: 48, className: 'mx-auto mb-4 text-gray-300' }),
            React.createElement('p', { className: 'text-lg font-medium' }, 'Нет информации от совета'),
            React.createElement('p', { className: 'text-sm mt-2' }, 'Нажмите кнопку "Добавить информацию" выше для публикации первого сообщения')
          )
        : councilData
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((item) =>
              React.createElement('div', { key: item.id, className: 'card p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-l-4 border-orange-500 hover:shadow-lg transition-all' },
                React.createElement('div', { className: 'flex items-start justify-between gap-4' },
                  React.createElement('div', { className: 'flex-1' },
                    React.createElement('div', { className: 'flex items-center gap-3 mb-3' },
                      React.createElement('div', { className: 'w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center' },
                        React.createElement(Icons.Users, { size: 24, className: 'text-white' })
                      ),
                      React.createElement('div', null,
                        React.createElement('h4', { className: 'text-lg font-bold text-gray-800' }, item.title),
                        React.createElement('div', { className: 'flex items-center gap-4 text-sm text-gray-500 mt-1' },
                          React.createElement('div', { className: 'flex items-center gap-1' },
                            React.createElement(Icons.User, { size: 16 }),
                            item.author
                          ),
                          React.createElement('div', { className: 'flex items-center gap-1' },
                            React.createElement(Icons.Calendar, { size: 16 }),
                            new Date(item.date).toLocaleDateString('ru-RU', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })
                          )
                        )
                      )
                    ),
                    React.createElement('p', { className: 'text-gray-700 leading-relaxed whitespace-pre-wrap' }, item.content)
                  ),
                  React.createElement('div', { className: 'flex gap-2' },
                    React.createElement('button', {
                      onClick: () => editItem(item),
                      className: 'p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition-colors',
                      title: 'Редактировать'
                    }, React.createElement(Icons.Edit, { size: 20 })),
                    React.createElement('button', {
                      onClick: () => deleteItem(item.id),
                      className: 'p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors',
                      title: 'Удалить'
                    }, React.createElement(Icons.Trash2, { size: 20 }))
                  )
                )
              )
            )
    )
  );
}

// Gallery Section
function GallerySection({ images, setImages }) {
  const [showUpload, setShowUpload] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const backgroundColors = [
    'from-pink-400 via-purple-400 to-indigo-400',
    'from-yellow-400 via-orange-400 to-red-400',
    'from-green-400 via-teal-400 to-blue-400',
    'from-blue-400 via-indigo-400 to-purple-400',
    'from-red-400 via-pink-400 to-rose-400',
    'from-cyan-400 via-blue-400 to-indigo-400',
    'from-amber-400 via-yellow-400 to-lime-400',
    'from-fuchsia-400 via-pink-400 to-rose-400'
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImage = {
          id: Date.now(),
          data: reader.result,
          name: file.name,
          date: new Date().toISOString(),
          background: backgroundColors[Math.floor(Math.random() * backgroundColors.length)]
        };
        const newData = [...images, newImage];
        setImages(newData);
        localStorage.setItem('galleryData', JSON.stringify(newData));
        setPreviewUrl(null);
        setShowUpload(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePreview = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteImage = (id) => {
    const newData = images.filter(img => img.id !== id);
    setImages(newData);
    localStorage.setItem('galleryData', JSON.stringify(newData));
  };

  return React.createElement('div', { className: 'space-y-6' },
    React.createElement('div', { className: 'card p-6 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white animate-gradient-x' },
      React.createElement('div', { className: 'flex items-center gap-4' },
        React.createElement('div', { className: 'w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center' },
          React.createElement(Icons.ImageIcon, { size: 32 })
        ),
        React.createElement('div', null,
          React.createElement('h2', { className: 'text-2xl font-bold' }, 'Галерея двора'),
          React.createElement('p', { className: 'text-white/80' }, 'Фотографии нашего дома и двора')
        )
      )
    ),
    React.createElement('button', {
      onClick: () => setShowUpload(!showUpload),
      className: 'btn-primary flex items-center gap-2'
    },
      React.createElement(Icons.Plus, { size: 20 }),
      'Добавить фото'
    ),
    showUpload && React.createElement('div', { className: 'card p-6' },
      React.createElement('h3', { className: 'text-xl font-bold text-gray-800 mb-6' }, 'Загрузить фото'),
      React.createElement('div', { className: 'space-y-4' },
        React.createElement('div', { className: 'border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-500 transition-colors' },
          React.createElement('input', {
            type: 'file',
            accept: 'image/*',
            onChange: handlePreview,
            className: 'hidden',
            id: 'imageInput'
          }),
          React.createElement('label', {
            htmlFor: 'imageInput',
            className: 'cursor-pointer flex flex-col items-center gap-3'
          },
            React.createElement(Icons.Upload, { size: 48, className: 'text-gray-400' }),
            React.createElement('p', { className: 'text-gray-600' }, 'Нажмите для выбора файла'),
            React.createElement('p', { className: 'text-sm text-gray-400' }, 'PNG, JPG, GIF до 10MB')
          )
        ),
        previewUrl && React.createElement('div', { className: 'relative' },
          React.createElement('img', {
            src: previewUrl,
            alt: 'Preview',
            className: 'w-full max-h-96 object-contain rounded-xl'
          }),
          React.createElement('button', {
            onClick: () => setPreviewUrl(null),
            className: 'absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors'
          }, React.createElement(Icons.X, { size: 20 }))
        ),
        React.createElement('div', { className: 'flex gap-3' },
          React.createElement('button', {
            onClick: () => {
              if (previewUrl) {
                const input = document.getElementById('imageInput');
                if (input.files[0]) {
                  handleImageUpload({ target: { files: input.files } });
                }
              }
            },
            disabled: !previewUrl,
            className: 'btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2'
          },
            React.createElement(Icons.Upload, { size: 20 }),
            'Загрузить'
          ),
          React.createElement('button', {
            onClick: () => {
              setShowUpload(false);
              setPreviewUrl(null);
            },
            className: 'px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all'
          }, 'Отмена')
        )
      )
    ),
    images.length === 0
      ? React.createElement('div', { className: 'card p-12 text-center text-gray-500' },
          React.createElement(Icons.ImageIcon, { size: 48, className: 'mx-auto mb-4 text-gray-300' }),
          React.createElement('p', { className: 'text-lg' }, 'Галерея пуста'),
          React.createElement('p', { className: 'text-sm mt-2' }, 'Загрузите первое фото нашего двора')
        )
      : React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' },
          images
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((image) =>
              React.createElement('div', {
                key: image.id,
                className: 'relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300',
                onClick: () => setSelectedImage(image)
              },
                React.createElement('div', {
                  className: `absolute inset-0 bg-gradient-to-br ${image.background} opacity-30`
                }),
                React.createElement('img', {
                  src: image.data,
                  alt: image.name,
                  className: 'w-full h-64 object-cover relative z-10'
                }),
                React.createElement('div', {
                  className: 'absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20'
                },
                  React.createElement('div', { className: 'absolute bottom-0 left-0 right-0 p-4' },
                    React.createElement('p', { className: 'text-white font-medium truncate' }, image.name),
                    React.createElement('p', { className: 'text-white/80 text-sm' },
                      new Date(image.date).toLocaleDateString('ru-RU')
                    )
                  )
                ),
                React.createElement('button', {
                  onClick: (e) => {
                    e.stopPropagation();
                    deleteImage(image.id);
                  },
                  className: 'absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30 hover:bg-red-600'
                }, React.createElement(Icons.Trash2, { size: 18 }))
              )
            )
        ),
    selectedImage && React.createElement('div', {
      className: 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4',
      onClick: () => setSelectedImage(null)
    },
      React.createElement('div', { className: 'relative max-w-5xl max-h-full' },
        React.createElement('button', {
          onClick: () => setSelectedImage(null),
          className: 'absolute -top-12 right-0 p-2 text-white hover:text-gray-300 transition-colors'
        }, React.createElement(Icons.X, { size: 32 })),
        React.createElement('div', {
          className: `rounded-2xl overflow-hidden bg-gradient-to-br ${selectedImage.background} p-2`
        },
          React.createElement('img', {
            src: selectedImage.data,
            alt: selectedImage.name,
            className: 'max-w-full max-h-[85vh] object-contain rounded-xl'
          })
        ),
        React.createElement('div', { className: 'mt-4 text-center text-white' },
          React.createElement('p', { className: 'font-medium' }, selectedImage.name),
          React.createElement('p', { className: 'text-white/70 text-sm' },
            new Date(selectedImage.date).toLocaleDateString('ru-RU', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })
          )
        )
      )
    )
  );
}

// Main App
function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [financeData, setFinanceData] = useState([]);
  const [reports, setReports] = useState([]);
  const [services, setServices] = useState([]);
  const [notes, setNotes] = useState([]);
  const [images, setImages] = useState([]);
  const [councilData, setCouncilData] = useState([]);
  const [homeContent, setHomeContent] = useState(null);

  useEffect(() => {
    setFinanceData(JSON.parse(localStorage.getItem('financeData') || '[]'));
    setReports(JSON.parse(localStorage.getItem('reportsData') || '[]'));
    const savedServices = localStorage.getItem('emergencyData');
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      const defaultServices = [
        { id: 1, name: 'Аварийная служба ЖКХ', phone: '8-800-100-00-00', address: 'Городская, 1', hours: 'Круглосуточно', description: 'Аварийные работы по водоснабжению, отоплению, канализации', type: 'emergency' },
        { id: 2, name: 'Газовая служба', phone: '104', address: 'Центральная, 15', hours: 'Круглосуточно', description: 'Аварийные ситуации с газовым оборудованием', type: 'emergency' },
        { id: 3, name: 'Электрические сети', phone: '8-800-200-00-00', address: 'Промышленная, 8', hours: 'Круглосуточно', description: 'Аварии электроснабжения', type: 'emergency' },
        { id: 4, name: 'Пожарная охрана', phone: '101', address: 'Пожарная, 1', hours: 'Круглосуточно', description: 'Пожарные и спасательные работы', type: 'emergency' },
        { id: 5, name: 'Полиция', phone: '102', address: 'Мирная, 10', hours: 'Круглосуточно', description: 'Охрана общественного порядка', type: 'emergency' },
        { id: 6, name: 'Скорая помощь', phone: '103', address: 'Больничная, 5', hours: 'Круглосуточно', description: 'Медицинская помощь', type: 'emergency' }
      ];
      setServices(defaultServices);
      localStorage.setItem('emergencyData', JSON.stringify(defaultServices));
    }
    setNotes(JSON.parse(localStorage.getItem('notesData') || '[]'));
    setImages(JSON.parse(localStorage.getItem('galleryData') || '[]'));
    setCouncilData(JSON.parse(localStorage.getItem('councilData') || '[]'));
    setHomeContent(JSON.parse(localStorage.getItem('homeContent') || 'null'));
  }, []);

  const sections = [
    { id: 'home', name: 'Главная', Icon: Icons.Home },
    { id: 'finance', name: 'Финансы', Icon: Icons.Wallet },
    { id: 'reports', name: 'Отчеты', Icon: Icons.FileText },
    { id: 'council', name: 'Совет дома', Icon: Icons.Users },
    { id: 'emergency', name: 'Аварийные службы', Icon: Icons.AlertTriangle },
    { id: 'notes', name: 'Заметки', Icon: Icons.MessageSquare },
    { id: 'gallery', name: 'Галерея', Icon: Icons.ImageIcon },
  ];

  const stats = {
    totalCollected: financeData.filter(f => f.type === 'collection').reduce((sum, f) => sum + parseFloat(f.amount || 0), 0),
    totalSpent: financeData.filter(f => f.type === 'expense').reduce((sum, f) => sum + parseFloat(f.amount || 0), 0),
    notesCount: notes.length,
    reportsCount: reports.length
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home': return React.createElement(HomeSection, { stats, homeContent, setHomeContent });
      case 'finance': return React.createElement(FinanceSection, { financeData, setFinanceData });
      case 'reports': return React.createElement(ReportsSection, { reports, setReports });
      case 'council': return React.createElement(CouncilSection, { councilData, setCouncilData });
      case 'emergency': return React.createElement(EmergencySection, { services, setServices });
      case 'notes': return React.createElement(NotesSection, { notes, setNotes });
      case 'gallery': return React.createElement(GallerySection, { images, setImages });
      default: return React.createElement(HomeSection, { stats, homeContent, setHomeContent });
    }
  };

  return React.createElement('div', { className: 'min-h-screen' },
    React.createElement(Header),
    React.createElement('div', { className: 'flex' },
      React.createElement('aside', { className: 'hidden lg:block w-64 min-h-screen bg-white/60 backdrop-blur-md p-6 sticky top-0 h-screen overflow-y-auto' },
        React.createElement('nav', { className: 'space-y-2' },
          sections.map((section) => {
            const Icon = section.Icon;
            return React.createElement('button', {
              key: section.id,
              onClick: () => setActiveSection(section.id),
              className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                  : 'hover:bg-white/50 text-gray-700'
              }`
            },
              React.createElement(Icon, { size: 20 }),
              React.createElement('span', { className: 'font-medium' }, section.name)
            );
          })
        )
      ),
      React.createElement('button', {
        onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
        className: 'lg:hidden fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-500 to-primary-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-200'
      },
        isMobileMenuOpen ? React.createElement(Icons.X, { size: 24 }) : React.createElement(Icons.Menu, { size: 24 })
      ),
      isMobileMenuOpen && React.createElement('div', {
        className: 'lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm',
        onClick: () => setIsMobileMenuOpen(false)
      },
        React.createElement('div', { className: 'absolute bottom-20 right-6 bg-white rounded-2xl shadow-2xl p-4 w-64' },
          React.createElement('nav', { className: 'space-y-2' },
            sections.map((section) => {
              const Icon = section.Icon;
              return React.createElement('button', {
                key: section.id,
                onClick: () => {
                  setActiveSection(section.id);
                  setIsMobileMenuOpen(false);
                },
                className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                    : 'hover:bg-gray-100 text-gray-700'
                }`
              },
                React.createElement(Icon, { size: 20 }),
                React.createElement('span', { className: 'font-medium' }, section.name)
              );
            })
          )
        )
      ),
      React.createElement('main', { className: 'flex-1 p-6 lg:p-10' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          renderSection()
        )
      )
    )
  );
}

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
